/* Native installation prompt, with browser-specific instructions as fallback. */
(() => {
  let installPrompt=null;
  const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();installPrompt=event;
    const button=document.getElementById('install-app');if(button)button.hidden=standalone();
  });
  document.addEventListener('DOMContentLoaded',()=>{
    const button=document.getElementById('install-app'), dialog=document.getElementById('install-help');
    if(!button||!dialog)return;
    const update=()=>{button.hidden=standalone()};
    update();window.matchMedia('(display-mode: standalone)').addEventListener?.('change',update);
    window.addEventListener('appinstalled',()=>{installPrompt=null;button.hidden=true});
    button.addEventListener('click',async()=>{
      if(installPrompt){const prompt=installPrompt;installPrompt=null;try{await prompt.prompt();const result=await prompt.userChoice;if(result?.outcome==='accepted')button.hidden=true;return}catch{}}
      if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
    });
    document.getElementById('install-close')?.addEventListener('click',()=>{if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open')});
  });
  if('serviceWorker' in navigator&&window.isSecureContext){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(error=>console.warn('LOMO PRO: instalación offline no disponible',error)));
  }
})();
