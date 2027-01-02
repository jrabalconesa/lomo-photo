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
 const backend=high&&c===ctx?highGpuBackend(w,h):null;
 const recipe=cacheable?Object.fromEntries(Object.entries(p).filter(([k])=>k!=='geometry')):null;
 const key=cacheable?JSON.stringify([imageToken,w,h,high?'rgba16-to8':'rgba8','3.2.1-rc.1',backend?.id||'cpu',recipe]):null;
 let rendered=key?previewCache.get(key):null;
 if(!rendered){if(high){const a=data.data16||Uint16Array.from(data.data,x=>x*257);try{rendered=codec.to8(key?codec.filter16PreviewCached(a,w,h,p,previewCache,JSON.stringify([imageToken,w,h,!!data.data16]),backend):codec.filter16(a,w,h,p))}catch(e){if(!backend)throw e;gpu16Failure('Respaldo CPU: '+e.message);gpu16Used.clear();rendered=codec.to8(codec.filter16(a,w,h,p))}}else {const pre=codec?codec.applyTonal(data.data,p.tonal,'pre'):data.data;rendered=filterPixels(pre,w,h,p,c===ctx?previewBlur:opticalBlur);if(codec)rendered=codec.applyTonal(rendered,p.tonal,'post')}if(key&&!gpuUsed&&(!backend||gpu16Instance))previewCache.set(key,rendered)}
 if(c===ctx||c===origCtx)putPreview(c,rendered,w,h);else c.putImageData(new ImageData(rendered,w,h),0,0)
}
function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!source)return;gpuUsed=false;gpu16Used.clear();output(ctx,source,params);window.drawCompareLeft?.();updateExportEstimate();showGpuState(!!(source.data16||codec?.advancedActive(params)));window.drawTonalHistogram?.()})}
function applyCompare(){canvas.style.clipPath=mode==='before'?'inset(0 100% 0 0)':mode==='after'?'none':'inset(0 0 0 '+compare+'%)';$('#divider').style.display=mode==='compare'?'block':'none';$('#divider').style.left=compare+'%';$('#split').value=compare;window.syncClippingOverlay?.()}
function select(p){endSlider();const edits=Object.fromEntries(['tonal','layers','lomo','geometry'].filter(k=>params[k]!==undefined).map(k=>[k,params[k]]));preset=p;params={...p,i:p.i??75,...edits};record('Filtro '+p.name);syncControls();updateSelected();schedule()}
function updateSelected(){document.querySelectorAll('.preset').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.name===preset.name)))}
function renderPresets(){const list=$('#presets');list.replaceChildren();const matches=[...PRESETS,...saved].filter(catalogFilter);$('#catalog-count').textContent=matches.length+(matches.length===1?' filtro visible':' filtros visibles');for(const p of matches){
  const b=document.createElement('button');b.className='preset';b.dataset.name=p.name;b.setAttribute('aria-pressed',String(p.name===preset.name));const precomputed=activeScene&&officialFilter(p),thumb=document.createElement(precomputed?'img':'canvas');thumb.width=140;thumb.height=90;
  if(precomputed){thumb.loading='lazy';thumb.alt='';thumb.src='/thumb/'+activeScene.split('/').pop()+'-'+p.id+'.jpg'}else if(img){const c=thumb.getContext('2d',{willReadFrequently:true});const ratio=Math.max(140/img.width,90/img.height),iw=img.width*ratio,ih=img.height*ratio;c.drawImage(img,(140-iw)/2,(90-ih)/2,iw,ih);output(c,c.getImageData(0,0,140,90),{...p,i:p.i??75})}
  const name=document.createElement('span');name.textContent=(officialFilter(p)&&favoriteIds.includes(p.id)?'★ ':'')+(p.id&&!p.base?String(p.id).padStart(2,'0')+' · ':'')+p.name;const desc=document.createElement('small');desc.textContent=p.description||'Personalizado';b.append(thumb,name,desc);b.onclick=()=>select(p);list.append(b)
}}
async function setImage(url,name,release=false,file=null){
 const loadLock=startHeavy('lectura de fotografía',s=>status.textContent=s);if(!loadLock){if(activeScene)$('#samples').value=activeScene.split('/').pop();return false;}
 previewCache.clear();const token=++imageToken;status.textContent='Cargando fotografía…';
 let next;try{if(file)next=await decodeFile(file,n=>{if(token===imageToken)status.textContent='Leyendo TIFF '+n+' %'});else{next=new Image();next.src=url;await next.decode()}}catch(e){if(token===imageToken)status.textContent='No se pudo abrir: '+e.message;return}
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
