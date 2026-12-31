import {compileMask,blend,compositeActive} from './composite.js';
import {spatialTypes,normalizedParams,pointActive} from './adjustment-layers.js';
import {compileTonal} from './tonal.js';
const clamp=x=>Math.max(0,Math.min(1,x)),luma=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const active=l=>l.enabled&&l.opacity>0&&spatialTypes.has(l.type)&&pointActive(l);
export const hasSpatial=layers=>Array.isArray(layers)&&layers.some(active);
const radius=(l,w)=>['grain','vignette'].includes(l.type)?0:Math.max(1,Math.round(normalizedParams(l.type,l.params).radius*w/1200));
export const extraHalo=(layers,w)=>Array.isArray(layers)?layers.filter(active).reduce((s,l)=>s+radius(l,w),0):0;
function noise(x,y,seed){let n=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(seed,69069))|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295-.5;}
export function runNode(src,w,h,l,seed,x0,y0,fullW,fullH,maskMap){
 const spatial=active(l),special=compositeActive([l]),mask=special?compileMask(l.mask):null,fn=spatial?null:compileTonal([special?{...l,opacity:100}:l],l.stage);
 if(!spatial&&!fn)return src;
 const dst=new Uint16Array(src.length),p=spatial?normalizedParams(l.type,l.params):null,rad=spatial?radius(l,fullW):0,amount=(p?.amount||0)/100*(special?1:clamp(l.opacity/100)),cell=Math.max(1,(p?.radius||1)*fullW/1200);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;if(!src[i+3]){dst.set(src.subarray(i,i+4),i);continue;}
  let r=src[i]/65535,g=src[i+1]/65535,b=src[i+2]/65535,rr=r,gg=g,bb=b;
  if(fn){[rr,gg,bb]=fn(r,g,b);}
  else if(l.type==='grain'){const n=noise(Math.floor((x+x0)/cell),Math.floor((y+y0)/cell),seed)*amount*.18*(.6+.4*Math.sqrt(1-luma(r,g,b)));rr+=n;gg+=n;bb+=n;}
  else if(l.type==='vignette'){const dx=2*(x+x0)/Math.max(1,fullW-1)-1,dy=2*(y+y0)/Math.max(1,fullH-1)-1,m=1-amount*.8*clamp((dx*dx+dy*dy)/2);rr*=m;gg*=m;bb*=m;}
  else{let ar=0,ag=0,ab=0,weight=0,glow=0;
   for(const [dx,dy] of [[-rad,0],[rad,0],[0,-rad],[0,rad],[-rad,-rad],[rad,-rad],[-rad,rad],[rad,rad]]){
    const j=(Math.max(0,Math.min(h-1,y+dy))*w+Math.max(0,Math.min(w-1,x+dx)))*4;if(!src[j+3])continue;const nr=src[j]/65535,ng=src[j+1]/65535,nb=src[j+2]/65535;let m=1;if(l.type==='denoise')m=Math.exp(-Math.abs(luma(nr,ng,nb)-luma(r,g,b))*15);ar+=nr*m;ag+=ng*m;ab+=nb*m;weight+=m;glow+=Math.max(0,(luma(nr,ng,nb)-.7)/.3);}
   if(weight){ar/=weight;ag/=weight;ab/=weight;glow/=8;switch(l.type){case 'halation':rr+=glow*amount*.45;gg+=glow*amount*.12;break;case 'bloom':rr+=glow*amount*.28;gg+=glow*amount*.28;bb+=glow*amount*.28;break;case 'sharpness':{const d=Math.abs(luma(r,g,b)-luma(ar,ag,ab)),threshold=(p.threshold||0)/100,k=threshold?clamp((d-threshold)/Math.max(.01,threshold)):1;rr+=amount*k*(r-ar);gg+=amount*k*(g-ag);bb+=amount*k*(b-ab);break;}case 'clarity':case 'texture':{const y=luma(r,g,b),delta=y-luma(ar,ag,ab),k=l.type==='clarity'?4*y*(1-y):1,shift=delta*amount*k*(l.type==='texture'?.75:1);rr+=shift;gg+=shift;bb+=shift;break;}case 'denoise':rr+=amount*(ar-r);gg+=amount*(ag-g);bb+=amount*(ab-b);break;}}
  }
  if(special){const nx=(x+x0)/Math.max(1,fullW-1),ny=(y+y0)/Math.max(1,fullH-1),[mx,my]=maskMap?maskMap(nx,ny):[nx,ny];const q=mask(mx,my,r,g,b)*clamp(l.opacity/100),v=blend([r,g,b],[rr,gg,bb],l.mode);rr=r+(v[0]-r)*q;gg=g+(v[1]-g)*q;bb=b+(v[2]-b)*q;}
  dst[i]=Math.round(clamp(rr)*65535);dst[i+1]=Math.round(clamp(gg)*65535);dst[i+2]=Math.round(clamp(bb)*65535);dst[i+3]=src[i+3];
 }return dst;
}
// Execute an ordered tile pipeline. All spatial passes see the output of the
// preceding node. Halo margins are retained until the final crop.
export function processSpatial(src,w,h,p,strength,a,seed,opts,legacy){
 const {x0,y0,offset,outH,fullW,fullH,output16,maskMap}=opts,top=y0-offset;
 let data=src instanceof Uint16Array?src:Uint16Array.from(src,x=>x*257);
 const layers=a.tonal;
 for(const l of layers)if(l.stage==='pre'&&l.enabled&&l.opacity>0)data=runNode(data,w,h,l,seed,x0,top,fullW,fullH,maskMap);
 const {tonal,...old}=a;
 data=legacy(data,w,h,p,strength,old,seed,{x0,y0:top,fullW,fullH,offset:0,outH:h,output16:true,maskMap});
 for(const l of layers)if(l.stage==='post'&&l.enabled&&l.opacity>0)data=runNode(data,w,h,l,seed,x0,top,fullW,fullH,maskMap);
 const cropped=data.subarray(offset*w*4,(offset+outH)*w*4);
 return output16?new Uint16Array(cropped):Uint8ClampedArray.from(cropped,x=>Math.round(x/257));
}
