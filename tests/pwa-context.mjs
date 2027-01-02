import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code=fs.readFileSync(new URL('../src/pwa-ui.js',import.meta.url),'utf8')+'\nglobalThis.testAPI={pwaContext,pwaSummary,diagnosticOutcome,pwaStatusText,requestPwaWorker,probePwa};';
const make=({embedded=false,api=true,reject=false,standalone=false,https=true,missingIcon=false,wrongScope=false,base='https://lomo.example/',ua='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)'}={})=>{
 let registerCalls=0,updates=0;const scripts=[];
 const manifest={name:'Lomo PRO',display:'standalone',icons:[180,192,512,512].map((n,i)=>({src:'icon-'+i+'.png',sizes:n+'x'+n}))};
 const scope=new URL('./',base).href,reg={scope:wrongScope?'https://lomo.example/wrong/':scope,active:{},update:async()=>{updates++}};
 const navigator={userAgent:ua,platform:'MacIntel',maxTouchPoints:5,standalone};
 if(api)navigator.serviceWorker={register:async(url,options)=>{registerCalls++;scripts.push([url,options]);if(reject)throw Object.assign(new Error('Denied'),{name:'SecurityError'});return reg},getRegistration:async()=>reject?undefined:reg,controller:standalone?{}:null};
 const window={isSecureContext:https,matchMedia:()=>({matches:standalone})};window.self=window;window.top=embedded?{}:window;
 const document={baseURI:base,querySelector:()=>({href:new URL('manifest.webmanifest',base).href,crossOrigin:'use-credentials'})};
 const fetch=async(url)=>{if(url.endsWith('manifest.webmanifest'))return {ok:true,json:async()=>manifest};const i=Number(url.match(/icon-(\d)\.png/)[1]);const n=[180,192,512,512][i],b=new Uint8Array(24),v=new DataView(b.buffer);v.setUint32(0,0x89504e47);v.setUint32(4,0x0d0a1a0a);v.setUint32(16,n);v.setUint32(20,n);return {ok:!(missingIcon&&i===3),headers:{get:()=> 'image/png'},blob:async()=>new Blob([b])}};
 const sandbox={window,navigator,document,location:{origin:new URL(base).origin},fetch,URL,DataView,DOMException,setTimeout,clearTimeout,console};
 vm.createContext(sandbox);vm.runInContext(code,sandbox);
 return {...sandbox.testAPI,calls:()=>registerCalls,updates:()=>updates,scripts};
};
const clean=make({standalone:true,base:'https://lomo.example/lomo-pro/'});
const result=await clean.probePwa(null,true);assert.equal(result.resourcesPassed,true);assert.equal(result.status,'resources-passed');assert.equal(result.serviceWorkerActive,true);assert.equal(result.serviceWorkerControlled,true);assert.equal(clean.scripts[0][0],'https://lomo.example/lomo-pro/sw.js');assert.equal(clean.scripts[0][1].scope,'https://lomo.example/lomo-pro/');assert.equal(clean.scripts[0][1].updateViaCache,'none');assert.equal(clean.updates(),1);
for(const [opts,status,calls] of [[{api:false},'service-worker-unavailable',0],[{embedded:true},'embedded-context',0],[{https:false},'insecure-context',0],[{reject:true},'registration-failed',1],[{wrongScope:true},'registration-failed',1],[{missingIcon:true},'assets-failed',1]]){
 const mock=make(opts),p=await mock.probePwa(null,true);assert.equal(p.status,status);assert.equal(p.resourcesPassed,false);assert.equal(mock.calls(),calls);
 const pass=mock.diagnosticOutcome([{ok:true}],p);assert.equal(pass.motorStatus,'passed');assert.equal(pass.status,'partial');
 const fail=mock.diagnosticOutcome([{ok:false}],p);assert.equal(fail.status,'failed');
 if(opts.reject){assert.match(p.errors.join(' '),/SecurityError/);await mock.requestPwaWorker();assert.equal(mock.calls(),2)}
}
assert.equal(clean.diagnosticOutcome([{ok:true}],result).status,'passed');assert.equal(clean.diagnosticOutcome([],result).status,'failed');
const cancel=new AbortController();cancel.abort();await assert.rejects(clean.probePwa(cancel.signal),{name:'AbortError'});
console.log('PASS diagnóstico PWA y motor independientes; top-level, API ausente, contexto integrado, HTTPS, registro rechazado/incorrecto, recursos, retry, prefijo Pages y cancelación');
