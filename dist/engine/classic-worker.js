function clamp(n,lo=0,hi=255){return Math.max(lo,Math.min(hi,n))}
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function hash(x,y,seed){let h=(Math.imul(x+1,374761393)+Math.imul(y+1,668265263)+Math.imul(seed+1,1442695041))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967295-.5}
function hueOf(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return (h*60+360)%360}
function hueDist(a,b){return Math.min(Math.abs(a-b),360-Math.abs(a-b))}
function hueRgb(h,s,v){h=((h%360)+360)%360;const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return rgb.map(k=>(k+m)*255)}
function mapHue(h){const pts=[[0,210],[60,172],[120,150],[180,116],[240,32],[300,262],[360,210]];for(let i=1;i<pts.length;i++)if(h<=pts[i][0]){const[a,b]=pts[i-1],[c,d]=pts[i];return b+(d-b)*(h-a)/(c-a)}return h}
function opticalBlur(input,w,h,radius,channels=3){
  const n=w*h*4,a=new Uint8ClampedArray(n),b=new Uint8ClampedArray(n),span=2*radius+1;let src=input,dst=a;
  for(let pass=0;pass<4;pass++){
    const horizontal=pass%2===0,lines=horizontal?h:w,len=horizontal?w:h;
    for(let line=0;line<lines;line++)for(let c=0;c<channels;c++){
      const index=j=>horizontal?(line*w+j)*4+c:(j*w+line)*4+c;
      let sum=0;for(let j=-radius;j<=radius;j++)sum+=src[index(clamp(j,0,len-1))];
      for(let j=0;j<len;j++){dst[index(j)]=sum/span;sum+=src[index(clamp(j+radius+1,0,len-1))]-src[index(clamp(j-radius,0,len-1))]}
    }
    src=dst;dst=dst===a?b:a;
  }
  return src;
}
function filterPixels(input,w,h,p,blurFn=opticalBlur,fullH=h,yOffset=0){
  const out=new Uint8ClampedArray(input.length), I=clamp(p.i/100,0,1), weight=1-(1-I)*(1-I);
  if(!I){out.set(input);return out}
  const contrast=Math.max(.35,1+p.c/100*1.35),sat=Math.max(0,1+p.s/100*1.35),warm=p.t/100,tint=p.m/100;
  const age=p.e/100,grain=p.g/100*28,vig=p.v/100,leak=p.l/100,blur=p.d/100;
  const radius=Math.max(1,Math.round(Math.min(w,fullH)*.012*blur)), sh=p.shadow||[0,0,0],hi=p.highlight||[0,0,0], gamma=p.gamma||1, black=p.black||0, fade=p.fade||0;
  const type=p.base||p.name, mono=p.s<=-99||type==='Ortho Noir', soft=blur>0?blurFn(input,w,h,radius):null;
  const bloom=(p.bloom||0)/100,halation=(p.halation||0)/100,shift=(p.shift||0)/100;
  const grainSize=Math.max(1,Math.round((p.grainSize||1)*Math.min(w,fullH)/1152)), seed=p.seed||21;
  const lightColor=hueRgb(p.leakHue??28,.88,1), leakSize=.48+(p.leakSize??55)/100*1.15;
  let mask=null, halo=null;
  if(bloom||halation){mask=new Uint8ClampedArray(input.length);for(let i=0;i<input.length;i+=4){const l=.2126*input[i]+.7152*input[i+1]+.0722*input[i+2];mask[i]=255*smooth(155,245,l)}halo=blurFn(mask,w,h,Math.max(1,Math.round(Math.min(w,fullH)*.008*(.6+bloom+halation))),1)}
  const sharpen=(p.sharpness||0)/100, sharp=sharpen?blurFn(input,w,h,1):null;
  const hueNeeded=['Turquoise','Infrared','Metropolis','Retro 92','Green','Purple Haze'].includes(type);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,nx=(x+.5)/w*2-1,ny=(y+yOffset+.5)/fullH*2-1,edge=Math.sqrt((nx*nx+ny*ny)/2);
    let r=input[i],g=input[i+1],b=input[i+2];
    if(blur>0){const blend=blur*smooth(.28,.99,edge)*.92;r=r*(1-blend)+soft[i]*blend;g=g*(1-blend)+soft[i+1]*blend;b=b*(1-blend)+soft[i+2]*blend}
    if(sharp){r+=sharpen*.7*(r-sharp[i]);g+=sharpen*.7*(g-sharp[i+1]);b+=sharpen*.7*(b-sharp[i+2])}
    const lum=type==='Ortho Noir'?(.035*r+.435*g+.53*b):(.2126*r+.7152*g+.0722*b);
    const t=clamp(lum/255,0,1), q=clamp((t-black)/(1-black),0,1), a=Math.pow(q,contrast), z=Math.pow(1-q,contrast);
    let mapped=255*Math.pow(a/(a+z),gamma);
    mapped+=(p.brightness||0)*.55+(p.shadows||0)*.65*Math.pow(1-t,2)+(p.highlights||0)*.65*t*t;
    const delta=mapped-lum, chroma=Math.max(r,g,b)-Math.min(r,g,b), roll=1-.36*clamp(chroma/255,0,1);
    const h0=hueNeeded?hueOf(r,g,b):0;
    let gain=sat>1?1+(sat-1)*roll:sat;
    if(type==='Metropolis')gain=.23+.80*(1-smooth(15,58,hueDist(h0,5)))*smooth(15,90,chroma);
    if(type==='Retro 92')gain=.68+.48*(1-smooth(20,65,hueDist(h0,18)));
    if(mono){r=g=b=mapped}else{
      r=lum+(r-lum)*gain+delta;g=lum+(g-lum)*gain+delta;b=lum+(b-lum)*gain+delta;
      const mid=Math.sin(Math.PI*t),lights=Math.pow(t,.68),shadow=Math.pow(1-t,1.3)*Math.min(1,t*5);
      r+=warm*43*(.35+.65*mid)+tint*13*mid+sh[0]*shadow+hi[0]*lights;
      g+=warm*10*mid-tint*24*mid+sh[1]*shadow+hi[1]*lights;
      b-=warm*54*(.25+.75*mid);b+=tint*18*mid+sh[2]*shadow+hi[2]*lights;
      if(type==='Redscale'){const rr=r,gg=g,bb=b;r=.97*rr+.28*gg+.08*bb;g=.17*rr+.68*gg+.08*bb;b=.08*rr+.13*gg+.29*bb}
      if(type==='Purple Haze'){const green=Math.max(0,g-(r+b)/2);r+=green*.72;b+=green*.9;g-=green*.52}
      if(type==='Green'){const leaf=(1-smooth(25,75,hueDist(h0,105)))*smooth(15,70,chroma);r+=leaf*25;g+=leaf*9;b-=leaf*27}
      if(type==='Turquoise'||type==='Infrared'){
        const m=smooth(12,75,chroma)*shift;
        let targetHue=mapHue(h0), strength=m;
        if(type==='Infrared'){const vegetation=(1-smooth(18,70,hueDist(h0,105)));targetHue=335+(h0-100)*.18;strength=m*vegetation}
        const rgb=hueRgb(targetHue,.60+.30*clamp(chroma/255,0,1),clamp((mapped/255)*.78+.22,0,1));
        const l2=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2],corr=(mapped-l2)*.55;
        r+=(rgb[0]+corr-r)*strength;g+=(rgb[1]+corr-g)*strength;b+=(rgb[2]+corr-b)*strength;
      }
      if(type==='Film Soup'){
        const z1=Math.exp(-((nx+.56)**2*2+(ny-.18)**2*3)),z2=Math.exp(-((nx-.53)**2*3+(ny+.42)**2*2));
        const wave=.5+.5*Math.sin(nx*3.4+ny*2.7+seed*.2);
        r+=shift*(75*z1-28*z2+20*wave);g+=shift*(-30*z1+37*z2-13*wave);b+=shift*(38*z1+66*z2-25*wave);
      }
      if(type==='Cyanotype'){const u=clamp(mapped/255,0,1);r=8+240*Math.pow(u,1.64);g=24+228*Math.pow(u,1.18);b=57+198*Math.pow(u,.82)}
    }
    const lift=(fade+age*.12)*255;r=r*(1-fade*.7)+lift;g=g*(1-fade*.7)+lift*(mono?1:.92);b=b*(1-fade*.85)+lift*(mono?1:.79);
    const vignette=1-vig*.98*smooth(.25,.98,edge);r*=vignette;g*=vignette;b*=vignette;
    let lx=nx,ly=ny;if(p.leakSide===1)lx=-nx;else if(p.leakSide===2){lx=ny;ly=nx}else if(p.leakSide===3){lx=-ny;ly=nx}
    const glow=leak*Math.exp(-((lx+1.04)**2*8/leakSize+(ly+.23)**2*1.25/leakSize))*.9;
    if(!mono){r+=(lightColor[0]-r)*glow;g+=(lightColor[1]-g)*glow;b+=(lightColor[2]-b)*glow}
    if(halo){const local=halo[i]/255,ring=Math.max(0,local-mask[i]/255*.48);const haze=bloom*local*.24;r+=(255-r)*haze;g+=(244-g)*haze;b+=(205-b)*haze;if(!mono){r+=halation*ring*285;g+=halation*ring*57;b+=halation*ring*13}}
    const n=(grainSize>1?(.72*hash(Math.floor(x/grainSize),Math.floor((y+yOffset)/grainSize),seed)+.28*hash(x,y+yOffset,seed)):hash(x,y+yOffset,seed))*2*grain*(.40+.60*Math.sin(Math.PI*t));
    r+=n;g+=n;b+=n;if(mono){const m=.2126*r+.7152*g+.0722*b;r=g=b=m}
    out[i]=clamp(input[i]+(r-input[i])*weight);out[i+1]=clamp(input[i+1]+(g-input[i+1])*weight);out[i+2]=clamp(input[i+2]+(b-input[i+2])*weight);
    if(mono){const m=.2126*out[i]+.7152*out[i+1]+.0722*out[i+2],gray=smooth(0,.75,I);for(let c=0;c<3;c++)out[i+c]+=(m-out[i+c])*gray}
    out[i+3]=input[i+3];
  }
  return out;
}
if(typeof module!=='undefined')module.exports=filterPixels;

// Export stripes preserve the exact legacy RGBA8 integer rounding, global coordinates,
// and two vertical blur passes. Margins are discarded only after the complete recipe.
function classicMargin(w,h,p){
 if(!p.i)return 0;const b=(p.bloom||0)/100,a=(p.halation||0)/100,blur=p.d/100;
 return 2*Math.max(blur>0?Math.max(1,Math.round(Math.min(w,h)*.012*blur)):0,b||a?Math.max(1,Math.round(Math.min(w,h)*.008*(.6+b+a))):0,p.sharpness?1:0);
}
function filterClassicBand(input,w,h,p,y,n,offset,tonal){
 const pre=tonal?tonal(input,p.tonal,'pre'):input;
 const rendered=filterPixels(pre,w,input.length/(4*w),p,opticalBlur,h,offset);
 const cropped=rendered.slice((y-offset)*w*4,(y-offset+n)*w*4);
 return tonal?tonal(cropped,p.tonal,'post'):cropped;
}
async function render8Bands({width:w,height:h,readBand,data},p,io,writeBand,progress,signal,forceHigh=false,blockRows=128){
 const high=forceHigh||io.advancedActive(p),margin=high?io.marginFor(w,h,p):classicMargin(w,h,p);
 const rows=Math.max(1,Math.min(blockRows,Math.floor(1.5e6/w)-2*margin));
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||w*h>io.TIFF_LIMIT||(rows+2*margin)*w>6e6)throw Error('Dimensiones o margen óptico excesivo. No se reducirá la resolución.');
 const check=()=>{if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError')};
 for(let y=0;y<h;y+=rows){check();const n=Math.min(rows,h-y),s=Math.max(0,y-margin),e=Math.min(h,y+n+margin),input=data?data.subarray(s*w*4,e*w*4):await readBand(s,e-s);check();
  if(input.length!==(e-s)*w*4)throw Error('Banda de entrada inválida.');
  const result=high?io.to8(io.filter16Band(input instanceof Uint16Array?input:Uint16Array.from(input,x=>x*257),w,h,p,y,n,s)):filterClassicBand(input,w,h,p,y,n,s,io.applyTonal);
  await writeBand(result,y,n,input.subarray((y-s)*w*4,(y-s+n)*w*4));progress?.(Math.round((y+n)*100/h));await new Promise(r=>setTimeout(r,0));
 }
 check();
}

// Exclusive gate for full-resolution operations; previews remain available.
class OperationGate {
 constructor(){this.active=null}
 acquire(label){if(this.active)return null;return this.active={label}}
 release(token){if(token&&this.active===token){this.active=null;return true}return false}
}
const heavyGate=new OperationGate();
function startHeavy(label,notify){const token=heavyGate.acquire(label);if(!token){notify?.('Espera o cancela «'+heavyGate.active.label+'» antes de iniciar otra operación.');return null}const el=document.querySelector('#heavy-status');if(el){el.hidden=false;el.textContent='En curso: '+label}return token}
function endHeavy(token){if(heavyGate.release(token)){const el=document.querySelector('#heavy-status');if(el){el.hidden=true;el.textContent=''}}}
async function histogram8Bands(raster,p,io,progress,signal,forceHigh=false){
 const make=()=>({bins:Object.fromEntries(['r','g','b','lum'].map(c=>[c,new Uint32Array(256)])),n:0}),original=make(),edited=make();
 const add=(target,data)=>{const hs=io.tonal.histogram(data);target.n+=hs.n;for(const c in target.bins)for(let i=0;i<256;i++)target.bins[c][i]+=hs.bins[c][i]};
 await render8Bands(raster,p,io,(result,y,n,input)=>{add(original,input);add(edited,result)},progress,signal,forceHigh);
 return {original,edited,width:raster.width,height:raster.height};
}

export {render8Bands,histogram8Bands};
