import assert from 'node:assert/strict';
import {defaultGeometry,geometryActive,planGeometry,transformGeometry,geometryCollector,pointInSource,ratios} from '../src/engine/geometry.js';
import {encodeRendered16,decodeTIFF} from '../src/engine/io.js';
const w=57,h=39,src=Uint16Array.from({length:w*h*4},(_,i)=>i%4===3?65535:(i*173)%65536),d=defaultGeometry();
assert.equal(geometryActive(d),false);
assert.equal(transformGeometry(src,w,h,d).data,src);
for(const format of Object.keys(ratios))for(const orientation of ['original','landscape','portrait'])for(const quarter of [0,1,2,3])for(const angle of [0,-17.2,45]){
 const g={...d,format,orientation,quarter,angle,flipX:true,flipY:quarter%2===0,zoom:1.2,x:.1,y:.9,customW:4,customH:5};
 const p=planGeometry(w,h,g);assert.ok(p.width>0&&p.height>0);
 for(const x of [0,p.width-1])for(const y of [0,p.height-1]){const [sx,sy]=pointInSource(p,x,y);assert.ok(sx>=-.501&&sx<=w-.499&&sy>=-.501&&sy<=h-.499,[format,orientation,quarter,angle,sx,sy])}
 const out=transformGeometry(src,w,h,g),collector=geometryCollector(p,Uint16Array);
 for(let y=0;y<h;y+=7){const n=Math.min(7,h-y);collector.write(src.subarray(y*w*4,(y+n)*w*4),y,n)}assert.deepEqual(collector.finish(),out.data);
 assert.ok(out.data.every((v,i)=>i%4!==3||v===65535));
}
const turn=transformGeometry(src,w,h,{...d,quarter:1});assert.equal(turn.width,h);assert.equal(turn.height,w);
for(let y=0;y<w;y++)for(let x=0;x<h;x++)assert.deepEqual(turn.data.slice((y*h+x)*4,(y*h+x)*4+4),src.slice(((h-1-x)*w+y)*4,((h-1-x)*w+y)*4+4));
const cropped=transformGeometry(src,w,h,{...d,format:'1:1',angle:8.5});const blob=await encodeRendered16(cropped.data,cropped.width,cropped.height,'tiff16');const decoded=await decodeTIFF(blob);assert.deepEqual(decoded.data,cropped.data);
console.log('PASS geometry: ratios/orientations, 540 cases, bounds, band equivalence, exact 90°, TIFF16 round-trip');
const flip=transformGeometry(src,w,h,{...d,quarter:1,flipX:true});
assert.deepEqual(flip.data.slice(0,4),src.slice(0,4)); // rotation followed by screen-horizontal mirror
const precise=transformGeometry(src,w,h,{...d,format:'custom',unit:'pixels',customW:23,customH:17});
assert.equal(precise.width,23);assert.equal(precise.height,17);
const png=await encodeRendered16(cropped.data,cropped.width,cropped.height,'png16');assert.ok(png.size>100);
const {validateState}=await import('../src/engine/project.js');const fs=await import('node:fs');const presets=JSON.parse(fs.readFileSync(new URL('../src/presets.json',import.meta.url)));const base={...presets[0],i:75},g={...d,format:'4:5',angle:3.4,zoom:1.2};
assert.deepEqual(validateState({preset:base,params:{...base,geometry:g}},presets,[]).params.geometry,g);
assert.throws(()=>validateState({preset:base,params:{...base,geometry:{zoom:99}}},presets,[]));
console.log('PASS geometry: pixel dimensions, screen-relative flip, PNG16, project round-trip and invalid state');
