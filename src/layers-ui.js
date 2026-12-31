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
 function isolate(group=false){if(!source)return;try{const p=api.isolatedRecipe(params,selected,group);window.resetComparison?.();output(origCtx,source,p);$('#left-label').textContent='Aislado · '+(group?current().group:current().name||'Filtro Lomo')+' (captura)';mode='compare';setMode();$('#layers-info').textContent='Izquierda: captura aislada. Derecha y exportación: edición completa.'}catch(e){status.textContent=e.message}}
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
