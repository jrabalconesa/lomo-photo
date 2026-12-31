// Additional pointwise adjustment nodes. All operate in encoded sRGB;
// no pixel arrays or image copies are stored in the layer model.
const clip=x=>Math.max(0,Math.min(1,x)),luma=(r,g,b)=>.2126*r+.7152*g+.0722*b;
export const adjustmentTypes={
 exposure:{label:'Exposición',fields:[['ev','EV',-3,3,.05,0]]},
 brightness:{label:'Brillo',fields:[['amount','Cantidad',-100,100,1,0]]},
 contrast:{label:'Contraste',fields:[['amount','Cantidad',-100,100,1,0]]},
 temperature:{label:'Temperatura y matiz',fields:[['temp','Temperatura',-100,100,1,0],['tint','Matiz',-100,100,1,0]]},
 saturation:{label:'Tono y saturación',fields:[['hue','Tono (°)',-180,180,1,0],['amount','Saturación',-100,100,1,0]]},
 hsl:{label:'HSL por rango de color',fields:[['amount','Saturación',-100,100,1,0],['shift','Cambio de tono (°)',-180,180,1,0],['light','Luminosidad',-100,100,1,0],['center','Tono central (°)',0,360,1,30],['width','Anchura (°)',5,180,1,45],['feather','Transición (°)',1,90,1,30],['skin','Protección tonos de piel (%)',0,100,1,0],['skinCenter','Tono piel (°)',0,360,1,28],['skinWidth','Rango piel (°)',5,90,1,25]]},
 monoFilter:{label:'Blanco y negro · filtro de color',fields:[['amount','Conversión B/N',0,100,1,100],['center','Color filtro (°: rojo 0, amarillo 60, verde 120, azul 240)',0,360,1,60],['strength','Intensidad del filtro',0,100,1,50]]},
 vibrance:{label:'Intensidad cromática',fields:[['amount','Cantidad',-100,100,1,0]]},
 mono:{label:'Blanco y negro',fields:[['amount','Conversión',0,100,1,100]]},
 mixer:{label:'Mezclador de canales',fields:[['rr','R ← R',-200,200,1,100],['rg','R ← G',-200,200,1,0],['rb','R ← B',-200,200,1,0],['gr','G ← R',-200,200,1,0],['gg','G ← G',-200,200,1,100],['gb','G ← B',-200,200,1,0],['br','B ← R',-200,200,1,0],['bg','B ← G',-200,200,1,0],['bb','B ← B',-200,200,1,100]]},
 balance:{label:'Balance de color',fields:[['sh','Sombras cálidas/frías',-100,100,1,0],['mid','Medios cálidos/fríos',-100,100,1,0],['hi','Luces cálidas/frías',-100,100,1,0]]},
 toning:{label:'Virado',fields:[['warm','Calidez / frialdad',-100,100,1,0],['strength','Desaturación',0,100,1,0]]},
 grain:{label:'Grano analógico',fields:[['amount','Cantidad',0,100,1,20],['radius','Tamaño relativo',1,5,1,1]]},
 vignette:{label:'Viñeteado',fields:[['amount','Cantidad',0,100,1,20]]},
 halation:{label:'Halación',fields:[['amount','Cantidad',0,100,1,20],['radius','Radio relativo',1,20,1,5]]},
 bloom:{label:'Bloom',fields:[['amount','Cantidad',0,100,1,20],['radius','Radio relativo',1,20,1,5]]},
 sharpness:{label:'Nitidez',fields:[['amount','Cantidad',0,100,1,25],['radius','Radio relativo',1,8,1,1],['threshold','Umbral tonal (%)',0,20,1,0]]},
 clarity:{label:'Claridad · contraste local',fields:[['amount','Cantidad',-100,100,1,20],['radius','Radio relativo',2,45,1,14]]},
 texture:{label:'Textura · detalle fino',fields:[['amount','Cantidad',-100,100,1,20],['radius','Radio relativo',1,8,1,2]]},
 denoise:{label:'Reducción de ruido',fields:[['amount','Cantidad',0,100,1,25],['radius','Radio relativo',1,8,1,1]]}
};
export function defaultParams(type){return Object.fromEntries((adjustmentTypes[type]?.fields||[]).map(([k,,,,,v])=>[k,v]));}
export function normalizedParams(type,params={}){return Object.fromEntries((adjustmentTypes[type]?.fields||[]).map(([k,,min,max,,v])=>[k,Number.isFinite(+params[k])?Math.min(max,Math.max(min,+params[k])):v]));}
export function pointActive(node){if(!adjustmentTypes[node.type])return false;const p=normalizedParams(node.type,node.params);const neutral=node.type==='hsl'?{amount:0,shift:0,light:0}:['mono','monoFilter'].includes(node.type)||spatialTypes.has(node.type)?{amount:0}:defaultParams(node.type);return Object.keys(neutral).some(k=>p[k]!==neutral[k]);}
export const spatialTypes=new Set(['grain','vignette','halation','bloom','sharpness','denoise','clarity','texture']);
const hueDist=(a,b)=>Math.abs(((a-b+540)%360)-180),smooth=(a,b,x)=>{const t=clip((x-a)/Math.max(.00001,b-a));return t*t*(3-2*t);};
function rgbHSL(r,g,b){const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo,l=(hi+lo)/2;if(d<1e-8)return [0,0,l];const s=d/(1-Math.abs(2*l-1)),h=hi===r?(g-b)/d:hi===g?(b-r)/d+2:(r-g)/d+4;return [((h*60+360)%360),s,l];}
function hslRGB(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return v.map(n=>n+m);}
export function pointOperation(node){if(spatialTypes.has(node.type)||!pointActive(node))return null;const p=normalizedParams(node.type,node.params),type=node.type;
 return (r,g,b)=>{let y=luma(r,g,b),rr=r,gg=g,bb=b;
 switch(type){
 case 'exposure':{const k=2**p.ev;const linear=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,encode=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;rr=encode(linear(r)*k);gg=encode(linear(g)*k);bb=encode(linear(b)*k);break;}
 case 'brightness':rr=r+p.amount/200;gg=g+p.amount/200;bb=b+p.amount/200;break;
 case 'contrast':{const k=1+p.amount/100;rr=.5+(r-.5)*k;gg=.5+(g-.5)*k;bb=.5+(b-.5)*k;break;}
 case 'temperature':rr=r+p.temp/400+p.tint/1000;gg=g-p.tint/500;bb=b-p.temp/400+p.tint/1000;break;
 case 'saturation':{const s=1+p.amount/100,a=p.hue*Math.PI/180,u=Math.cos(a),v=Math.sin(a),I=.299*r+.587*g+.114*b,Q=.211*r-.523*g+.312*b,J=.596*r-.274*g-.322*b,j=(J*u-Q*v)*s,q=(J*v+Q*u)*s;rr=I+.956*j+.621*q;gg=I-.272*j-.647*q;bb=I-1.106*j+1.703*q;break;}
 case 'hsl':{let [h,s,l]=rgbHSL(r,g,b);if(s<1e-8)break;const influence=(1-smooth(p.width,Math.min(180,p.width+p.feather),hueDist(h,p.center)))*smooth(.025,.12,s),skinWeight=(1-smooth(p.skinWidth,Math.min(180,p.skinWidth+25),hueDist(h,p.skinCenter)))*smooth(.05,.2,s)*smooth(.08,.2,l)*(1-smooth(.8,.98,l));const w=influence*(1-p.skin/100*skinWeight);if(w<1e-8)break;h=(h+p.shift*w+360)%360;s=clip(s*(1+p.amount*w/100));l=clip(l+(p.light>=0?1-l:l)*p.light*w/100);[rr,gg,bb]=hslRGB(h,s,l);break;}
 case 'monoFilter':{const [h,s]=rgbHSL(r,g,b),bias=Math.cos(hueDist(h,p.center)*Math.PI/180)*s*p.strength/100*.25,n=clip(y+bias),a=p.amount/100;rr=r+(n-r)*a;gg=g+(n-g)*a;bb=b+(n-b)*a;break;}
 case 'vibrance':{const chroma=Math.max(r,g,b)-Math.min(r,g,b),s=1+p.amount/100*(1-chroma);rr=y+(r-y)*s;gg=y+(g-y)*s;bb=y+(b-y)*s;break;}
 case 'mono':{const a=p.amount/100;rr=r+(y-r)*a;gg=g+(y-g)*a;bb=b+(y-b)*a;break;}
 case 'mixer':rr=(r*p.rr+g*p.rg+b*p.rb)/100;gg=(r*p.gr+g*p.gg+b*p.gb)/100;bb=(r*p.br+g*p.bg+b*p.bb)/100;break;
 case 'balance':{const t=(p.sh*(1-y)**2+p.mid*4*y*(1-y)+p.hi*y*y)/500;rr=r+t;bb=b-t;break;}
 case 'toning':{const a=p.strength/100,t=p.warm/500;rr=r+(y-r)*a+t;gg=g+(y-g)*a;bb=b+(y-b)*a-t;break;}
 }return [clip(rr),clip(gg),clip(bb)];};
}
