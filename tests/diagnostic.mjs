import fs from 'node:fs';import assert from 'node:assert/strict';import {diagnostic} from '../src/engine/diagnostic.js';
const p=JSON.parse(fs.readFileSync('src/presets.json'));
const result=await diagnostic(p,320,240);assert.equal(result.tests.length,3);assert.ok(result.tests.every(t=>t.ok));console.log('PASS diagnóstico sintético rápido, TIFF16 y 30 recetas');

const extended=await diagnostic(p,320,240,null,null,true);assert.equal(extended.tests.length,5);assert.ok(extended.tests.every(t=>t.ok));console.log('PASS diagnóstico ampliado con TIFF16 editado y franjas independientes');
const {geometryDiagnostic}=await import('../src/engine/geometry-diagnostic.js');
const geo=await geometryDiagnostic(p,320,240,null,null,{large:true});assert.equal(geo.tests.length,7);assert.ok(geo.tests.every(t=>t.ok),JSON.stringify(geo));assert.equal(geo.tests.at(-1).samples,320*240*4);
const cancel=new AbortController();cancel.abort();await assert.rejects(geometryDiagnostic(p,320,240,null,cancel.signal,{large:true}),{name:'AbortError'});
console.log('PASS diagnóstico geométrico: 16 giros/volteos, 13 formatos y límites, oráculo, bandas, TIFF16 y PNG16 reabiertos, ICC y cancelación');
