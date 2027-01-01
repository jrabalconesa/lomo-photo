async function initTonal(){
 try{
 const io=await getCodec(),t=io.tonal;
 const layers=()=>params.tonal||t.defaultTonal(),layer=id=>layers().find(l=>l.id===id);
 let lc='rgb',cc='rgb',idx=0,drag=null,full=null,fullJob=null,picker=null;
 const fullModule=await import('/engine/full-histogram.js');
 const imageKey=()=>JSON.stringify([imageToken,params,$('#format').value]);
 $('#histogram-full').onclick=async()=>{
  if(fullJob||!img)return;const token=startHeavy('histograma completo',s=>$('#histogram-full-status').textContent=s);if(!token)return;const job=fullJob=new AbortController(),key=imageKey(),pic=img,p=cloneState(params),w=pic.naturalWidth,h=pic.naturalHeight,depth=['tiff16','png16'].includes($('#format').value)?16:8;let c;
  $('#histogram-full').disabled=true;$('#histogram-cancel').hidden=false;full=null;
  try {const raster=pic.lomo16||{width:w,height:h,readBand:(y,n)=>{c.width=w;c.height=n;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(pic,0,y,w,n,0,0,w,n);const d=cx.getImageData(0,0,w,n).data;return depth===16?Uint16Array.from(d,x=>x*257):d}};
   if(!pic.lomo16)c=document.createElement('canvas');
   const progress=n=>$('#histogram-full-status').textContent='Analizando '+n+' %';let hs;
   const fallback=async()=>{
    if(io.geometry.geometryActive(p.geometry)){
     const mod=await import('/engine/stream-histogram.js'),plan=io.geometry.planGeometry(w,h,p.geometry),Type=depth===16?Uint16Array:Uint8ClampedArray,edited=mod.geometryHistogramCollector(plan,Type),orig=mod.geometryHistogramCollector(plan,Type),write=(result,y,n,input)=>{edited.write(result,y,n);orig.write(depth===8&&input instanceof Uint16Array?io.to8(input):input,y,n)};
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
