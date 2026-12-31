import {srgbICC} from './srgb-profile.js';
import {p3ICC,rgb1998ICC} from './output-profiles.js';
export const outputProfiles={srgb:{label:'sRGB',icc:srgbICC},p3:{label:'Display P3',icc:p3ICC},rgb1998:{label:'RGB 1998 (compatible Adobe RGB)',icc:rgb1998ICC}};
const clamp=x=>Math.max(0,Math.min(1,x)),decode=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4,encode=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
function matrix(icc){const d=new DataView(icc.buffer,icc.byteOffset,icc.byteLength),n=d.getUint32(128),cols=[];for(const name of ['rXYZ','gXYZ','bXYZ']){let pos=-1;for(let i=0;i<n;i++){const o=132+i*12;if(String.fromCharCode(...icc.subarray(o,o+4))===name){pos=d.getUint32(o+4);break;}}if(pos<0)throw Error('Perfil matricial inválido.');cols.push([8,12,16].map(k=>d.getInt32(pos+k)/65536));}return [0,1,2].map(i=>cols.map(c=>c[i]));}
function inv(m){const [[a,b,c],[d,e,f],[g,h,i]]=m,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return [[e*i-f*h,c*h-b*i,b*f-c*e],[f*g-d*i,a*i-c*g,c*d-a*f],[d*h-e*g,b*g-a*h,a*e-b*d]].map(r=>r.map(x=>x/D));}
const multiply=(a,b)=>a.map(r=>[0,1,2].map(i=>r.reduce((s,v,j)=>s+v*b[j][i],0)));
const input=Float64Array.from({length:65536},(_,i)=>decode(i/65535)),maps=new Map();
export function outputTransform(key='srgb'){
 if(!Object.hasOwn(outputProfiles,key))throw Error('Perfil de salida desconocido.');
 const info=outputProfiles[key];if(key==='srgb')return {...info,convert:data=>data};
 if(!maps.has(key)){const m=multiply(inv(matrix(info.icc)),matrix(srgbICC)),f=key==='rgb1998'?x=>x**(256/563):encode;maps.set(key,{...info,convert(data){if(!(data instanceof Uint16Array))throw Error('La conversión de salida requiere 16 bits.');for(let i=0;i<data.length;i+=4){const r=input[data[i]],g=input[data[i+1]],b=input[data[i+2]];for(let j=0;j<3;j++)data[i+j]=Math.round(65535*clamp(f(clamp(m[j][0]*r+m[j][1]*g+m[j][2]*b))));}return data;}});}return maps.get(key);
}
