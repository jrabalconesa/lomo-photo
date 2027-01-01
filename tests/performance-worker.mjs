import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import assert from 'node:assert/strict';import {Worker} from 'node:worker_threads';
import * as io from '../src/engine/io.js';import {histogram} from '../src/engine/tonal.js';import {geometryHistogramCollector} from '../src/engine/stream-histogram.js';
const p=JSON.parse(fs.readFileSync('src/presets.json')).find(p=>p.name==='Cine Night'),w=301,h=267,src=Uint16Array.from({length:w*h*4},(_,i)=>(i*567+Math.floor(i/11)*457)%65536),orig=src.slice(),source={width:w,height:h,data:src},recipe={...p,i:75,geometry:{...io.geometry.defaultGeometry(),format:'4:3',angle:8.7,zoom:1.13}};
const base=io.geometry.transformGeometry(io.filter16(src,w,h,recipe),w,h,recipe.geometry);
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lomo-worker-test-'));
fs.cpSync('src/engine',dir,{recursive:true});fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');fs.writeFileSync(path.join(dir,'classic-worker.js'),fs.readFileSync('src/engine.js','utf8')+'\nexport {render8Bands,histogram8Bands,filterClassicBand};');
fs.writeFileSync(path.join(dir,'entry.mjs'),"import {parentPort} from 'node:worker_threads';globalThis.self={postMessage:(m,t)=>parentPort.postMessage(m,t)};parentPort.on('message',data=>self.onmessage?.({data}));await import('./performance-worker.js');");
let seq=0;
function job(spec,input=src,write=()=>{}){
 return new Promise((resolve,reject)=>{
  const t=new Worker(path.join(dir,'entry.mjs')),jobId=++seq,timer=setTimeout(()=>{t.terminate();reject(Error('timeout'))},30000);
  const end=(error,result)=>{clearTimeout(timer);t.terminate();error?reject(error):resolve(result)};
  t.on('error',e=>end(e));t.on('message',async m=>{
   try{
    if(m.type==='ready'){assert.equal(m.protocol,1);t.postMessage({type:'start',jobId,job:spec});return}
    assert.equal(m.jobId,jobId);
    if(m.type==='read'){const band=input.slice(m.y*spec.width*4,(m.y+m.n)*spec.width*4);t.postMessage({type:'response',jobId,id:m.id,band},[band.buffer]);assert.equal(band.byteLength,0)}
    if(m.type==='write'){write(m.band,m.y,m.n,m.w);t.postMessage({type:'response',jobId,id:m.id})}
    if(m.type==='done')end(null,m.result);if(m.type==='error')end(Error(m.error))
   }catch(e){end(e)}
  });
 });
}
try{
 const expectedFull=await io.encode16(source,{...p,i:75},'tiff16');
 const export16=await job({kind:'export',width:w,height:h,params:{...p,i:75},depth:16,format:'tiff16'});
 assert.deepEqual(new Uint8Array(await export16.blob.arrayBuffer()),new Uint8Array(await expectedFull.arrayBuffer()));
 const cropped=await job({kind:'export',width:w,height:h,params:recipe,depth:16,format:'tiff16'});
 const read=await io.decodeTIFF(cropped.blob),collector=io.geometry.geometryCollector(io.geometry.planGeometry(w,h,recipe.geometry),Uint16Array);
 await io.render16Bands(source,recipe,collector.write);assert.deepEqual(read.data,collector.finish());
 const hs=await job({kind:'histogram',width:w,height:h,params:recipe,depth:16});
 assert.deepEqual(hs.edited,histogram(read.data));assert.deepEqual(hs.original,histogram(io.geometry.transformGeometry(src,w,h,recipe.geometry).data));assert.equal(hs.geometryOutputBufferBytes,0);
 const src8=io.to8(src),classic=await import(path.join(dir,'classic-worker.js'));let expected8=new Uint8ClampedArray(src8.length),result8=new Uint8ClampedArray(src8.length);
 await classic.render8Bands({width:w,height:h,data:src8},{...p,i:75},io,(band,y)=>expected8.set(band,y*w*4));
 await job({kind:'export',width:w,height:h,params:{...p,i:75},depth:8,format:'png'},src8,(band,y)=>result8.set(band,y*w*4));
 assert.deepEqual(result8,expected8);
 const diag=await job({kind:'diagnostic',width:320,height:240,presets:JSON.parse(fs.readFileSync('src/presets.json')),suite:'geometry',extended:false});assert.ok(diag.tests.every(t=>t.ok));
 assert.deepEqual(src,orig);
 console.log('PASS transporte Worker real: bandas transferibles, TIFF16 exacto, recorte, histograma sin búfer, PNG8 canónico, diagnóstico y original intacto');
 // Exact checkpoint reuse when only a post layer is changed; geometry does not invalidate.
 let hits=0;const m=new Map(),cache={get(k){const a=m.get(k);if(a)hits++;return a},set(k,v){m.set(k,v)}};
 const pre=io.layers.createLayer('exposure','pre');pre.stage='pre';pre.params.ev=.4;
 const post=io.layers.createLayer('exposure','post');post.params.ev=.6;
 const advanced={...p,i:75,layers:[pre,post]};const a=io.filter16PreviewCached(src,w,h,advanced,cache,'test-original');
 assert.deepEqual(a,io.filter16(src,w,h,advanced));const changed={...advanced,layers:[pre,{...post,params:{ev:1}}]};
 const b=io.filter16PreviewCached(src,w,h,changed,cache,'test-original');assert.deepEqual(b,io.filter16(src,w,h,changed));assert.ok(hits>0);
 console.log('PASS caché incremental: paridad exacta 16 bits, reutilización de prefijo tras cambiar capa');
 // Streaming accumulator honors the typed array rounding and alpha in all geometry modes.
 for(const Type of [Uint8ClampedArray,Uint16Array])for(const quarter of [0,1,2,3])for(const angle of [0,13.4]){
  const a=Type===Uint16Array?src:src8,g={...io.geometry.defaultGeometry(),quarter,angle,format:'1:1',flipX:true},plan=io.geometry.planGeometry(w,h,g);
  const c=geometryHistogramCollector(plan,Type);for(let y=0;y<h;y+=37){let n=Math.min(37,h-y);c.write(a.subarray(y*w*4,(y+n)*w*4),y,n)}assert.deepEqual(c.finish(),histogram(io.geometry.transformGeometry(a,w,h,g).data));
 }
 console.log('PASS histograma geométrico streaming 16 casos: alfa, giro, volteo y bins idénticos');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
