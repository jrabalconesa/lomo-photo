import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const get=f=>fs.readFileSync(new URL('../'+f,import.meta.url));
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const presets=JSON.parse(get('src/presets.json'));
const filter=new Function(get('src/engine.js').toString()+';return filterPixels')();
const fixtures=[ [13,17], [32,21], [67,31] ];
const results={catalog:sha(get('src/presets.json')),engine:sha(get('src/engine.js')),renders:{}};
assert.deepEqual(presets.map(x=>x.id),Array.from({length:30},(_,i)=>i+1));
for(const [w,h] of fixtures){
 const input=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*31+Math.floor(i/7)*53)%256),before=sha(input);
 for(const p of presets)for(const i of [0,25,75,100]){
  const out=filter(input,w,h,{...p,i});assert.equal(out.length,input.length);
  assert.equal(sha(input),before);for(let n=3;n<out.length;n+=4)assert.equal(out[n],input[n]);
  if(i===0)assert.equal(sha(out),before);assert.equal(sha(out),sha(filter(input,w,h,{...p,i})));
  results.renders[w+'x'+h+'/'+p.name+'/'+i]=sha(out);
 }
}
const expected=JSON.parse(get('tests/v21-baseline.json'));
assert.equal(results.catalog,expected.catalog,'Catálogo oficial modificado');
assert.deepEqual(results.renders,expected.renders,'Resultado clásico V2.1 modificado');
console.log('PASS 30 recetas, 360 renders V2.1, original, alfa, identidad y determinismo');
