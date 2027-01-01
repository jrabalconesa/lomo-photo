import {normalizeGeometry} from './geometry.js';
import {adjustmentTypes,normalizedParams} from './adjustment-layers.js';
import {defaultMask,maskNames,blendNames,combineNames} from './composite.js';
import {defaultTonal,channels,normalizeLevels,normalizeCurve} from './tonal.js';
const magic='LOMOPRO1',limit=8*1024*1024,encoder=new TextEncoder(),decoder=new TextDecoder();
const copy=x=>JSON.parse(JSON.stringify(x));
const finite=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const safe=(x,n=80)=>typeof x==='string'?x.slice(0,n):'';
const own=(o,k)=>Object.hasOwn(o,k);
function validatedMask(m,secondary=false){
 if(!m)return defaultMask();if(!own(maskNames,m.type)||secondary&&m.type==='brush')throw Error('Máscara inválida');
 const d=defaultMask(m.type);
 for(const [k,min,max] of [['density',0,100],['feather',1,100],['x',0,100],['y',0,100],['angle',-180,180],['radius',1,100],['min',0,100],['max',0,100],['tolerance',0,100],['brushSize',1,20],['hardness',0,100],['flow',0,100]])if(m[k]!==undefined){if(!finite(m[k],min,max))throw Error('Control de máscara inválido');d[k]=m[k]}
 for(const k of ['enabled','invert','erase'])if(m[k]!==undefined){if(typeof m[k]!=='boolean')throw Error('Máscara inválida');d[k]=m[k]}
 if(m.color!==undefined){if(!/^#[\da-f]{6}$/i.test(m.color))throw Error('Color de máscara inválido');d.color=m.color}
 if(m.strokes!==undefined){if(!Array.isArray(m.strokes)||m.strokes.length>1200)throw Error('Pincel demasiado grande');d.strokes=m.strokes.map(s=>{for(const k of ['x','y','r','hardness','flow'])if(!finite(s[k],0,k==='r'?.2:1))throw Error('Trazo inválido');return {x:s.x,y:s.y,r:s.r,hardness:s.hardness,flow:s.flow,erase:!!s.erase}})}
 if(m.combine&&!secondary){if(!own(combineNames,m.combine.op))throw Error('Combinación inválida');d.combine={op:m.combine.op,mask:validatedMask(m.combine.mask,true)}}
 return d
}
function composite(l){if(!l||typeof l.enabled!=='boolean'||!finite(l.opacity,0,100)||!own(blendNames,l.mode))throw Error('Capa inválida');return {enabled:l.enabled,opacity:l.opacity,mode:l.mode,mask:validatedMask(l.mask)}}
function validatedLayers(raw){if(!Array.isArray(raw)||raw.length>32)throw Error('Número de capas inválido');const ids=new Set();return raw.map(l=>{if(!own(adjustmentTypes,l.type)||!['pre','post'].includes(l.stage)||typeof l.id!=='string'||l.id.length>80||ids.has(l.id))throw Error('Capa inválida');ids.add(l.id);for(const [k,,min,max] of adjustmentTypes[l.type].fields)if(!finite(l.params?.[k],min,max))throw Error('Parámetro de capa inválido');return {id:l.id,type:l.type,name:safe(l.name)||adjustmentTypes[l.type].label,stage:l.stage,group:safe(l.group),params:normalizedParams(l.type,l.params),...composite(l)}})}
function validatedTonal(raw){if(!Array.isArray(raw)||raw.length!==2||new Set(raw.map(l=>l.id)).size!==2)throw Error('Niveles/curvas inválidos');return raw.map(l=>{if(!['levels','curves'].includes(l.id)||l.type!==l.id||!['pre','post'].includes(l.stage)||typeof l.enabled!=='boolean'||!finite(l.opacity,0,100))throw Error('Ajuste tonal inválido');const d=defaultTonal().find(x=>x.id===l.id);d.enabled=l.enabled;d.opacity=l.opacity;d.stage=l.stage;for(const k of channels)if(l.channels?.[k]){const v=l.channels[k];if(l.id==='levels'){if(!v||!['black','white','gamma','outBlack','outWhite'].every(k=>typeof v[k]==='number'&&Number.isFinite(v[k])))throw Error('Niveles inválidos');d.channels[k]=normalizeLevels(v)}else{if(!Array.isArray(v)||v.length<2||v.length>16||!v.every(x=>Array.isArray(x)&&x.length===2&&x.every(y=>finite(y,0,255))))throw Error('Curva inválida');d.channels[k]=normalizeCurve(v)}}return d})}
function recipe(raw,presets,controls,advanced){
 if(!raw||typeof raw.name!=='string')throw Error('Receta inválida');const base=presets.find(p=>p.name===(raw.base||raw.name));if(!base)throw Error('Filtro desconocido');
 const d={...copy(base),name:safe(raw.name,50),description:safe(raw.description,160)||base.description,i:75};if(raw.base)d.base=base.name;
 for(const [k,,min,max] of controls){const v=k==='i'?(raw[k]??75):raw[k];if(!finite(v,min,max))throw Error('Control inválido: '+k);d[k]=v}
 if(!Number.isInteger(raw.seed)||!finite(raw.seed,0,2147483647))throw Error('Semilla inválida');d.seed=raw.seed;
 if(advanced){if(raw.tonal)d.tonal=validatedTonal(raw.tonal);if(raw.layers)d.layers=validatedLayers(raw.layers);if(raw.lomo)d.lomo=composite(raw.lomo);if(raw.geometry)d.geometry=normalizeGeometry(raw.geometry)}
 return d
}
export function validateState(s,presets,controls){if(!s||!s.preset||!s.params)throw Error('Estado inválido');return {preset:recipe(s.preset,presets,controls,false),params:recipe(s.params,presets,controls,true)}}
export function validateHistory(h,presets,controls){
 const entries=a=>{if(!Array.isArray(a)||!a.length||a.length>120)throw Error('Historial fuera de límites');return a.map(e=>({label:safe(e.label,180),state:validateState(e.state,presets,controls)}))};
 const base=entries(h?.entries);if(!Number.isInteger(h.index)||h.index<0||h.index>=base.length)throw Error('Índice de historial inválido');
 if(!Array.isArray(h.branches)||h.branches.length>12)throw Error('Ramas inválidas');const branches=h.branches.map(b=>{const es=entries(b.entries);if(!Number.isInteger(b.index)||b.index<0||b.index>=es.length)throw Error('Rama inválida');return {label:safe(b.label,180),entries:es,index:b.index}});
 const versions=h.versions||[];if(!Array.isArray(versions)||versions.length>24)throw Error('Versiones inválidas');
 return {version:1,entries:base,index:h.index,branches,versions:versions.map(v=>({label:safe(v.label),state:validateState(v.state,presets,controls)}))}
}
export async function fingerprint(file){
 const chunks=[];for(let i=0;i<file.size;i+=4*1024*1024)chunks.push(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.slice(i,i+4*1024*1024).arrayBuffer())));
 const head=encoder.encode('Lomo PRO file v1:'+file.size+':'),bytes=new Uint8Array(head.length+chunks.length*32);bytes.set(head);chunks.forEach((v,i)=>bytes.set(v,head.length+i*32));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
}
export function makeProject(meta,original){
 const bytes=encoder.encode(JSON.stringify({...meta,format:'LomoPRO-project',schema:1,engine:'lomo-recipe-v21',portable:!!original,originalSize:original?.size||0}));
 if(bytes.length>limit)throw Error('Historial superior a 8 MB: guarda una versión más sencilla.');
 const header=new Uint8Array(12);header.set(encoder.encode(magic));new DataView(header.buffer).setUint32(8,bytes.length,true);return new Blob(original?[header,bytes,original]:[header,bytes],{type:'application/x-lomopro'})
}
export async function readProject(file,presets,controls){
 if(file.size<12)throw Error('Proyecto truncado');const head=new Uint8Array(await file.slice(0,12).arrayBuffer());if(decoder.decode(head.slice(0,8))!==magic)throw Error('Formato Lomo PRO desconocido');const n=new DataView(head.buffer).getUint32(8,true);if(n>limit||n<2||file.size<12+n)throw Error('Cabecera inválida');
 const data=JSON.parse(await file.slice(12,n+12).text());if(data.format!=='LomoPRO-project'||data.schema!==1||data.engine!=='lomo-recipe-v21'||typeof data.portable!=='boolean'||!Number.isSafeInteger(data.originalSize)||data.originalSize<0||file.size!==12+n+data.originalSize||(!data.portable&&data.originalSize!==0))throw Error('Proyecto incompatible');
 if(!data.source||!['file','scene'].includes(data.source.kind))throw Error('Original inválido');if(data.source.kind==='file'&&(!/^[a-f0-9]{64}$/.test(data.source.hash)||!safe(data.source.name)))throw Error('Huella de original inválida');if(data.source.kind==='scene'&&!/^\/sample\/(flores|retrato|paisaje|urbana|nocturna)$/.test(data.source.key))throw Error('Escena inválida');
 const history=validateHistory(data.history,presets,controls);
 const original=data.portable?file.slice(12+n):null;
 if(original&&data.source.kind!=='file')throw Error('Escena portable inválida');
 if(original&&await fingerprint(original)!==data.source.hash)throw Error('El original incluido no coincide con su huella');
 return {source:data.source,history,original}
}
