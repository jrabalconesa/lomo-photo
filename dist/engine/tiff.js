// TIFF clásico, RGB/gray integer, strips, lossless encodings. No Canvas on the 16-bit path.
import {iccTransform} from './icc.js';
import {metadataIFDs,placeMetadata,writeMetadataEntry,writeExifSubIFD} from './metadata.js';
import {srgbICC} from './srgb-profile.js';
export const TIFF_LIMIT=45e6; // avoid silent downsampling; device capacity also applies.
const fail=s=>{throw Error(s)};
function lzw(data,length){
 const out=new Uint8Array(length),prefix=new Int16Array(4096),suffix=new Uint8Array(4096),stack=new Uint8Array(4096);
 let pos=0,bit=0,size=9,next=258,old=-1,first=0;
 const code=()=>{if(bit+size>data.length*8)return -1;let v=0;for(let i=0;i<size;i++,bit++)v=(v<<1)|((data[bit>>3]>>(7-bit%8))&1);return v};
 while(true){let k=code();if(k<0||k===257)break;if(k===256){size=9;next=258;old=-1;continue;}
  if(k>next||k>=4096||k===next&&old<0)fail('TIFF LZW inválido.');
  const current=k;let n=0;if(k===next){stack[n++]=first;k=old;}
  while(k>=258){if(k>=next||n>=4095)fail('TIFF LZW inválido.');stack[n++]=suffix[k];k=prefix[k]}
  if(k>255||k<0)fail('TIFF LZW inválido.');first=k;stack[n++]=k;
  if(pos+n>length)fail('TIFF LZW supera tamaño esperado.');while(n)out[pos++]=stack[--n];
  if(old>=0&&next<4096){prefix[next]=old;suffix[next]=first;next++;if(next===(1<<size)-1&&size<12)size++}old=current;
 }if(pos!==length)fail('TIFF LZW truncado.');return out;
}
async function inflate(data,len){
 if(typeof DecompressionStream==='undefined')fail('El navegador no admite TIFF Deflate. Guarda una copia sin compresión.');
 const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();let n=0;const out=new Uint8Array(len);
 try{for(;;){const {value,done}=await reader.read();if(done)break;if(n+value.length>len)fail('TIFF Deflate supera tamaño esperado.');out.set(value,n);n+=value.length}}finally{reader.cancel().catch(()=>{})}
 if(n!==len)fail('TIFF Deflate truncado.');return out;
}
function packbits(data,len){const out=new Uint8Array(len);let p=0,o=0;while(p<data.length&&o<len){let k=(data[p++]<<24)>>24;if(k>=0){let n=k+1;if(p+n>data.length||o+n>len)fail('TIFF PackBits inválido.');out.set(data.subarray(p,p+n),o);p+=n;o+=n}else if(k!==-128){let n=1-k;if(p>=data.length||o+n>len)fail('TIFF PackBits inválido.');out.fill(data[p++],o,o+n);o+=n}}if(o!==len)fail('TIFF PackBits truncado.');return out}
// Read only the requested range. Safari can reject reading a large composite
// Blob in one operation; FileReader is a fallback for an individual slice.
// All bytes remain local. The ArrayBuffer path remains supported.
export async function readTIFFRange(source,offset,length){
 const size=source instanceof ArrayBuffer?source.byteLength:source?.size;
 if(!Number.isSafeInteger(offset)||!Number.isSafeInteger(length)||offset<0||length<0||!Number.isSafeInteger(size)||offset+length>size)fail('TIFF truncado o inválido.');
 if(source instanceof ArrayBuffer)return new Uint8Array(source,offset,length);
 if(!length)return new Uint8Array(0);
 const part=source.slice(offset,offset+length);
 let buffer;
 try{buffer=await part.arrayBuffer();}
 catch(e){
  if(typeof FileReader==='undefined')throw e;
  buffer=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||e);reader.onabort=()=>reject(Error('Lectura TIFF cancelada.'));reader.readAsArrayBuffer(part);});
 }
 if(!(buffer instanceof ArrayBuffer)||buffer.byteLength!==length)fail('Lectura TIFF incompleta.');
 return new Uint8Array(buffer);
}
export async function decodeTIFF(source,onProgress,signal){
 const check=()=>{if(signal?.aborted)throw new DOMException("Lectura TIFF cancelada","AbortError")};check();
 const size=source instanceof ArrayBuffer?source.byteLength:source?.size;
 if(!Number.isSafeInteger(size)||size<8)fail('TIFF truncado.');
 const guard=(o,n)=>{if(!Number.isSafeInteger(o)||!Number.isSafeInteger(n)||o<0||n<0||o+n>size)fail('TIFF truncado o inválido.')};
 const read=async(o,n)=>{check();const bytes=await readTIFFRange(source,o,n);check();return bytes;},view=bytes=>new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const head=view(await read(0,8)),mark=head.getUint16(0),le=mark===0x4949;if(!le&&mark!==0x4d4d)fail('Cabecera TIFF inválida.');
 if(head.getUint16(2,le)!==42)fail('BigTIFF u otro formato TIFF no compatible. Usa TIFF clásico RGB de 16 bits.');
 const ifd=head.getUint32(4,le),n=view(await read(ifd,2)).getUint16(0,le),tags=new Map(),types={1:1,2:1,3:2,4:4,7:1};if(n>4096)fail('Directorio TIFF inválido.');
 const directory=await read(ifd+2,n*12+4),d=view(directory);
 const wanted=new Set([256,257,258,259,262,266,273,274,277,278,279,284,317,338,339,34675]);
 for(let i=0;i<n;i++){const o=i*12,tag=d.getUint16(o,le),t=d.getUint16(o+2,le),count=d.getUint32(o+4,le),bytes=types[t]*count;if(!types[t]||!wanted.has(tag))continue;const at=bytes<=4?ifd+2+o+8:d.getUint32(o+8,le);guard(at,bytes);
  if(count>1e6&&tag!==34675)fail('Etiqueta TIFF excesiva.');
  if(tag===34675&&bytes>16*1024*1024)fail('Perfil ICC demasiado grande.');
  const raw=bytes<=4?directory.subarray(o+8,o+8+bytes):await read(at,bytes);tags.set(tag,{t,count,raw});}
 const arr=k=>{const t=tags.get(k);if(!t)return [];const v=view(t.raw);return Array.from({length:t.count},(_,i)=>t.t===3?v.getUint16(2*i,le):t.t===4?v.getUint32(4*i,le):v.getUint8(i))},val=(k,def)=>arr(k)[0]??def;
 let w=val(256,0),h=val(257,0),bits=arr(258),compression=val(259,1),photo=val(262,2),spp=val(277,photo===2?3:1),planar=val(284,1),predictor=val(317,1),orientation=val(274,1),extra=arr(338),rows=val(278,h),offsets=arr(273),counts=arr(279);
 if(!w||!h||w*h>TIFF_LIMIT||w>65535||h>65535)fail('TIFF supera el límite seguro de 45 MP. No se reducirá su resolución.');
 if(!bits.length)bits=[1];const b=bits[0],gray=photo===0||photo===1,channels=gray?1:3;
 if(![8,16].includes(b)||bits.some(x=>x!==b)||(!gray&&photo!==2)||!(spp===channels||spp===channels+1)||planar!==1||!arr(339).every(x=>x===1))fail('TIFF no compatible: usa RGB o gris entero de 8/16 bits, canales intercalados.');
 if(![1,2,3,4,5,6,7,8].includes(orientation))fail('Orientación TIFF inválida.');
 if(spp===channels+1&&![1,2].includes(extra[0]))fail('Canal extra TIFF sin tipo alfa reconocido.');
 if(![1,5,8,32946,32773].includes(compression)||![1,2].includes(predictor)||val(266,1)!==1||!offsets.length||rows<1)fail('TIFF no compatible: usa bandas, sin compresión, LZW, Deflate o PackBits; no mosaicos ni JPEG.');
 if(counts.length!==offsets.length||offsets.length!==Math.ceil(h/rows))fail('Bandas TIFF inválidas.');
 const profile=tags.get(34675)?.raw||null,cms=iccTransform(profile,gray);
 const W=orientation>=5?h:w,H=orientation>=5?w:h,out=new Uint16Array(W*H*4),max=b===16?65535:255,mult=65535/max,bytesPer=b/8;
 const decodeRows=(raw,y0,rn)=>{
  const v=view(raw),sm=new Uint32Array(spp),prev=new Uint32Array(spp);let j=0;
  for(let y=y0;y<y0+rn;y++){prev.fill(0);for(let x=0;x<w;x++){
   for(let c=0;c<spp;c++){let a=b===16?v.getUint16(j,le):v.getUint8(j);j+=bytesPer;if(predictor===2){a=(a+prev[c])&max;prev[c]=a;}sm[c]=a*mult}
   let R=sm[0],G=gray?R:sm[1],B=gray?R:sm[2],A=spp===channels+1?sm[channels]:65535;
   if(photo===0)R=G=B=65535-R;
   if(extra[0]===1){if(A){R=Math.min(65535,Math.round(R*65535/A));G=Math.min(65535,Math.round(G*65535/A));B=Math.min(65535,Math.round(B*65535/A))}else R=G=B=0}
   if(cms.convert)[R,G,B]=cms.convert(R,G,B);
   let X=x,Y=y;switch(orientation){case 2:X=w-1-x;break;case 3:X=w-1-x;Y=h-1-y;break;case 4:Y=h-1-y;break;case 5:X=y;Y=x;break;case 6:X=h-1-y;Y=x;break;case 7:X=h-1-y;Y=w-1-x;break;case 8:X=y;Y=w-1-x;break}
   const o=(Y*W+X)*4;out[o]=R;out[o+1]=G;out[o+2]=B;out[o+3]=A;
  }}
 };
 const rowBytes=w*spp*bytesPer,readRows=Math.max(1,Math.floor(4*1024*1024/rowBytes));
 for(let s=0;s<offsets.length;s++){check();
  const y0=s*rows,rn=Math.min(rows,h-y0),expected=rowBytes*rn;guard(offsets[s],counts[s]);
  if(compression===1){
   if(counts[s]<expected)fail('Banda TIFF truncada.');
   for(let yy=0;yy<rn;yy+=readRows){check();const nn=Math.min(readRows,rn-yy),raw=await read(offsets[s]+yy*rowBytes,nn*rowBytes);decodeRows(raw,y0+yy,nn);onProgress?.(Math.round((y0+yy+nn)/h*100));}
  }else{
   const packed=await read(offsets[s],counts[s]),raw=compression===5?lzw(packed,expected):compression===32773?packbits(packed,expected):await inflate(packed,expected);
   if(raw.byteLength<expected)fail('Banda TIFF truncada.');decodeRows(raw,y0,rn);onProgress?.(Math.round((y0+rn)/h*100));
  }
  if(s%4===0)await new Promise(r=>setTimeout(r,0));
 }
 return {kind:'tiff16',width:W,height:H,data:out,bits:b,colorLabel:cms.label,close(){this.data=null}};
}
// Encode a header and accept RGBA16 strips sequentially. ICC sRGB is attached; no EXIF.
export function tiffWriter(w,h,rows=128,metadata={},profileICC=srgbICC,profileKey="srgb"){
 if(!Number.isSafeInteger(w*h)||w<1||h<1||w*h>TIFF_LIMIT)fail('TIFF supera el límite seguro de 45 MP.');
 rows=Math.max(1,Math.min(rows,h));const n=Math.ceil(h/rows),ifds=metadataIFDs(metadata,true,profileKey),N=14+ifds.main.length+(ifds.exif.length?1:0);
 let cursor=8+2+N*12+4;const alloc=k=>{let o=cursor;cursor+=k;cursor+=(cursor%2);return o};
 const bits=alloc(8),offsets=n===1?null:alloc(n*4),counts=n===1?null:alloc(n*4),icc=alloc(profileICC.length),layout=placeMetadata(ifds,alloc),header=new Uint8Array(cursor),d=new DataView(header.buffer);
 d.setUint16(0,0x4949,true);d.setUint16(2,42,true);d.setUint32(4,8,true);d.setUint16(8,N,true);
 const tags=[[256,4,1,w],[257,4,1,h],[258,3,4,bits],[259,3,1,1],[262,3,1,2],[273,4,n,n===1?cursor:offsets],[274,3,1,1],[277,3,1,4],[278,4,1,rows],[279,4,n,n===1?w*h*8:counts],[284,3,1,1],[338,3,1,2],[339,3,1,1],[34675,7,profileICC.length,icc]];
 const all=[...tags,...layout.main].sort((a,b)=>(a.tag??a[0])-(b.tag??b[0]));for(let i=0;i<N;i++){const o=10+i*12;if(!Array.isArray(all[i])){writeMetadataEntry(header,all[i],o);continue;}const [k,t,c,v]=all[i];d.setUint16(o,k,true);d.setUint16(o+2,t,true);d.setUint32(o+4,c,true);if(t===3&&c===1)d.setUint16(o+8,v,true);else d.setUint32(o+8,v,true)}
 writeExifSubIFD(header,layout);for(let i=0;i<4;i++)d.setUint16(bits+i*2,16,true);header.set(profileICC,icc);let at=cursor;for(let i=0;i<n;i++){const len=w*Math.min(rows,h-i*rows)*8;if(n>1){d.setUint32(offsets+i*4,at,true);d.setUint32(counts+i*4,len,true)}at+=len}
 const parts=[header];let written=0;
 return {rows,append(data){const expected=w*Math.min(rows,h-written*rows)*4;if(!(data instanceof Uint16Array)||data.length!==expected||written>=n)fail('Banda TIFF de salida inválida.');const bytes=new Uint8Array(data.length*2),view=new DataView(bytes.buffer);for(let i=0;i<data.length;i++)view.setUint16(i*2,data[i],true);parts.push(bytes);written++},finish(){if(written!==n)fail('TIFF incompleto.');const blob=new Blob(parts,{type:'image/tiff'});parts.length=0;return blob}};
}
export function downsample16(image,rect,max=1200){
 const [sx,sy,sw,sh]=rect||[0,0,image.width,image.height],scale=Math.min(1,max/Math.max(sw,sh)),w=Math.max(1,Math.round(sw*scale)),h=Math.max(1,Math.round(sh*scale)),data=new Uint16Array(w*h*4);
 // Bilinear at sample centres; preserve 16-bit components until display.
 for(let y=0;y<h;y++){const fy=Math.min(sh-1,Math.max(0,(y+.5)*sh/h-.5)),y0=Math.floor(fy),y1=Math.min(sh-1,y0+1),dy=fy-y0;
 for(let x=0;x<w;x++){const fx=Math.min(sw-1,Math.max(0,(x+.5)*sw/w-.5)),x0=Math.floor(fx),x1=Math.min(sw-1,x0+1),dx=fx-x0;
 const i=((sy+y0)*image.width+sx+x0)*4,j=((sy+y0)*image.width+sx+x1)*4,k=((sy+y1)*image.width+sx+x0)*4,l=((sy+y1)*image.width+sx+x1)*4,o=(y*w+x)*4;
 for(let c=0;c<4;c++)data[o+c]=Math.round((image.data[i+c]*(1-dx)+image.data[j+c]*dx)*(1-dy)+(image.data[k+c]*(1-dx)+image.data[l+c]*dx)*dy);
 }}return {kind:'tiff16',width:w,height:h,data,bits:image.bits,colorLabel:image.colorLabel};
}
export function to8(data){return Uint8ClampedArray.from(data,x=>x/257)}
