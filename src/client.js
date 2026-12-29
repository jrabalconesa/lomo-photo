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
