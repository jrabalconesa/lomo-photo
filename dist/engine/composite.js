// Spatial masks and blend modes in normalized encoded sRGB.
export const blendNames={normal:'Normal',multiply:'Multiplicar',screen:'Trama',overlay:'Superponer',softlight:'Luz suave',hardlight:'Luz fuerte',color:'Color',luminosity:'Luminosidad',darken:'Oscurecer',lighten:'Aclarar'};
export const combineNames={union:'Añadir / unión',intersect:'Intersectar',subtract:'Excluir / restar'};
export const maskNames={none:'Sin máscara',linear:'Degradado lineal',radial:'Degradado radial',lum:'Rango de luminosidad',color:'Rango de color',brush:'Pincel manual'};
export const clamped=x=>Math.max(0,Math.min(1,x));
const Y=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const smooth=(a,b,x)=>{if(b<=a)return x>=b?1:0;const t=clamped((x-a)/(b-a));return t*t*(3-2*t);};
export function defaultMask(type='none'){return {type,enabled:true,invert:false,density:100,feather:25,x:50,y:50,angle:0,radius:40,min:25,max:75,color:'#cc8855',tolerance:25,brushSize:8,hardness:50,flow:100,erase:false,strokes:[]};}
export function compositeActive(layers){return Array.isArray(layers)&&layers.some(l=>l.enabled&&l.opacity>0&&((l.mode&&l.mode!=='normal')||(l.mask?.enabled&&l.mask.type!=='none')));}
const brushCache=new Map();
function brushRaster(strokes){
 const key=JSON.stringify(strokes||[]);if(brushCache.has(key))return brushCache.get(key);
 const n=512,values=new Float32Array(n*n);
 for(const p of (strokes||[]).slice(0,1200)){const x=clamped(p.x)*(n-1),y=clamped(p.y)*(n-1),r=Math.max(1,Math.min(n*.2,(p.r||.04)*n)),hard=clamped(p.hardness),flow=clamped(p.flow);
 for(let j=Math.max(0,Math.floor(y-r));j<=Math.min(n-1,Math.ceil(y+r));j++)for(let i=Math.max(0,Math.floor(x-r));i<=Math.min(n-1,Math.ceil(x+r));i++){const d=Math.hypot(i-x,j-y)/r;if(d>1)continue;const a=flow*(1-smooth(hard,1,d)),idx=j*n+i;values[idx]=p.erase?values[idx]*(1-a):values[idx]+(1-values[idx])*a;}}
 const fn=(x,y)=>{const a=clamped(x)*(n-1),b=clamped(y)*(n-1),i=Math.floor(a),j=Math.floor(b),k=Math.min(n-1,i+1),l=Math.min(n-1,j+1),t=a-i,u=b-j;return (values[j*n+i]*(1-t)+values[j*n+k]*t)*(1-u)+(values[l*n+i]*(1-t)+values[l*n+k]*t)*u;};
 brushCache.set(key,fn);if(brushCache.size>4)brushCache.delete(brushCache.keys().next().value);return fn;
}
export function compileMask(input){const base=compileSingleMask(input),comb=input?.combine;if(!input?.enabled||input.type==='none'||!comb||!Object.hasOwn(combineNames,comb.op)||!comb.mask?.enabled||comb.mask.type==='none')return base;const second=compileSingleMask(comb.mask);return (x,y,r,g,b)=>{const a=base(x,y,r,g,b),c=second(x,y,r,g,b);return clamped(comb.op==='intersect'?a*c:comb.op==='subtract'?a*(1-c):a+c-a*c);};}
function compileSingleMask(input){
 const m={...defaultMask(),...input};if(!m.enabled||m.type==='none')return ()=>1;
 const density=clamped(m.density/100),f=Math.max(.001,m.feather/100),cx=m.x/100,cy=m.y/100,theta=m.angle*Math.PI/180,rad=m.radius/100;
 const brush=m.type==='brush'?brushRaster(m.strokes):null;
 const c=/^#[0-9a-f]{6}$/i.test(m.color)?[1,3,5].map(i=>parseInt(m.color.slice(i,i+2),16)/255):[.8,.53,.33];
 return (x,y,r,g,b)=>{let w=1;switch(m.type){case 'linear':{const d=(x-cx)*Math.cos(theta)+(y-cy)*Math.sin(theta);w=smooth(-f/2,f/2,d);break;}
 case 'radial':{const d=Math.hypot(x-cx,y-cy);w=1-smooth(Math.max(0,rad-f/2),rad+f/2,d);break;}
 case 'lum':{const l=Y(r,g,b),min=Math.min(m.min,m.max)/100,max=Math.max(m.min,m.max)/100;w=smooth(min-f,min,l)*(1-smooth(max,max+f,l));break;}
 case 'brush':w=brush(x,y);break;
 case 'color':{const d=Math.hypot(r-c[0],g-c[1],b-c[2])/Math.sqrt(3);w=1-smooth(m.tolerance/100,m.tolerance/100+f,d);break;}}
 return clamped((m.invert?1-w:w)*density);};
}
function setLum(v,target){let a=v.map(x=>x+target-Y(...v)),lo=Math.min(...a),hi=Math.max(...a);if(lo<0&&target>lo)a=a.map(x=>target+(x-target)*target/(target-lo));hi=Math.max(...a);if(hi>1&&hi>target)a=a.map(x=>target+(x-target)*(1-target)/(hi-target));return a.map(clamped);}
function blendOne(a,b,mode){switch(mode){case 'multiply':return a*b;case 'screen':return 1-(1-a)*(1-b);case 'overlay':return a<=.5?2*a*b:1-2*(1-a)*(1-b);case 'hardlight':return b<=.5?2*a*b:1-2*(1-a)*(1-b);case 'softlight':{const d=a<=.25?((16*a-12)*a+4)*a:Math.sqrt(a);return b<=.5?a-(1-2*b)*a*(1-a):a+(2*b-1)*(d-a);}case 'darken':return Math.min(a,b);case 'lighten':return Math.max(a,b);default:return b;}}
export function blend(a,b,mode='normal'){b=b.map(clamped);if(mode==='color')return setLum(b,Y(...a));if(mode==='luminosity')return setLum(a,Y(...b));return a.map((v,i)=>clamped(blendOne(v,b[i],mode)));}
