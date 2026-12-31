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
