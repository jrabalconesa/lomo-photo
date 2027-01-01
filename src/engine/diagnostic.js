import {encode16,decodeTIFF,filter16,filter16Band,marginFor} from './io.js';
export function syntheticBand(w,y,n){
 const a=new Uint16Array(w*n*4);
 for(let i=0;i<a.length;i+=4){const x=(i/4)%w,yy=y+Math.floor(i/(4*w));a[i]=(x*83+yy*127)%65536;a[i+1]=(x*31+yy*251+701)%65536;a[i+2]=(x*193+yy*17+9121)%65536;a[i+3]=(x*17+yy*43+50173)%65536;}
 return a;
}
export async function diagnostic(presets,w,h,progress,signal,extended=false){
 const report={width:w,height:h,megapixels:w*h/1e6,engine:'CPU RGBA16 por bandas',tests:[]};
 const check=()=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};
 const now=()=>performance.now();let t=now();
 const p={...presets[0],i:0};const source={width:w,height:h,readBand:(y,n)=>syntheticBand(w,y,n)};
 let blob=await encode16(source,p,'tiff16',n=>progress?.('Escritura TIFF16 '+n+' %'),signal);
 report.tests.push({test:'Escritura TIFF16 neutra',ok:true,ms:Math.round(now()-t),bytes:blob.size});check();
 t=now();progress?.('Reabriendo TIFF16; espera…');let decoded=await decodeTIFF(blob,undefined,signal);check();
 let mismatches=0;
 for(let y=0;y<h;y+=128){check();const expected=syntheticBand(w,y,Math.min(128,h-y)),actual=decoded.data.subarray(y*w*4,y*w*4+expected.length);for(let i=0;i<expected.length;i++)if(expected[i]!==actual[i])mismatches++;progress?.('Verificación exacta '+Math.round(Math.min(h,y+128)*100/h)+' %');await new Promise(r=>setTimeout(r,0));}
 report.tests.push({test:'Relectura TIFF16: dimensiones, profundidad y valores RGBA',ok:decoded.width===w&&decoded.height===h&&decoded.bits===16&&mismatches===0,mismatches,ms:Math.round(now()-t)});
 blob=null;decoded=null;
 t=now();const sample=syntheticBand(64,0,48);let errors=0;
 for(const preset of presets){check();const a=filter16(sample,64,48,{...preset,i:75}),b=filter16(sample,64,48,{...preset,i:75});if(a.length!==sample.length||a.some((v,i)=>v!==b[i]||(i%4===3&&v!==sample[i])))errors++}
 report.tests.push({test:'30 recetas, determinismo y alfa (muestra 64×48)',ok:errors===0,errors,ms:Math.round(now()-t)});
 if(extended){
  check();const selected={...presets.find(p=>p.name==='Cine Night')||presets[0],i:75},margin=marginFor(w,h,selected);
  t=now();let edited=await encode16(source,selected,'tiff16',n=>progress?.('TIFF16 editado · '+selected.name+' '+n+' %'),signal);check();
  report.tests.push({test:'Render y escritura TIFF16 editado ('+selected.name+' 75%)',ok:true,bytes:edited.size,ms:Math.round(now()-t),preset:selected.name});
  t=now();progress?.('Reabriendo TIFF16 editado…');let read=await decodeTIFF(edited,undefined,signal);check();let differences=0,samples=0;
  // Independently calculated stripes with different boundaries, including top/middle/bottom.
  for(const yy of [...new Set([0,Math.max(0,Math.floor(h/2)-11),Math.max(0,h-19)])]){check();const n=Math.min(19,h-yy),start=Math.max(0,yy-margin),end=Math.min(h,yy+n+margin),expected=filter16Band(syntheticBand(w,start,end-start),w,h,selected,yy,n,start),actual=read.data.subarray(yy*w*4,(yy+n)*w*4);for(let i=0;i<expected.length;i++)if(expected[i]!==actual[i])differences++;samples+=expected.length;await new Promise(r=>setTimeout(r,0))}
  report.tests.push({test:'Relectura editada: dimensiones y muestras RGBA de 3 franjas independientes',ok:read.width===w&&read.height===h&&read.bits===16&&differences===0,mismatches:differences,samples,ms:Math.round(now()-t)});
  read=null;edited=null;
 }
 return report;
}
