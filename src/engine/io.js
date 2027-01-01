import {decodeTIFF,tiffWriter,downsample16,to8,TIFF_LIMIT} from './tiff.js';
import {png16Writer} from './png16.js';
import {srgbICC} from './srgb-profile.js';
import {outputTransform} from './output-color.js';
export {outputProfiles} from './output-color.js';
export {readPhotoMetadata,selectMetadata,embedMetadata,metadataAvailability} from './metadata.js';
import {filter16Band as rawBand,marginFor as legacyMargin} from './precise.js';
import {advancedActive,extraHalo,runLayers,compositeLomo} from './layers.js';
export * as layers from './layers.js';
import {applyTonal} from './tonal.js';
export * as tonal from './tonal.js';
export {decodeTIFF,downsample16,to8,TIFF_LIMIT,applyTonal,advancedActive};
export function marginFor(w,h,p){return legacyMargin(w,h,p)+extraHalo(p.layers,w)}
export function filter16Band(data,w,h,p,y=0,n=h,offset=0){
 if(!advancedActive(p))return applyTonal(rawBand(applyTonal(data,p.tonal,'pre'),w,h,p,y,n,offset),p.tonal,'post');
 const rows=data.length/(w*4);let before=runLayers(applyTonal(data,p.tonal,'pre'),w,rows,p,'pre',offset,h);
 let result=p.lomo?.enabled===false?before:rawBand(before,w,h,p,offset,rows,offset);
 result=compositeLomo(before,result,w,h,offset,p);
 result=runLayers(applyTonal(result,p.tonal,'post'),w,rows,p,'post',offset,h);
 return result.slice((y-offset)*w*4,(y-offset+n)*w*4);
}
export function filter16(data,w,h,p){return filter16Band(data,w,h,p)}
export function isTIFF(file){return /\.tiff?$/i.test(file?.name||'')||/^image\/(x-)?tiff$/i.test(file?.type||'')}
export async function encode16({width:w,height:h,data,readBand},params,format,onProgress,signal,options={}){
 if(w*h>TIFF_LIMIT||w<1||h<1)throw Error('Supera 45 MP. No se reducirá la resolución.');
 const margin=marginFor(w,h,params);const rows=Math.max(1,Math.min(128,Math.floor(1.5e6/w)-2*margin));
 if((rows+2*margin)*w>6e6)throw Error('Imagen demasiado ancha o margen óptico excesivo para esta exportación.');
 const profile=options.profile||'srgb',transform=outputTransform(profile),meta=options.metadata||{};
 const writer=format==='tiff16'?tiffWriter(w,h,rows,meta,transform.icc,profile):format==='png16'?await png16Writer(w,h,transform.icc,meta,profile):null;
 if(!writer)throw Error('Formato de 16 bits desconocido');
 try{
  for(let y=0;y<h;y+=rows){
   if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');
   const n=Math.min(rows,h-y),s=Math.max(0,y-margin),end=Math.min(h,y+n+margin);
   const band=data?data.subarray(s*w*4,end*w*4):await readBand(s,end-s);
   if(!(band instanceof Uint16Array)||band.length!==(end-s)*w*4)throw Error('Banda de entrada inválida.');
   const result=filter16Band(band,w,h,params,y,n,s);
   await writer.append(transform.convert(result));onProgress?.(Math.round((y+n)*100/h));
   await new Promise(r=>setTimeout(r,0));
  }
  if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');
  return await writer.finish();
 }catch(e){await writer.abort?.();throw e;}
}

export * as project from './project.js';
export * as geometry from './geometry.js';
export async function render16Bands({width:w,height:h,data,readBand},params,write,progress,signal){
 const margin=marginFor(w,h,params),rows=Math.max(1,Math.min(128,Math.floor(1.5e6/w)-2*margin));
 if(w*h>TIFF_LIMIT||w<1||h<1||(rows+2*margin)*w>6e6)throw Error('Dimensiones o margen óptico excesivo.');
 for(let y=0;y<h;y+=rows){if(signal?.aborted)throw new DOMException('Cancelado','AbortError');const n=Math.min(rows,h-y),s=Math.max(0,y-margin),end=Math.min(h,y+n+margin),band=data?data.subarray(s*w*4,end*w*4):await readBand(s,end-s);if(!(band instanceof Uint16Array)||band.length!==(end-s)*w*4)throw Error('Banda inválida');
 await write(filter16Band(band,w,h,params,y,n,s),y,n,band.subarray((y-s)*w*4,(y-s+n)*w*4));progress?.(Math.round((y+n)*100/h));await new Promise(r=>setTimeout(r,0))}
 if(signal?.aborted)throw new DOMException('Cancelado','AbortError');
}
export async function encodeRendered16(data,w,h,format,progress,signal,options={}){
 const rows=Math.max(1,Math.min(128,Math.floor(1.5e6/w))),profile=options.profile||'srgb',transform=outputTransform(profile),meta=options.metadata||{};
 const writer=format==='tiff16'?tiffWriter(w,h,rows,meta,transform.icc,profile):await png16Writer(w,h,transform.icc,meta,profile);
 try{for(let y=0;y<h;y+=rows){if(signal?.aborted)throw new DOMException('Cancelado','AbortError');const n=Math.min(rows,h-y);await writer.append(transform.convert(data.subarray(y*w*4,(y+n)*w*4)));progress?.(Math.round((y+n)*100/h));await new Promise(r=>setTimeout(r,0))}return await writer.finish()}catch(e){await writer.abort?.();throw e}
}
