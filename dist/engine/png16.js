import {pngChunk,embedMetadata} from './metadata.js';
import {TIFF_LIMIT} from './tiff.js';
const signature=Uint8Array.of(137,80,78,71,13,10,26,10);
export async function png16Writer(w,h,icc,metadata={},profile='srgb'){
 if(!Number.isSafeInteger(w*h)||w<1||h<1||w*h>TIFF_LIMIT)throw Error('PNG16 supera el límite seguro de 45 MP.');
 if(typeof CompressionStream==='undefined')throw Error('Este navegador no admite compresión PNG16. Usa TIFF de 16 bits.');
 const hdr=new Uint8Array(13),d=new DataView(hdr.buffer);d.setUint32(0,w);d.setUint32(4,h);hdr[8]=16;hdr[9]=6;
 const compressedICC=new Uint8Array(await new Response(new Blob([icc]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
 const title=new TextEncoder().encode('Lomo PRO ICC'),iccp=new Uint8Array(title.length+2+compressedICC.length);iccp.set(title);iccp.set(compressedICC,title.length+2);
 const parts=[signature,pngChunk('IHDR',hdr),pngChunk('iCCP',iccp)],cs=new CompressionStream('deflate'),writer=cs.writable.getWriter(),reader=cs.readable.getReader();let rows=0,readError=null,finished=false;
 const read=(async()=>{try{for(;;){const {value,done}=await reader.read();if(done)break;if(value.length)parts.push(pngChunk('IDAT',value));}}catch(e){readError=e;}finally{reader.releaseLock();}})();
 return {async append(data){if(finished||!(data instanceof Uint16Array)||data.length%(w*4))throw Error('Banda PNG16 incorrecta.');const n=data.length/(w*4);if(rows+n>h)throw Error('Exceso de filas PNG16.');const out=new Uint8Array(n*(1+w*8));for(let y=0;y<n;y++){let at=y*(1+w*8);out[at++]=1;for(let x=0;x<w*4;x++){const v=data[y*w*4+x],prev=x>=4?data[y*w*4+x-4]:0;out[at++]=((v>>>8)-(prev>>>8))&255;out[at++]=((v&255)-(prev&255))&255;}}await writer.write(out);if(readError)throw readError;rows+=n;},
 async finish(){if(rows!==h)throw Error('PNG16 incompleto.');await writer.close();await read;finished=true;writer.releaseLock();if(readError)throw readError;parts.push(pngChunk('IEND',new Uint8Array()));return embedMetadata(new Blob(parts,{type:'image/png'}),metadata,profile);},
 async abort(){if(finished)return;finished=true;try{await writer.abort();}catch{}await read;try{writer.releaseLock();}catch{}parts.length=0;}};
}
