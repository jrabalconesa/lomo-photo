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
