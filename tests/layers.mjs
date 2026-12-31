import fs from 'node:fs';import assert from 'node:assert/strict';
import {layers,filter16,filter16Band,marginFor,encode16,decodeTIFF,advancedActive} from '../src/engine/io.js';
const w=143,h=111,data=Uint16Array.from({length:w*h*4},(_,i)=>(i*321+Math.floor(i/11)*457)%65536),p={...JSON.parse(fs.readFileSync('src/presets.json'))[4],i:75},base=filter16(data,w,h,p);
const keys=Object.keys(layers.adjustmentTypes);
for(const type of keys){
 const layer=layers.createLayer(type,type);if(type==='exposure')layer.params.ev=1;else if('amount' in layer.params)layer.params.amount=35;else if(type==='temperature')layer.params.temp=40;else if(type==='mixer')layer.params.rg=30;else if(type==='balance')layer.params.mid=40;else if(type==='toning')layer.params.warm=40;
 const active={...p,layers:[layer]},full=filter16(data,w,h,active),m=marginFor(w,h,active);
 assert.notDeepEqual(full,base,type);for(let i=3;i<data.length;i+=4)assert.equal(full[i],data[i+3-3]);
 for(let y=0;y<h;y+=23){const n=Math.min(23,h-y),s=Math.max(0,y-m),e=Math.min(h,y+n+m);assert.deepEqual(filter16Band(data.subarray(s*w*4,e*w*4),w,h,active,y,n,s),full.slice(y*w*4,(y+n)*w*4),type)}
 layer.opacity=0;assert.deepEqual(filter16(data,w,h,{...p,layers:[layer]}),base,type+' neutral');
}
const lomo=layers.defaultLomo();lomo.enabled=false;assert.deepEqual(filter16(data,w,h,{...p,lomo}),data);
for(const mode of Object.keys(layers.blendNames)){const l=layers.defaultLomo();l.mode=mode;l.opacity=42;l.mask=layers.defaultMask('radial');assert.notDeepEqual(filter16(data,w,h,{...p,lomo:l}),base)}
for(const type of Object.keys(layers.maskNames).filter(x=>x!=='none')){const node=layers.createLayer('exposure','a');node.params.ev=1;node.stage='pre';node.mask=layers.defaultMask(type);if(type==='brush')node.mask.strokes=[{x:.5,y:.5,r:.2,hardness:.5,flow:1,erase:false}];node.mode='softlight';const active={...p,layers:[node]},full=filter16(data,w,h,active),m=marginFor(w,h,active);for(let y=0;y<h;y+=19){const n=Math.min(19,h-y),s=Math.max(0,y-m),e=Math.min(h,y+n+m);assert.deepEqual(filter16Band(data.subarray(s*w*4,e*w*4),w,h,active,y,n,s),full.slice(y*w*4,(y+n)*w*4),type)}}
let l1=layers.createLayer('denoise','a'),l2=layers.createLayer('sharpness','b');l1.stage='pre';l2.stage='post';const cfg={...p,layers:[l1,l2]},expected=filter16(data,w,h,cfg);assert.deepEqual((await decodeTIFF(await encode16({width:w,height:h,data},cfg,'tiff16'))).data,expected);
const node=layers.createLayer('exposure','combined');node.params.ev=1;node.mask=layers.defaultMask('radial');node.mask.combine={op:'intersect',mask:layers.defaultMask('linear')};const combined=filter16(data,w,h,{...p,layers:[node]});delete node.mask.combine;assert.notDeepEqual(combined,filter16(data,w,h,{...p,layers:[node]}));
console.log('PASS '+keys.length+' tipos de capas, 10 fusiones, 5 máscaras, alfa, neutralidad, continuidad de bandas y TIFF16');
