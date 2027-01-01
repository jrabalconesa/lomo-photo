// Geometry is applied after the original-coordinate photographic pipeline.
// The original raster and every mask remain unchanged. Centers are normalized in EXIF-oriented source coordinates.
export const ratios={original:null,free:null,custom:null,'1:1':1,'3:2':1.5,'4:3':4/3,'5:4':1.25,'7:5':1.4,'16:9':16/9,'6:7':6/7,'2:1':2,'65:24':65/24,'4:5':.8,'9:16':9/16,'A4/A3':Math.SQRT2};
export const defaultGeometry=()=>({format:'original',orientation:'original',customW:3,customH:2,unit:'ratio',zoom:1,x:.5,y:.5,quarter:0,angle:0,flipX:false,flipY:false});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function normalizeGeometry(raw){const d=defaultGeometry();if(raw==null)return d;
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Geometría inválida');
 for(const k of ['format','orientation','unit'])if(raw[k]!==undefined){const allowed=k==='format'?Object.keys(ratios):k==='orientation'?['original','landscape','portrait']:['ratio','pixels'];if(!allowed.includes(raw[k]))throw Error('Formato geométrico inválido');d[k]=raw[k]}
 for(const [k,min,max] of [['customW',.01,100000],['customH',.01,100000],['zoom',1,32],['x',0,1],['y',0,1],['quarter',0,3],['angle',-45,45]])if(raw[k]!==undefined){if(typeof raw[k]!=='number'||!Number.isFinite(raw[k])||raw[k]<min||raw[k]>max||(k==='quarter'&&!Number.isInteger(raw[k])))throw Error('Parámetro geométrico inválido: '+k);d[k]=raw[k]}
 for(const k of ['flipX','flipY'])if(raw[k]!==undefined){if(typeof raw[k]!=='boolean')throw Error('Volteo inválido');d[k]=raw[k]}
 return d;
}
export function geometryActive(raw){if(!raw)return false;const g=normalizeGeometry(raw);return g.format!=='original'||g.orientation!=='original'||g.zoom!==1||g.quarter!==0||g.angle!==0||g.flipX||g.flipY}
export function planGeometry(w,h,raw){
 const g=normalizeGeometry(raw),theta=(g.quarter*90+g.angle)*Math.PI/180,clean=v=>Math.abs(v)<1e-12?0:Math.abs(Math.abs(v)-1)<1e-12?Math.sign(v):v,
 c=clean(Math.cos(theta)),s=clean(Math.sin(theta)),fx=g.flipX?-1:1,fy=g.flipY?-1:1,
 a=c*fx,b=s*fy,d=-s*fx,e=c*fy,ac=Math.abs(c),as=Math.abs(s);
 let ratio=g.format==='original'?(g.quarter%2?h/w:w/h):g.format==='free'||g.format==='custom'?g.customW/g.customH:ratios[g.format];
 if(g.orientation==='landscape')ratio=Math.max(ratio,1/ratio);if(g.orientation==='portrait')ratio=Math.min(ratio,1/ratio);
 let maxH=Math.min(w/(ac*ratio+as),h/(as*ratio+ac));
 if(g.format==='custom'&&g.unit==='pixels'){let cw=g.customW,ch=g.customH;if((cw/ch>1)!==(ratio>1))[cw,ch]=[ch,cw];maxH=Math.min(maxH,cw/ratio,ch)}
 const oh=Math.max(1,Math.floor(maxH/g.zoom+1e-8)),ow=Math.max(1,Math.floor(maxH*ratio/g.zoom+1e-8));
 const hx=(ac*ow+as*oh)/2,hy=(as*ow+ac*oh)/2;
 const cx=clamp(g.x*w,hx,Math.max(hx,w-hx)),cy=clamp(g.y*h,hy,Math.max(hy,h-hy));
 return {g,w,h,width:ow,height:oh,cx,cy,a,b,d,e,c,s,fx,fy,orthogonal:g.angle===0,maxH,ratio,coverage:ow*oh/(w*h)};
}
export function pointInSource(p,x,y){const u=x-(p.width-1)/2,v=y-(p.height-1)/2;return [p.cx-.5+p.a*u+p.b*v,p.cy-.5+p.d*u+p.e*v]}
// Writer receives consecutive full-width, fully developed source bands. One previous row retained for bilinear sampling.
export function geometryCollector(p,Type=Uint8ClampedArray,onPixel=null){
 const dst=new Type(onPixel?4:p.width*p.height*4),W=p.w,H=p.h,ow=p.width,oh=p.height,mx=p.cx-.5-p.a*(ow-1)/2-p.b*(oh-1)/2,my=p.cy-.5-p.d*(ow-1)/2-p.e*(oh-1)/2;
 let previous=null,next=0,written=0;
 function write(data,y,n){
  if(y!==next||data.length!==n*W*4)throw Error('Banda geométrica inválida');
  const first=y===0?0:y-1,last=y+n===H?H-1:y+n-2,baseY=y;
  const at=(xx,yy,k)=>yy<baseY?previous[xx*4+k]:data[((yy-baseY)*W+xx)*4+k];
  for(let j=0;j<oh;j++){
   const sy0=my+p.e*j,sx0=mx+p.b*j;let start=0,end=ow-1;
   // Clamp at true image edges only. Restrict candidate columns to the incoming source band.
   const lo=first===0?-1e30:first,hi=last===H-1?1e30:last+1;
   if(p.orthogonal){const l=first===0?-1e30:first-.5,u=last===H-1?1e30:last+.5;if(Math.abs(p.d)<1e-12){if(sy0<l||sy0>=u)continue}else{const t1=(l-sy0)/p.d,t2=(u-sy0)/p.d;start=Math.max(0,Math.floor(Math.min(t1,t2))-1);end=Math.min(ow-1,Math.ceil(Math.max(t1,t2))+1)}}
   else if(Math.abs(p.d)<1e-12){if(sy0<lo||sy0>=hi)continue}
   else{const t1=(lo-sy0)/p.d,t2=(hi-sy0)/p.d;start=Math.max(0,Math.floor(Math.min(t1,t2))-1);end=Math.min(ow-1,Math.ceil(Math.max(t1,t2))+1)}
   for(let i=start;i<=end;i++){
    const sx=clamp(sx0+p.a*i,0,W-1),sy=clamp(sy0+p.d*i,0,H-1),ix=p.orthogonal?Math.round(sx):Math.floor(sx),iy=p.orthogonal?Math.round(sy):Math.floor(sy);
    if(iy<first||iy>last)continue;const k=onPixel?0:(j*ow+i)*4;
    if(p.orthogonal){for(let ch=0;ch<4;ch++)dst[k+ch]=at(ix,iy,ch)}
    else{const nx=Math.min(W-1,ix+1),ny=Math.min(H-1,iy+1),u=sx-ix,v=sy-iy,A=(1-u)*(1-v),B=u*(1-v),C=(1-u)*v,D=u*v;
     const alpha=A*at(ix,iy,3)+B*at(nx,iy,3)+C*at(ix,ny,3)+D*at(nx,ny,3);dst[k+3]=Math.round(alpha);
     for(let ch=0;ch<3;ch++)dst[k+ch]=alpha?Math.round((A*at(ix,iy,ch)*at(ix,iy,3)+B*at(nx,iy,ch)*at(nx,iy,3)+C*at(ix,ny,ch)*at(ix,ny,3)+D*at(nx,ny,ch)*at(nx,ny,3))/alpha):0;
    }if(onPixel)onPixel(dst);written++;
   }
  }
  previous=data.slice((n-1)*W*4);next=y+n;
 }
 return {write,finish(){if(next!==H||written!==ow*oh)throw Error('Transformación incompleta: '+written+'/'+ow*oh);return onPixel?null:dst}}
}
export function transformGeometry(data,w,h,raw){const p=planGeometry(w,h,raw);if(!geometryActive(raw))return {data,width:w,height:h};const writer=geometryCollector(p,data.constructor);writer.write(data,0,h);return {data:writer.finish(),width:p.width,height:p.height}}
