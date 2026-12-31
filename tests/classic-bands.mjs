import fs from 'node:fs';import assert from 'node:assert/strict';import * as io from '../src/engine/io.js';
const {filterPixels,render8Bands,filterClassicBand,classicMargin}=new Function(fs.readFileSync('src/engine.js','utf8')+';return {filterPixels,render8Bands,filterClassicBand,classicMargin}')();
const presets=JSON.parse(fs.readFileSync('src/presets.json'));
for(const [w,h] of [[137,175],[67,42],[120,1200]]) {
 const input=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*31+Math.floor(i/11)*457)%256),before=input.slice();
 // Includes nondivisible stripes, true image boundaries, grain, halos, mono, and nonlinear strength.
 for(const p of (w===120?[presets[22],presets[18],presets[26]]:presets))for(const i of [0,25,75,100]){
  const settings={...p,i},full=filterPixels(input,w,h,settings),m=classicMargin(w,h,settings),batch=new Uint8ClampedArray(input.length);
  for(let y=0;y<h;y+=31){const n=Math.min(31,h-y),s=Math.max(0,y-m),e=Math.min(h,y+n+m);batch.set(filterClassicBand(input.subarray(s*w*4,e*w*4),w,h,settings,y,n,s,io.applyTonal),y*w*4);}
  assert.deepEqual(batch,full,p.name+' '+i);assert.deepEqual(input,before);
 }
}
const w=257,h=155,data=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*71+Math.floor(i/7)*87)%256),p={...presets[22],i:75,tonal:[{id:'levels',type:'levels',enabled:true,opacity:65,stage:'pre',channels:{rgb:{black:22,white:230,gamma:1.6,outBlack:0,outWhite:255}}}]};
let result=new Uint8ClampedArray(data.length);
await render8Bands({width:w,height:h,readBand:(y,n)=>data.subarray(y*w*4,(y+n)*w*4)},p,io,(out,y)=>result.set(out,y*w*4),null,null,false,31);
assert.deepEqual(result,filterPixels(io.applyTonal(data,p.tonal,'pre'),w,h,p));
const l=io.layers.createLayer('exposure','a');l.params.ev=1;const adv={...p,layers:[l]};
await render8Bands({width:w,height:h,data},adv,io,(out,y)=>result.set(out,y*w*4),null,null,false,31);
assert.deepEqual(result,io.to8(io.filter16(Uint16Array.from(data,x=>x*257),w,h,adv)));
const ac=new AbortController();let writes=0;await assert.rejects(render8Bands({width:w,height:h,data},p,io,()=>{writes++;ac.abort()},null,ac.signal,false,31),{name:'AbortError'});assert.equal(writes,1);
console.log('PASS 252 casos clásicos RGBA8 por bandas, exactitud, tono, capas, alfa, original y cancelación');
