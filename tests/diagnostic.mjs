import fs from 'node:fs';import assert from 'node:assert/strict';import {diagnostic} from '../src/engine/diagnostic.js';
const p=JSON.parse(fs.readFileSync('src/presets.json'));
const result=await diagnostic(p,320,240);assert.equal(result.tests.length,3);assert.ok(result.tests.every(t=>t.ok));console.log('PASS diagnóstico sintético rápido, TIFF16 y 30 recetas');

const extended=await diagnostic(p,320,240,null,null,true);assert.equal(extended.tests.length,5);assert.ok(extended.tests.every(t=>t.ok));console.log('PASS diagnóstico ampliado con TIFF16 editado y franjas independientes');
