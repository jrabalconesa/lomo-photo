import fs from 'node:fs';import assert from 'node:assert/strict';import {createLayer,isolatedRecipe} from '../src/engine/layers.js';
const p={...JSON.parse(fs.readFileSync('src/presets.json'))[0],i:75,tonal:[{id:'levels'}],layers:[createLayer('exposure','a'),createLayer('exposure','b'),createLayer('exposure','c')]};
p.layers[0].group=p.layers[1].group='Grupo';p.layers[0].enabled=false;
const original=JSON.stringify(p),single=isolatedRecipe(p,'a'),group=isolatedRecipe(p,'a',true),lomo=isolatedRecipe(p,'lomo');
assert.equal(single.layers.length,1);assert.equal(single.layers[0].enabled,true);assert.equal(single.lomo.enabled,false);assert.equal(group.layers.length,2);assert.equal(group.layers[0].enabled,false);assert.equal(lomo.layers.length,0);assert.equal(lomo.lomo.enabled,true);assert.equal(single.tonal.length,0);assert.equal(JSON.stringify(p),original);assert.throws(()=>isolatedRecipe(p,'c',true));
console.log('PASS aislamiento capa/grupo/Lomo y original inmutable');
