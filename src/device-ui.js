(function(){
let deferredInstall=null,controller=null,diagResult=null;
const el=id=>document.getElementById(id);
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function installHint(){el('install-status').textContent=standalone()?'Ejecutando en modo aplicación.':deferredInstall?'Instalación disponible en este navegador.':'iPad/iPhone: Safari → Compartir → Añadir a pantalla de inicio. Android/Chrome: menú → Instalar aplicación o Añadir a pantalla de inicio. Mac: Safari → Archivo → Añadir al Dock, o Chrome → Instalar. Requiere conexión y acceso autorizado.'}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstall=event;installHint()});
window.addEventListener('appinstalled',()=>{deferredInstall=null;installHint()});
el('install-app').onclick=async()=>{if(deferredInstall){const e=deferredInstall;deferredInstall=null;try{await e.prompt();await e.userChoice}catch{}installHint()}else{el('device-panel').open=true;installHint();el('device-panel').scrollIntoView({block:'center',behavior:'smooth'})}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').then(installHint).catch(()=>{installHint();el('install-status').textContent+=' No se pudo registrar el servicio de instalación en este navegador.'});
installHint();
el('diag-cancel').onclick=()=>controller?.abort();
el('diag-run').onclick=async()=>{
 if(controller)return;const lock=startHeavy('diagnóstico',s=>el('diag-status').textContent=s);if(!lock)return;
 controller=new AbortController();const signal=controller.signal;diagResult=null;
 el('diag-run').disabled=true;el('diag-cancel').hidden=false;el('diag-download').hidden=true;
 const mode=el('diag-size').value,[width,height]=mode==='24'?[6000,4000]:mode==='12'?[4000,3000]:[320,240];
 const extended=el('diag-extended').checked;
 const report={version:'3.1.0-rc.1',time:new Date().toISOString(),device:el('device-type').value,platform:navigator.platform||'No disponible',standalone:standalone(),secureContext:isSecureContext,serviceWorker:'serviceWorker' in navigator,webgl2Available:null,scope:'Imagen sintética; no equivale a fotos reales, instalación PWA física ni validación de GPU de alta profundidad. No se envía información.',extended,status:'running',width,height};
 try{
  el('diag-status').textContent='Comprobando motor de vista previa y PWA…';const probe=document.createElement('canvas'),gl=probe.getContext('webgl2');report.webgl2Available=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();verifyGpuBlur();report.gpuPreview={guardPassed:gpuAvailable,adaptiveFaster:gpuFaster,reason:gpuReason,scope:'Desenfoque clásico 8 bits; exportación CPU'};report.pwa={standalone:standalone(),manifest:false,icons:0,serviceWorkerRegistered:false};try{const r=await fetch('/manifest.webmanifest',{signal});const m=await r.json();report.pwa.manifest=r.ok&&m.name==='Lomo PRO'&&m.display==='standalone';for(const icon of m.icons||[]){const result=await fetch(icon.src,{signal});if(result.ok&&result.headers.get('content-type')?.includes('image/png'))report.pwa.icons++}report.pwa.serviceWorkerRegistered=!!(await navigator.serviceWorker?.getRegistration('/'))}catch(e){report.pwa.error=e.message}
  const mod=await import('/engine/diagnostic.js');Object.assign(report,await mod.diagnostic(PRESETS,width,height,msg=>el('diag-status').textContent=msg,signal,extended));
  report.status=report.tests.every(t=>t.ok)&&report.pwa.manifest&&report.pwa.icons===4?'passed':'failed';el('diag-status').textContent=report.status==='passed'?'Prueba sintética superada. Descarga el informe JSON.':'La prueba ha detectado diferencias. Descarga el informe.';
 }catch(e){report.status=e.name==='AbortError'?'cancelled':'failed';report.error=String(e.message||e);el('diag-status').textContent=report.status==='cancelled'?'Prueba cancelada.':'Prueba incompleta: '+report.error}
 finally{controller=null;diagResult=report;el('diag-run').disabled=false;el('diag-cancel').hidden=true;el('diag-download').hidden=false;endHeavy(lock)}
};
el('diag-download').onclick=()=>{if(diagResult)saveBlob(new Blob([JSON.stringify(diagResult,null,2)],{type:'application/json'}),'Lomo_PRO_diagnostico_3.1.0-rc.1_'+diagResult.device.replace(/[^\w-]/g,'-')+'_'+diagResult.width+'x'+diagResult.height+'.json')};
})();
