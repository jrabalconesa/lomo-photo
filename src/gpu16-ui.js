// Device-local guarded high-precision preview. No GPU backend is passed to export or histogram.
let gpu16Instance=null,gpu16Promise=null,gpu16Epoch=0,gpu16Used=new Set(),gpu16Tables=new Map();
let gpu16Report={checked:false,tonal:{passed:false,reason:'Sin comprobar'},optical:{passed:false,reason:'Sin comprobar'},scope:'Solo vista previa RGBA16; exportación y geometría integral CPU'};
const med=a=>[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)];
const measureGpu16=fn=>{const t=performance.now();fn();return performance.now()-t};
const pauseGpu16=()=>new Promise(r=>setTimeout(r,0));
function gpu16Status(){const e=document.getElementById('gpu16-info');if(!e)return;const t=gpu16Report.tonal,o=gpu16Report.optical;
 const msg=(n,a)=>n+': '+(a.passed?'paridad superada'+(a.adaptiveFaster?' · automática si procede':' · disponible en modo híbrido'):a.reason||'No disponible');
 e.textContent=gpu16Promise&&!gpu16Report.checked?'Validando precisión GPU16…':msg('Niveles/curvas RGBA16',t)+' · '+msg('Óptica float32',o);}
function gpu16Failure(msg){gpu16Report.tonal={...gpu16Report.tonal,passed:false,adaptiveFaster:false,reason:msg};gpu16Report.optical={...gpu16Report.optical,passed:false,adaptiveFaster:false,reason:msg};gpu16Epoch++;gpu16Tables.clear();previewCache.clear();try{gpu16Instance?.close()}catch{}gpu16Instance=null;gpu16Status();}
async function verifyGpu16(force=false,signal=null){
 if(gpu16Promise)return gpu16Promise;
 if(gpu16Report.checked&&!force)return gpu16Report;
 let task=(async()=>{
  gpu16Report={checked:false,tonal:{passed:false,reason:'Sin comprobar'},optical:{passed:false,reason:'Sin comprobar'},scope:'Vista previa RGBA16; no exportación ni histograma integral'};
  gpu16Epoch++;gpu16Tables.clear();previewCache.clear();try{gpu16Instance?.close()}catch{}gpu16Instance=null;
  const abort=()=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};
  try{
   const io=await getCodec(),api=io.gpu16;abort();
   const g=gpu16Instance=new api.GPU16Preview(document.createElement('canvas'));
   gpu16Report.capability={maxTexture:g.maxTexture,fragmentFloatBits:g.precision,floatColorBuffer:g.floatSupported,previewLimitMP:1.3};
   // Exact transfer of every 16-bit code for independent RGB channels, alpha included.
   const ramp=Uint16Array.from({length:65536*4},(_,i)=>{const j=Math.floor(i/4);return i%4===0?j:i%4===1?65535-j:i%4===2?(j*17431)&65535:(j*9137)&65535});
   const cases=[
    [{type:'levels',stage:'post',enabled:true,opacity:86,channels:{rgb:{black:14,white:241,gamma:1.72,outBlack:9,outWhite:248},r:{black:3,white:252,gamma:.81,outBlack:0,outWhite:255}}}],
    [{type:'curves',stage:'pre',enabled:true,opacity:100,channels:{rgb:[[0,0],[64,39],[128,128],[192,216],[255,255]],b:[[0,22],[96,108],[255,247]]}},{type:'levels',stage:'pre',enabled:true,opacity:37,channels:{g:{black:9,white:250,gamma:1.25,outBlack:5,outWhite:254}}}]
   ];
   try{
    let maxError=0,alphaError=0,values=0;for(const nodes of cases){abort();const stage=nodes[0].stage,table=api.tonalTable16(nodes,stage),ref=io.applyTonal(ramp,nodes,stage),out=g.tonal(ramp,256,256,table),diff=api.compare16(ref,out);maxError=Math.max(maxError,diff.maxError);alphaError=Math.max(alphaError,diff.alphaError);values+=ramp.length;if(diff.maxError||diff.alphaError)throw Error('Diferencia en códigos de 16 bits');await pauseGpu16()}
    const w=512,h=384,data=Uint16Array.from({length:w*h*4},(_,i)=>(i*17431)&65535),nodes=cases[0],stage='post',cpu=[],gpu=[],table=api.tonalTable16(nodes,stage);
    for(let i=0;i<3;i++){abort();cpu.push(measureGpu16(()=>io.applyTonal(data,nodes,stage)));gpu.push(measureGpu16(()=>g.tonal(data,w,h,api.tonalTable16(nodes,stage))));await pauseGpu16()}
    gpu16Report.tonal={passed:true,maxError,alphaError,values,fixtures:cases.length,cpuMs:med(cpu),gpuMs:med(gpu),includesTableBuild:true,adaptiveFaster:med(gpu)<med(cpu)*.8,reason:'Todos los códigos exactos'};
   }catch(e){if(e.name==='AbortError')throw e;gpu16Report.tonal={passed:false,reason:String(e.message||e),adaptiveFaster:false}}
   try{
    if(!g.floatSupported||g.precision<23)throw Error('RGBA32F/float32 no disponible');
    const blur=(...args)=>g.blur(...args);let maxError=0,alphaError=0,fixtures=0,worst=null;
    for(const [w,h,intensities] of [[47,33,[0,25,75,100]],[173,131,[75]]]){
     const data=Uint16Array.from({length:w*h*4},(_,j)=>(Math.imul(j+1,17431)^Math.imul(j+17,9137))&65535);
     for(const p of PRESETS){abort();for(const i of intensities){const q={...p,i},a=io.preview16Raw(data,w,h,q),b=io.preview16Raw(data,w,h,q,blur),diff=api.compare16(a,b);fixtures++;if(diff.maxError>maxError){maxError=diff.maxError;worst=p.name}alphaError=Math.max(alphaError,diff.alphaError);if(maxError>1||alphaError){gpu16Report.optical={passed:false,maxError,alphaError,fixtures,worst,reason:'La paridad supera la tolerancia de una unidad RGBA16'};throw Error('Paridad óptica insuficiente')}}await pauseGpu16()}
    }
    // Actual preview recipe, not isolated shader; includes uploads, readback and CPU stages.
    const w=512,h=384,p={...PRESETS.find(p=>p.name==='Cine Night'),i:75},data=Uint16Array.from({length:w*h*4},(_,i)=>(i*9137)&65535),cpu=[],gpu=[];
    const d=api.compare16(io.preview16Raw(data,w,h,p),io.preview16Raw(data,w,h,p,blur));if(d.maxError>1||d.alphaError)throw Error('Paridad insuficiente en muestra de rendimiento');maxError=Math.max(maxError,d.maxError);fixtures++;
    for(let i=0;i<3;i++){abort();cpu.push(measureGpu16(()=>io.preview16Raw(data,w,h,p)));gpu.push(measureGpu16(()=>io.preview16Raw(data,w,h,p,blur)));await pauseGpu16()}
    gpu16Report.optical={passed:true,maxError,alphaError,fixtures,worst,cpuMs:med(cpu),gpuMs:med(gpu),adaptiveFaster:med(gpu)<med(cpu)*.8,tolerance:1,reason:'Paridad del revelado RGBA16 superada'};
   }catch(e){if(e.name==='AbortError')throw e;gpu16Report.optical={...gpu16Report.optical,passed:false,adaptiveFaster:false,reason:String(e.message||e)}}
  }catch(e){if(e.name==='AbortError'){gpu16Failure('Comprobación cancelada; CPU');throw e}gpu16Failure(String(e.message||e));}
  gpu16Report.checked=true;return gpu16Report;
 })();
 gpu16Promise=task;gpu16Status();
 try{return await task}finally{gpu16Promise=null;gpu16Status()}
}
function highGpuBackend(w,h){
 if(!gpu16Report.checked||!gpu16Instance||gpuMode==='cpu'||w*h<100000||w*h>1300000)return null;
 if(gpu16Instance.lost||gpu16Instance.gl.isContextLost()){gpu16Failure('Contexto perdido; CPU');return null}
 const usable=s=>s.passed&&(gpuMode==='gpu'||s.adaptiveFaster),tonal=usable(gpu16Report.tonal),optical=usable(gpu16Report.optical);
 if(!tonal&&!optical)return null;
 return {id:'gpu16-'+gpu16Epoch+'-'+Number(tonal)+Number(optical),
  tonal:tonal?(data,w,h,nodes,stage)=>{const key=JSON.stringify([stage,(nodes||[]).filter(n=>n.stage===stage&&n.enabled&&n.opacity>0)]);let table=gpu16Tables.get(key);
   if(!table){table=codec.gpu16.tonalTable16(nodes,stage);if(!table)return codec.applyTonal(data,nodes,stage);if(gpu16Tables.size>=2)gpu16Tables.delete(gpu16Tables.keys().next().value);gpu16Tables.set(key,table)}
   const out=gpu16Instance.tonal(data,w,h,table);gpu16Used.add('tonal');return out}:null,
  blur:optical?(input,w,h,r,c=3)=>{if(r>32)return codec.opticalBlur16(input,w,h,r,c);const out=gpu16Instance.blur(input,w,h,r,c);gpu16Used.add('optical');return out}:null};
}
