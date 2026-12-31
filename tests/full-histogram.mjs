import assert from 'node:assert/strict';import fs from 'node:fs';import {fullHistogram,clippingOverlay} from '../src/engine/full-histogram.js';import {filter16} from '../src/engine/io.js';import {histogram,sampledLevels} from '../src/engine/tonal.js';import {syntheticBand} from '../src/engine/diagnostic.js';
const w=257,h=281,p={...JSON.parse(fs.readFileSync('src/presets.json'))[22],i:75},data=syntheticBand(w,0,h);
const got=await fullHistogram({width:w,height:h,data},p);assert.deepEqual(got.original,histogram(data));assert.deepEqual(got.edited,histogram(filter16(data,w,h,p)));
const stream=await fullHistogram({width:w,height:h,readBand:(y,n)=>syntheticBand(w,y,n)},p);assert.deepEqual(stream,got);
const abort=new AbortController();abort.abort();await assert.rejects(fullHistogram({width:w,height:h,data},p,null,abort.signal),{name:'AbortError'});
const o=clippingOverlay(Uint8ClampedArray.from([0,5,220,255,255,100,150,255,0,255,100,255,20,30,40,255,0,255,100,0]));assert.deepEqual([...o.slice(0,4)],[37,108,255,155]);assert.deepEqual([...o.slice(4,8)],[255,32,35,155]);assert.deepEqual([...o.slice(8,12)],[255,32,255,155]);assert.equal(o[15],0);assert.equal(o[19],0);
assert.equal(sampledLevels({},'r',[30,50,80],'black').r.black,30);assert.equal(sampledLevels({},'rgb',[190,200,210],'white').b.white,210);assert.ok(sampledLevels({},'lum',[80,80,80],'gray').lum.gamma>1);
console.log('PASS histograma completo por bandas, cancelación, clipping y cuentagotas');
