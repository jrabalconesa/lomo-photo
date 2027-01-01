import assert from 'node:assert/strict';
import {defaultGeometry,planGeometry,geometryCollector} from '../src/engine/geometry.js';
for(const [w,h] of [[4000,3000],[6000,4000]]){
 const p=planGeometry(w,h,{...defaultGeometry(),quarter:1}),writer=geometryCollector(p,Uint16Array);
 for(let y=0;y<h;y+=128){const n=Math.min(128,h-y),band=new Uint16Array(n*w*4);for(let j=0;j<n;j++)for(let x=0;x<w;x++){let k=(j*w+x)*4;band[k]=x;band[k+1]=y+j;band[k+2]=(x*7+(y+j)*11)%65536;band[k+3]=65535}writer.write(band,y,n)}
 const out=writer.finish();assert.equal(out.length,w*h*4);
 for(const [x,y] of [[0,0],[h-1,w-1],[Math.floor(h/2),Math.floor(w/2)],[1,128],[h-2,127]]){const k=(y*h+x)*4;assert.deepEqual([...out.subarray(k,k+4)],[y,h-1-x,(y*7+(h-1-x)*11)%65536,65535])}
 console.log('PASS geometry synthetic 16-bit '+w+' × '+h+'; original coordinates and exact 90° samples');
}
