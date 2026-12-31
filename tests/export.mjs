import fs from 'node:fs';import assert from 'node:assert/strict';import {encode16,decodeTIFF,readPhotoMetadata,selectMetadata} from '../src/engine/io.js';
import {outputTransform} from '../src/engine/output-color.js';
const p={...JSON.parse(fs.readFileSync('src/presets.json'))[4],i:0},w=32,h=17,data=Uint16Array.from({length:w*h*4},(_,i)=>(i*321+Math.floor(i/11)*457)%65536);
const meta=selectMetadata({make:'Test camera',model:'Synthetic',captured:'2026:12:31 12:00:00',creator:'Test',gps:'private',serial:'private'},{camera:true,date:true,description:true});
assert(!('gps' in meta));assert(!('serial' in meta));assert.deepEqual(selectMetadata(meta,{}),{});
for(const profile of ['srgb','p3','rgb1998']){
 const blob=await encode16({width:w,height:h,data},p,'tiff16',null,null,{profile,metadata:meta});
 const decoded=await decodeTIFF(blob);assert.equal(decoded.bits,16);assert.equal(decoded.width,w);for(let i=3;i<data.length;i+=4)assert.equal(decoded.data[i],data[i]);
 if(profile==='srgb')assert.deepEqual(decoded.data,data);else assert.notDeepEqual(outputTransform(profile).convert(data.slice()),data);
 const got=await readPhotoMetadata(blob);assert.equal(got.make,meta.make);assert.equal(got.creator,'Test');assert(!('gps' in got));
 const png=await encode16({width:w,height:h,data},p,'png16',null,null,{profile,metadata:meta});assert.ok(Buffer.from(await png.arrayBuffer()).includes(Buffer.from('<dc:creator><rdf:Seq><rdf:li>Test</rdf:li>')));
}
console.log('PASS perfiles sRGB/P3/RGB1998, metadatos TIFF/PNG, ausencia de GPS/serie y alfa');
