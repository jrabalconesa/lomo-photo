import {filter16Band,marginFor,TIFF_LIMIT} from './io.js';
import {histogram} from './tonal.js';
const empty=()=>({bins:Object.fromEntries(['r','g','b','lum'].map(c=>[c,new Uint32Array(256)])),n:0});
function add(total,data){const h=histogram(data);total.n+=h.n;for(const c in h.bins)for(let i=0;i<256;i++)total.bins[c][i]+=h.bins[c][i]}
export async function fullHistogram({width:w,height:h,data,readBand},params,progress,signal){
 if(w*h>TIFF_LIMIT||w<1||h<1)throw Error('Supera el límite de 45 MP.');
 const margin=marginFor(w,h,params),rows=Math.max(1,Math.min(128,Math.floor(1.5e6/w)-2*margin));
 if((rows+2*margin)*w>6e6)throw Error('Margen óptico excesivo.');
 const original=empty(),edited=empty();
 for(let y=0;y<h;y+=rows){if(signal?.aborted)throw new DOMException('Cancelado','AbortError');const n=Math.min(rows,h-y),s=Math.max(0,y-margin),e=Math.min(h,y+n+margin),band=data?data.subarray(s*w*4,e*w*4):await readBand(s,e-s);if(band.length!==(e-s)*w*4)throw Error('Banda inválida');
  add(original,band.subarray((y-s)*w*4,(y-s+n)*w*4));add(edited,filter16Band(band,w,h,params,y,n,s));progress?.(Math.round((y+n)*100/h));await new Promise(r=>setTimeout(r,0));
 }
 if(signal?.aborted)throw new DOMException('Cancelado','AbortError');
 return {original,edited,width:w,height:h};
}
export function clippingOverlay(data,threshold=0){
 const t=Math.max(0,Math.min(25,Math.round(Number(threshold)||0))),max=data instanceof Uint16Array?65535:255,out=new Uint8ClampedArray(data.length);
 for(let i=0;i<data.length;i+=4){if(!data[i+3])continue;let lo=false,hi=false;for(let c=0;c<3;c++){const v=Math.round(data[i+c]/max*255);lo||=v<=t;hi||=v>=255-t}if(lo||hi){out[i]=hi?255:37;out[i+1]=lo&&!hi?108:32;out[i+2]=lo?255:35;out[i+3]=155}}
 return out;
}
