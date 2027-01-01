import * as io from './io.js';
import {diagnostic} from './diagnostic.js';
import {geometryDiagnostic} from './geometry-diagnostic.js';
import {geometryHistogramCollector} from './stream-histogram.js';
import {fullHistogram} from './full-histogram.js';
import {render8Bands,histogram8Bands} from './classic-worker.js';

export async function executeJob(job,readBand,writeBand,progress,signal){
 const {kind,width:w,height:h,params:p,presets,suite,extended,depth,forceHigh,format,options}=job;
 const check=()=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};check();
 if(kind==='diagnostic'){
  const report=suite==='geometry'?{width:w,height:h,megapixels:w*h/1e6,engine:'CPU RGBA16 por bandas',tests:[]}:await diagnostic(presets,w,h,progress,signal,extended);
  const g=await geometryDiagnostic(presets,w,h,progress,signal,{large:suite==='geometry'});report.geometry=g.geometry;report.tests.push(...g.tests);return report;
 }
 if(!['histogram','export'].includes(kind))throw Error('Operación no reconocida');
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||w*h>io.TIFF_LIMIT)throw Error('Dimensiones inválidas; no se reducirá la resolución.');
 const hi=depth===16,source={width:w,height:h,readBand:async(y,n)=>{check();const band=await readBand(y,n);return hi&&!(band instanceof Uint16Array)?Uint16Array.from(band,x=>x*257):band}};
 const geo=io.geometry.geometryActive(p.geometry),plan=geo?io.geometry.planGeometry(w,h,p.geometry):{width:w,height:h};
 const render=(write,notify)=>hi?io.render16Bands(source,p,write,notify,signal):render8Bands(source,p,io,write,notify,signal,forceHigh);
 if(kind==='histogram'){
  if(!geo)return hi?fullHistogram(source,p,progress,signal):histogram8Bands(source,p,io,progress,signal,forceHigh);
  const Type=hi?Uint16Array:Uint8ClampedArray,edited=geometryHistogramCollector(plan,Type),original=geometryHistogramCollector(plan,Type);
  await render((result,y,n,input)=>{edited.write(result,y,n);original.write(!hi&&input instanceof Uint16Array?io.to8(input):input,y,n)},progress);
  return {edited:edited.finish(),original:original.finish(),width:plan.width,height:plan.height,geometryStreaming:true,geometryOutputBufferBytes:0};
 }
 if(hi&&!geo)return {blob:await io.encode16(source,p,format,progress,signal,options),width:w,height:h};
 if(geo){
  const g=io.geometry.geometryCollector(plan,hi?Uint16Array:Uint8ClampedArray);
  await render(g.write,n=>progress?.(Math.round(n*.8)));
  let result=g.finish();check();
  if(hi)return {blob:await io.encodeRendered16(result,plan.width,plan.height,format,n=>progress?.(80+Math.round(.2*n)),signal,options),width:plan.width,height:plan.height};
  // Deliver one bounded band to the main canvas at a time; don't transfer the full geometry buffer.
  for(let y=0;y<plan.height;y+=128){check();let n=Math.min(128,plan.height-y);await writeBand(result.slice(y*plan.width*4,(y+n)*plan.width*4),y,n,plan.width);progress?.(80+Math.round((y+n)/plan.height*20))}
  return {width:plan.width,height:plan.height};
 }
 await render((result,y,n)=>writeBand(result,y,n,w),progress);return {width:w,height:h};
}
