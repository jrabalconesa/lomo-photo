import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {filter16Band,marginFor} from '../src/engine/precise.js';
const presets=JSON.parse(fs.readFileSync('src/presets.json')),baseline=JSON.parse(fs.readFileSync('tests/v31-rgba16-band-baseline.json')),hash=createHash('sha256');let cases=0;
for(const [w,h] of [[37,29],[173,131],[301,267]])for(const preset of presets)for(const i of [0,25,75,100]){
 const p={...preset,i};const data=Uint16Array.from({length:w*h*4},(_,j)=>(Math.imul(j+1,17431)^Math.imul(j+17,9137))&65535);
 const y=Math.floor(h/3),n=Math.max(1,Math.floor(h/4)),m=marginFor(w,h,p),s=Math.max(0,y-m),e=Math.min(h,y+n+m);
 const a=filter16Band(data.subarray(s*w*4,e*w*4),w,h,p,y,n,s);hash.update(Buffer.from(a.buffer));cases++;
}
assert.equal(cases,baseline.cases);assert.equal(hash.digest('hex'),baseline.sha256);console.log('PASS 360 RGBA16 bandas: identidad byte por byte con rc.2 (SHA-256)');
