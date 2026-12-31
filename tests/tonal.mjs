import fs from 'node:fs';import assert from 'node:assert/strict';
import {tonal,applyTonal,filter16,filter16Band,marginFor,encode16,decodeTIFF} from '../src/engine/io.js';
const w=257,h=63,data=Uint16Array.from({length:w*h*4},(_,i)=>(i*321+Math.floor(i/11)*457)%65536),p={...JSON.parse(fs.readFileSync('src/presets.json'))[4],i:75};
const base=tonal.defaultTonal();assert.equal(applyTonal(data,base,'post'),data);
assert.deepEqual(filter16(data,w,h,p),filter16(data,w,h,{...p,tonal:base}));
const layers=tonal.defaultTonal();layers[0].channels.rgb={black:10,white:240,gamma:1.5,outBlack:0,outWhite:255};layers[0].stage='pre';layers[1].channels.r=[[0,0],[128,200],[255,255]];
const changed=filter16(data,w,h,{...p,tonal:layers});assert.notDeepEqual(changed,filter16(data,w,h,p));for(let i=3;i<data.length;i+=4)assert.equal(changed[i],data[i]);
const m=marginFor(w,h,p);for(let y=0;y<h;y+=17){const n=Math.min(17,h-y),s=Math.max(0,y-m),e=Math.min(h,y+n+m);assert.deepEqual(filter16Band(data.subarray(s*w*4,e*w*4),w,h,{...p,tonal:layers},y,n,s),changed.slice(y*w*4,(y+n)*w*4))}
const tiff=await encode16({width:w,height:h,data},{...p,tonal:layers},'tiff16');assert.deepEqual((await decodeTIFF(tiff)).data,changed);
const hist=tonal.histogram(data);assert.equal(hist.n,Array.from(data).filter((v,i)=>i%4===3&&v>0).length);assert.equal(hist.bins.r.reduce((a,b)=>a+b),hist.n);
assert.equal(tonal.curveFunction([[0,255],[255,0]])(0),1);assert.equal(tonal.curveFunction([[0,255],[255,0]])(1),0);
console.log('PASS histograma, neutralidad, pre/post, alfa, bandas y TIFF16 de niveles/curvas');
