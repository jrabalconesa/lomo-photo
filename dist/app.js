const PRESETS=[{"name":"Amber","description":"Ámbar intenso","s":77,"c":76,"t":89,"m":-10,"v":88,"g":21,"d":28,"l":0,"e":0,"gamma":0.9,"black":0.045,"fade":0,"shadow":[6,-8,-26],"highlight":[37,20,-42],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":-7,"sharpness":0,"id":1},{"name":"Dream","description":"Suave y dorado","s":25,"c":10,"t":40,"m":-9,"v":73,"g":15,"d":86,"l":0,"e":13,"gamma":0.68,"black":0.025,"fade":0,"shadow":[-9,-13,15],"highlight":[22,27,-29],"bloom":56,"halation":0,"grainSize":1,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":6,"highlights":0,"sharpness":0,"id":2},{"name":"Vintage","description":"Rojos cálidos y oliva","s":27,"c":50,"t":39,"m":-29,"v":79,"g":32,"d":24,"l":0,"e":22,"gamma":0.92,"black":0.025,"fade":0.025,"shadow":[-20,4,-20],"highlight":[13,17,-24],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":3},{"name":"Green","description":"Verde intenso","s":72,"c":67,"t":39,"m":-54,"v":87,"g":20,"d":30,"l":0,"e":0,"gamma":0.91,"black":0.035,"fade":0,"shadow":[-20,18,-22],"highlight":[23,29,-35],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":4},{"name":"Classic","description":"Lomografía clásica","s":80,"c":69,"t":10,"m":-10,"v":84,"g":25,"d":24,"l":0,"e":0,"gamma":0.91,"black":0.035,"fade":0,"shadow":[-7,-6,-12],"highlight":[12,7,-11],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":-7,"sharpness":0,"id":5},{"name":"Redscale","description":"Cobre y rojo","s":52,"c":53,"t":96,"m":20,"v":82,"g":32,"d":14,"l":0,"e":0,"gamma":0.9,"black":0.025,"fade":0,"shadow":[17,-13,-24],"highlight":[28,12,-27],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":6},{"name":"Cross Process","description":"Cian y amarillo","s":70,"c":65,"t":8,"m":-11,"v":78,"g":32,"d":16,"l":0,"e":0,"gamma":0.9,"black":0.025,"fade":0,"shadow":[-49,19,64],"highlight":[40,30,-40],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":7},{"name":"Noir","description":"Blanco y negro","s":-100,"c":65,"t":0,"m":0,"v":78,"g":37,"d":16,"l":0,"e":0,"gamma":0.93,"black":0.025,"fade":0,"shadow":[0,0,0],"highlight":[0,0,0],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":7,"highlights":0,"sharpness":0,"id":8},{"name":"Pastel","description":"Colores suaves","s":-38,"c":-23,"t":8,"m":15,"v":38,"g":19,"d":33,"l":0,"e":3,"gamma":0.7,"black":0,"fade":0.008,"shadow":[8,-8,15],"highlight":[12,7,5],"bloom":12,"halation":0,"grainSize":1,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":9},{"name":"Light Leak","description":"Fuga de luz","s":42,"c":46,"t":29,"m":8,"v":66,"g":29,"d":18,"l":100,"e":0,"gamma":0.94,"black":0.01,"fade":0,"shadow":[3,-6,-12],"highlight":[17,9,-14],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":66,"leakHue":16,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":10},{"name":"Blue","description":"Azul y violeta","s":48,"c":60,"t":-78,"m":18,"v":72,"g":29,"d":20,"l":0,"e":0,"gamma":0.9,"black":0.027,"fade":0,"shadow":[-20,-10,38],"highlight":[-18,9,24],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":11},{"name":"70s","description":"Retro años 70","s":-27,"c":8,"t":47,"m":-21,"v":60,"g":40,"d":22,"l":0,"e":32,"gamma":0.87,"black":0,"fade":0.038,"shadow":[-7,7,-13],"highlight":[24,18,-30],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":12},{"name":"Sepia","description":"Marrón antiguo","s":-80,"c":30,"t":59,"m":8,"v":67,"g":30,"d":17,"l":0,"e":18,"gamma":0.9,"black":0.01,"fade":0.025,"shadow":[14,3,-23],"highlight":[25,12,-25],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":13},{"name":"Golden Hour","description":"Luz dorada","s":42,"c":30,"t":53,"m":2,"v":51,"g":16,"d":16,"l":0,"e":0,"gamma":0.76,"black":0.005,"fade":0,"shadow":[6,-3,-12],"highlight":[26,17,-20],"bloom":12,"halation":0,"grainSize":1,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":14},{"name":"Cold Chrome","description":"Metal frío","s":25,"c":55,"t":-43,"m":-13,"v":64,"g":18,"d":12,"l":0,"e":0,"gamma":0.91,"black":0.025,"fade":0,"shadow":[-15,5,21],"highlight":[-4,9,4],"bloom":0,"halation":0,"grainSize":1,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":12,"id":15},{"name":"Faded Film","description":"Película desvaída","s":-52,"c":-29,"t":13,"m":9,"v":41,"g":52,"d":17,"l":0,"e":52,"gamma":0.9,"black":0,"fade":0.07,"shadow":[10,5,-2],"highlight":[9,9,-8],"bloom":0,"halation":0,"grainSize":3,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":16},{"name":"Purple Haze","description":"Lavanda y magenta","s":51,"c":39,"t":-15,"m":57,"v":69,"g":26,"d":22,"l":0,"e":0,"gamma":0.88,"black":0.015,"fade":0,"shadow":[18,-24,36],"highlight":[20,-9,25],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":17},{"name":"High Contrast","description":"Contraste extremo","s":28,"c":91,"t":4,"m":0,"v":81,"g":34,"d":10,"l":0,"e":0,"gamma":0.93,"black":0.035,"fade":0,"shadow":[-5,-5,-5],"highlight":[6,6,6],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":-5,"sharpness":0,"id":18},{"name":"Toy Camera","description":"Óptica sencilla","s":70,"c":58,"t":18,"m":-19,"v":99,"g":45,"d":100,"l":0,"e":0,"gamma":0.89,"black":0.035,"fade":0,"shadow":[-18,2,-14],"highlight":[17,15,-18],"bloom":0,"halation":0,"grainSize":3,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":19},{"name":"Urban Teal","description":"Verde petróleo","s":29,"c":55,"t":-15,"m":-18,"v":73,"g":25,"d":12,"l":0,"e":0,"gamma":0.9,"black":0.022,"fade":0,"shadow":[-56,35,42],"highlight":[40,12,-25],"bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"id":20},{"id":21,"name":"Turquoise","description":"Viraje selectivo ámbar y turquesa","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":96,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":55,"c":46,"t":3,"m":-4,"v":73,"g":25,"d":11,"l":0,"e":0,"gamma":0.91,"black":0.025,"fade":0,"shadow":[-10,9,16],"highlight":[11,8,-5]},{"id":22,"name":"Metropolis","description":"Urbano desaturado con rojos destacados","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":-47,"c":51,"t":-8,"m":-9,"v":55,"g":30,"d":7,"l":0,"e":9,"gamma":0.93,"black":0.018,"fade":0.022,"shadow":[-7,6,6],"highlight":[9,9,-7]},{"id":23,"name":"Cine Night","description":"Halación rojiza de las luces existentes","bloom":17,"halation":88,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":4,"highlights":0,"sharpness":0,"s":30,"c":46,"t":-37,"m":8,"v":66,"g":34,"d":8,"l":0,"e":0,"gamma":0.89,"black":0.015,"fade":0,"shadow":[-19,7,30],"highlight":[11,-1,-5]},{"id":24,"name":"Infrared","description":"Falso color rosa de vegetación","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":100,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":44,"c":43,"t":-13,"m":15,"v":62,"g":20,"d":9,"l":0,"e":0,"gamma":0.94,"black":0.012,"fade":0,"shadow":[0,-6,9],"highlight":[0,2,7]},{"id":25,"name":"Silver Bypass","description":"Colores residuales y negros plateados","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":-4,"sharpness":0,"s":-58,"c":86,"t":-7,"m":0,"v":56,"g":35,"d":5,"l":0,"e":0,"gamma":0.97,"black":0.028,"fade":0,"shadow":[-5,-3,3],"highlight":[2,2,3]},{"id":26,"name":"Cyanotype","description":"Monocromía azul de Prusia","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":-80,"c":38,"t":0,"m":0,"v":46,"g":20,"d":5,"l":0,"e":0,"gamma":0.96,"black":0.012,"fade":0,"shadow":[0,0,0],"highlight":[0,0,0]},{"id":27,"name":"Film Soup","description":"Variación cromática espacial reproducible","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":47,"shift":94,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":44,"c":39,"t":12,"m":8,"v":53,"g":24,"d":17,"l":0,"e":5,"gamma":0.88,"black":0.01,"fade":0.012,"shadow":[2,-1,0],"highlight":[2,0,0]},{"id":28,"name":"Pocket 110","description":"Grano grueso y óptica de cámara compacta","bloom":0,"halation":0,"grainSize":5,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":47,"c":40,"t":13,"m":-8,"v":61,"g":72,"d":48,"l":0,"e":16,"gamma":0.91,"black":0.01,"fade":0.022,"shadow":[-6,0,-8],"highlight":[13,7,-15]},{"id":29,"name":"Retro 92","description":"Azules fríos y rojos cálidos analógicos","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":20,"c":30,"t":-17,"m":-4,"v":47,"g":38,"d":8,"l":0,"e":10,"gamma":0.88,"black":0.01,"fade":0.018,"shadow":[-10,2,20],"highlight":[14,2,-8]},{"id":30,"name":"Ortho Noir","description":"Blanco y negro sensible al azul y al verde","bloom":0,"halation":0,"grainSize":2,"leakSide":0,"leakSize":55,"leakHue":28,"seed":21,"shift":0,"brightness":0,"shadows":0,"highlights":0,"sharpness":0,"s":-100,"c":71,"t":0,"m":0,"v":67,"g":30,"d":6,"l":0,"e":0,"gamma":0.93,"black":0.025,"fade":0,"shadow":[0,0,0],"highlight":[0,0,0]}];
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

let jobSequence=0,workerActive=null,workerRoute='auto',lastHeavyRoute='CPU (principal)',lastWorkerError='';
function routeStatus(text){lastHeavyRoute=text;const el=document.getElementById('performance-status');if(el)el.textContent=text}
class WorkerUnavailable extends Error{constructor(message){super(message);this.name='WorkerUnavailable'}}
function runPerformanceJob(job,readBand,writeBand,progress,signal){
 if(workerRoute==='cpu'||typeof Worker==='undefined')return Promise.reject(new WorkerUnavailable('Worker desactivado o no compatible'));
 if(workerActive)return Promise.reject(Error('Ya hay un trabajo activo'));
 if(signal?.aborted)return Promise.reject(new DOMException('Cancelado','AbortError'));
 return new Promise((resolve,reject)=>{
  let worker;try{worker=new Worker('./engine/performance-worker.js',{type:'module',name:'Lomo PRO local'})}catch(e){reject(new WorkerUnavailable(e.message));return}
  const jobId=++jobSequence,t=performance.now();workerActive=worker;let started=false,closed=false;
  const clear=()=>{clearTimeout(timer);signal?.removeEventListener('abort',cancel);worker.terminate();if(workerActive===worker)workerActive=null};
  const finish=(error,result)=>{if(closed)return;closed=true;clear();error?reject(error):resolve({result,elapsedMs:Math.round(performance.now()-t),route:'Web Worker CPU'})};
  const cancel=()=>finish(new DOMException('Cancelado','AbortError'));
  const timer=setTimeout(()=>finish(new WorkerUnavailable('No se pudo iniciar Web Worker')),5000);
  signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted){cancel();return}
  worker.onerror=e=>{e.preventDefault();finish(started?Error('El proceso en segundo plano se interrumpió. Puede reintentar con CPU principal.'):new WorkerUnavailable(e.message||'Worker no compatible'))};
  worker.onmessageerror=()=>finish(started?Error('No se recibió el resultado de la operación.'):new WorkerUnavailable('No se pudo iniciar el trabajador'));
  worker.onmessage=async({data:m})=>{
   if(closed)return;
   if(m.type==='ready'){if(started||m.protocol!==1){finish(new WorkerUnavailable('Protocolo no compatible'));return}started=true;clearTimeout(timer);routeStatus('Web Worker CPU · cálculo local en segundo plano');try{worker.postMessage({type:'start',jobId,job})}catch(e){finish(new WorkerUnavailable(e.message))}return}
   if(m.jobId!==jobId)return;
   if(m.type==='progress'){progress?.(m.value);return}
   if(m.type==='done'){finish(null,m.result);return}
   if(m.type==='error'){const e=m.name==='AbortError'?new DOMException(m.error,'AbortError'):Error(m.error);finish(e);return}
   try{
    if(m.type==='read'){
     const original=await readBand(m.y,m.n);
     // The original may be a view into a decoded TIFF: copy only requested rows.
     const band=original.slice();if(closed)return;
     worker.postMessage({type:'response',jobId,id:m.id,band},[band.buffer]);
    }else if(m.type==='write'){await writeBand(m.band,m.y,m.n,m.w);if(!closed)worker.postMessage({type:'response',jobId,id:m.id})}
   }catch(e){if(!closed)finish(e)}
  };
 });
}
async function withPerformanceWorker(job,reader,writer,progress,signal,fallback){
 try{return await runPerformanceJob(job,reader,writer,progress,signal)}
 catch(e){if(e.name!=='WorkerUnavailable')throw e;lastWorkerError=e.message;routeStatus('CPU principal · '+e.message);const t=performance.now(),result=await fallback();return {result,elapsedMs:Math.round(performance.now()-t),route:'CPU principal',fallbackReason:e.message}}
}
class ByteLRU {
 constructor(limit){this.limit=limit;this.bytes=0;this.entries=new Map()}
 get(key){const v=this.entries.get(key);if(!v)return null;this.entries.delete(key);this.entries.set(key,v);return v.data}
 set(key,data){const size=data.byteLength+key.length*2;if(size>this.limit)return;const old=this.entries.get(key);if(old){this.bytes-=old.size;this.entries.delete(key)}while(this.bytes+size>this.limit&&this.entries.size){const k=this.entries.keys().next().value;this.bytes-=this.entries.get(k).size;this.entries.delete(k)}this.entries.set(key,{data,size});this.bytes+=size}
 clear(){this.entries.clear();this.bytes=0}
}
const previewCache=new ByteLRU(16*1024*1024);

// Historial de parámetros, nunca almacena ni copia imágenes.
const cloneState = value => JSON.parse(JSON.stringify(value));
class ParameterHistory {
  constructor(initial, limit=120){ this.limit=limit; this.entries=[{state:cloneState(initial),label:'Inicio'}]; this.index=0; this.branches=[]; this.versions=[]; this.group=null; }
  current(){return cloneState(this.entries[this.index].state)}
  commit(state,label='Ajuste',group=null){
    if(JSON.stringify(state)===JSON.stringify(this.entries[this.index].state))return false;
    const entry={state:cloneState(state),label};
    if(this.index<this.entries.length-1){
      this.branches.push({label:this.entries.at(-1).label,entries:cloneState(this.entries),index:this.entries.length-1});
      if(this.branches.length>12)this.branches.shift();
      this.entries=this.entries.slice(0,this.index+1);
    }
    if(group&&this.group===group&&this.index>0){this.entries[this.index]=entry;}
    else{this.entries.push(entry);this.index++;if(this.entries.length>this.limit){this.entries.shift();this.index--;}}
    this.group=group;return true;
  }
  endGroup(){this.group=null}
  go(index){this.endGroup();if(Number.isInteger(index)&&index>=0&&index<this.entries.length)this.index=index;return this.current()}
  undo(){return this.go(this.index-1)}
  redo(){return this.go(this.index+1)}
  restoreBranch(i){
    const b=this.branches[i];if(!b)return this.current();
    this.branches.splice(i,1);
    this.branches.push({label:this.entries.at(-1).label,entries:cloneState(this.entries),index:this.index});
    this.entries=cloneState(b.entries);this.index=b.index;this.endGroup();return this.current()
  }
  serialize(){return cloneState({version:1,entries:this.entries,index:this.index,branches:this.branches,versions:this.versions})}
}

const sceneRecommendations={retrato:'Dream',paisaje:'Green',urbana:'Cross Process',nocturna:'Amber',flores:'Vintage'};
function choosePreset(name){return PRESETS.find(p=>p.name===name)}
function saveBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
const safeName=s=>s.replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/^\.+/,'').slice(0,100)||'foto';
function resultName(name,p,fmt){fmt=fmt==='tiff16'?'tiff':fmt==='png16'?'png':fmt;return safeName(name.replace(/\.[^.]+$/,''))+'-lomo-'+safeName(p.name.toLowerCase())+'-'+p.i+'.'+fmt}
let codec=null,codecPromise=null;
async function getCodec(){return codec||(codec=await (codecPromise||=import('./engine/io.js')))}
function tiffFile(file){return /\.tiff?$/i.test(file?.name||'')||/^image\/(x-)?tiff$/i.test(file?.type||'')}
async function decodeFile(file,onProgress){
 if(tiffFile(file)){
  const io=await getCodec(),raster=await io.decodeTIFF(file,onProgress),preview=io.downsample16(raster,null,1100);
  const c=document.createElement('canvas');c.width=preview.width;c.height=preview.height;c.getContext('2d').putImageData(new ImageData(io.to8(preview.data),preview.width,preview.height),0,0);
  c.lomo16=raster;c.lomoPreview=preview;c.lomoFile=file;c.naturalWidth=raster.width;c.naturalHeight=raster.height;return c;
 }
 const url=URL.createObjectURL(file),pic=new Image();try{pic.src=url;await pic.decode();pic.lomoFile=file;return pic}finally{URL.revokeObjectURL(url)}
}
async function renderBlobCPU(pic,p,fmt,onProgress,signal,options={}){
 const w=pic.naturalWidth,h=pic.naturalHeight,io=await getCodec();
 const metadata=pic.lomoFile&&Object.values(options.meta||{}).some(Boolean)?io.selectMetadata(await io.readPhotoMetadata(pic.lomoFile),options.meta):{};
 if(w*h>io.TIFF_LIMIT||w<1||h<1)throw Error('La fotografía supera el límite compatible. No se reducirá su resolución.');
 const check=()=>{if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError')};check();
 // Crop only the band required from the decoded photo. TIFF has an existing decoded 16-bit raster.
 const input=document.createElement('canvas'),read8=(y,n)=>{input.width=w;input.height=n;const ctx=input.getContext('2d',{willReadFrequently:true});ctx.drawImage(pic,0,y,w,n,0,0,w,n);return ctx.getImageData(0,0,w,n).data};
 const raster=pic.lomo16||{width:w,height:h,readBand:read8};
 let c;
 try{
  if(io.geometry.geometryActive(p.geometry)){
   const plan=io.geometry.planGeometry(w,h,p.geometry),high=fmt==='tiff16'||fmt==='png16',g=io.geometry.geometryCollector(plan,high?Uint16Array:Uint8ClampedArray);
   const report=n=>onProgress?.(Math.round(n*.8));
   if(high){const source=pic.lomo16||{...raster,readBand:(y,n)=>Uint16Array.from(read8(y,n),x=>x*257)};await io.render16Bands(source,p,g.write,report,signal)}
   else await render8Bands(raster,p,io,g.write,report,signal,!!pic.lomo16);
   const result=g.finish();check();
   if(high)return await io.encodeRendered16(result,plan.width,plan.height,fmt,n=>onProgress?.(80+Math.round(.2*n)),signal,{profile:options.profile,metadata});
   c=document.createElement('canvas');c.width=plan.width;c.height=plan.height;const cx=c.getContext('2d');if(!cx)throw Error('Lienzo de salida no disponible.');
   cx.putImageData(new ImageData(result,plan.width,plan.height),0,0);const blob=await new Promise(r=>c.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));check();if(!blob)throw Error('Exportación fallida');onProgress?.(100);return io.embedMetadata(blob,metadata,'srgb');
  }
  if(fmt==='tiff16'||fmt==='png16'){
   const source=pic.lomo16||{...raster,readBand:(y,n)=>Uint16Array.from(read8(y,n),x=>x*257)};
   return await io.encode16(source,p,fmt,onProgress,signal,{profile:options.profile,metadata});
  }
  c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d',{willReadFrequently:true});if(!cx)throw Error('Lienzo de salida no disponible.');
  await render8Bands(raster,p,io,(result,y,n)=>cx.putImageData(new ImageData(result,w,n),0,y),onProgress,signal,!!pic.lomo16);
  check();const blob=await new Promise(r=>c.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));check();if(!blob)throw Error('Exportación fallida');return io.embedMetadata(blob,metadata,'srgb');
 }finally{input.width=input.height=1;if(c)c.width=c.height=1}
}

// Full-resolution work stays local, but runs in a dedicated Worker where supported.
// The source image remains in the main thread; at most one requested band is copied/ transferred.
async function renderBlob(pic,p,fmt,onProgress,signal,options={}){
 const io=await getCodec(),w=pic.naturalWidth,h=pic.naturalHeight,depth=['tiff16','png16'].includes(fmt)?16:8;
 if(w*h>io.TIFF_LIMIT||w<1||h<1)throw Error('La fotografía supera el límite compatible. No se reducirá su resolución.');
 const metadata=pic.lomoFile&&Object.values(options.meta||{}).some(Boolean)?io.selectMetadata(await io.readPhotoMetadata(pic.lomoFile),options.meta):{};
 const plan=io.geometry.planGeometry(w,h,p.geometry);let input=null,output=null,ctx2=null;
 const read=(y,n)=>{if(pic.lomo16)return pic.lomo16.data.subarray(y*w*4,(y+n)*w*4);input??=document.createElement('canvas');input.width=w;input.height=n;const c=input.getContext('2d',{willReadFrequently:true});c.drawImage(pic,0,y,w,n,0,0,w,n);return c.getImageData(0,0,w,n).data};
 const write=(band,y,n,width)=>{if(depth!==8||width!==plan.width||band.length!==width*n*4)throw Error('Banda de salida inesperada');if(!output){output=document.createElement('canvas');output.width=plan.width;output.height=plan.height;ctx2=output.getContext('2d',{willReadFrequently:true});if(!ctx2)throw Error('Lienzo de salida no disponible')}ctx2.putImageData(new ImageData(band,width,n),0,y)};
 try{
  const {result}=await withPerformanceWorker({kind:'export',width:w,height:h,params:p,format:fmt,depth,forceHigh:!!pic.lomo16,options:{profile:options.profile,metadata}},read,write,onProgress,signal,async()=>({blob:await renderBlobCPU(pic,p,fmt,onProgress,signal,options)}));
  if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');
  if(result.blob)return result.blob;
  if(!output||result.width!==output.width||result.height!==output.height)throw Error('Dimensiones de salida inesperadas');
  const blob=await new Promise(r=>output.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));
  if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');if(!blob)throw Error('Exportación fallida');onProgress?.(100);return io.embedMetadata(blob,metadata,'srgb');
 }finally{if(input)input.width=input.height=1;if(output)output.width=output.height=1}
}

function little(size,write){const buf=new Uint8Array(size);write(new DataView(buf.buffer));return buf}
function crc32(bytes){let crc=-1;for(const byte of bytes){crc^=byte;for(let j=0;j<8;j++)crc=(crc>>>1)^(-(crc&1)&0xedb88320)}return (crc^-1)>>>0}
async function zipFiles(files){let offset=0,centralSize=0;const local=[],central=[],enc=new TextEncoder();for(const f of files){const name=enc.encode(f.name),bytes=new Uint8Array(await f.blob.arrayBuffer()),n=bytes.length,crc=crc32(bytes);if(offset+n>0xffffffff)throw Error('ZIP demasiado grande');const header=little(30,d=>{d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint16(6,0x800,true);d.setUint32(14,crc,true);d.setUint32(18,n,true);d.setUint32(22,n,true);d.setUint16(26,name.length,true)});const record=little(46,d=>{d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint32(16,crc,true);d.setUint32(20,n,true);d.setUint32(24,n,true);d.setUint16(28,name.length,true);d.setUint32(42,offset,true)});local.push(header,name,bytes);central.push(record,name);offset+=30+name.length+n;centralSize+=46+name.length}const end=little(22,d=>{d.setUint32(0,0x06054b50,true);d.setUint16(8,files.length,true);d.setUint16(10,files.length,true);d.setUint32(12,centralSize,true);d.setUint32(16,offset,true)});return new Blob([...local,...central,end],{type:'application/zip'})}
function stats(data){let r=0,g=0,b=0,l=0,l2=0,s=0,n=data.length/4;for(let i=0;i<data.length;i+=4){const a=data[i],c=data[i+1],e=data[i+2],y=.2126*a+.7152*c+.0722*e;r+=a;g+=c;b+=e;l+=y;l2+=y*y;s+=Math.max(a,c,e)-Math.min(a,c,e)}return [(r-g)/n,(b-g)/n,l/n,Math.sqrt(Math.max(0,l2/n-(l/n)**2)),s/n]}
function samplePixels(pic){const c=document.createElement('canvas');c.width=96;c.height=Math.max(1,Math.round(96*pic.naturalHeight/pic.naturalWidth));if(c.height>96){c.width=Math.max(1,Math.round(c.width*96/c.height));c.height=96}const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(pic,0,0,c.width,c.height);return cx.getImageData(0,0,c.width,c.height)}
function matchReference(pic,ref){const d=samplePixels(pic),target=stats(samplePixels(ref).data);let match=null,best=Infinity;for(const p of PRESETS){const v=stats(filterPixels(d.data,d.width,d.height,{...p,i:75}));const score=v.reduce((sum,x,i)=>sum+(x-target[i])**2,0);if(score<best){best=score;match=p}}return match}
function parsePreset(obj){if(obj?.version!=='2.1'||!obj.controls||typeof obj.name!=='string')throw Error('Formato de preset V2.1 no válido');const base=choosePreset(obj.base);if(!base)throw Error('Filtro base desconocido');const p={...base,base:base.name,name:obj.name.trim().slice(0,50),description:'Personalizado'};if(!p.name)throw Error('Nombre vacío');for(const [key,,min,max] of controls){const v=obj.controls[key];if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw Error('Control inválido: '+key);p[key]=v}const seed=obj.controls.seed;if(!Number.isInteger(seed)||seed<0||seed>2147483647)throw Error('Semilla inválida');p.seed=seed;return p}
function initExtras(){
 $('#auto').onclick=()=>{select(choosePreset(sceneRecommendations[$('#scene').value]));status.textContent='Filtro recomendado aplicado (según tipo de escena).'};
 const menu=$('#compare-filter');for(const p of PRESETS){const o=document.createElement('option');o.value=p.name;o.textContent=p.name;menu.append(o)};menu.value='Classic';
 let left=null,specialLabel=null;function drawLeft(){if(!source)return;if(left){output(origCtx,source,left);$('#left-label').textContent=specialLabel||left.name+' '+left.i+' %'}else{putPreview(origCtx,source.data,source.width,source.height);$('#left-label').textContent='Original'}}
 window.drawCompareLeft=drawLeft;window.setCompareSnapshot=(p,label)=>{left=cloneState(p);specialLabel=label;drawLeft()};
 $('#compare-variant').onclick=()=>{specialLabel=null;left={...choosePreset(menu.value),i:+$('#compare-intensity').value};drawLeft();mode='compare';setMode()};$('#compare-intensity').oninput=()=>{$('#compare-intensity-value').textContent=$('#compare-intensity').value+' %';if(left&&!specialLabel){left.i=+$('#compare-intensity').value;drawLeft()}};
 $('#compare-original').onclick=()=>{left=null;specialLabel=null;drawLeft();mode='compare';setMode()};
 window.resetComparison=()=>{left=null;specialLabel=null;$('#left-label').textContent='Original'};
 $('#reference').onchange=async e=>{const f=e.target.files[0];if(!f||!img)return;const picture=img;status.textContent='Comparando características de color y contraste…';try{const ref=await decodeFile(f);if(img!==picture)throw Error();const matched=matchReference(picture,ref);select(matched);status.textContent='Aproximación de referencia: '+matched.name+' · puedes ajustar los controles.'}catch{status.textContent='No se pudo analizar la referencia.'}finally{e.target.value=''}};
 $('#export-preset').onclick=()=>{const p={version:'2.1',name:params.name,base:params.base||params.name,controls:Object.fromEntries([...controls.map(([k])=>[k,params[k]]),['seed',params.seed]])};saveBlob(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}),safeName(p.name)+'-lomo-v2.1.json');status.textContent='Preset JSON preparado.'};
 $('#import-preset').onclick=()=>$('#preset-file').click();
 $('#preset-file').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>100000)throw Error('Preset demasiado grande');const p=parsePreset(JSON.parse(await f.text()));if([...PRESETS,...saved].some(x=>x.name.toLowerCase()===p.name.toLowerCase()))p.name=p.name+' (importado '+Date.now()+')';saved.push(p);try{localStorage.setItem('lomo-custom',JSON.stringify(saved))}catch{}select(p);renderPresets();status.textContent='Preset importado.'}catch(err){status.textContent='No se pudo importar: '+err.message}finally{e.target.value=''}};
 $('#batch').onclick=()=>startBatch();initBatchButtons();
}
function exportSettings(){return {profile:$('#output-profile').value,quality:Math.max(.5,Math.min(1,Number($('#jpeg-quality').value)/100)),meta:{camera:$('#meta-camera').checked,date:$('#meta-date').checked,description:$('#meta-description').checked}}}
let batchJob=null;
function batchButtons(){const active=!!batchJob;$('#batch').disabled=active;$('#batch-cancel').hidden=!active;$('#batch-next').hidden=!active||batchJob.mode!=='individual'||!batchJob.ready;$('#batch-save-ready').hidden=!active||batchJob.mode!=='individual'||!batchJob.ready}
function finishBatch(message,job=batchJob){if(batchJob!==job)return;batchJob=null;endHeavy(job.lock);batchButtons();$('#batch-status').textContent=message}
function initBatchButtons(){$('#batch-cancel').onclick=()=>{if(batchJob){batchJob.cancelled=true;batchJob.controller?.abort();if(!batchJob.running)finishBatch('Lote cancelado. Las descargas previas se conservan.');else $('#batch-status').textContent='Cancelando lote…'}};
$('#batch-save-ready').onclick=()=>{if(!batchJob?.ready)return;saveBlob(batchJob.ready.blob,batchJob.ready.name);batchJob.downloaded++;batchJob.ready=null;batchButtons();nextIndividual()};
$('#batch-next').onclick=()=>{if(!batchJob?.ready)return;batchJob.ready=null;batchButtons();nextIndividual()};batchButtons()}
async function startBatch(){
 const files=Array.from($('#batch-files').files);if(!files.length){$('#batch-status').textContent='Selecciona fotografías.';return}if(files.length>100){$('#batch-status').textContent='Máximo 100 fotografías por lote.';return}
 const lock=startHeavy('lote fotográfico',s=>$('#batch-status').textContent=s);if(!lock)return;const job={lock,running:false,files,params:cloneState(params),format:$('#format').value,options:exportSettings(),mode:$('#batch-mode').value,index:0,downloaded:0,failed:0,ready:null,cancelled:false,controller:new AbortController()};if(!$('#batch-geometry').checked)delete job.params.geometry;batchJob=job;batchButtons();
 if(job.mode==='individual'){nextIndividual();return}
 const results=[];let total=0;job.running=true;try{for(let i=0;i<files.length;i++){
  if(job.cancelled)return;$('#batch-status').textContent='ZIP · '+(i+1)+' / '+files.length;await new Promise(r=>setTimeout(r,0));
  try{const pic=await decodeFile(files[i]),blob=await renderBlob(pic,job.params,job.format,n=>{if(batchJob===job)$('#batch-status').textContent='ZIP '+(i+1)+' / '+files.length+' · '+n+' %'},job.controller.signal,job.options);if(job.cancelled)return;if(total+blob.size>128*1024*1024){job.failed+=files.length-i;break}total+=blob.size;results.push({name:String(i+1).padStart(3,'0')+'-'+resultName(files[i].name,job.params,job.format),blob})}catch(e){if(job.cancelled)return;job.failed++}
 }
 if(!results.length)throw Error('Sin resultados. Para archivos grandes usa descargas individuales.');
 const zip=await zipFiles(results);if(job.cancelled)return;saveBlob(zip,'Lomo-'+safeName(job.params.name)+'-'+job.params.i+'.zip');finishBatch(results.length+' fotos en ZIP'+(job.failed?' · '+job.failed+' omitidas/fallidas (límite ZIP 128 MiB).':''));
 }catch(e){if(batchJob===job&&!job.cancelled)finishBatch(e.message)}finally{job.running=false;if(job.cancelled&&batchJob===job)finishBatch('Lote cancelado. Las descargas previas se conservan.',job)}
}
async function nextIndividual(){const job=batchJob;if(!job||job.cancelled)return;if(job.index>=job.files.length){finishBatch(job.downloaded+' descargadas · '+job.failed+' fallidas.');return}const index=job.index++,file=job.files[index];job.running=true;$('#batch-status').textContent='Individual '+(index+1)+' / '+job.files.length;
 try{const pic=await decodeFile(file),blob=await renderBlob(pic,job.params,job.format,n=>{if(batchJob===job)$('#batch-status').textContent='Individual '+(index+1)+' / '+job.files.length+' · '+n+' %'},job.controller.signal,job.options);
 if(batchJob!==job||job.cancelled)return;job.ready={name:String(index+1).padStart(3,'0')+'-'+resultName(file.name,job.params,job.format),blob};$('#batch-status').textContent='Lista: '+file.name+' · descarga o salta para seguir';batchButtons()
 }catch(e){if(batchJob!==job||job.cancelled)return;job.failed++;setTimeout(nextIndividual,0)}finally{job.running=false;if(job.cancelled&&batchJob===job)finishBatch('Lote cancelado. Las descargas previas se conservan.',job)}}

async function initTonal(){
 try{
 const io=await getCodec(),t=io.tonal;
 const layers=()=>params.tonal||t.defaultTonal(),layer=id=>layers().find(l=>l.id===id);
 let lc='rgb',cc='rgb',idx=0,drag=null,full=null,fullJob=null,picker=null;
 const fullModule=await import('./engine/full-histogram.js');
 const imageKey=()=>JSON.stringify([imageToken,params,$('#format').value]);
 $('#histogram-full').onclick=async()=>{
  if(fullJob||!img)return;const token=startHeavy('histograma completo',s=>$('#histogram-full-status').textContent=s);if(!token)return;const job=fullJob=new AbortController(),key=imageKey(),pic=img,p=cloneState(params),w=pic.naturalWidth,h=pic.naturalHeight,depth=['tiff16','png16'].includes($('#format').value)?16:8;let c;
  $('#histogram-full').disabled=true;$('#histogram-cancel').hidden=false;full=null;
  try {const raster=pic.lomo16||{width:w,height:h,readBand:(y,n)=>{c.width=w;c.height=n;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(pic,0,y,w,n,0,0,w,n);const d=cx.getImageData(0,0,w,n).data;return depth===16?Uint16Array.from(d,x=>x*257):d}};
   if(!pic.lomo16)c=document.createElement('canvas');
   const progress=n=>$('#histogram-full-status').textContent='Analizando '+n+' %';let hs;
   const fallback=async()=>{
    if(io.geometry.geometryActive(p.geometry)){
     const mod=await import('./engine/stream-histogram.js'),plan=io.geometry.planGeometry(w,h,p.geometry),Type=depth===16?Uint16Array:Uint8ClampedArray,edited=mod.geometryHistogramCollector(plan,Type),orig=mod.geometryHistogramCollector(plan,Type),write=(result,y,n,input)=>{edited.write(result,y,n);orig.write(depth===8&&input instanceof Uint16Array?io.to8(input):input,y,n)};
     if(depth===16)await io.render16Bands(raster,p,write,progress,job.signal);else await render8Bands(raster,p,io,write,progress,job.signal,!!pic.lomo16);
     return {edited:edited.finish(),original:orig.finish(),width:plan.width,height:plan.height,geometryStreaming:true};
    }
    return depth===16?await fullModule.fullHistogram(raster,p,progress,job.signal):await histogram8Bands(raster,p,io,progress,job.signal,!!pic.lomo16);
   };
   const result=await withPerformanceWorker({kind:'histogram',width:w,height:h,params:p,depth,forceHigh:!!pic.lomo16},(y,n)=>raster.data?raster.data.subarray(y*w*4,(y+n)*w*4):raster.readBand(y,n),null,progress,job.signal,fallback);hs=result.result;
   if(key!==imageKey())throw Error('El ajuste cambió durante el análisis. Recalcula.');full={key,...hs};$('#histogram-full-status').textContent=hs.width+' × '+hs.height+' px · '+result.route+' · salida sRGB '+depth+' bits antes del perfil ICC y codificación.';draw();
  }catch(e){$('#histogram-full-status').textContent=e.name==='AbortError'?'Análisis cancelado.':e.message}
  finally{if(c)c.width=c.height=1;fullJob=null;$('#histogram-full').disabled=false;$('#histogram-cancel').hidden=true;endHeavy(token)}
 };
 $('#histogram-cancel').onclick=()=>fullJob?.abort();
 $('#histogram-preview').onclick=()=>{full=null;$('#histogram-full-status').textContent='Vista previa activa.';draw()};
 function overlay(){const cv=$('#clip-overlay');cv.hidden=!$('#histogram-overlay').checked||mode==='before';if(cv.hidden||!source)return;cv.width=canvas.width;cv.height=canvas.height;cv.style.clipPath=canvas.style.clipPath;const cp=cv.getContext('2d');const d=ctx.getImageData(0,0,canvas.width,canvas.height);cp.putImageData(new ImageData(fullModule.clippingOverlay(d.data,+$('#histogram-threshold').value),d.width,d.height),0,0)}
 window.syncClippingOverlay=overlay;
 $('#histogram-overlay').onchange=overlay;
 for(const el of document.querySelectorAll('[data-picker]'))el.onclick=()=>{picker=el.dataset.picker;wrap.style.cursor='crosshair';$('#picker-info').textContent='Selecciona un punto de la fotografía original. Esc para cancelar.'};
 function cancelPicker(){picker=null;wrap.style.cursor='';$('#picker-info').textContent='Muestreo de la foto original, independiente de la comparación.'}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&picker)cancelPicker()});
 wrap.addEventListener('click',e=>{if(!picker||!source||e.target.closest('#divider'))return;
  const r=wrap.getBoundingClientRect(),plan=previewPlan(),[sx,sy]=io.geometry.pointInSource(plan,(e.clientX-r.left)/r.width*plan.width-.5,(e.clientY-r.top)/r.height*plan.height-.5),x=Math.round(sx),y=Math.round(sy);
  if(x<0||y<0||x>=source.width||y>=source.height)return;const d=source.data16||source.data,k=(y*source.width+x)*4;if(!d[k+3]){$('#picker-info').textContent='Punto transparente: elige otro.';return}const rgb=Array.from(d.subarray(k,k+3),v=>d instanceof Uint16Array?v/257:v),kind=picker;
  try{const values=t.sampledLevels(layer('levels').channels,lc,rgb,kind);update('levels',l=>l.channels=values,'Cuentagotas '+({black:'negro',gray:'gris',white:'blanco'}[kind]));cancelPicker();$('#picker-info').textContent='Muestra RGB '+rgb.map(v=>Math.round(v)).join(' / ')}catch(err){$('#picker-info').textContent=err.message}
 });
 const colors={rgb:'#e1e6e2',lum:'#fff',r:'#ed6666',g:'#71cf8b',b:'#729af1'};
 const update=(id,change,label,group=null)=>{const a=cloneState(layers());change(a.find(l=>l.id===id));params.tonal=a;record(label,group);sync();schedule()};
 const setCurve=(p,label,group=null)=>update('curves',l=>l.channels[cc]=t.normalizeCurve(p),label,group);
 for(const id of ['levels','curves']){
  $('#'+id+'-channel').replaceChildren(...t.channels.map(k=>new Option(t.channelLabels[k],k)));
  $('#'+id+'-enabled').onchange=e=>update(id,l=>l.enabled=e.target.checked,id==='levels'?'Niveles · visibilidad':'Curvas · visibilidad');
  $('#'+id+'-stage').onchange=e=>update(id,l=>l.stage=e.target.value,'Posición '+id);
  $('#'+id+'-opacity').onchange=e=>update(id,l=>l.opacity=Math.max(0,Math.min(100,+e.target.value||0)),'Opacidad '+id);
  $('#'+id+'-reset').onclick=()=>update(id,l=>{Object.assign(l,t.defaultTonal().find(x=>x.id===id))},'Restablecer '+id)
 }
 $('#levels-channel').onchange=e=>{lc=e.target.value;sync()};$('#curves-channel').onchange=e=>{cc=e.target.value;idx=0;sync()};
 const keys=Object.keys(t.baseLevels());
 for(const key of keys)$('#level-'+key).onchange=()=>update('levels',l=>l.channels[lc]=t.normalizeLevels(Object.fromEntries(keys.map(k=>[k,+$('#level-'+k).value]))),'Niveles · '+t.channelLabels[lc]);
 $('#levels-auto').onclick=()=>{if(!source)return;const b=t.histogram(source.data16||source.data).bins[lc==='rgb'?'lum':lc],black=t.percentile(b,.005),white=t.percentile(b,.995);if(black>=white){status.textContent='Rango insuficiente para autoajuste.';return}update('levels',l=>l.channels[lc]={...t.baseLevels(),black,white},'Niveles automáticos')};
 const points=()=>t.normalizeCurve(layer('curves').channels[cc]||t.baseCurve());
 $('#curve-preset').replaceChildren(new Option('Selecciona curva',''),...Object.keys(t.presets).map(n=>new Option(n,n)));
 $('#curve-preset').onchange=e=>{if(t.presets[e.target.value]){idx=0;setCurve(t.presets[e.target.value],'Curva '+e.target.value)}e.target.value=''};
 $('#curve-point').onchange=e=>{idx=+e.target.value;sync()};
 function movePoint(x,y,group=null){const p=points();p[idx]=[idx===0?0:idx===p.length-1?255:Math.max(p[idx-1][0]+1,Math.min(p[idx+1][0]-1,Math.round(x))),Math.max(0,Math.min(255,Math.round(y)))];setCurve(p,'Curvas · '+t.channelLabels[cc],group)}
 $('#curve-x').onchange=$('#curve-y').onchange=()=>movePoint(+$('#curve-x').value,+$('#curve-y').value);
 $('#curve-add').onclick=()=>{const p=points();if(p.length>=16)return;let j=0;for(let i=1;i<p.length-1;i++)if(p[i+1][0]-p[i][0]>p[j+1][0]-p[j][0])j=i;if(p[j+1][0]-p[j][0]<2)return;const x=Math.round((p[j+1][0]+p[j][0])/2);p.splice(j+1,0,[x,Math.round(t.curveFunction(p)(x/255)*255)]);idx=j+1;setCurve(p,'Añadir punto')};
 $('#curve-remove').onclick=()=>{const p=points();if(idx===0||idx===p.length-1)return;p.splice(idx,1);idx--;setCurve(p,'Quitar punto')};
 $('#tonal-order').onclick=()=>{params.tonal=cloneState(layers()).reverse();record('Cambiar orden tonal');sync();schedule()};
 const graph=$('#curve-graph'),coordinates=e=>{const r=graph.getBoundingClientRect();return [(e.clientX-r.left)/r.width*255,(1-(e.clientY-r.top)/r.height)*255]};
 graph.onpointerdown=e=>{const [x,y]=coordinates(e),p=points();let near=p.findIndex(v=>Math.hypot(v[0]-x,v[1]-y)<20);if(near<0){if(p.length>=16)return;const px=Math.max(1,Math.min(254,Math.round(x)));if(p.some(v=>v[0]===px))return;p.push([px,Math.max(0,Math.min(255,Math.round(y)))]);p.sort((a,b)=>a[0]-b[0]);near=p.findIndex(v=>v[0]===px);idx=near;setCurve(p,'Añadir punto')}idx=near;drag=e.pointerId;endSlider();graph.setPointerCapture(e.pointerId);sync()};
 graph.onpointermove=e=>{if(drag===e.pointerId)movePoint(...coordinates(e),'curve-drag')};graph.onpointerup=graph.onpointercancel=()=>{drag=null;endSlider()};
 function sync(){
  for(const id of ['levels','curves']){const l=layer(id);$('#'+id+'-enabled').checked=l.enabled;$('#'+id+'-stage').value=l.stage;$('#'+id+'-opacity').value=l.opacity}
  const v=t.normalizeLevels(layer('levels').channels[lc]);for(const k of keys)$('#level-'+k).value=v[k];
  const p=points();idx=Math.min(idx,p.length-1);$('#curve-point').replaceChildren(...p.map((v,i)=>new Option((i+1)+': '+v.join(' → '),String(i))));$('#curve-point').value=String(idx);$('#curve-x').value=p[idx][0];$('#curve-y').value=p[idx][1];$('#curve-x').disabled=$('#curve-remove').disabled=idx===0||idx===p.length-1;
  $('#tonal-order').textContent=layers().map(l=>l.id==='levels'?'Niveles':'Curvas').join(' → ')+' · Cambiar';
  const c=graph.getContext('2d'),w=graph.width,h=graph.height;c.fillStyle='#141b17';c.fillRect(0,0,w,h);c.strokeStyle='#405046';c.lineWidth=1;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke()}
  const f=t.curveFunction(p);c.strokeStyle=colors[cc];c.lineWidth=2;c.beginPath();for(let x=0;x<w;x++){let y=h-f(x/(w-1))*h;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();p.forEach((v,i)=>{c.fillStyle=i===idx?'#d4df8a':colors[cc];c.beginPath();c.arc(v[0]/255*(w-1),(1-v[1]/255)*(h-1),i===idx?6:4,0,Math.PI*2);c.fill()})
 }
 function draw(){
  if(!source)return;overlay();if(full&&full.key!==imageKey()){full=null;$('#histogram-full-status').textContent='Ajuste cambiado; vuelve a calcular el histograma completo.'}if(!$('#histogram-panel').open)return;const chart=$('#histogram-graph'),c=chart.getContext('2d'),w=chart.width,h=chart.height;
  const mode=$('#histogram-source').value,ch=$('#histogram-channel').value,log=$('#histogram-log').checked,series=ch==='rgb'?['r','g','b']:[ch];
  const list=[];if(mode!=='edited')list.push(['Original',(full?.original||t.histogram(geometryPreviewData(source.data16||source.data,source.width,source.height).data))]);if(mode!=='original')list.push(['Resultado',(full?.edited||t.histogram(ctx.getImageData(0,0,canvas.width,canvas.height).data))]);
  const scale=v=>log?Math.log1p(v):v;let max=1;for(const [,hs] of list)for(const k of series)for(const v of hs.bins[k])max=Math.max(max,scale(v));
  c.fillStyle='#141b17';c.fillRect(0,0,w,h);for(const [name,hs] of list)for(const k of series){const bins=hs.bins[k];c.beginPath();c.moveTo(0,h);for(let i=0;i<256;i++)c.lineTo(i/255*w,h-scale(bins[i])/max*(h-5));c.lineTo(w,h);c.closePath();c.fillStyle=colors[k];c.globalAlpha=name==='Original'?.20:.4;c.fill();c.strokeStyle=colors[k];c.globalAlpha=.85;c.stroke()}c.globalAlpha=1;
  const threshold=+$('#histogram-threshold').value||0;$('#histogram-info').textContent=(full?'Resolución completa · ':'Vista previa · ')+list.map(([name,hs])=>name+': '+series.map(k=>{const {low,high}=t.clippingCounts(hs.bins[k],threshold);return t.channelLabels[k]+' sombras '+(100*low/Math.max(1,hs.n)).toFixed(1)+'%, luces '+(100*high/Math.max(1,hs.n)).toFixed(1)+'%'}).join(' · ')).join(' / ')
 }
 for(const id of ['histogram-source','histogram-channel','histogram-log','histogram-threshold'])$('#'+id).onchange=draw;
 $('#format').addEventListener('change',draw);$('#histogram-panel').ontoggle=draw;window.syncTonal=sync;window.drawTonalHistogram=draw;sync();schedule();
 }catch(e){status.textContent='Ajustes tonales no disponibles: '+e.message}
}

async function initLayers(){
 try{
 const io=await getCodec(),api=io.layers,types=api.adjustmentTypes,selectedBox=$('#layer-select');
 let selected='lomo',counter=0,paint=null;
 const nodes=()=>params.layers||[],current=()=>selected==='lomo'?params.lomo||api.defaultLomo():nodes().find(l=>l.id===selected);
 function mutate(fn,label,group=null){const a=cloneState(nodes()),base=cloneState(params.lomo||api.defaultLomo());fn(a,base);params.layers=a;params.lomo=base;record(label,group);sync();schedule()}
 const edit=(fn,label,group=null)=>mutate((a,l)=>fn(selected==='lomo'?l:a.find(x=>x.id===selected)),label,group);
 const make=(tag,label)=>{const e=document.createElement(tag);if(label)e.textContent=label;return e};
 const field=(root,label,input)=>{const l=make('label',label);l.htmlFor=input.id;root.append(l,input)};
 let uid=0;function number(root,label,val,min,max,step,onChange){const i=make('input');i.type='number';i.id='layer-input-'+(++uid);i.min=min;i.max=max;i.step=step;i.value=val;i.onchange=()=>onChange(Math.max(min,Math.min(max,Number(i.value)||0)));field(root,label,i);return i}
 function textField(root,label,val,onChange){const i=make('input');i.type='text';i.maxLength=80;i.id='layer-input-'+(++uid);i.value=val||'';i.onchange=()=>onChange(i.value.trim());field(root,label,i)}
 function selectField(root,label,map,val,onChange){const i=make('select');i.id='layer-input-'+(++uid);i.replaceChildren(...Object.entries(map).map(([v,n])=>new Option(n,v)));i.value=val;i.onchange=()=>onChange(i.value);field(root,label,i)}
 function check(root,label,value,onChange){const i=make('input');i.type='checkbox';i.id='layer-input-'+(++uid);i.checked=value;i.onchange=()=>onChange(i.checked);field(root,label,i)}
 const addButton=(root,label,click)=>{const b=make('button',label);b.type='button';b.onclick=click;root.append(b);return b};
 function sync(){
  if(!current())selected='lomo';const c=current(),list=nodes(),isLomo=selected==='lomo';
  selectedBox.replaceChildren(new Option('Filtro Lomo','lomo'),...list.map((l,i)=>new Option((i+1)+'. '+(l.stage==='pre'?'Antes':'Después')+' · '+l.name+(l.enabled?'':' (desactivada)'),l.id)));selectedBox.value=selected;
  const n=list.findIndex(l=>l.id===selected);$('#layer-up').disabled=isLomo||n===0;$('#layer-down').disabled=isLomo||n===list.length-1;$('#layer-delete').disabled=isLomo;$('#layer-duplicate').disabled=isLomo;$('#layer-add').disabled=list.length>=32;
  const root=$('#layer-edit');root.replaceChildren();$('#layer-isolate-group').disabled=isLomo||!c.group;const fields=make('div');fields.className='tonal-fields';root.append(fields);
  if(!isLomo){textField(fields,'Nombre',c.name,v=>edit(l=>l.name=v||types[l.type].label,'Renombrar capa'));selectField(fields,'Posición',{pre:'Antes de Lomo',post:'Después de Lomo'},c.stage,v=>edit(l=>l.stage=v,'Posición de capa'));textField(fields,'Grupo',c.group,v=>edit(l=>l.group=v,'Grupo de capa'))}
  check(fields,'Visible',c.enabled,v=>edit(l=>l.enabled=v,'Visibilidad de capa'));
  number(fields,'Opacidad %',c.opacity,0,100,1,v=>edit(l=>l.opacity=v,'Opacidad capa'));
  selectField(fields,'Fusión',api.blendNames,c.mode||'normal',v=>edit(l=>l.mode=v,'Modo de fusión'));
  if(!isLomo)for(const [k,label,min,max,step,def] of types[c.type].fields)number(fields,label,c.params[k]??def,min,max,step,v=>edit(l=>l.params[k]=v,'Capa · '+label));
  const mask=c.mask||api.defaultMask();selectField(fields,'Máscara',api.maskNames,mask.type,v=>edit(l=>l.mask=api.defaultMask(v),'Tipo de máscara'));
  if(mask.type!=='none'){
   check(fields,'Máscara activa',mask.enabled,v=>edit(l=>l.mask.enabled=v,'Visibilidad máscara'));
   check(fields,'Invertir',mask.invert,v=>edit(l=>l.mask.invert=v,'Invertir máscara'));
   number(fields,'Densidad %',mask.density,0,100,1,v=>edit(l=>l.mask.density=v,'Densidad máscara'));number(fields,'Transición %',mask.feather,1,100,1,v=>edit(l=>l.mask.feather=v,'Transición máscara'));
   if(['linear','radial'].includes(mask.type)){for(const k of ['x','y'])number(fields,'Centro '+k.toUpperCase()+' %',mask[k],0,100,1,v=>edit(l=>l.mask[k]=v,'Centro máscara'));if(mask.type==='linear')number(fields,'Ángulo',mask.angle,-180,180,1,v=>edit(l=>l.mask.angle=v,'Ángulo máscara'));else number(fields,'Radio %',mask.radius,1,100,1,v=>edit(l=>l.mask.radius=v,'Radio máscara'))}
   if(mask.type==='lum')for(const [k,label] of [['min','Luminosidad mínima'],['max','Luminosidad máxima']])number(fields,label,mask[k],0,100,1,v=>edit(l=>l.mask[k]=v,'Rango máscara'));
   if(mask.type==='color'){const input=make('input');input.type='color';input.value=mask.color;input.id='layer-color';input.onchange=()=>edit(l=>l.mask.color=input.value,'Color máscara');field(fields,'Color de máscara',input);number(fields,'Tolerancia %',mask.tolerance,0,100,1,v=>edit(l=>l.mask.tolerance=v,'Tolerancia máscara'))}
   if(mask.type==='brush'){
    number(fields,'Tamaño %',mask.brushSize,1,20,1,v=>edit(l=>l.mask.brushSize=v,'Tamaño pincel'));number(fields,'Dureza',mask.hardness,0,100,1,v=>edit(l=>l.mask.hardness=v,'Dureza pincel'));number(fields,'Flujo',mask.flow,1,100,1,v=>edit(l=>l.mask.flow=v,'Flujo pincel'));check(fields,'Borrar',mask.erase,v=>edit(l=>l.mask.erase=v,'Borrador'));
    const c=make('canvas');c.width=280;c.height=source?Math.max(80,Math.round(280*source.height/source.width)):180;c.className='tonal-graph';c.setAttribute('aria-label','Pintar máscara sobre original');root.append(c);const g=c.getContext('2d');if(source){const temp=make('canvas');temp.width=source.width;temp.height=source.height;temp.getContext('2d').putImageData(source,0,0);g.drawImage(temp,0,0,c.width,c.height)}else{g.fillStyle='#18221b';g.fillRect(0,0,c.width,c.height)}
    const drawStroke=s=>{g.fillStyle=s.erase?'rgba(0,0,0,.4)':'rgba(210,230,130,.4)';g.beginPath();g.arc(s.x*c.width,s.y*c.height,s.r*c.width,0,Math.PI*2);g.fill()};
    for(const s of mask.strokes||[])drawStroke(s);
    function point(e){const r=c.getBoundingClientRect();return {x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)),r:mask.brushSize/100,hardness:mask.hardness/100,flow:mask.flow/100,erase:mask.erase}}
    c.onpointerdown=e=>{paint={id:e.pointerId,strokes:[]};c.setPointerCapture(e.pointerId);const s=point(e);paint.strokes.push(s);drawStroke(s)};
    c.onpointermove=e=>{if(paint?.id!==e.pointerId||paint.strokes.length>=1200)return;const s=point(e);if(Math.hypot(s.x-paint.strokes.at(-1).x,s.y-paint.strokes.at(-1).y)>.006){paint.strokes.push(s);drawStroke(s)}};
    c.onpointerup=c.onpointercancel=()=>{if(!paint)return;const s=paint.strokes;paint=null;edit(l=>l.mask.strokes=[...(l.mask.strokes||[]),...s].slice(0,1200),'Trazo pincel')};addButton(root,'Limpiar pincel',()=>edit(l=>l.mask.strokes=[],'Limpiar pincel'));
   }
   const secondary=mask.combine?.mask||api.defaultMask(),secondaryTypes=Object.fromEntries(Object.entries(api.maskNames).filter(([k])=>k!=='brush'));
   selectField(fields,'Segunda máscara',secondaryTypes,secondary.type,v=>edit(l=>{if(v==='none')delete l.mask.combine;else l.mask.combine={op:'union',mask:api.defaultMask(v)}},'Combinar máscaras'));
   if(secondary.type!=='none'){
    selectField(fields,'Combinación',api.combineNames,mask.combine.op,v=>edit(l=>l.mask.combine.op=v,'Operación máscara'));
    const updateSecondary=(key,v)=>edit(l=>l.mask.combine.mask[key]=v,'Segunda máscara · '+key);
    check(fields,'Invertir segunda',secondary.invert,v=>updateSecondary('invert',v));number(fields,'Densidad segunda',secondary.density,0,100,1,v=>updateSecondary('density',v));number(fields,'Transición segunda',secondary.feather,1,100,1,v=>updateSecondary('feather',v));
    if(['linear','radial'].includes(secondary.type)){for(const k of ['x','y'])number(fields,'Centro 2 '+k,secondary[k],0,100,1,v=>updateSecondary(k,v));if(secondary.type==='linear')number(fields,'Ángulo 2',secondary.angle,-180,180,1,v=>updateSecondary('angle',v));else number(fields,'Radio 2',secondary.radius,1,100,1,v=>updateSecondary('radius',v))}
    if(secondary.type==='lum')for(const k of ['min','max'])number(fields,'Luminosidad 2 '+k,secondary[k],0,100,1,v=>updateSecondary(k,v));
    if(secondary.type==='color'){const input=make('input');input.type='color';input.value=secondary.color;input.id='layer-color-secondary';input.onchange=()=>updateSecondary('color',input.value);field(fields,'Color 2',input);number(fields,'Tolerancia 2',secondary.tolerance,0,100,1,v=>updateSecondary('tolerance',v))}
   }
   if(source){const btn=addButton(root,'Ver máscara sobre original',()=>{if(root.querySelector('.mask-preview')){root.querySelector('.mask-preview').remove();return}const view=make('canvas');view.className='tonal-graph mask-preview';view.width=280;view.height=Math.max(1,Math.round(280*source.height/source.width));const t=make('canvas');t.width=source.width;t.height=source.height;t.getContext('2d').putImageData(source,0,0);const ctx=view.getContext('2d');ctx.drawImage(t,0,0,view.width,view.height);const raster=ctx.getImageData(0,0,view.width,view.height),fn=api.compileMask(mask);for(let y=0;y<view.height;y++)for(let x=0;x<view.width;x++){const i=(y*view.width+x)*4,v=Math.round(255*fn(x/Math.max(1,view.width-1),y/Math.max(1,view.height-1),raster.data[i]/255,raster.data[i+1]/255,raster.data[i+2]/255));raster.data[i]=raster.data[i+1]=raster.data[i+2]=v}ctx.putImageData(raster,0,0);root.append(view)});btn.title='Previsualización aproximada de la cobertura sobre el original'}
  }
  if(!isLomo&&c.group){const buttons=make('div');buttons.className='tonal-actions';root.append(buttons);for(const state of [true,false])addButton(buttons,state?'Activar grupo':'Desactivar grupo',()=>mutate(a=>a.filter(l=>l.group===c.group).forEach(l=>l.enabled=state),'Visibilidad del grupo'))}
  $('#layers-info').textContent=list.length+' / 32 capas adicionales · '+(isLomo?'Filtro Lomo independiente':c.name)+' · sin alterar la geometría';
 }
 function isolate(group=false){if(!source)return;try{const p=api.isolatedRecipe(params,selected,group);window.resetComparison?.();window.setCompareSnapshot?.(p,'Aislado · '+(group?current().group:current().name||'Filtro Lomo')+' (captura)');mode='compare';setMode();$('#layers-info').textContent='Izquierda: captura aislada. Derecha y exportación: edición completa.'}catch(e){status.textContent=e.message}}
 $('#layer-isolate').onclick=()=>isolate(false);
 $('#layer-isolate-group').onclick=()=>isolate(true);
 $('#layer-isolate-exit').onclick=()=>$('#compare-original').click();
 selectedBox.onchange=e=>{selected=e.target.value;sync()};$('#layer-type').replaceChildren(...Object.entries(types).map(([k,v])=>new Option(v.label,k)));
 const nextId=()=>Date.now().toString(36)+'-'+(++counter);
 $('#layer-add').onclick=()=>{if(nodes().length>=32)return;const l=api.createLayer($('#layer-type').value,nextId());selected=l.id;mutate(a=>a.push(l),'Añadir '+l.name)};
 $('#layer-delete').onclick=()=>{const id=selected;selected='lomo';mutate(a=>a.splice(a.findIndex(x=>x.id===id),1),'Eliminar capa')};
 $('#layer-duplicate').onclick=()=>{if(nodes().length>=32)return;const l=cloneState(current());l.id=nextId();l.name+=' (copia)';selected=l.id;mutate(a=>a.push(l),'Duplicar capa')};
 for(const [id,d] of [['layer-up',-1],['layer-down',1]])$('#'+id).onclick=()=>mutate(a=>{const i=a.findIndex(x=>x.id===selected),j=i+d;if(i>=0&&j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]]},'Reordenar capas');
 window.syncLayers=sync;sync();
 }catch(e){status.textContent='Capas no disponibles: '+e.message}
}

async function initProjects(){
 try{
 const {project}=await getCodec();let busy=false;
 function sync(){const versions=history.versions||[],list=$('#version-list'),prior=list.value;list.replaceChildren(...versions.map((v,i)=>new Option(v.label,String(i))));if(versions[Number(prior)]&&prior!=='')list.value=prior;$('#version-compare').disabled=$('#version-restore').disabled=!versions.length;$('#project-portable').disabled=!sourceFile||busy;$('#project-save').disabled=busy;$('#project-open').disabled=busy}
 function message(s){$('#project-info').textContent=s;status.textContent=s}
 async function save(portable){if(!img||busy)return;busy=true;sync();try{const file=sourceFile,scene=activeScene,current=history.serialize();let source;if(file){message('Calculando huella del original…');source={kind:'file',name:file.name,mime:file.type,hash:await project.fingerprint(file)}}else if(scene)source={kind:'scene',key:scene};else throw Error('Carga una fotografía primero');const blob=project.makeProject({source,history:current},portable?file:null);saveBlob(blob,safeName(fileName)+(portable?'-portatil':'')+'.lomopro');message('Proyecto preparado · '+(portable?'portátil':'ligero'))}catch(e){message(e.message)}finally{busy=false;sync()}}
 async function restoreProject(p){
  if(p.source.kind==='scene'){const name=p.source.key.split('/').pop();$('#samples').value=name;if(!await setImage(p.source.key,'Muestra '+$('#samples').selectedOptions[0].textContent))throw Error('No se pudo abrir la escena')}
  else if(p.original){const file=new File([p.original],p.source.name,{type:p.source.mime||'application/octet-stream'});if(!await setImage(null,file.name,true,file))throw Error('No se pudo abrir original incluido')}
  else {if(!sourceFile||await project.fingerprint(sourceFile)!==p.source.hash)throw Error('Abre primero el original '+p.source.name+' y vuelve a abrir el proyecto ligero.')}
  const restored=new ParameterHistory(p.history.entries[0].state);Object.assign(restored,{entries:p.history.entries,index:p.history.index,branches:p.history.branches,versions:p.history.versions});history=restored;if(activeScene)sceneHistories.set(activeScene,history);restoreState(history.current());message('Proyecto restaurado · '+history.entries.length+' estados');
 }
 $('#project-save').onclick=()=>save(false);$('#project-portable').onclick=()=>save(true);$('#project-open').onclick=()=>$('#project-file').click();
 $('#project-file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||busy)return;busy=true;sync();try{
  message('Validando proyecto…');const p=await project.readProject(f,PRESETS,controls);
  await restoreProject(p);
 }catch(err){message('No se pudo abrir proyecto: '+err.message)}finally{busy=false;sync()}};
 $('#version-save').onclick=()=>{if(!source)return;if(history.versions.length>=24){message('Máximo de 24 versiones por proyecto.');return}const label=prompt('Nombre de la versión','Versión '+(history.versions.length+1));if(!label?.trim())return;history.versions.push({label:label.trim().slice(0,80),state:snapshot()});sync();$('#version-list').value=String(history.versions.length-1);message('Versión guardada en la sesión; exporta el proyecto para conservarla.');window.queueRecovery?.()};
 $('#version-restore').onclick=()=>{const v=history.versions[Number($('#version-list').value)];if(!v)return;history.commit(v.state,'Restaurar '+v.label);restoreState(history.current());message('Versión restaurada')};
 $('#version-compare').onclick=()=>{const v=history.versions[Number($('#version-list').value)];if(!v||!source)return;window.resetComparison?.();window.setCompareSnapshot?.(v.state.params,v.label+' · encuadre actual');mode='compare';setMode();message('Comparando versión con ajuste actual')};
 window.syncProjects=sync;sync();
 // Recovery is off at every new load, preventing overwrite before a user restores a prior draft.
 const rec=await import('./engine/recovery.js');let timer=null,writing=false,pending=false,hashFile=null,hashValue=null;
 const draftStatus=msg=>$('#recovery-status').textContent=msg;
 async function refreshDraft(){try{const data=await rec.readRecovery();$('#recovery-restore').disabled=$('#recovery-delete').disabled=!data;return data}catch(e){draftStatus('Recuperación no disponible: '+e.message);return null}}
 async function writeDraft(){if(!$('#recovery-enable').checked||busy||!img)return;if(writing){pending=true;return}
  writing=true;pending=false;const file=sourceFile,scene=activeScene,current=history.serialize(),token=imageToken;
  try{let src;if(file){if(hashFile!==file){hashValue=await project.fingerprint(file);hashFile=file}src={kind:'file',name:file.name,mime:file.type,hash:hashValue}}else if(scene)src={kind:'scene',key:scene};else return;
   if(!$('#recovery-enable').checked||token!==imageToken)return;
   const blob=project.makeProject({source:src,history:current},null);await rec.saveRecovery(blob);draftStatus('Borrador local guardado · '+new Date().toLocaleTimeString());await refreshDraft();
  }catch(e){draftStatus('No se pudo guardar: '+e.message)}finally{writing=false;if(pending)queueDraft()}
 }
 function queueDraft(){if(!$('#recovery-enable').checked||busy)return;clearTimeout(timer);timer=setTimeout(writeDraft,1200)}
 window.queueRecovery=queueDraft;
 $('#recovery-enable').onchange=()=>{if($('#recovery-enable').checked){draftStatus('Guardado automático habilitado en esta sesión; sustituirá el borrador anterior.');queueDraft()}else{clearTimeout(timer);draftStatus('Guardado automático desactivado; borrador anterior conservado.')}};
 $('#recovery-restore').onclick=async()=>{if(busy||writing)return;busy=true;sync();clearTimeout(timer);$('#recovery-enable').checked=false;try{const d=await rec.readRecovery();if(!d)throw Error('No hay borrador');const p=await project.readProject(d.blob,PRESETS,controls);await restoreProject(p);draftStatus('Borrador restaurado. Guardado automático desactivado hasta que lo actives.')}catch(e){draftStatus(e.message)}finally{busy=false;sync()}};
 $('#recovery-delete').onclick=async()=>{if(writing||!confirm('¿Eliminar el único borrador local de recuperación?'))return;$('#recovery-enable').checked=false;clearTimeout(timer);try{await rec.deleteRecovery();draftStatus('Borrador eliminado.');await refreshDraft()}catch(e){draftStatus(e.message)}};
 const d=await refreshDraft();if(d)draftStatus('Borrador disponible · '+new Date(d.time).toLocaleString()+'. Restaura antes de activar el guardado.');

 }catch(e){status.textContent='Proyectos no disponibles: '+e.message}
}

// WebGL2 integer box blur. Only 8-bit preview spatial stages; CPU remains canonical.
class LomoIntegerBlur {
 constructor(){
  this.canvas=document.createElement('canvas');
  const g=this.gl=this.canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});
  if(!g)throw Error('WebGL2 no disponible');
  this.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.failed=true});
  this.max=g.getParameter(g.MAX_TEXTURE_SIZE);
  const compile=(type,src)=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){const e=g.getShaderInfoLog(s);g.deleteShader(s);throw Error(e)}return s};
  const v=compile(g.VERTEX_SHADER,`#version 300 es
  void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.0-1.0,0,1);}`);
  const f=compile(g.FRAGMENT_SHADER,`#version 300 es
  precision highp float; precision highp int; precision highp usampler2D;
  uniform usampler2D src; uniform ivec2 size; uniform int radius; uniform int axis; uniform int channels;
  layout(location=0) out uvec4 dst;
  void main(){ivec2 p=ivec2(gl_FragCoord.xy);uvec4 acc=uvec4(0);
    for(int k=-64;k<=64;k++){if(abs(k)>radius)continue;ivec2 q=clamp(p+(axis==0?ivec2(k,0):ivec2(0,k)),ivec2(0),size-1);acc+=texelFetch(src,q,0);}
    uint span=uint(2*radius+1);dst=(acc+uvec4(span/2u))/span;dst.a=0u;if(channels==1){dst.g=0u;dst.b=0u;}}
  `);
  const p=this.program=g.createProgram();g.attachShader(p,v);g.attachShader(p,f);g.linkProgram(p);g.deleteShader(v);g.deleteShader(f);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
  this.uniform=Object.fromEntries(['src','size','radius','axis','channels'].map(n=>[n,g.getUniformLocation(p,n)]));
  this.fb=g.createFramebuffer();this.vao=g.createVertexArray();this.textures=[g.createTexture(),g.createTexture()];this.w=0;this.h=0;
 }
 render(input,w,h,radius,channels=3){
  const g=this.gl;if(this.failed||g.isContextLost()||w>this.max||h>this.max||radius>64||radius<1)throw Error('GPU fuera de límites');
  g.useProgram(this.program);g.bindVertexArray(this.vao);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.disable(g.DITHER);g.disable(g.BLEND);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.PACK_ALIGNMENT,1);g.activeTexture(g.TEXTURE0);
  if(w!==this.w||h!==this.h){for(const t of this.textures){g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8UI,w,h,0,g.RGBA_INTEGER,g.UNSIGNED_BYTE,null)}this.w=w;this.h=h}
  g.bindTexture(g.TEXTURE_2D,this.textures[0]);g.texSubImage2D(g.TEXTURE_2D,0,0,0,w,h,g.RGBA_INTEGER,g.UNSIGNED_BYTE,new Uint8Array(input.buffer,input.byteOffset,input.byteLength));
  g.viewport(0,0,w,h);g.uniform1i(this.uniform.src,0);g.uniform2i(this.uniform.size,w,h);g.uniform1i(this.uniform.radius,radius);g.uniform1i(this.uniform.channels,channels);
  for(let pass=0;pass<4;pass++){g.bindTexture(g.TEXTURE_2D,this.textures[pass%2]);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.textures[1-pass%2],0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer entero no compatible');g.uniform1i(this.uniform.axis,pass%2);g.drawArrays(g.TRIANGLES,0,3)}
  const out=new Uint8ClampedArray(input.length);g.readPixels(0,0,w,h,g.RGBA_INTEGER,g.UNSIGNED_BYTE,new Uint8Array(out.buffer));if(g.getError()!==g.NO_ERROR)throw Error('Error WebGL2');return out;
 }
 close(){const g=this.gl;for(const t of this.textures)g.deleteTexture(t);g.deleteFramebuffer(this.fb);g.deleteVertexArray(this.vao);g.deleteProgram(this.program);g.getExtension('WEBGL_lose_context')?.loseContext()}
}
let gpuBlur=null,gpuChecked=false,gpuAvailable=false,gpuFaster=false,gpuReason='Sin comprobar',gpuMode='auto',gpuUsed=false;
function verifyGpuBlur(){
 if(gpuChecked)return gpuAvailable;gpuChecked=true;
 try{
  gpuBlur=new LomoIntegerBlur();
  for(const [w,h,r,c] of [[17,13,1,3],[37,19,4,3],[9,21,12,1],[53,25,23,3],[65,9,64,1]]){
   const a=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*31+Math.floor(i/7)*17)%256);
   const ref=opticalBlur(a,w,h,r,c),out=gpuBlur.render(a,w,h,r,c);if(out.some((v,i)=>v!==ref[i]))throw Error('La comprobación exacta GPU/CPU no coincide');
  }
  // Also compare all 30 official filters end-to-end on a deterministic RGBA fixture.
  const w=83,h=61,a=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*83+Math.floor(i/17)*59)%256);
  for(const p of PRESETS){const settings={...p,i:75};const ref=filterPixels(a,w,h,settings),out=filterPixels(a,w,h,settings,(...args)=>gpuBlur.render(...args));if(out.some((v,i)=>v!==ref[i]))throw Error('Regresión GPU: '+p.name)}
  gpuAvailable=true;const bw=512,bh=384,b=new Uint8ClampedArray(bw*bh*4);for(let i=0;i<b.length;i++)b[i]=(i*19)%256;
  let t=performance.now();opticalBlur(b,bw,bh,7);const cpu=performance.now()-t;t=performance.now();gpuBlur.render(b,bw,bh,7);const gpu=performance.now()-t;gpuFaster=gpu<cpu*.8;gpuReason=gpuFaster?'GPU validada; rápida en muestra':'GPU validada; CPU más rápida en muestra';
 }catch(e){gpuAvailable=false;gpuReason=e.message;try{gpuBlur?.close()}catch{}gpuBlur=null}
 return gpuAvailable;
}
function previewBlur(input,w,h,r,c=3){
 if(gpuMode==='cpu'||w*h<100000||r>64||!verifyGpuBlur()||(gpuMode==='auto'&&!gpuFaster))return opticalBlur(input,w,h,r,c);
 try{const a=gpuBlur.render(input,w,h,r,c);gpuUsed=true;return a}catch(e){gpuAvailable=false;gpuReason='Respaldo CPU: '+e.message;try{gpuBlur?.close()}catch{}gpuBlur=null;return opticalBlur(input,w,h,r,c)}
}
function initGpu(){
 const select=document.querySelector('#engine-mode');select.onchange=()=>{gpuMode=select.value;schedule()};
 document.querySelector('#gpu-check').onclick=()=>{verifyGpuBlur();document.querySelector('#gpu-info').textContent=gpuReason;schedule()};
}
function showGpuState(high){document.querySelector('#engine-indicator').textContent=high?'CPU · precisión alta':gpuUsed?'Híbrido · WebGL2 + CPU':'CPU · edición local';document.querySelector('#gpu-info').textContent=gpuReason}

// Display taxonomy only; never alters official preset IDs, order, or parameters.
const categoryMap={warm:[1,3,6,12,13,14,27,29],cool:[4,7,11,15,17,20,21,24],mono:[8,25,26,30],soft:[2,9,16],experimental:[6,7,10,19,21,23,24,26,27,28],classic:[3,5,12,13,18,22,28,29]};
const categoryLabels={warm:'Cálidos',cool:'Fríos / virados',mono:'Monocromo / casi B/N',soft:'Suaves',experimental:'Experimentales',classic:'Clásicos / retro'};
let favoriteIds=[];try{const v=JSON.parse(localStorage.getItem('lomo-favorites-v1')||'[]');if(Array.isArray(v))favoriteIds=[...new Set(v.filter(x=>Number.isInteger(x)&&x>=1&&x<=30))]}catch{}
const normalizeSearch=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function officialFilter(p){return !!p.id&&!p.base&&PRESETS.some(x=>x.id===p.id&&x.name===p.name)}
function catalogFilter(p){const q=normalizeSearch(document.querySelector('#catalog-query').value),category=document.querySelector('#catalog-category').value,cats=officialFilter(p)?Object.keys(categoryMap).filter(k=>categoryMap[k].includes(p.id)):[];
 if(category==='fav'&&!(officialFilter(p)&&favoriteIds.includes(p.id)))return false;if(category==='custom'&&officialFilter(p))return false;if(category!=='all'&&category!=='fav'&&category!=='custom'&&!cats.includes(category))return false;
 return !q||normalizeSearch([p.name,p.description,p.id&&String(p.id).padStart(2,'0'),...cats.map(k=>categoryLabels[k])].join(' ')).includes(q);
}
function catalogDetail(){
 const p=preset,official=officialFilter(p),cats=official?Object.keys(categoryMap).filter(k=>categoryMap[k].includes(p.id)):[];
 document.querySelector('#favorite-toggle').disabled=!official;document.querySelector('#favorite-toggle').textContent=official&&favoriteIds.includes(p.id)?'★ Quitar favorito':'☆ Marcar favorito';
 document.querySelector('#catalog-detail-title').textContent=(official?String(p.id).padStart(2,'0')+' · ':'')+p.name;
 document.querySelector('#catalog-detail-desc').textContent=(p.description||'Personalizado')+(cats.length?' · '+cats.map(k=>categoryLabels[k]).join(' · '):'');
 const list=document.querySelector('#catalog-recipe');list.replaceChildren(...controls.map(([k,label])=>{const el=document.createElement('span');el.textContent=label+': '+(k==='i'?75:p[k]);return el}));document.querySelector('#catalog-detail-seed').textContent='Semilla: '+p.seed+' · Receta base a 75 %';
}
function initCatalog(){
 const sel=document.querySelector('#catalog-category');for(const [k,v] of Object.entries(categoryLabels))sel.append(new Option(v,k));
 document.querySelector('#catalog-query').oninput=renderPresets;sel.onchange=renderPresets;
 document.querySelector('#favorite-toggle').onclick=()=>{if(!officialFilter(preset))return;favoriteIds=favoriteIds.includes(preset.id)?favoriteIds.filter(id=>id!==preset.id):[...favoriteIds,preset.id];try{localStorage.setItem('lomo-favorites-v1',JSON.stringify(favoriteIds))}catch{}catalogDetail();renderPresets()};
 document.querySelector('#help-app').onclick=()=>{const el=document.querySelector('#help-panel');el.hidden=false;el.open=true;el.scrollIntoView({block:'start'})};document.querySelector('#help-close').onclick=()=>{document.querySelector('#help-panel').hidden=true};catalogDetail();
}

// The main preview is the same post-revelado geometry used for export; the editor is a reversible draft.
function scaledGeometry(raw,w,h){if(!raw||!img||raw.format!=='custom'||raw.unit!=='pixels')return raw;const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight);return {...raw,customW:Math.max(.01,raw.customW*scale),customH:Math.max(.01,raw.customH*scale)}}
function previewPlan(){return codec.geometry.planGeometry(source.width,source.height,scaledGeometry(params.geometry,source.width,source.height))}
function geometryPreviewData(data,w,h){return codec?.geometry.geometryActive(params.geometry)?codec.geometry.transformGeometry(data,w,h,scaledGeometry(params.geometry,w,h)):{data,width:w,height:h}}
let developedPreview=null;
function putPreview(c,data,w,h){if(c===ctx)developedPreview={data,width:w,height:h};const r=geometryPreviewData(data,w,h);if(c.canvas.width!==r.width||c.canvas.height!==r.height){c.canvas.width=r.width;c.canvas.height=r.height}c.putImageData(new ImageData(r.data,r.width,r.height),0,0);if(c===ctx){wrap.style.setProperty('--photo-ratio',String(r.width/r.height));const p=codec?.geometry.planGeometry(img.naturalWidth,img.naturalHeight,params.geometry);if(p)$('#resolution').textContent=img.naturalWidth+' × '+img.naturalHeight+' px'+(img.lomo16?' · TIFF '+img.lomo16.bits+' bits · '+img.lomo16.colorLabel:'')+(codec.geometry.geometryActive(params.geometry)?' → '+p.width+' × '+p.height+' px':'');window.drawGeometryEditor?.()}}
async function initGeometry(){
 const api=(await getCodec()).geometry,panel=$('#geometry-panel'),cv=$('#geo-canvas'),cx=cv.getContext('2d'),launch=$('#geo-launch'),E=id=>$('#geo-'+id);
 let draft=null,view=null,level=false,line=null,gesture=null,pointers=new Map(),sample=document.createElement('canvas'),cached=null;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),read=(id,min,max,old)=>{const v=Number(E(id).value);return E(id).value!==''&&Number.isFinite(v)?clamp(v,min,max):old};
 const options={'original':'Original','free':'Libre','custom':'Personalizado','3:2':'3:2 · 35 mm','65:24':'65:24 · XPan','A4/A3':'A4 / A3 · √2:1'};
 E('format').replaceChildren(...Object.keys(api.ratios).map(k=>new Option(options[k]||k,k)));
 function close(){draft=null;level=false;line=null;gesture=null;pointers.clear();panel.hidden=true;wrap.hidden=false;document.querySelector('.compare-control').hidden=false;launch.setAttribute('aria-expanded','false');E('level').setAttribute('aria-pressed','false')}
 window.closeGeometry=close;
 function open(){if(!source||!img)return;draft=api.normalizeGeometry(params.geometry);cached=null;panel.hidden=false;wrap.hidden=true;document.querySelector('.compare-control').hidden=true;launch.setAttribute('aria-expanded','true');E('lock').value=draft.format==='free'?'free':'locked';sync();draw();panel.scrollIntoView({block:'nearest'});cv.focus({preventScroll:true})}
 launch.onclick=()=>draft?close():open();E('cancel').onclick=close;
 window.syncGeometry=()=>{launch.disabled=!img;launch.textContent='Recorte y encuadre'+(api.geometryActive(params.geometry)?' · activo':'');if(draft){sync();draw()}};
 const plan=()=>api.planGeometry(img.naturalWidth,img.naturalHeight,draft);
 function sync(){if(!draft||!img)return;const p=plan();draft={...draft,x:clamp(p.cx/p.w,0,1),y:clamp(p.cy/p.h,0,1)};const vals={format:draft.format,orientation:draft.orientation,width:draft.customW,height:draft.customH,unit:draft.unit,x:(draft.x*100).toFixed(1),y:(draft.y*100).toFixed(1),zoom:draft.zoom.toFixed(2),'zoom-slider':Math.min(8,draft.zoom),angle:draft.angle.toFixed(1),'angle-slider':draft.angle};for(const k in vals)E(k).value=vals[k];E('custom').hidden=!['custom','free'].includes(draft.format);E('flip-x').setAttribute('aria-pressed',String(draft.flipX));E('flip-y').setAttribute('aria-pressed',String(draft.flipY));
 E('info').textContent=p.width+' × '+p.height+' px · '+(100*p.coverage).toFixed(1)+' % del área original'+(draft.angle?' · área válida ajustada al giro':'')+(draft.format==='custom'&&draft.unit==='pixels'?' · límite de píxeles, sin reescalado':'')+' · original intacto';
 }
 function update(delta){if(!draft)return;draft={...draft,...delta};sync();draw()}
 function guide(x,y,w,h){const type=E('guide').value;cx.lineWidth=1.5;cx.strokeStyle='#ffffffd9';cx.beginPath();const l=(a,b,c,d)=>{cx.moveTo(x+w*a,y+h*b);cx.lineTo(x+w*c,y+h*d)};
 if(type==='thirds'||type==='golden'||type==='grid'||type==='center'){const a=type==='thirds'?[1/3,2/3]:type==='golden'?[.381966,.618034]:type==='center'?[.5]:[.125,.25,.375,.5,.625,.75,.875];for(const k of a){l(k,0,k,1);l(0,k,1,k)}}
 if(type==='diagonals'){l(0,0,1,1);l(1,0,0,1)}
 if(type==='spiral'){const phi=(1+Math.sqrt(5))/2;for(let i=0;i<=180;i++){const t=i/180*3*Math.PI,r=.48*Math.pow(phi,-t/(Math.PI/2)),xx=x+w*(.50+r*Math.cos(t)),yy=y+h*(.5+r*Math.sin(t));i?cx.lineTo(xx,yy):cx.moveTo(xx,yy)}}
 cx.stroke();
 }
 function draw(){if(!draft||!source||!img)return;const p=plan(),W=cv.width,H=cv.height,bbW=Math.abs(p.c)*p.w+Math.abs(p.s)*p.h,bbH=Math.abs(p.s)*p.w+Math.abs(p.c)*p.h;
 const k=Math.min((W-60)/bbW,(H-60)/bbH),fw=p.width*k,fh=p.height*k,fx=(W-fw)/2,fy=(H-fh)/2;
 view={p,k,fx,fy,fw,fh};const frame=(mode==='before'?source:developedPreview)||source;
 if(cached!==frame){sample.width=frame.width;sample.height=frame.height;sample.getContext('2d').putImageData(new ImageData(frame.data,frame.width,frame.height),0,0);cached=frame}
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#0b0d0b';cx.fillRect(0,0,W,H);cx.save();cx.translate(W/2,H/2);cx.scale(p.fx,p.fy);cx.rotate(Math.atan2(p.s,p.c));cx.drawImage(sample,-p.cx*k,-p.cy*k,p.w*k,p.h*k);cx.restore();
 cx.fillStyle='#0009';cx.beginPath();cx.rect(0,0,W,H);cx.rect(fx,fy,fw,fh);cx.fill('evenodd');cx.save();cx.beginPath();cx.rect(fx,fy,fw,fh);cx.clip();guide(fx,fy,fw,fh);cx.restore();
 cx.strokeStyle='#d4df8a';cx.lineWidth=2;cx.strokeRect(fx,fy,fw,fh);
 if(E('lock').value!=='fixed'){cx.fillStyle='#d4df8a';for(const a of [-1,0,1])for(const b of [-1,0,1])if(a||b){cx.fillRect(W/2+a*fw/2-5,H/2+b*fh/2-5,10,10)}}
 if(line){cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(...line.start);cx.lineTo(...line.end);cx.stroke()}
 }
 window.drawGeometryEditor=draw;
 E('format').onchange=()=>{const f=E('format').value;let ext={};if(f==='free'){const p=plan();ext={customW:p.width,customH:p.height,unit:'ratio',orientation:'original'};E('lock').value='free'}else E('lock').value='locked';update({format:f,zoom:1,...ext})};
 E('orientation').onchange=()=>update({orientation:E('orientation').value});
 E('width').onchange=E('height').onchange=()=>update({customW:read('width',.01,100000,draft.customW),customH:read('height',.01,100000,draft.customH)});
 E('unit').onchange=()=>update({unit:E('unit').value,format:E('unit').value==='pixels'?'custom':draft.format});
 E('lock').onchange=()=>{if(E('lock').value==='free'){const p=plan();update({format:'free',orientation:'original',unit:'ratio',customW:p.width,customH:p.height})}else draw()};
 E('guide').onchange=draw;
 E('x').onchange=E('y').onchange=()=>update({x:read('x',0,100,draft.x*100)/100,y:read('y',0,100,draft.y*100)/100});
 E('zoom').onchange=()=>update({zoom:read('zoom',1,32,draft.zoom)});E('zoom-slider').oninput=()=>update({zoom:read('zoom-slider',1,8,draft.zoom)});
 E('angle').onchange=()=>update({angle:Math.round(read('angle',-45,45,draft.angle)*10)/10});E('angle-slider').oninput=()=>update({angle:read('angle-slider',-45,45,draft.angle)});
 for(const [id,n] of [['left',3],['right',1],['180',2],['270',3]])E(id).onclick=()=>update({quarter:(draft.quarter+n)%4});
 E('flip-x').onclick=()=>update({flipX:!draft.flipX});E('flip-y').onclick=()=>update({flipY:!draft.flipY});
 E('center').onclick=()=>update({x:.5,y:.5});
 E('reset').onclick=()=>{draft=api.defaultGeometry();E('lock').value='locked';sync();draw()};
 E('apply').onclick=()=>{if(!draft)return;endSlider();const normalized=api.normalizeGeometry(draft);if(api.geometryActive(normalized))params.geometry=normalized;else delete params.geometry;record('Recorte y encuadre');close();window.syncGeometry?.();schedule();updateExportEstimate()};
 E('level').onclick=()=>{level=!level;line=null;E('level').setAttribute('aria-pressed',String(level));E('hint').textContent=level?'Traza una línea sobre el horizonte o una vertical.':'Arrastra la fotografía o las asas; rueda o pinza para ampliar. Flechas para desplazar y +/− para zoom.';draw()};
 const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
 function pan(dx,dy,base,v){const p=v.p;update({x:clamp(base.x-(p.a*dx+p.b*dy)/(v.k*p.w),0,1),y:clamp(base.y-(p.d*dx+p.e*dy)/(v.k*p.h),0,1)})}
 function handle(point){if(E('lock').value==='fixed')return null;const t=22*cv.width/Math.max(1,cv.getBoundingClientRect().width),{fx,fy,fw,fh}=view;let best=null,dist=Infinity;for(const a of [-1,0,1])for(const b of [-1,0,1])if(a||b){const d=Math.hypot(point[0]-(fx+(a+1)*fw/2),point[1]-(fy+(b+1)*fh/2));if(d<t&&d<dist){best=[a,b];dist=d}}return best}
 cv.onpointerdown=e=>{if(!draft)return;cv.setPointerCapture(e.pointerId);const point=xy(e);pointers.set(e.pointerId,point);if(level){line={start:point,end:point};draw();return}if(pointers.size===2){const [a,b]=[...pointers.values()];gesture={kind:'pinch',distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),zoom:draft.zoom};return}const h=handle(point);gesture={kind:h?'handle':'pan',h,point,base:{...draft},view:{...view}}};
 cv.onpointermove=e=>{if(!pointers.has(e.pointerId)||!draft)return;const q=xy(e);pointers.set(e.pointerId,q);
 if(level&&line){line.end=q;draw();return}if(!gesture)return;
 if(gesture.kind==='pinch'&&pointers.size>=2){const [a,b]=[...pointers.values()];update({zoom:clamp(gesture.zoom*Math.hypot(a[0]-b[0],a[1]-b[1])/gesture.distance,1,32)});return}
 const {base,view:v,point,h}=gesture,dx=q[0]-point[0],dy=q[1]-point[1];if(gesture.kind==='pan'){pan(dx,dy,base,v);return}
 if(gesture.kind==='handle'){let fw=Math.max(12,v.fw+2*(h[0]*dx)),fh=Math.max(12,v.fh+2*(h[1]*dy));
 if(E('lock').value==='free'){const ratio=fw/fh,ng={...base,format:'free',orientation:'original',unit:'ratio',customW:ratio,customH:1,zoom:1},max=api.planGeometry(v.p.w,v.p.h,ng);update({...ng,zoom:clamp(max.height*v.k/fh,1,32)})}
 else{const factor=h[0]&&h[1]?Math.min(fw/v.fw,fh/v.fh):h[0]?fw/v.fw:fh/v.fh;update({zoom:clamp(base.zoom/Math.max(.03,factor),1,32)})}}
 };
 function end(e,cancelled=false){pointers.delete(e.pointerId);if(level&&line){const [x,y]=line.start,[u,v]=line.end;if(!cancelled&&Math.hypot(u-x,v-y)>12){let deg=Math.atan2(v-y,u-x)*180/Math.PI-(E('level-mode').value==='vertical'?90:0);deg=((deg+90)%180+180)%180-90;update({angle:clamp(Math.round((draft.angle-deg*(draft.flipX===draft.flipY?1:-1))*10)/10,-45,45)})}level=false;line=null;E('level').setAttribute('aria-pressed','false');E('hint').textContent='Arrastra la fotografía o las asas; rueda o pinza para ampliar.';draw()}
 if(pointers.size===1){const p=[...pointers.values()][0];gesture={kind:'pan',point:p,base:{...draft},view:{...view}}}else gesture=null}
 cv.onpointerup=e=>end(e);cv.onpointercancel=e=>end(e,true);cv.onlostpointercapture=e=>{if(pointers.has(e.pointerId))end(e,true)};
 cv.addEventListener('wheel',e=>{if(!draft)return;e.preventDefault();update({zoom:clamp(draft.zoom*Math.exp(-e.deltaY*.002),1,32)})},{passive:false});
 cv.onkeydown=e=>{if(!draft)return;const m={'ArrowLeft':[-1,0],'ArrowRight':[1,0],'ArrowUp':[0,-1],'ArrowDown':[0,1]};if(m[e.key]){e.preventDefault();const [x,y]=m[e.key];pan(x*(e.shiftKey?30:8),y*(e.shiftKey?30:8),draft,view)}else if(['+','=','-'].includes(e.key)){e.preventDefault();update({zoom:clamp(draft.zoom*(e.key==='-'?1/1.1:1.1),1,32)})}else if(e.key==='Escape'){e.preventDefault();close()}};
 window.syncGeometry();
}

const $=s=>document.querySelector(s), canvas=$('#after'), original=$('#before'), wrap=$('#photo'), status=$('#status');
const controls=[['i','Intensidad',0,100],['s','Saturación',-100,100],['c','Contraste',-100,100],['t','Temperatura',-100,100],['m','Matiz',-100,100],['v','Viñeta',0,100],['g','Grano',0,100],['d','Desenfoque periférico',0,100],['l','Fuga de luz',0,100],['e','Envejecimiento',0,100],['brightness','Brillo',-100,100],['shadows','Sombras',-100,100],['highlights','Altas luces',-100,100],['sharpness','Nitidez',0,100],['bloom','Resplandor',0,100],['halation','Halación',0,100],['grainSize','Tamaño de grano',1,6],['leakSide','Lado de fuga',0,3],['leakSize','Tamaño de fuga',0,100],['leakHue','Tono de fuga',0,360],['shift','Viraje cromático',0,100],['gamma','Gamma',0.3,2,0.01],['black','Punto negro',0,0.2,0.005],['fade','Desvanecimiento',0,0.2,0.005]];
let preset=PRESETS[2], params={...preset,i:75}, img=null, source=null, fileName='muestra-flores', frame=0, compare=50, mode='compare', saved=[];
try{saved=JSON.parse(localStorage.getItem('lomo-custom')||'[]');if(!Array.isArray(saved))saved=[];saved=saved.filter(p=>p&&typeof p.name==='string').map(p=>({...PRESETS.find(b=>b.name===(p.base||p.name))||PRESETS[2],...p,base:p.base||'Vintage',description:'Personalizado (migrado)'}))}catch{}
const ctx=canvas.getContext('2d',{willReadFrequently:true}), origCtx=original.getContext('2d',{willReadFrequently:true});
const initialState={preset:cloneState(preset),params:cloneState(params)};
const sceneHistories=new Map();let history=new ParameterHistory(initialState),imageToken=0,activeScene=null,sliderTimer,sourceFile=null;
const snapshot=()=>({preset:cloneState(preset),params:cloneState(params)});
function refreshHistory(){
 const list=$('#history-list'), branches=$('#history-branches');
 $('#undo').disabled=history.index===0;$('#redo').disabled=history.index>=history.entries.length-1;
 $('#history-status').textContent=(history.index+1)+' / '+history.entries.length+' · '+history.entries[history.index].label;
 list.replaceChildren(...history.entries.map((e,i)=>new Option((i+1)+'. '+e.label,String(i))));list.value=String(history.index);
 branches.replaceChildren(...history.branches.map((e,i)=>new Option((i+1)+'. '+e.label,String(i))));
 $('#history-restore').disabled=!history.branches.length;window.syncProjects?.();window.queueRecovery?.();
}
function record(label,group=null){history.commit(snapshot(),label,group);refreshHistory()}
function restoreState(state){window.closeGeometry?.();preset=state.preset;params=state.params;syncControls();updateSelected();schedule();refreshHistory()}
function endSlider(){clearTimeout(sliderTimer);history.endGroup()}
$('#undo').onclick=()=>{endSlider();restoreState(history.undo())};
$('#redo').onclick=()=>{endSlider();restoreState(history.redo())};
$('#history-list').onchange=e=>{endSlider();restoreState(history.go(Number(e.target.value)))};
$('#history-restore').onclick=()=>{endSlider();restoreState(history.restoreBranch(Number($('#history-branches').value)))};
$('#history-export').onclick=()=>saveBlob(new Blob([JSON.stringify({app:'Lomo PRO',format:'history-1',...history.serialize()},null,2)],{type:'application/json'}),'lomo-historial.json');
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();(e.shiftKey?$('#redo'):$('#undo')).click()}});

function makeControls(){
  $('#controls').innerHTML='';$('#quick-controls').innerHTML='';
  controls.forEach(([key,label,min,max,step=1])=>{
    const row=document.createElement('label');row.className='control';
    const name=document.createElement('span');name.textContent=label; const val=document.createElement('output');val.id='val-'+key;
    const range=document.createElement('input');range.type='range';range.min=min;range.max=max;range.step=step;range.id='ctl-'+key;range.setAttribute('aria-label',label);
    row.append(name,val,range);$(key==='i'?'#quick-controls':'#controls').append(row);
    range.oninput=()=>{params[key]=Number(range.value);val.textContent=range.value;record(label,key);clearTimeout(sliderTimer);sliderTimer=setTimeout(endSlider,350);schedule()};range.onchange=endSlider;range.onblur=endSlider;
  });syncControls();
}
function syncControls(){controls.forEach(([key])=>{$('#ctl-'+key).value=params[key];$('#val-'+key).textContent=params[key]});$('#current').textContent='Lomo '+params.name;$('#quick-current').textContent='Lomo '+params.name;$('#active-desc').textContent=preset.description||'Ajuste personalizado';window.syncTonal?.();window.syncLayers?.();window.syncGeometry?.();catalogDetail()}
function output(c,data,p){
 const w=data.width,h=data.height,high=!!(codec&&(data.data16||codec.advancedActive(p)));
 // Original-coordinate checkpoint before geometry. Cache only CPU-canonical previews of the current original.
 const cacheable=!!codec&&data===source&&(c===ctx||c===origCtx)&&(high||c===origCtx||gpuMode==='cpu'||!gpuAvailable);
 const recipe=cacheable?Object.fromEntries(Object.entries(p).filter(([k])=>k!=='geometry')):null;
 const key=cacheable?JSON.stringify([imageToken,w,h,high?'rgba16-to8':'rgba8','3.2.0',recipe]):null;
 let rendered=key?previewCache.get(key):null;
 if(!rendered){if(high){const a=data.data16||Uint16Array.from(data.data,x=>x*257);rendered=codec.to8(key?codec.filter16PreviewCached(a,w,h,p,previewCache,JSON.stringify([imageToken,w,h,!!data.data16])):codec.filter16(a,w,h,p));}else {const pre=codec?codec.applyTonal(data.data,p.tonal,'pre'):data.data;rendered=filterPixels(pre,w,h,p,c===ctx?previewBlur:opticalBlur);if(codec)rendered=codec.applyTonal(rendered,p.tonal,'post')}if(key&&!gpuUsed)previewCache.set(key,rendered)}
 if(c===ctx||c===origCtx)putPreview(c,rendered,w,h);else c.putImageData(new ImageData(rendered,w,h),0,0)
}
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!source)return;gpuUsed=false;output(ctx,source,params);window.drawCompareLeft?.();updateExportEstimate();showGpuState(!!(source.data16||codec?.advancedActive(params)));window.drawTonalHistogram?.()})}
function applyCompare(){canvas.style.clipPath=mode==='before'?'inset(0 100% 0 0)':mode==='after'?'none':'inset(0 0 0 '+compare+'%)';$('#divider').style.display=mode==='compare'?'block':'none';$('#divider').style.left=compare+'%';$('#split').value=compare;window.syncClippingOverlay?.()}
function select(p){endSlider();const edits=Object.fromEntries(['tonal','layers','lomo','geometry'].filter(k=>params[k]!==undefined).map(k=>[k,params[k]]));preset=p;params={...p,i:p.i??75,...edits};record('Filtro '+p.name);syncControls();updateSelected();schedule()}
function updateSelected(){document.querySelectorAll('.preset').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.name===preset.name)))}
function renderPresets(){const list=$('#presets');list.replaceChildren();const matches=[...PRESETS,...saved].filter(catalogFilter);$('#catalog-count').textContent=matches.length+(matches.length===1?' filtro visible':' filtros visibles');for(const p of matches){
  const b=document.createElement('button');b.className='preset';b.dataset.name=p.name;b.setAttribute('aria-pressed',String(p.name===preset.name));const precomputed=activeScene&&officialFilter(p),thumb=document.createElement(precomputed?'img':'canvas');thumb.width=140;thumb.height=90;
  if(precomputed){thumb.loading='lazy';thumb.alt='';thumb.src='./thumb/'+activeScene.split('/').pop()+'-'+p.id+'.jpg'}else if(img){const c=thumb.getContext('2d',{willReadFrequently:true});const ratio=Math.max(140/img.width,90/img.height),iw=img.width*ratio,ih=img.height*ratio;c.drawImage(img,(140-iw)/2,(90-ih)/2,iw,ih);output(c,c.getImageData(0,0,140,90),{...p,i:p.i??75})}
  const name=document.createElement('span');name.textContent=(officialFilter(p)&&favoriteIds.includes(p.id)?'★ ':'')+(p.id&&!p.base?String(p.id).padStart(2,'0')+' · ':'')+p.name;const desc=document.createElement('small');desc.textContent=p.description||'Personalizado';b.append(thumb,name,desc);b.onclick=()=>select(p);list.append(b)
}}
async function setImage(url,name,release=false,file=null){
 const loadLock=startHeavy('lectura de fotografía',s=>status.textContent=s);if(!loadLock){if(activeScene)$('#samples').value=activeScene.split('/').pop();return false;}
 previewCache.clear();const token=++imageToken;status.textContent='Cargando fotografía…';
 let next;try{if(file)next=await decodeFile(file,n=>{if(token===imageToken)status.textContent='Leyendo TIFF '+n+' %'});else{next=new Image();next.src=url.startsWith('/sample/')?'.'+url+'.jpg':url;await next.decode()}}catch(e){if(token===imageToken)status.textContent='No se pudo abrir: '+e.message;return}
 finally{if(release&&url)URL.revokeObjectURL(url);endHeavy(loadLock)}
 if(token!==imageToken)return;
 window.closeGeometry?.();endSlider();activeScene=release?null:url;
 if(activeScene&&sceneHistories.has(activeScene))history=sceneHistories.get(activeScene);else{history=new ParameterHistory(initialState);if(activeScene)sceneHistories.set(activeScene,history)}
 const state=history.current();preset=state.preset;params=state.params;syncControls();refreshHistory();
 img=next;sourceFile=file;window.syncProjects?.();fileName=name.replace(/\.[^.]+$/,'');const scale=Math.min(1,1100/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
 canvas.width=original.width=w;canvas.height=original.height=h;wrap.style.setProperty('--photo-ratio',String(w/h));
 window.resetComparison?.();origCtx.clearRect(0,0,w,h);origCtx.drawImage(img,0,0,w,h);source=origCtx.getImageData(0,0,w,h);
 if(img.lomoPreview)source.data16=img.lomoPreview.data;
 $('#filename').textContent=name;$('#resolution').textContent=img.naturalWidth+' × '+img.naturalHeight+' px'+(img.lomo16?' · TIFF '+img.lomo16.bits+' bits · '+img.lomo16.colorLabel:'');status.textContent='Foto lista · procesamiento local';renderPresets();schedule();applyCompare();window.queueRecovery?.();updateExportEstimate();window.syncGeometry?.();return true;
}
$('#upload').onchange=e=>{const f=e.target.files[0];if(f)setImage(null,f.name,true,f);e.target.value=''};
$('#drop').onclick=()=>$('#upload').click();
$('#photo').ondragover=e=>{e.preventDefault();e.currentTarget.classList.add('drag')};
$('#photo').ondragleave=e=>e.currentTarget.classList.remove('drag');
$('#photo').ondrop=e=>{e.preventDefault();e.currentTarget.classList.remove('drag');const f=e.dataTransfer.files[0];if(f)setImage(null,f.name,true,f)};
$('#samples').onchange=e=>setImage('/sample/'+e.target.value,'Muestra '+e.target.options[e.target.selectedIndex].text);
$('#split').oninput=e=>{compare=+e.target.value;mode='compare';setMode()};
const handle=$('#drag-split');
function dragCompare(e){const rect=wrap.getBoundingClientRect();compare=Math.max(0,Math.min(100,Math.round((e.clientX-rect.left)/rect.width*100)));mode='compare';setMode()}
handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);dragCompare(e)};
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId))dragCompare(e)};
$('#all-filters').onclick=()=>{const expanded=$('#presets').classList.toggle('expanded');$('#all-filters').setAttribute('aria-expanded',String(expanded));$('#all-filters').textContent=expanded?'Ver menos':'Ver todos'};
$('#quick-export').onclick=()=>{if(!img)return;$('#quick-status').hidden=false;$('#export').click()};
new MutationObserver(()=>{if(!$('#quick-status').hidden)$('#quick-status').textContent=status.textContent}).observe(status,{childList:true,characterData:true,subtree:true});

function setMode(){document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));applyCompare()}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(b.dataset.mode==='before'){window.resetComparison?.();if(source)window.drawCompareLeft?.()}mode=b.dataset.mode;setMode()});
$('#reset').onclick=()=>select(preset);
$('#zero').onclick=()=>{endSlider();params.i=0;record('Sin efecto');syncControls();schedule()};
$('#save').onclick=()=>{const name=prompt('Nombre de tu filtro personalizado');if(!name?.trim())return;
 if([...PRESETS,...saved].some(p=>p.name.toLowerCase()===name.trim().toLowerCase())){status.textContent='Ya existe un filtro con ese nombre.';return}
 const p={...params,base:params.base||params.name,name:name.trim().slice(0,50),description:'Personalizado'};delete p.tonal;delete p.layers;delete p.lomo;delete p.geometry;saved.push(p);try{localStorage.setItem('lomo-custom',JSON.stringify(saved));status.textContent='Filtro guardado en este navegador.'}catch{status.textContent='Filtro disponible en esta sesión; no se pudo guardar.'}select(p);renderPresets()
};
let exportController=null;
$('#cancel-export').onclick=()=>exportController?.abort();
$('#export').onclick=async()=>{if(!img)return;const lock=startHeavy('exportación',s=>status.textContent=s);if(!lock)return;const b=$('#export'),picture=img,name=fileName,settings=cloneState(params),format=$('#format').value,options=exportSettings();
 b.disabled=true;$('#quick-export').disabled=true;exportController=new AbortController();$('#cancel-export').hidden=false;
 status.textContent='Procesando a resolución original…';await new Promise(r=>setTimeout(r,30));
 try{const blob=await renderBlob(picture,settings,format,n=>status.textContent='Exportando '+n+' % · '+lastHeavyRoute,exportController.signal,options);
 if(exportController.signal.aborted)throw new DOMException('Exportación cancelada','AbortError');saveBlob(blob,resultName(name,settings,format));const dimensions=codec.geometry.planGeometry(picture.naturalWidth,picture.naturalHeight,settings.geometry);status.textContent='Exportación preparada · '+dimensions.width+' × '+dimensions.height+' px';
 }catch(e){status.textContent=e.name==='AbortError'?'Exportación cancelada.':'No se pudo exportar: '+e.message}finally{exportController=null;$('#cancel-export').hidden=true;b.disabled=false;$('#quick-export').disabled=false;endHeavy(lock)}};
const q=new URLSearchParams(location.search).get('preset');if(q){const p=PRESETS.find(x=>x.name.toLowerCase()===q.toLowerCase());if(p){preset=p;params={...p,i:75};initialState.preset=cloneState(preset);initialState.params=cloneState(params)}}
function updateExportEstimate(){if(!img)return;const plan=codec?.geometry.planGeometry(img.naturalWidth,img.naturalHeight,params.geometry)||{width:img.naturalWidth,height:img.naturalHeight};const f=$('#format').value,mp=plan.width*plan.height/1e6,bits=['tiff16','png16'].includes(f)?16:8,raw=mp*4*bits/8;$('#export-estimate').textContent=plan.width+' × '+plan.height+' px · '+mp.toFixed(1)+' MP · '+bits+' bits/canal · '+(f==='tiff16'?'TIFF ≈ '+raw.toFixed(1)+' MB sin comprimir':raw.toFixed(1)+' MB de píxeles sin comprimir; archivo de tamaño variable');}
$('#format').addEventListener('change',updateExportEstimate);
makeControls();refreshHistory();initExtras();initTonal();initLayers();initProjects();initGpu();initCatalog();initGeometry();setImage('/sample/flores','Muestra flores');

(function(){
let deferredInstall=null,controller=null,diagResult=null,installOfferSeen=false,installOutcome=null,installError=null;
const DIAG_BUILD='3.2.0',manualChecks=[
 ['gestos','Pinza/arrastre/asas o rueda/trackpad y teclado'],
 ['formats','Recorte 1:1, 16:9 vertical, libre y personalizado'],
 ['geometry','Giro, volteo, enderezado, zoom y límites sin bordes'],
 ['cancel','Cancelar sin cambios; aplicar, deshacer y rehacer'],
 ['export','Abrir TIFF16/PNG16 reales; encuadre correcto y sin guías'],
 ['install','Instalación/arranque PWA e icono verde Lomo'],
 ['project','Guardar y reabrir proyecto con geometría'],
 ['batch','Exportación/lote y cancelación sin bloqueo permanente']
];
const el=id=>document.getElementById(id);
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
for(const [id,label] of manualChecks){
 const l=document.createElement('label');l.htmlFor='diag-manual-'+id;l.textContent=label;
 const select=document.createElement('select');select.id=l.htmlFor;
 for(const [value,name] of [['pending','Pendiente'],['passed','Superado'],['failed','Fallo'],['na','No evaluado / no aplica']])select.add(new Option(name,value));
 el('diag-manual').append(l,select);
}
const manualReport=()=>({scope:'Declaración manual del usuario; independiente del resultado sintético',checks:manualChecks.map(([id,label])=>({id,label,status:el('diag-manual-'+id).value}))});
el('diag-suite').onchange=()=>{el('diag-extended').disabled=el('diag-suite').value==='geometry'};
el('device-type').onchange=()=>{for(const [id] of manualChecks)el('diag-manual-'+id).value='pending'};
function installHint(){const base=standalone()?'Ejecutando en modo aplicación.':deferredInstall?'Instalación disponible en este navegador.':'iPad/iPhone: Safari → Compartir → Añadir a pantalla de inicio. Android/Chrome: menú → Instalar aplicación o Añadir a pantalla de inicio. Si Chrome no ofrece la instalación, abre esta dirección desde Chrome normal; la versión web puede utilizarse sin instalar. Mac: Safari → Archivo → Añadir al Dock, o Chrome → Instalar. Requiere conexión.';el('install-status').textContent=base+(installError?' '+installError:installOutcome==='dismissed'?' Instalación cancelada.':'')}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstall=event;installOfferSeen=true;installError=null;installHint()});
window.addEventListener('appinstalled',()=>{deferredInstall=null;installOutcome='installed-event';installHint()});
el('install-app').onclick=async()=>{if(deferredInstall){const e=deferredInstall;deferredInstall=null;try{await e.prompt();installOutcome=(await e.userChoice)?.outcome||null;installError=null}catch(error){installError='Chrome no pudo completar la instalación. Puedes utilizar el editor en el navegador.';installOutcome='error'}installHint()}else{el('device-panel').open=true;installHint();el('device-panel').scrollIntoView({block:'center',behavior:'smooth'})}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{installHint();reg.update().catch(()=>{})}).catch(()=>{installError='No se pudo registrar el servicio de instalación en este navegador.';installHint()});
installHint();
el('diag-cancel').onclick=()=>controller?.abort();
el('performance-route').onchange=e=>{workerRoute=e.target.value;routeStatus(workerRoute==='cpu'?'CPU principal · selección manual':'Automático · Web Worker si compatible')};
el('diag-run').onclick=async()=>{
 if(controller)return;const lock=startHeavy('diagnóstico',s=>el('diag-status').textContent=s);if(!lock)return;
 controller=new AbortController();const signal=controller.signal;diagResult=null;
 el('diag-run').disabled=true;for(const id of ['device-type','diag-suite','diag-size','diag-extended','performance-route'])el(id).disabled=true;el('diag-cancel').hidden=false;el('diag-download').hidden=true;
 const mode=el('diag-size').value,[width,height]=mode==='24'?[6000,4000]:mode==='12'?[4000,3000]:[320,240];
 const suite=el('diag-suite').value,extended=suite==='full'&&el('diag-extended').checked;
 const report={version:DIAG_BUILD,build:DIAG_BUILD,diagnosticSchema:3,suite,browser:navigator.userAgent||'No disponible',estimatedRGBA16Bytes:width*height*8,time:new Date().toISOString(),device:el('device-type').value,platform:navigator.platform||'No disponible',standalone:standalone(),secureContext:isSecureContext,serviceWorker:'serviceWorker' in navigator,webgl2Available:null,scope:'Imagen sintética; no equivale a fotos reales, instalación PWA física ni validación de GPU de alta profundidad. No se envía información.',extended,status:'running',width,height};
 try{
  el('diag-status').textContent='Comprobando motor de vista previa y PWA…';const probe=document.createElement('canvas'),gl=probe.getContext('webgl2');report.webgl2Available=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();verifyGpuBlur();report.gpuPreview={guardPassed:gpuAvailable,adaptiveFaster:gpuFaster,reason:gpuReason,scope:'Desenfoque clásico 8 bits; exportación CPU'};report.pwa={standalone:standalone(),manifest:false,icons:0,serviceWorkerRegistered:false,manifestCredentials:document.querySelector('link[rel="manifest"]')?.crossOrigin||null,installOfferSeen,installOutcome};try{const r=await fetch('./manifest.webmanifest',{signal,credentials:'include',cache:'no-store'});const m=await r.json();report.pwa.manifest=r.ok&&m.name==='Lomo PRO'&&m.display==='standalone';for(const icon of m.icons||[]){const result=await fetch(icon.src,{signal});if(result.ok&&result.headers.get('content-type')?.includes('image/png')){const png=new DataView(await (await result.blob()).slice(0,24).arrayBuffer()),[iw,ih]=icon.sizes.split('x').map(Number);if(png.byteLength===24&&png.getUint32(0)===0x89504e47&&png.getUint32(16)===iw&&png.getUint32(20)===ih)report.pwa.icons++}}report.pwa.serviceWorkerRegistered=!!(await navigator.serviceWorker?.getRegistration('./'))}catch(e){report.pwa.error=e.message}
  const show=msg=>el('diag-status').textContent=msg;
  const fallback=async()=>{
   let tmp=suite==='full'?await (await import('./engine/diagnostic.js')).diagnostic(PRESETS,width,height,show,signal,extended):{width,height,megapixels:width*height/1e6,engine:'CPU RGBA16 por bandas',tests:[]};
   const g=await (await import('./engine/geometry-diagnostic.js')).geometryDiagnostic(PRESETS,width,height,show,signal,{large:suite==='geometry'});tmp.geometry=g.geometry;tmp.tests.push(...g.tests);return tmp;
  };
  const measure=await withPerformanceWorker({kind:'diagnostic',width,height,presets:PRESETS,suite,extended},null,null,show,signal,fallback);
  Object.assign(report,measure.result,{processingRoute:measure.route,elapsedMs:measure.elapsedMs,workerAvailable:typeof Worker!=='undefined',fallbackReason:measure.fallbackReason||null});
  report.pwa.resourcesPassed=report.pwa.manifest&&report.pwa.icons===4&&report.pwa.serviceWorkerRegistered;report.status=report.tests.every(t=>t.ok)&&report.pwa.resourcesPassed?'passed':'failed';el('diag-status').textContent=report.status==='passed'?'Prueba sintética superada. Descarga el informe JSON.':'La prueba ha detectado diferencias. Descarga el informe.';
 }catch(e){report.status=e.name==='AbortError'?'cancelled':'failed';report.error=String(e.message||e);el('diag-status').textContent=report.status==='cancelled'?'Prueba cancelada.':'Prueba incompleta: '+report.error}
 finally{controller=null;report.manual=manualReport();diagResult=report;el('diag-run').disabled=false;for(const id of ['device-type','diag-suite','diag-size','performance-route'])el(id).disabled=false;el('diag-suite').onchange();el('diag-cancel').hidden=true;el('diag-download').hidden=false;endHeavy(lock)}
};
el('diag-download').onclick=()=>{if(diagResult){diagResult.manual=manualReport();saveBlob(new Blob([JSON.stringify(diagResult,null,2)],{type:'application/json'}),'Lomo_PRO_diagnostico_'+DIAG_BUILD+'_'+diagResult.suite+'_'+diagResult.device.replace(/[^\w-]/g,'-')+'_'+diagResult.width+'x'+diagResult.height+'.json')}};
})();
