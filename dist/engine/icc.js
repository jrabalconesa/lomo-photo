import {srgbICC} from './srgb-profile.js';
const clamp=x=>Math.max(0,Math.min(1,x));
const sig=(d,o)=>String.fromCharCode(...new Uint8Array(d.buffer,d.byteOffset+o,4));
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const gammaEncode=x=>x<=.0031308?12.92*x:1.055*Math.pow(Math.max(0,x),1/2.4)-.055;
const matmul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0)));
// ICC PCS D50 -> D65 (Bradford) -> linear sRGB.
const D50D65=[[.9555766,-.0230393,.0631636],[-.0282895,1.0099416,.0210077],[.0122982,-.0204830,1.3299098]];
const XYZtoRGB=[[3.2404542,-1.5371385,-.4985314],[-.9692660,1.8760108,.0415560],[.0556434,-.2040259,1.0572252]];
export function iccTransform(bytes,gray=false){
 if(!bytes?.length)return {label:'Sin ICC · supuesto sRGB',convert:null};
 if(equal(bytes,srgbICC))return {label:'sRGB ICC',convert:null};
 const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const safe=(o,n)=>{if(o<0||o+n>d.byteLength)throw Error('Perfil ICC truncado o inválido.');};
 safe(0,132);if(sig(d,36)!=='acsp'||sig(d,20)!=='XYZ '||sig(d,16)!=='RGB '||gray)throw Error('ICC no compatible: se admiten perfiles RGB matriciales con PCS XYZ. Convierte a sRGB con tu revelador.');
 const num=d.getUint32(128);if(num>4096)throw Error('Perfil ICC inválido.');safe(132,num*12);const map=new Map();
 for(let i=0;i<num;i++){const o=132+i*12,k=sig(d,o),p=d.getUint32(o+4),n=d.getUint32(o+8);safe(p,n);map.set(k,[p,n]);}
 // Do not silently use approximate matrix tags for a profile designed for multidimensional transforms.
 if([...map.keys()].some(k=>/^(A2B|B2A|D2B|B2D)/.test(k)))throw Error('ICC multidimensional no compatible. Convierte a sRGB con gestión de color externa.');
 const fixed=o=>d.getInt32(o)/65536;
 const tag=k=>{const t=map.get(k);if(!t)throw Error('ICC sin matriz/curva RGB compatible.');return t};
 function xyz(k){let [o,n]=tag(k);if(n<20||sig(d,o)!=='XYZ ')throw Error('ICC XYZ inválido.');return [fixed(o+8),fixed(o+12),fixed(o+16)];}
 function trc(k){const [o,n]=tag(k),t=sig(d,o);if(n<12)throw Error('ICC TRC truncada.');
  if(t==='curv'){const m=d.getUint32(o+8);if(m===0)return x=>x;if(m===1){if(n<14)throw Error('ICC TRC truncada.');const g=d.getUint16(o+12)/256;return x=>Math.pow(x,g)}
   if(m>65536||n<12+m*2)throw Error('ICC TRC inválida.');const values=new Float64Array(m);for(let i=0;i<m;i++)values[i]=d.getUint16(o+12+i*2)/65535;
   return x=>{let v=clamp(x)*(m-1),i=Math.min(m-2,Math.floor(v));return values[i]+(values[i+1]-values[i])*(v-i)};
  }
  if(t==='para'){const type=d.getUint16(o+8),count=[1,3,4,5,7][type];if(!count||n<12+count*4)throw Error('ICC TRC paramétrica inválida.');const [g,a,b,c,e,f,h]=Array.from({length:count},(_,i)=>fixed(o+12+4*i));
   if(type===0)return x=>Math.pow(x,g);
   if(type===1)return x=>x>=-b/a?Math.pow(a*x+b,g):0;
   if(type===2)return x=>x>=-b/a?Math.pow(a*x+b,g)+c:c;
   if(type===3)return x=>x>=e?Math.pow(a*x+b,g):c*x;
   if(type===4)return x=>x>=e?Math.pow(a*x+b,g)+f:c*x+h;
  }throw Error('Curva ICC no compatible.');
 }
 const cols=['rXYZ','gXYZ','bXYZ'].map(xyz),matrix=matmul(matmul(XYZtoRGB,D50D65),[0,1,2].map(i=>cols.map(c=>c[i]))),curves=['rTRC','gTRC','bTRC'].map(trc);
 const table=curves.map(fn=>Float64Array.from({length:65536},(_,i)=>fn(i/65535)));
 if(table.some(t=>t.some(v=>!Number.isFinite(v))))throw Error('Perfil ICC con curva no válida.');
 return {label:'ICC RGB convertido a sRGB (colorimétrico relativo, recorte de gama)',convert(r,g,b){
  const rr=table[0][r],gg=table[1][g],bb=table[2][b];
  return matrix.map(m=>Math.round(clamp(gammaEncode(m[0]*rr+m[1]*gg+m[2]*bb))*65535));
 }};
}
