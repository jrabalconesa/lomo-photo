let jobSequence=0,workerActive=null,workerRoute='auto',lastHeavyRoute='CPU (principal)',lastWorkerError='';
function routeStatus(text){lastHeavyRoute=text;const el=document.getElementById('performance-status');if(el)el.textContent=text}
class WorkerUnavailable extends Error{constructor(message){super(message);this.name='WorkerUnavailable'}}
function runPerformanceJob(job,readBand,writeBand,progress,signal){
 if(workerRoute==='cpu'||typeof Worker==='undefined')return Promise.reject(new WorkerUnavailable('Worker desactivado o no compatible'));
 if(workerActive)return Promise.reject(Error('Ya hay un trabajo activo'));
 if(signal?.aborted)return Promise.reject(new DOMException('Cancelado','AbortError'));
 return new Promise((resolve,reject)=>{
  let worker;try{worker=new Worker('/engine/performance-worker.js',{type:'module',name:'Lomo PRO local'})}catch(e){reject(new WorkerUnavailable(e.message));return}
  const jobId=++jobSequence,t=performance.now();workerActive=worker;let started=false,closed=false;
  const clear=()=>{clearTimeout(timer);signal?.removeEventListener('abort',cancel);worker.terminate();if(workerActive===worker)workerActive=null};
  const finish=(error,result)=>{if(closed)return;closed=true;clear();error?reject(error):resolve({result,elapsedMs:Math.round(performance.now()-t),route:'Web Worker CPU'})};
  const cancel=()=>finish(new DOMException('Cancelado','AbortError'));
  const timer=setTimeout(()=>finish(new WorkerUnavailable('No se pudo iniciar Web Worker')),5000);
  signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted){cancel();return}
  worker.onerror=e=>{e.preventDefault();finish(started?Error('El proceso en segundo plano se interrumpió. Puede reintentar con CPU principal.'):new WorkerUnavailable(e.message||'Worker no compatible'))};
  worker.onmessageerror=()=>finish(started?Error('No se recibió el resultado de la operación.'):new WorkerUnavailable('No se pudo iniciar el trabajador'));
  worker.onmessage=async({data:m})=>{
   if(closed)return;
   if(m.type==='ready'){if(started||m.protocol!==1){finish(new WorkerUnavailable('Protocolo no compatible'));return}started=true;clearTimeout(timer);routeStatus('Web Worker CPU · cálculo local en segundo plano');try{worker.postMessage({type:'start',jobId,job})}catch(e){finish(new WorkerUnavailable(e.message))}return}
   if(m.jobId!==jobId)return;
   if(m.type==='progress'){progress?.(m.value);return}
   if(m.type==='done'){finish(null,m.result);return}
   if(m.type==='error'){const e=m.name==='AbortError'?new DOMException(m.error,'AbortError'):Error(m.error);finish(e);return}
   try{
    if(m.type==='read'){
     const original=await readBand(m.y,m.n);
     // The original may be a view into a decoded TIFF: copy only requested rows.
     const band=original.slice();if(closed)return;
     worker.postMessage({type:'response',jobId,id:m.id,band},[band.buffer]);
    }else if(m.type==='write'){await writeBand(m.band,m.y,m.n,m.w);if(!closed)worker.postMessage({type:'response',jobId,id:m.id})}
   }catch(e){if(!closed)finish(e)}
  };
 });
}
async function withPerformanceWorker(job,reader,writer,progress,signal,fallback){
 try{return await runPerformanceJob(job,reader,writer,progress,signal)}
 catch(e){if(e.name!=='WorkerUnavailable')throw e;lastWorkerError=e.message;routeStatus('CPU principal · '+e.message);const t=performance.now(),result=await fallback();return {result,elapsedMs:Math.round(performance.now()-t),route:'CPU principal',fallbackReason:e.message}}
}
class ByteLRU {
 constructor(limit){this.limit=limit;this.bytes=0;this.entries=new Map()}
 get(key){const v=this.entries.get(key);if(!v)return null;this.entries.delete(key);this.entries.set(key,v);return v.data}
 set(key,data){const size=data.byteLength+key.length*2;if(size>this.limit)return;const old=this.entries.get(key);if(old){this.bytes-=old.size;this.entries.delete(key)}while(this.bytes+size>this.limit&&this.entries.size){const k=this.entries.keys().next().value;this.bytes-=this.entries.get(k).size;this.entries.delete(k)}this.entries.set(key,{data,size});this.bytes+=size}
 clear(){this.entries.clear();this.bytes=0}
}
const previewCache=new ByteLRU(16*1024*1024);
