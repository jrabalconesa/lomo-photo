// One isolated job per browser worker. Only bounded bands cross the message port;
// ACK backpressure prevents accumulating unconsumed output. Main thread retains originals.
import {executeJob} from './performance-job.js';
let request=0,jobId=null,pending=new Map(),controller=null;
function ask(type,data,transfer=[]){const id=++request;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});self.postMessage({type,jobId,id,...data},transfer)})}
self.onmessage=async({data:m})=>{
 if(m.type==='response'&&m.jobId===jobId){const q=pending.get(m.id);if(!q)return;pending.delete(m.id);m.error?q.reject(Error(m.error)):q.resolve(m.band);return}
 if(m.type==='cancel'&&m.jobId===jobId){controller?.abort();return}
 if(m.type!=='start'||controller)return;
 controller=new AbortController();jobId=m.jobId;
 try{
  const result=await executeJob(m.job,(y,n)=>ask('read',{y,n}),(band,y,n,w)=>ask('write',{band,y,n,w},[band.buffer]),value=>self.postMessage({type:'progress',jobId,value}),controller.signal);
  self.postMessage({type:'done',jobId,result});
 }catch(e){self.postMessage({type:'error',jobId,error:String(e.message||e),name:e.name})}
 finally{controller=null;pending.clear();jobId=null}
};
self.postMessage({type:'ready',protocol:1});
