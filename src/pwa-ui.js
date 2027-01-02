// Service worker diagnostics are separate from the photographic engine.
// The authenticated Site never caches photos, credentials or application pages.
function pwaContext(win=window,nav=navigator){
 let topLevel=false,api=false,accessError=null;
 try{topLevel=win.top===win.self}catch{}
 try{api=!!nav.serviceWorker}catch(e){accessError=String(e.name||'Error')}
 const ua=nav.userAgent||'',appleMobile=/iPad|iPhone|iPod/.test(ua)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1),webkit=/AppleWebKit/.test(ua),safariToken=/Version\/[^ ]+.*Safari\//.test(ua);
 return {secureContext:win.isSecureContext===true,topLevel,serviceWorkerAPI:api,accessError,appleMobile,webkit,safariToken,standalone:win.matchMedia('(display-mode: standalone)').matches||nav.standalone===true};
}
function pwaSummary(p){
 if(!p.manifest||p.icons!==4)return 'assets-failed';
 if(!p.context.secureContext)return 'insecure-context';
 if(!p.context.topLevel)return 'embedded-context';
 if(!p.context.serviceWorkerAPI)return 'service-worker-unavailable';
 if(!p.serviceWorkerRegistered)return 'registration-failed';
 return 'resources-passed';
}
function pwaStatusText(status){
 return ({
  'assets-failed':'No se han verificado el manifiesto o los cuatro iconos.',
  'insecure-context':'La instalación exige una conexión HTTPS.',
  'embedded-context':'Abierto dentro de otra aplicación. Abre el enlace directamente en Safari o Chrome.',
  'service-worker-unavailable':'Este contexto no ofrece Service Worker. Abre el enlace directamente en Safari o Chrome.',
  'registration-failed':'Service Worker no registrado. Prueba de nuevo en el navegador principal.',
  'resources-passed':'Manifiesto, cuatro iconos y Service Worker comprobados.'
 })[status]||'Instalación aún sin comprobar.';
}
function pwaBounded(promise,ms=5000){
 let timer;
 return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tiempo de espera agotado')),ms)})]).finally(()=>clearTimeout(timer));
}
let pwaRegisterTask=null,pwaRegisterError=null;
const pwaBase=()=>new URL('./',document.baseURI);
function requestPwaWorker(force=false){
 const ctx=pwaContext();
 if(!ctx.secureContext||!ctx.topLevel||!ctx.serviceWorkerAPI)return Promise.resolve(null);
 if(pwaRegisterTask)return pwaRegisterTask;
 pwaRegisterError=null;
 const task=(async()=>{
  try{
   const base=pwaBase(),sw=new URL('sw.js',base);
   const reg=await pwaBounded(navigator.serviceWorker.register(sw.href,{scope:base.href,updateViaCache:'none'}));
   if(force)await pwaBounded(reg.update()).catch(()=>{});
   return reg;
  }catch(e){pwaRegisterError=String(e.name||'Error')+': '+String(e.message||e);return null}
 })();
 pwaRegisterTask=task.finally(()=>{pwaRegisterTask=null});
 return pwaRegisterTask;
}
async function probePwa(signal,force=false){
 const ctx=pwaContext(),p={context:ctx,standalone:ctx.standalone,manifest:false,icons:0,serviceWorkerRegistered:false,serviceWorkerActive:false,serviceWorkerControlled:false,manifestCredentials:document.querySelector('link[rel="manifest"]')?.crossOrigin||null,errors:[]};
 const checkAbort=()=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};
 try{
  checkAbort();const node=document.querySelector('link[rel="manifest"]'),url=new URL(node?.href||'manifest.webmanifest',pwaBase());
  if(url.origin!==location.origin)throw Error('Manifiesto fuera del origen');
  const r=await pwaBounded(fetch(url.href,{signal,credentials:'include',cache:'no-store'}));checkAbort();
  const m=await pwaBounded(r.json());p.manifest=r.ok&&m.name==='Lomo PRO'&&m.display==='standalone';
  for(const icon of m.icons||[]){
   checkAbort();const urlIcon=new URL(icon.src,url);if(urlIcon.origin!==location.origin)continue;
   try{const result=await pwaBounded(fetch(urlIcon.href,{signal,credentials:'include'}));if(result.ok&&result.headers.get('content-type')?.includes('image/png')){const png=new DataView(await pwaBounded((await pwaBounded(result.blob())).slice(0,24).arrayBuffer())),[iw,ih]=icon.sizes.split('x').map(Number);if(png.byteLength===24&&png.getUint32(0)===0x89504e47&&png.getUint32(4)===0x0d0a1a0a&&png.getUint32(16)===iw&&png.getUint32(20)===ih)p.icons++}}catch(e){checkAbort();p.errors.push('Icono: '+String(e.message||e))}
  }
 }catch(e){checkAbort();p.errors.push('Manifiesto: '+String(e.message||e))}
 checkAbort();
 if(ctx.secureContext&&ctx.topLevel&&ctx.serviceWorkerAPI){
  try{
   const requested=await requestPwaWorker(force);checkAbort();
   const reg=await pwaBounded(navigator.serviceWorker.getRegistration(pwaBase().href))||requested;
   p.serviceWorkerRegistered=!!reg&&reg.scope===pwaBase().href;p.serviceWorkerActive=p.serviceWorkerRegistered&&!!reg.active;p.serviceWorkerControlled=p.serviceWorkerRegistered&&!!navigator.serviceWorker.controller;
   if(pwaRegisterError)p.errors.push(pwaRegisterError);
  }catch(e){checkAbort();p.errors.push('Service Worker: '+String(e.message||e))}
 }
 p.assetsPassed=p.manifest&&p.icons===4;
 p.status=pwaSummary(p);
 p.resourcesPassed=p.status==='resources-passed';
 return p;
}
function diagnosticOutcome(tests,pwa){
 const motor=Array.isArray(tests)&&tests.length>0&&tests.every(t=>t.ok===true)?'passed':'failed';
 return {motorStatus:motor,status:motor==='failed'?'failed':pwa.resourcesPassed?'passed':'partial'};
}
