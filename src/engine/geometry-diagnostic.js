// Synthetic-only, deterministic geometry verification. No image, path or user data is used.
import {defaultGeometry,planGeometry,pointInSource,geometryCollector,transformGeometry} from './geometry.js';
import {filter16,render16Bands,encodeRendered16,decodeTIFF,layers} from './io.js';
import {srgbICC} from './srgb-profile.js';

const tick=()=>new Promise(r=>setTimeout(r,0));
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const mismatch=(a,b)=>a.length===b.length?a.reduce((n,v,i)=>n+(v!==b[i]),0):Math.max(a.length,b.length);
const channel=(x,y,c)=>c===0?(x*83+y*127)%65536:c===1?(x*31+y*251+701)%65536:c===2?(x*193+y*17+9121)%65536:(x*17+y*43+50173)%65536;
function band(w,y,n){
 const a=new Uint16Array(w*n*4);
 for(let j=0;j<n;j++)for(let x=0;x<w;x++){let k=(j*w+x)*4;for(let c=0;c<4;c++)a[k+c]=channel(x,y+j,c)}
 return a;
}
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
// Independent full-raster sampling oracle: transform inverse coordinates directly,
// then bilinear interpolation in premultiplied RGBA. Ties in floating point may
// differ by one integer unit from the incremental band writer.
function oracle(data,w,h,p){
 const out=new Uint16Array(p.width*p.height*4);
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const u=x-(p.width-1)/2,v=y-(p.height-1)/2;
  const sx=clamp(p.cx-.5+p.a*u+p.b*v,0,w-1),sy=clamp(p.cy-.5+p.d*u+p.e*v,0,h-1);
  const a=Math.floor(sx),b=Math.floor(sy),i=Math.min(w-1,a+1),j=Math.min(h-1,b+1),f=sx-a,g=sy-b,k=(y*p.width+x)*4;
  if(p.orthogonal){const off=(Math.round(sy)*w+Math.round(sx))*4;out.set(data.subarray(off,off+4),k);continue}
  const indexes=[(b*w+a)*4,(b*w+i)*4,(j*w+a)*4,(j*w+i)*4],weights=[(1-f)*(1-g),f*(1-g),(1-f)*g,f*g];
  let alpha=0;for(let n=0;n<4;n++)alpha+=weights[n]*data[indexes[n]+3];
  out[k+3]=Math.round(alpha);
  for(let c=0;c<3;c++){let sum=0;for(let n=0;n<4;n++)sum+=weights[n]*data[indexes[n]+c]*data[indexes[n]+3];out[k+c]=alpha?Math.round(sum/alpha):0}
 }
 return out;
}
function compare(a,b,tolerance=0){
 if(a.length!==b.length)return {mismatches:Math.max(a.length,b.length),maxError:null,tolerance};
 let mismatches=0,maxError=0;for(let i=0;i<a.length;i++){const e=Math.abs(a[i]-b[i]);maxError=Math.max(e,maxError);if(e>tolerance)mismatches++}
 return {mismatches,maxError,tolerance};
}
// Small, bounded parser independent of the PNG writer. Supports the emitted
// 16-bit RGBA non-interlaced stream, PNG filters 0/1; checks actual pixel values & ICC.
async function readDiagnosticPNG(blob){
 const bytes=new Uint8Array(await blob.arrayBuffer()),d=new DataView(bytes.buffer);
 if(!same(bytes.slice(0,8),Uint8Array.of(137,80,78,71,13,10,26,10)))throw Error('PNG16: firma inválida');
 let w=0,h=0,icc=null,ended=false,parts=[];
 for(let at=8;at+12<=bytes.length;){
  const n=d.getUint32(at),type=String.fromCharCode(...bytes.subarray(at+4,at+8)),start=at+8,end=start+n;
  if(end+4>bytes.length)throw Error('PNG16: fragmento incompleto');
  if(type==='IHDR'){w=d.getUint32(start);h=d.getUint32(start+4);if(n!==13||!w||!h||w*h>1e6||bytes[start+8]!==16||bytes[start+9]!==6||bytes[start+12]!==0)throw Error('PNG16: cabecera no compatible')}
  if(type==='IDAT')parts.push(bytes.slice(start,end));
  if(type==='iCCP'){const raw=bytes.slice(start,end),zero=raw.indexOf(0);if(zero<0||raw[zero+1]!==0)throw Error('PNG16: ICC inválido');icc=new Uint8Array(await new Response(new Blob([raw.slice(zero+2)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}
  at=end+4;if(type==='IEND'){ended=true;break}
 }
 if(!ended||!w||!h||!parts.length)throw Error('PNG16: incompleto');
 const raw=new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
 const rowBytes=w*8;if(raw.length!==h*(rowBytes+1))throw Error('PNG16: tamaño incorrecto');
 const data=new Uint16Array(w*h*4);
 for(let y=0;y<h;y++){const p=y*(rowBytes+1),f=raw[p],line=new Uint8Array(rowBytes);if(f!==0&&f!==1)throw Error('PNG16: filtro inesperado');
  for(let x=0;x<rowBytes;x++)line[x]=(raw[p+1+x]+(f===1&&x>=8?line[x-8]:0))&255;
  for(let x=0;x<w*4;x++)data[y*w*4+x]=(line[x*2]<<8)|line[x*2+1];
 }
 return {width:w,height:h,data,icc};
}
async function tiffICC(blob){
 const b=new DataView(await blob.slice(0,8).arrayBuffer()),le=b.getUint16(0)===0x4949,offset=b.getUint32(4,le);
 const n=new DataView(await blob.slice(offset,offset+2).arrayBuffer()).getUint16(0,le);
 const directory=new DataView(await blob.slice(offset+2,offset+2+n*12).arrayBuffer());
 for(let i=0;i<n;i++){let p=12*i;if(directory.getUint16(p,le)===34675){const size=directory.getUint32(p+4,le),o=directory.getUint32(p+8,le);return new Uint8Array(await blob.slice(o,o+size).arrayBuffer())}}
 return new Uint8Array();
}
export async function geometryDiagnostic(presets,W,H,progress,signal,{large=false}={}){
 const tests=[],d=defaultGeometry(),check=()=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};
 async function run(test,fn){check();progress?.(test);const t=performance.now();try{const result=await fn();tests.push({test,...result,ms:Math.round(performance.now()-t)});}catch(e){if(signal?.aborted||e.name==='AbortError')throw e;tests.push({test,ok:false,error:String(e.message||e),ms:Math.round(performance.now()-t)})}await tick()}
 const w=157,h=109,src=band(w,0,h),original=src.slice(),neutral={...presets[0],i:0};
 await run('Geometría: 0 % neutro y original intacto',async()=>{
  const data=filter16(src,w,h,neutral),r=transformGeometry(data,w,h,d),errors=mismatch(r.data,original)+mismatch(src,original);
  return {ok:r.width===w&&r.height===h&&errors===0,mismatches:errors,tolerance:0,width:r.width,height:r.height}
 });
 await run('Geometría: giro ortogonal, volteos y alfa exactos',async()=>{
  let errors=0,cases=0;
  for(const quarter of [0,1,2,3])for(const flipX of [false,true])for(const flipY of [false,true]){
   const g={...d,quarter,flipX,flipY},r=transformGeometry(src,w,h,g),ow=quarter%2?h:w,oh=quarter%2?w:h;cases++;
   if(r.width!==ow||r.height!==oh){errors++;continue}
   for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){
    const u=flipX?ow-1-x:x,v=flipY?oh-1-y:y;
    const [sx,sy]=quarter===0?[u,v]:quarter===1?[v,h-1-u]:quarter===2?[w-1-u,h-1-v]:[w-1-v,u];
    const k=(y*ow+x)*4,at=(sy*w+sx)*4;for(let c=0;c<4;c++)if(r.data[k+c]!==src[at+c])errors++;
   }
  }
  return {ok:errors===0,mismatches:errors,cases,tolerance:0}
 });
 await run('Geometría: formatos, giro fino, zoom y límites sin bordes',async()=>{
  let errors=0,cases=0,maxError=0;
  for(const format of ['1:1','3:2','4:3','16:9','free','custom'])for(const orientation of ['landscape','portrait']){
   check();const g={...d,format,orientation,customW:4,customH:5,angle:13.7,zoom:1.25,x:0,y:1,flipX:true},p=planGeometry(w,h,g);
   const r=transformGeometry(src,w,h,g),ref=oracle(src,w,h,p),cmp=compare(r.data,ref,1);maxError=Math.max(maxError,cmp.maxError??0);errors+=cmp.mismatches;cases++;
   const ratio=format==='free'||format==='custom'?4/5:({'1:1':1,'3:2':1.5,'4:3':4/3,'16:9':16/9})[format],target=orientation==='portrait'?Math.min(ratio,1/ratio):Math.max(ratio,1/ratio);
   if(r.width*r.height>w*h||Math.abs(r.width-r.height*target)>1+target)errors++;
   for(const x of [0,p.width-1])for(const y of [0,p.height-1]){const [sx,sy]=pointInSource(p,x,y);if(sx<-.501||sy<-.501||sx>w-.499||sy>h-.499)errors++}
  }
  const exact=transformGeometry(src,w,h,{...d,format:'custom',unit:'pixels',customW:41,customH:29});
  if(exact.width!==41||exact.height!==29)errors++;
  return {ok:errors===0,mismatches:errors,maxError,tolerance:1,cases:cases+1}
 });
 let cropped=null;
 await run('Geometría: revelado antes del recorte, paridad de bandas y coordenadas de máscara/grano',async()=>{
  const mask=layers.createLayer('exposure','diagnostic-mask');mask.params.ev=.5;mask.stage='pre';mask.mask=layers.defaultMask('radial');
  const p={...presets.find(p=>p.name==='Cine Night')||presets[0],i:75,layers:[mask]},g={...d,format:'4:3',angle:-12.5,zoom:1.3,x:.2,y:.8},plan=planGeometry(w,h,g),collector=geometryCollector(plan,Uint16Array);
  await render16Bands({width:w,height:h,readBand:(y,n)=>band(w,y,n)},p,(data,y,n)=>collector.write(data,y,n),undefined,signal);
  cropped={data:collector.finish(),width:plan.width,height:plan.height};const expected=oracle(filter16(src,w,h,p),w,h,plan),cmp=compare(cropped.data,expected,1);
  return {ok:cmp.mismatches===0&&same(src,original),...cmp,width:plan.width,height:plan.height,preset:p.name}
 });
 await run('Geometría: relectura TIFF16 recortado, RGBA e ICC sRGB',async()=>{
  if(!cropped)throw Error('Recorte previo no disponible');
  const {data,width,height}=cropped,blob=await encodeRendered16(data,width,height,'tiff16',undefined,signal),read=await decodeTIFF(blob,undefined,signal),icc=await tiffICC(blob),cmp=compare(read.data,data);
  return {ok:read.width===width&&read.height===height&&read.bits===16&&cmp.mismatches===0&&same(icc,srgbICC),...cmp,width,height,bits:read.bits,profileExact:same(icc,srgbICC),bytes:blob.size}
 });
 await run('Geometría: relectura PNG16 recortado, RGBA e ICC sRGB',async()=>{
  if(!cropped)throw Error('Recorte previo no disponible');
  if(typeof CompressionStream==='undefined'||typeof DecompressionStream==='undefined')throw Error('Compresión/descompresión PNG16 no compatible en este navegador');
  const {data,width,height}=cropped,blob=await encodeRendered16(data,width,height,'png16',undefined,signal),read=await readDiagnosticPNG(blob),cmp=compare(read.data,data),profileExact=!!read.icc&&same(read.icc,srgbICC);
  return {ok:read.width===width&&read.height===height&&cmp.mismatches===0&&profileExact,...cmp,width,height,bits:16,profileExact,bytes:blob.size}
 });
 if(large){
  await run('Geometría a resolución seleccionada: rotación 90° por bandas, RGBA16',async()=>{
   const p=planGeometry(W,H,{...d,quarter:1}),writer=geometryCollector(p,Uint16Array);
   for(let y=0;y<H;y+=128){check();const n=Math.min(128,H-y);writer.write(band(W,y,n),y,n);progress?.('Rotación 90° · '+Math.round((y+n)*100/H)+' %');await tick()}
   const result=writer.finish();let errors=0;
   for(let y=0;y<p.height;y++){check();for(let x=0;x<p.width;x++){const k=(y*p.width+x)*4;for(let c=0;c<4;c++)if(result[k+c]!==channel(y,H-1-x,c))errors++}if(y%128===0){progress?.('Verificación exacta · '+Math.round((y+1)*100/p.height)+' %');await tick()}}
   return {ok:errors===0&&p.width===H&&p.height===W,mismatches:errors,tolerance:0,width:p.width,height:p.height,samples:result.length,outputBytes:result.byteLength}
  })
 }
 return {geometry:{scope:'Casos pequeños con oráculo, exportación y relectura; rotación integral seleccionada solo en modo geometría',fixture:{width:w,height:h},large,estimatedRotationBufferBytes:large?W*H*8:0},tests};
}
