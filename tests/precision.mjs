import fs from 'node:fs';import assert from 'node:assert/strict';import zlib from 'node:zlib';
import {filter16,filter16Band,marginFor,encode16,decodeTIFF} from '../src/engine/io.js';
const presets=JSON.parse(fs.readFileSync('src/presets.json'));
const w=257,h=155,data=Uint16Array.from({length:w*h*4},(_,i)=>(i*567+Math.floor(i/11)*457)%65536);
let max=0;
for(const p of presets){
 const full=filter16(data,w,h,{...p,i:75}),m=marginFor(w,h,p);
 assert.deepEqual(filter16(data,w,h,{...p,i:0}),data);
 assert.deepEqual(filter16(data,w,h,{...p,i:75}),full);
 for(let y=0;y<h;y+=37){
  const n=Math.min(37,h-y),s=Math.max(0,y-m),e=Math.min(h,y+n+m);
  const band=filter16Band(data.subarray(s*w*4,e*w*4),w,h,{...p,i:75},y,n,s);
  for(let i=0;i<band.length;i++){max=Math.max(max,Math.abs(band[i]-full[y*w*4+i]));if(i%4===3)assert.equal(band[i],data[y*w*4+i]);}
 }
 assert(full.some((v,i)=>i%4!==3&&v%257!==0));
}
assert(max<=1,'Band difference '+max);
const p={...presets[4],i:75},expected=filter16(data,w,h,p);
const ti=await encode16({width:w,height:h,data},p,'tiff16');
const d=await decodeTIFF(ti);assert.equal(d.width,w);assert.equal(d.height,h);assert.equal(d.bits,16);assert.deepEqual(d.data,expected);
const png=await encode16({width:w,height:h,data},p,'png16'),bytes=Buffer.from(await png.arrayBuffer());let at=8,parts=[],icc=false;
while(at<bytes.length){const n=bytes.readUInt32BE(at),type=bytes.toString('ascii',at+4,at+8),b=bytes.subarray(at+8,at+8+n);if(type==='IHDR'){assert.equal(b.readUInt32BE(0),w);assert.equal(b.readUInt32BE(4),h);assert.equal(b[8],16);assert.equal(b[9],6)}if(type==='iCCP')icc=true;if(type==='IDAT')parts.push(b);at+=12+n;}
assert(icc);const raw=zlib.inflateSync(Buffer.concat(parts));for(let y=0;y<h;y++){const off=y*(w*8+1);assert.equal(raw[off],1);const row=Buffer.from(raw.subarray(off+1,off+1+w*8));for(let i=8;i<row.length;i++)row[i]=(row[i]+row[i-8])&255;for(let i=0;i<w*4;i++)assert.equal(row.readUInt16BE(i*2),expected[y*w*4+i])}
for(const f of fs.readdirSync('tests/fixtures')){const b=fs.readFileSync('tests/fixtures/'+f),img=await decodeTIFF(new Blob([b]));assert.equal(img.bits,16);assert(img.width*img.height>0)}
const ac=new AbortController();ac.abort();await assert.rejects(encode16({width:w,height:h,data},p,'tiff16',null,ac.signal),{name:'AbortError'});
console.log('PASS 30 recetas RGBA16, bandas max '+max+'/65535, alfa, identidad, TIFF16 y PNG16 exactos, 5 TIFF de entrada, cancelación');
