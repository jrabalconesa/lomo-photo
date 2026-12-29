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
function filterPixels(input,w,h,p){
  const out=new Uint8ClampedArray(input.length), I=clamp(p.i/100,0,1), weight=1-(1-I)*(1-I);
  if(!I){out.set(input);return out}
  const contrast=Math.max(.35,1+p.c/100*1.35),sat=Math.max(0,1+p.s/100*1.35),warm=p.t/100,tint=p.m/100;
  const age=p.e/100,grain=p.g/100*28,vig=p.v/100,leak=p.l/100,blur=p.d/100;
  const radius=Math.max(1,Math.round(Math.min(w,h)*.012*blur)), sh=p.shadow||[0,0,0],hi=p.highlight||[0,0,0], gamma=p.gamma||1, black=p.black||0, fade=p.fade||0;
  const type=p.base||p.name, mono=p.s<=-99||type==='Ortho Noir', soft=blur>0?opticalBlur(input,w,h,radius):null;
  const bloom=(p.bloom||0)/100,halation=(p.halation||0)/100,shift=(p.shift||0)/100;
  const grainSize=Math.max(1,Math.round((p.grainSize||1)*Math.min(w,h)/1152)), seed=p.seed||21;
  const lightColor=hueRgb(p.leakHue??28,.88,1), leakSize=.48+(p.leakSize??55)/100*1.15;
  let mask=null, halo=null;
  if(bloom||halation){mask=new Uint8ClampedArray(input.length);for(let i=0;i<input.length;i+=4){const l=.2126*input[i]+.7152*input[i+1]+.0722*input[i+2];mask[i]=255*smooth(155,245,l)}halo=opticalBlur(mask,w,h,Math.max(1,Math.round(Math.min(w,h)*.008*(.6+bloom+halation))),1)}
  const sharpen=(p.sharpness||0)/100, sharp=sharpen?opticalBlur(input,w,h,1):null;
  const hueNeeded=['Turquoise','Infrared','Metropolis','Retro 92','Green','Purple Haze'].includes(type);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,nx=(x+.5)/w*2-1,ny=(y+.5)/h*2-1,edge=Math.sqrt((nx*nx+ny*ny)/2);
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
    const n=(grainSize>1?(.72*hash(Math.floor(x/grainSize),Math.floor(y/grainSize),seed)+.28*hash(x,y,seed)):hash(x,y,seed))*2*grain*(.40+.60*Math.sin(Math.PI*t));
    r+=n;g+=n;b+=n;if(mono){const m=.2126*r+.7152*g+.0722*b;r=g=b=m}
    out[i]=clamp(input[i]+(r-input[i])*weight);out[i+1]=clamp(input[i+1]+(g-input[i+1])*weight);out[i+2]=clamp(input[i+2]+(b-input[i+2])*weight);
    if(mono){const m=.2126*out[i]+.7152*out[i+1]+.0722*out[i+2],gray=smooth(0,.75,I);for(let c=0;c<3;c++)out[i+c]+=(m-out[i+c])*gray}
    out[i+3]=input[i+3];
  }
  return out;
}
if(typeof module!=='undefined')module.exports=filterPixels;

const sceneRecommendations={retrato:'Dream',paisaje:'Green',urbana:'Cross Process',nocturna:'Amber',flores:'Vintage'};
function choosePreset(name){return PRESETS.find(p=>p.name===name)}
function saveBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
const safeName=s=>s.replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/^\.+/,'').slice(0,100)||'foto';
function resultName(name,p,fmt){return safeName(name.replace(/\.[^.]+$/,''))+'-lomo-'+safeName(p.name.toLowerCase())+'-'+p.i+'.'+fmt}
async function decodeFile(file){const url=URL.createObjectURL(file),pic=new Image();try{pic.src=url;await pic.decode();return pic}finally{URL.revokeObjectURL(url)}}
async function renderBlob(pic,p,fmt){const c=document.createElement('canvas');c.width=pic.naturalWidth;c.height=pic.naturalHeight;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(pic,0,0);output(cx,cx.getImageData(0,0,c.width,c.height),p);const blob=await new Promise(r=>c.toBlob(r,fmt==='png'?'image/png':'image/jpeg',.95));if(!blob)throw Error('Exportación fallida');return blob}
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
 let left=null;function drawLeft(){if(!source)return;if(left){output(origCtx,source,left);$('#left-label').textContent=left.name+' 75 %'}else{origCtx.putImageData(source,0,0);$('#left-label').textContent='Original'}}
 $('#compare-variant').onclick=()=>{left={...choosePreset(menu.value),i:75};drawLeft();mode='compare';setMode()};$('#compare-original').onclick=()=>{left=null;drawLeft();mode='compare';setMode()};
 window.resetComparison=()=>{left=null;$('#left-label').textContent='Original'};
 $('#reference').onchange=async e=>{const f=e.target.files[0];if(!f||!img)return;const picture=img;status.textContent='Comparando características de color y contraste…';try{const ref=await decodeFile(f);if(img!==picture)throw Error();const matched=matchReference(picture,ref);select(matched);status.textContent='Aproximación de referencia: '+matched.name+' · puedes ajustar los controles.'}catch{status.textContent='No se pudo analizar la referencia.'}finally{e.target.value=''}};
 $('#export-preset').onclick=()=>{const p={version:'2.1',name:params.name,base:params.base||params.name,controls:Object.fromEntries([...controls.map(([k])=>[k,params[k]]),['seed',params.seed]])};saveBlob(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}),safeName(p.name)+'-lomo-v2.1.json');status.textContent='Preset JSON preparado.'};
 $('#import-preset').onclick=()=>$('#preset-file').click();
 $('#preset-file').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>100000)throw Error('Preset demasiado grande');const p=parsePreset(JSON.parse(await f.text()));if([...PRESETS,...saved].some(x=>x.name.toLowerCase()===p.name.toLowerCase()))p.name=p.name+' (importado '+Date.now()+')';saved.push(p);try{localStorage.setItem('lomo-custom',JSON.stringify(saved))}catch{}select(p);renderPresets();status.textContent='Preset importado.'}catch(err){status.textContent='No se pudo importar: '+err.message}finally{e.target.value=''}};
 $('#batch').onclick=async()=>{const files=Array.from($('#batch-files').files);if(!files.length){status.textContent='Selecciona las fotografías del lote.';return}if(files.length>100){status.textContent='Selecciona hasta 100 fotografías por lote.';return}const button=$('#batch'),p={...params},fmt=$('#format').value;button.disabled=true;const results=[],failed=[];try{for(let i=0;i<files.length;i++){status.textContent='Procesando '+(i+1)+' de '+files.length+'…';await new Promise(r=>setTimeout(r,25));try{const pic=await decodeFile(files[i]);results.push({name:String(i+1).padStart(3,'0')+'-'+resultName(files[i].name,p,fmt),blob:await renderBlob(pic,p,fmt)})}catch{failed.push(files[i].name)}}if(!results.length)throw Error('Ninguna fotografía pudo exportarse');saveBlob(await zipFiles(results),'LOMO-'+safeName(p.name)+'-'+p.i+'.zip');status.textContent=results.length+' fotos preparadas'+(failed.length?' · '+failed.length+' no procesadas.':' · ZIP listo.')}catch(err){status.textContent=err.message}finally{button.disabled=false}};
}

const $=s=>document.querySelector(s), canvas=$('#after'), original=$('#before'), wrap=$('#photo'), status=$('#status');
const controls=[['i','Intensidad',0,100],['s','Saturación',-100,100],['c','Contraste',-100,100],['t','Temperatura',-100,100],['m','Matiz',-100,100],['v','Viñeta',0,100],['g','Grano',0,100],['d','Desenfoque periférico',0,100],['l','Fuga de luz',0,100],['e','Envejecimiento',0,100],['brightness','Brillo',-100,100],['shadows','Sombras',-100,100],['highlights','Altas luces',-100,100],['sharpness','Nitidez',0,100],['bloom','Resplandor',0,100],['halation','Halación',0,100],['grainSize','Tamaño de grano',1,6],['leakSide','Lado de fuga',0,3],['leakSize','Tamaño de fuga',0,100],['leakHue','Tono de fuga',0,360],['shift','Viraje cromático',0,100],['gamma','Gamma',0.3,2,0.01],['black','Punto negro',0,0.2,0.005],['fade','Desvanecimiento',0,0.2,0.005]];
let preset=PRESETS[2], params={...preset,i:75}, img=null, source=null, fileName='muestra-flores', frame=0, compare=50, mode='compare', saved=[];
try{saved=JSON.parse(localStorage.getItem('lomo-custom')||'[]');if(!Array.isArray(saved))saved=[];saved=saved.filter(p=>p&&typeof p.name==='string').map(p=>({...PRESETS.find(b=>b.name===(p.base||p.name))||PRESETS[2],...p,base:p.base||'Vintage',description:'Personalizado (migrado)'}))}catch{}
const ctx=canvas.getContext('2d',{willReadFrequently:true}), origCtx=original.getContext('2d',{willReadFrequently:true});
const previewData=new Map();
function makeControls(){
  $('#controls').innerHTML='';$('#quick-controls').innerHTML='';
  controls.forEach(([key,label,min,max,step=1])=>{
    const row=document.createElement('label');row.className='control';
    const name=document.createElement('span');name.textContent=label; const val=document.createElement('output');val.id='val-'+key;
    const range=document.createElement('input');range.type='range';range.min=min;range.max=max;range.step=step;range.id='ctl-'+key;range.setAttribute('aria-label',label);
    row.append(name,val,range);$(key==='i'?'#quick-controls':'#controls').append(row);
    range.oninput=()=>{params[key]=Number(range.value);val.textContent=range.value; schedule()}
  });syncControls();
}
function syncControls(){controls.forEach(([key])=>{$('#ctl-'+key).value=params[key];$('#val-'+key).textContent=params[key]});$('#current').textContent='Lomo '+params.name;$('#quick-current').textContent='Lomo '+params.name;$('#active-desc').textContent=preset.description||'Ajuste personalizado'}
function output(c,data,p){const w=data.width,h=data.height; c.putImageData(new ImageData(filterPixels(data.data,w,h,p),w,h),0,0)}
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!source)return;output(ctx,source,params)})}
function applyCompare(){canvas.style.clipPath=mode==='before'?'inset(0 100% 0 0)':mode==='after'?'none':'inset(0 0 0 '+compare+'%)';$('#divider').style.display=mode==='compare'?'block':'none';$('#divider').style.left=compare+'%';$('#split').value=compare}
function select(p){preset=p;params={...p,i:p.i??75};syncControls();updateSelected();schedule()}
function updateSelected(){document.querySelectorAll('.preset').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.name===preset.name)))}
function renderPresets(){const list=$('#presets');list.replaceChildren();for(const p of [...PRESETS,...saved]){
  const b=document.createElement('button');b.className='preset';b.dataset.name=p.name;b.setAttribute('aria-pressed',String(p.name===preset.name));const thumb=document.createElement('canvas');thumb.width=140;thumb.height=90;
  if(img){const c=thumb.getContext('2d',{willReadFrequently:true});const ratio=Math.max(140/img.width,90/img.height),iw=img.width*ratio,ih=img.height*ratio;c.drawImage(img,(140-iw)/2,(90-ih)/2,iw,ih);output(c,c.getImageData(0,0,140,90),{...p,i:p.i??75})}
  const name=document.createElement('span');name.textContent=(p.id&&!p.base?String(p.id).padStart(2,'0')+' · ':'')+p.name;const desc=document.createElement('small');desc.textContent=p.description||'Personalizado';b.append(thumb,name,desc);b.onclick=()=>select(p);list.append(b)
}}
async function setImage(url,name,release=false){
  status.textContent='Cargando fotografía…';
  const next=new Image();next.src=url;try{await next.decode()}catch{status.textContent='No se pudo abrir la fotografía.';if(release)URL.revokeObjectURL(url);return}
  if(release)URL.revokeObjectURL(url); img=next;fileName=name.replace(/\.[^.]+$/,'');const scale=Math.min(1,1100/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
  canvas.width=original.width=w;canvas.height=original.height=h;wrap.style.setProperty('--photo-ratio',String(w/h));
  window.resetComparison?.();origCtx.clearRect(0,0,w,h);origCtx.drawImage(img,0,0,w,h);source=origCtx.getImageData(0,0,w,h);
  $('#filename').textContent=name;$('#resolution').textContent=img.naturalWidth+' × '+img.naturalHeight+' px';status.textContent='Foto lista · procesamiento local';renderPresets();schedule();applyCompare();
}
$('#upload').onchange=e=>{const f=e.target.files[0];if(f)setImage(URL.createObjectURL(f),f.name,true)};
$('#drop').onclick=()=>$('#upload').click();
$('#photo').ondragover=e=>{e.preventDefault();e.currentTarget.classList.add('drag')};
$('#photo').ondragleave=e=>e.currentTarget.classList.remove('drag');
$('#photo').ondrop=e=>{e.preventDefault();e.currentTarget.classList.remove('drag');const f=e.dataTransfer.files[0];if(f)setImage(URL.createObjectURL(f),f.name,true)};
$('#samples').onchange=e=>{const val=e.target.value;setImage(val==='chart'?'./demo.svg':'./sample/'+val+'.jpg',val==='chart'?'Carta de color':'Muestra '+e.target.options[e.target.selectedIndex].text)};
$('#split').oninput=e=>{compare=+e.target.value;mode='compare';setMode()};
const handle=$('#drag-split');
function dragCompare(e){const rect=wrap.getBoundingClientRect();compare=Math.max(0,Math.min(100,Math.round((e.clientX-rect.left)/rect.width*100)));mode='compare';setMode()}
handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);dragCompare(e)};
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId))dragCompare(e)};
$('#all-filters').onclick=()=>{const expanded=$('#presets').classList.toggle('expanded');$('#all-filters').setAttribute('aria-expanded',String(expanded));$('#all-filters').textContent=expanded?'Ver menos':'Ver todos'};
$('#quick-export').onclick=()=>{if(!img)return;$('#quick-status').hidden=false;$('#export').click()};
new MutationObserver(()=>{if(!$('#quick-status').hidden)$('#quick-status').textContent=status.textContent}).observe(status,{childList:true,characterData:true,subtree:true});

function setMode(){document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));applyCompare()}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(b.dataset.mode==='before'){window.resetComparison?.();if(source)origCtx.putImageData(source,0,0)}mode=b.dataset.mode;setMode()});
$('#reset').onclick=()=>select(preset);
$('#zero').onclick=()=>{params.i=0;syncControls();schedule()};
$('#save').onclick=()=>{const name=prompt('Nombre de tu filtro personalizado');if(!name?.trim())return;
 if([...PRESETS,...saved].some(p=>p.name.toLowerCase()===name.trim().toLowerCase())){status.textContent='Ya existe un filtro con ese nombre.';return}
 const p={...params,base:params.base||params.name,name:name.trim().slice(0,50),description:'Personalizado'};saved.push(p);try{localStorage.setItem('lomo-custom',JSON.stringify(saved));status.textContent='Filtro guardado en este navegador.'}catch{status.textContent='Filtro disponible en esta sesión; no se pudo guardar.'}select(p);renderPresets()
};
$('#export').onclick=async()=>{if(!img)return;const b=$('#export');b.disabled=true;$('#quick-export').disabled=true;const settings={...params};status.textContent='Procesando a resolución original…';await new Promise(r=>setTimeout(r,30));try{
 const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
 const cx=c.getContext('2d',{willReadFrequently:true});if(!cx)throw Error();
 cx.drawImage(img,0,0);output(cx,cx.getImageData(0,0,c.width,c.height),settings);
 const format=$('#format').value;const blob=await new Promise(r=>c.toBlob(r,format==='png'?'image/png':'image/jpeg',.95));if(!blob)throw Error();
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fileName+'-lomo-'+settings.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+settings.i+'.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000);status.textContent='Exportación preparada · '+c.width+' × '+c.height+' px'
 }catch{status.textContent='No se pudo exportar. Prueba con una fotografía de menor tamaño.'}finally{b.disabled=false;$('#quick-export').disabled=false}};
const q=new URLSearchParams(location.search).get('preset');if(q){const p=PRESETS.find(x=>x.name.toLowerCase()===q.toLowerCase());if(p){preset=p;params={...p,i:75}}}
makeControls();initExtras();setImage('./sample/flores.jpg','Muestra flores');
