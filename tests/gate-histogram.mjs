import fs from 'node:fs';import assert from 'node:assert/strict';import * as io from '../src/engine/io.js';
const {OperationGate,histogram8Bands,filterPixels}=new Function(fs.readFileSync('src/engine.js','utf8')+';return {OperationGate,histogram8Bands,filterPixels}')();
const gate=new OperationGate(),first=gate.acquire('export');assert(first);assert.equal(gate.acquire('other'),null);assert.equal(gate.release({label:'export'}),false);assert.equal(gate.active,first);assert.equal(gate.release(first),true);assert(gate.acquire('diagnostic'));
const p={...JSON.parse(fs.readFileSync('src/presets.json'))[22],i:75},width=137,height=305,data=Uint8ClampedArray.from({length:width*height*4},(_,i)=>(i*31+Math.floor(i/7)*53)%256);
const r=await histogram8Bands({width,height,data},p,io);assert.deepEqual(r.original,io.tonal.histogram(data));assert.deepEqual(r.edited,io.tonal.histogram(filterPixels(data,width,height,p)));
const hi=Uint16Array.from(data,x=>x*257),q=await histogram8Bands({width,height,data:hi},p,io,null,null,true);assert.deepEqual(q.original,io.tonal.histogram(hi));assert.deepEqual(q.edited,io.tonal.histogram(io.to8(io.filter16(hi,width,height,p))));
console.log('PASS exclusión mutua, histograma de exportación clásica y TIFF a 8 bits exactos');
