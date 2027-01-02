(function(){
let deferredInstall=null,controller=null,diagResult=null,installOfferSeen=false,installOutcome=null,installError=null;
const DIAG_BUILD='3.2.1',manualChecks=[
 ['gestos','Pinza/arrastre/asas o rueda/trackpad y teclado'],
 ['formats','Recorte 1:1, 16:9 vertical, libre y personalizado'],
 ['geometry','Giro, volteo, enderezado, zoom y límites sin bordes'],
 ['cancel','Cancelar sin cambios; aplicar, deshacer y rehacer'],
 ['export','Abrir TIFF16/PNG16 reales; encuadre correcto y sin guías'],
 ['install','Instalación/arranque PWA e icono verde Lomo'],
 ['project','Guardar y reabrir proyecto con geometría'],
 ['batch','Exportación/lote y cancelación sin bloqueo permanente']
];
const el=id=>document.getElementById(id);
const standalone=()=>pwaContext().standalone;
for(const [id,label] of manualChecks){
 const l=document.createElement('label');l.htmlFor='diag-manual-'+id;l.textContent=label;
 const select=document.createElement('select');select.id=l.htmlFor;
 for(const [value,name] of [['pending','Pendiente'],['passed','Superado'],['failed','Fallo'],['na','No evaluado / no aplica']])select.add(new Option(name,value));
 el('diag-manual').append(l,select);
}
const manualReport=()=>({scope:'Declaración manual del usuario; independiente del resultado sintético',checks:manualChecks.map(([id,label])=>({id,label,status:el('diag-manual-'+id).value}))});
el('diag-suite').onchange=()=>{el('diag-extended').disabled=el('diag-suite').value==='geometry'};
el('device-type').onchange=()=>{for(const [id] of manualChecks)el('diag-manual-'+id).value='pending'};
function installHint(){
 const ctx=pwaContext();
 const base=ctx.standalone?'Ejecutando en modo aplicación.':deferredInstall?'Instalación disponible en este navegador.':ctx.appleMobile?'En iPad/iPhone, abre Safari directamente, pega el enlace, toca Compartir y Añadir a pantalla de inicio. Después abre el icono verde Lomo PRO.':'Android/Chrome: menú → Instalar aplicación o Añadir a pantalla de inicio. Mac: Safari → Archivo → Añadir al Dock, o Chrome → Instalar.';
 const contextHint=!ctx.topLevel||!ctx.serviceWorkerAPI?' Este contexto no permite comprobar la instalación completa; la edición web sigue disponible.':'';
 el('install-status').textContent=base+contextHint+(installError?' '+installError:installOutcome==='dismissed'?' Instalación cancelada.':'')+' Requiere conexión y acceso autorizado.';
}
function showPwa(p){el('pwa-result').textContent=pwaStatusText(p.status)+' Modo '+(p.standalone?'aplicación independiente.':'navegador; el icono instalado debe abrirse para confirmarlo.');}
el('copy-install-url').onclick=async()=>{
 const input=el('install-url');input.hidden=false;input.value=pwaBase().href;input.focus();input.select();
 try{await navigator.clipboard.writeText(input.value);el('pwa-copy-status').textContent='Enlace copiado. Pégalo en Safari o Chrome.'}catch{el('pwa-copy-status').textContent='Selecciona y copia este enlace en Safari o Chrome.'}
};
el('pwa-check').onclick=async()=>{
 const btn=el('pwa-check');btn.disabled=true;el('pwa-result').textContent='Comprobando instalación…';
 try{showPwa(await probePwa(null,true))}catch(e){el('pwa-result').textContent='Comprobación incompleta: '+String(e.message||e)}
 finally{btn.disabled=false;installHint()}
};
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstall=event;installOfferSeen=true;installError=null;installHint()});
window.addEventListener('appinstalled',()=>{deferredInstall=null;installOutcome='installed-event';installHint()});
el('install-app').onclick=async()=>{if(deferredInstall){const e=deferredInstall;deferredInstall=null;try{await e.prompt();installOutcome=(await e.userChoice)?.outcome||null;installError=null}catch(error){installError='Chrome no pudo completar la instalación. Puedes utilizar el editor en el navegador.';installOutcome='error'}installHint()}else{el('device-panel').open=true;installHint();el('device-panel').scrollIntoView({block:'center',behavior:'smooth'})}};
requestPwaWorker().then(()=>installHint());
installHint();
el('diag-cancel').onclick=()=>controller?.abort();
el('performance-route').onchange=e=>{workerRoute=e.target.value;routeStatus(workerRoute==='cpu'?'CPU principal · selección manual':'Automático · Web Worker si compatible')};
el('diag-run').onclick=async()=>{
 if(controller)return;const lock=startHeavy('diagnóstico',s=>el('diag-status').textContent=s);if(!lock)return;
 controller=new AbortController();const signal=controller.signal;diagResult=null;
 el('diag-run').disabled=true;for(const id of ['device-type','diag-suite','diag-size','diag-extended','performance-route'])el(id).disabled=true;el('diag-cancel').hidden=false;el('diag-download').hidden=true;
 const mode=el('diag-size').value,[width,height]=mode==='24'?[6000,4000]:mode==='12'?[4000,3000]:[320,240];
 const suite=el('diag-suite').value,extended=suite==='full'&&el('diag-extended').checked;
 const report={version:DIAG_BUILD,build:DIAG_BUILD,diagnosticSchema:5,suite,browser:navigator.userAgent||'No disponible',estimatedRGBA16Bytes:width*height*8,time:new Date().toISOString(),device:el('device-type').value,platform:navigator.platform||'No disponible',standalone:standalone(),secureContext:isSecureContext,serviceWorker:pwaContext().serviceWorkerAPI,webgl2Available:null,scope:'Imagen sintética; GPU16 de vista previa evaluada por separado, sin certificar fotos reales, alta resolución ni instalación física. No se envía información.',extended,status:'running',width,height};
 try{
  el('diag-status').textContent='Comprobando motor de vista previa y PWA…';const probe=document.createElement('canvas'),gl=probe.getContext('webgl2');report.webgl2Available=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();verifyGpuBlur();report.gpuPreview={guardPassed:gpuAvailable,adaptiveFaster:gpuFaster,reason:gpuReason,scope:'Desenfoque clásico 8 bits; exportación CPU'};report.gpu16=JSON.parse(JSON.stringify(await verifyGpu16(false,signal)));report.pwa={...await probePwa(signal,true),installOfferSeen,installOutcome};showPwa(report.pwa);
  const show=msg=>el('diag-status').textContent=msg;
  const fallback=async()=>{
   let tmp=suite==='full'?await (await import('/engine/diagnostic.js')).diagnostic(PRESETS,width,height,show,signal,extended):{width,height,megapixels:width*height/1e6,engine:'CPU RGBA16 por bandas',tests:[]};
   const g=await (await import('/engine/geometry-diagnostic.js')).geometryDiagnostic(PRESETS,width,height,show,signal,{large:suite==='geometry'});tmp.geometry=g.geometry;tmp.tests.push(...g.tests);return tmp;
  };
  const measure=await withPerformanceWorker({kind:'diagnostic',width,height,presets:PRESETS,suite,extended},null,null,show,signal,fallback);
  Object.assign(report,measure.result,{processingRoute:measure.route,elapsedMs:measure.elapsedMs,workerAvailable:typeof Worker!=='undefined',fallbackReason:measure.fallbackReason||null});
  Object.assign(report,diagnosticOutcome(report.tests,report.pwa));el('diag-status').textContent=report.status==='passed'?'Prueba sintética y recursos PWA superados. Descarga el informe JSON.':report.status==='partial'?'Motor fotográfico superado. Instalación PWA pendiente de comprobar en este contexto. Descarga el informe JSON.':'La prueba del motor fotográfico ha detectado diferencias. Descarga el informe.';
 }catch(e){report.status=e.name==='AbortError'?'cancelled':'failed';report.error=String(e.message||e);el('diag-status').textContent=report.status==='cancelled'?'Prueba cancelada.':'Prueba incompleta: '+report.error}
 finally{controller=null;report.manual=manualReport();diagResult=report;el('diag-run').disabled=false;for(const id of ['device-type','diag-suite','diag-size','performance-route'])el(id).disabled=false;el('diag-suite').onchange();el('diag-cancel').hidden=true;el('diag-download').hidden=false;endHeavy(lock)}
};
el('diag-download').onclick=()=>{if(diagResult){diagResult.manual=manualReport();saveBlob(new Blob([JSON.stringify(diagResult,null,2)],{type:'application/json'}),'Lomo_PRO_diagnostico_'+DIAG_BUILD+'_'+diagResult.suite+'_'+diagResult.device.replace(/[^\w-]/g,'-')+'_'+diagResult.width+'x'+diagResult.height+'.json')}};
})();
