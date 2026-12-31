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
 $('#version-compare').onclick=()=>{const v=history.versions[Number($('#version-list').value)];if(!v||!source)return;window.resetComparison?.();output(origCtx,source,v.state.params);$('#left-label').textContent=v.label;mode='compare';setMode();message('Comparando versión con ajuste actual')};
 window.syncProjects=sync;sync();
 // Recovery is off at every new load, preventing overwrite before a user restores a prior draft.
 const rec=await import('/engine/recovery.js');let timer=null,writing=false,pending=false,hashFile=null,hashValue=null;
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
