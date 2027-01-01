const sceneRecommendations={retrato:'Dream',paisaje:'Green',urbana:'Cross Process',nocturna:'Amber',flores:'Vintage'};
function choosePreset(name){return PRESETS.find(p=>p.name===name)}
function saveBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
const safeName=s=>s.replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/^\.+/,'').slice(0,100)||'foto';
function resultName(name,p,fmt){fmt=fmt==='tiff16'?'tiff':fmt==='png16'?'png':fmt;return safeName(name.replace(/\.[^.]+$/,''))+'-lomo-'+safeName(p.name.toLowerCase())+'-'+p.i+'.'+fmt}
let codec=null,codecPromise=null;
async function getCodec(){return codec||(codec=await (codecPromise||=import('/engine/io.js')))}
function tiffFile(file){return /\.tiff?$/i.test(file?.name||'')||/^image\/(x-)?tiff$/i.test(file?.type||'')}
async function decodeFile(file,onProgress){
 if(tiffFile(file)){
  const io=await getCodec(),raster=await io.decodeTIFF(file,onProgress),preview=io.downsample16(raster,null,1100);
  const c=document.createElement('canvas');c.width=preview.width;c.height=preview.height;c.getContext('2d').putImageData(new ImageData(io.to8(preview.data),preview.width,preview.height),0,0);
  c.lomo16=raster;c.lomoPreview=preview;c.lomoFile=file;c.naturalWidth=raster.width;c.naturalHeight=raster.height;return c;
 }
 const url=URL.createObjectURL(file),pic=new Image();try{pic.src=url;await pic.decode();pic.lomoFile=file;return pic}finally{URL.revokeObjectURL(url)}
}
async function renderBlobCPU(pic,p,fmt,onProgress,signal,options={}){
 const w=pic.naturalWidth,h=pic.naturalHeight,io=await getCodec();
 const metadata=pic.lomoFile&&Object.values(options.meta||{}).some(Boolean)?io.selectMetadata(await io.readPhotoMetadata(pic.lomoFile),options.meta):{};
 if(w*h>io.TIFF_LIMIT||w<1||h<1)throw Error('La fotografía supera el límite compatible. No se reducirá su resolución.');
 const check=()=>{if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError')};check();
 // Crop only the band required from the decoded photo. TIFF has an existing decoded 16-bit raster.
 const input=document.createElement('canvas'),read8=(y,n)=>{input.width=w;input.height=n;const ctx=input.getContext('2d',{willReadFrequently:true});ctx.drawImage(pic,0,y,w,n,0,0,w,n);return ctx.getImageData(0,0,w,n).data};
 const raster=pic.lomo16||{width:w,height:h,readBand:read8};
 let c;
 try{
  if(io.geometry.geometryActive(p.geometry)){
   const plan=io.geometry.planGeometry(w,h,p.geometry),high=fmt==='tiff16'||fmt==='png16',g=io.geometry.geometryCollector(plan,high?Uint16Array:Uint8ClampedArray);
   const report=n=>onProgress?.(Math.round(n*.8));
   if(high){const source=pic.lomo16||{...raster,readBand:(y,n)=>Uint16Array.from(read8(y,n),x=>x*257)};await io.render16Bands(source,p,g.write,report,signal)}
   else await render8Bands(raster,p,io,g.write,report,signal,!!pic.lomo16);
   const result=g.finish();check();
   if(high)return await io.encodeRendered16(result,plan.width,plan.height,fmt,n=>onProgress?.(80+Math.round(.2*n)),signal,{profile:options.profile,metadata});
   c=document.createElement('canvas');c.width=plan.width;c.height=plan.height;const cx=c.getContext('2d');if(!cx)throw Error('Lienzo de salida no disponible.');
   cx.putImageData(new ImageData(result,plan.width,plan.height),0,0);const blob=await new Promise(r=>c.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));check();if(!blob)throw Error('Exportación fallida');onProgress?.(100);return io.embedMetadata(blob,metadata,'srgb');
  }
  if(fmt==='tiff16'||fmt==='png16'){
   const source=pic.lomo16||{...raster,readBand:(y,n)=>Uint16Array.from(read8(y,n),x=>x*257)};
   return await io.encode16(source,p,fmt,onProgress,signal,{profile:options.profile,metadata});
  }
  c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d',{willReadFrequently:true});if(!cx)throw Error('Lienzo de salida no disponible.');
  await render8Bands(raster,p,io,(result,y,n)=>cx.putImageData(new ImageData(result,w,n),0,y),onProgress,signal,!!pic.lomo16);
  check();const blob=await new Promise(r=>c.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));check();if(!blob)throw Error('Exportación fallida');return io.embedMetadata(blob,metadata,'srgb');
 }finally{input.width=input.height=1;if(c)c.width=c.height=1}
}

// Full-resolution work stays local, but runs in a dedicated Worker where supported.
// The source image remains in the main thread; at most one requested band is copied/ transferred.
async function renderBlob(pic,p,fmt,onProgress,signal,options={}){
 const io=await getCodec(),w=pic.naturalWidth,h=pic.naturalHeight,depth=['tiff16','png16'].includes(fmt)?16:8;
 if(w*h>io.TIFF_LIMIT||w<1||h<1)throw Error('La fotografía supera el límite compatible. No se reducirá su resolución.');
 const metadata=pic.lomoFile&&Object.values(options.meta||{}).some(Boolean)?io.selectMetadata(await io.readPhotoMetadata(pic.lomoFile),options.meta):{};
 const plan=io.geometry.planGeometry(w,h,p.geometry);let input=null,output=null,ctx2=null;
 const read=(y,n)=>{if(pic.lomo16)return pic.lomo16.data.subarray(y*w*4,(y+n)*w*4);input??=document.createElement('canvas');input.width=w;input.height=n;const c=input.getContext('2d',{willReadFrequently:true});c.drawImage(pic,0,y,w,n,0,0,w,n);return c.getImageData(0,0,w,n).data};
 const write=(band,y,n,width)=>{if(depth!==8||width!==plan.width||band.length!==width*n*4)throw Error('Banda de salida inesperada');if(!output){output=document.createElement('canvas');output.width=plan.width;output.height=plan.height;ctx2=output.getContext('2d',{willReadFrequently:true});if(!ctx2)throw Error('Lienzo de salida no disponible')}ctx2.putImageData(new ImageData(band,width,n),0,y)};
 try{
  const {result}=await withPerformanceWorker({kind:'export',width:w,height:h,params:p,format:fmt,depth,forceHigh:!!pic.lomo16,options:{profile:options.profile,metadata}},read,write,onProgress,signal,async()=>({blob:await renderBlobCPU(pic,p,fmt,onProgress,signal,options)}));
  if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');
  if(result.blob)return result.blob;
  if(!output||result.width!==output.width||result.height!==output.height)throw Error('Dimensiones de salida inesperadas');
  const blob=await new Promise(r=>output.toBlob(r,fmt==='png'?'image/png':'image/jpeg',options.quality??.95));
  if(signal?.aborted)throw new DOMException('Exportación cancelada','AbortError');if(!blob)throw Error('Exportación fallida');onProgress?.(100);return io.embedMetadata(blob,metadata,'srgb');
 }finally{if(input)input.width=input.height=1;if(output)output.width=output.height=1}
}

function little(size,write){const buf=new Uint8Array(size);write(new DataView(buf.buffer));return buf}
function crc32(bytes){let crc=-1;for(const byte of bytes){crc^=byte;for(let j=0;j<8;j++)crc=(crc>>>1)^(-(crc&1)&0xedb88320)}return (crc^-1)>>>0}
async function zipFiles(files){let offset=0,centralSize=0;const local=[],central=[],enc=new TextEncoder();for(const f of files){const name=enc.encode(f.name),bytes=new Uint8Array(await f.blob.arrayBuffer()),n=bytes.length,crc=crc32(bytes);if(offset+n>0xffffffff)throw Error('ZIP demasiado grande');const header=little(30,d=>{d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint16(6,0x800,true);d.setUint32(14,crc,true);d.setUint32(18,n,true);d.setUint32(22,n,true);d.setUint16(26,name.length,true)});const record=little(46,d=>{d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint32(16,crc,true);d.setUint32(20,n,true);d.setUint32(24,n,true);d.setUint16(28,name.length,true);d.setUint32(42,offset,true)});local.push(header,name,bytes);central.push(record,name);offset+=30+name.length+n;centralSize+=46+name.length}const end=little(22,d=>{d.setUint32(0,0x06054b50,true);d.setUint16(8,files.length,true);d.setUint16(10,files.length,true);d.setUint32(12,centralSize,true);d.setUint32(16,offset,true)});return new Blob([...local,...central,end],{type:'application/zip'})}
function stats(data){let r=0,g=0,b=0,l=0,l2=0,s=0,n=data.length/4;for(let i=0;i<data.length;i+=4){const a=data[i],c=data[i+1],e=data[i+2],y=.2126*a+.7152*c+.0722*e;r+=a;g+=c;b+=e;l+=y;l2+=y*y;s+=Math.max(a,c,e)-Math.min(a,c,e)}return [(r-g)/n,(b-g)/n,l/n,Math.sqrt(Math.max(0,l2/n-(l/n)**2)),s/n]}
function samplePixels(pic){const c=document.createElement('canvas');c.width=96;c.height=Math.max(1,Math.round(96*pic.naturalHeight/pic.naturalWidth));if(c.height>96){c.width=Math.max(1,Math.round(c.width*96/c.height));c.height=96}const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(pic,0,0,c.width,c.height);return cx.getImageData(0,0,c.width,c.height)}
function matchReference(pic,ref){const d=samplePixels(pic),target=stats(samplePixels(ref).data);let match=null,best=Infinity;for(const p of PRESETS){const v=stats(filterPixels(d.data,d.width,d.height,{...p,i:75}));const score=v.reduce((sum,x,i)=>sum+(x-target[i])**2,0);if(score<best){best=score;match=p}}return match}
function parsePreset(obj){if(obj?.version!=='2.1'||!obj.controls||typeof obj.name!=='string')throw Error('Formato de preset V2.1 no válido');const base=choosePreset(obj.base);if(!base)throw Error('Filtro base desconocido');const p={...base,base:base.name,name:obj.name.trim().slice(0,50),description:'Personalizado'};if(!p.name)throw Error('Nombre vacío');for(const [key,,min,max] of controls){const v=obj.controls[key];if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw Error('Control inválido: '+key);p[key]=v}const seed=obj.controls.seed;if(!Number.isInteger(seed)||seed<0||seed>2147483647)throw Error('Semilla inválida');p.seed=seed;return p}
function initExtras(){
 $('#auto').onclick=()=>{select(choosePreset(sceneRecommendations[$('#scene').value]));status.textContent='Filtro recomendado aplicado (según tipo de escena).'};
 const menu=$('#compare-filter');for(const p of PRESETS){const o=document.createElement('option');o.value=p.name;o.textContent=p.name;menu.append(o)};menu.value='Classic';
 let left=null,specialLabel=null;function drawLeft(){if(!source)return;if(left){output(origCtx,source,left);$('#left-label').textContent=specialLabel||left.name+' '+left.i+' %'}else{putPreview(origCtx,source.data,source.width,source.height);$('#left-label').textContent='Original'}}
 window.drawCompareLeft=drawLeft;window.setCompareSnapshot=(p,label)=>{left=cloneState(p);specialLabel=label;drawLeft()};
 $('#compare-variant').onclick=()=>{specialLabel=null;left={...choosePreset(menu.value),i:+$('#compare-intensity').value};drawLeft();mode='compare';setMode()};$('#compare-intensity').oninput=()=>{$('#compare-intensity-value').textContent=$('#compare-intensity').value+' %';if(left&&!specialLabel){left.i=+$('#compare-intensity').value;drawLeft()}};
 $('#compare-original').onclick=()=>{left=null;specialLabel=null;drawLeft();mode='compare';setMode()};
 window.resetComparison=()=>{left=null;specialLabel=null;$('#left-label').textContent='Original'};
 $('#reference').onchange=async e=>{const f=e.target.files[0];if(!f||!img)return;const picture=img;status.textContent='Comparando características de color y contraste…';try{const ref=await decodeFile(f);if(img!==picture)throw Error();const matched=matchReference(picture,ref);select(matched);status.textContent='Aproximación de referencia: '+matched.name+' · puedes ajustar los controles.'}catch{status.textContent='No se pudo analizar la referencia.'}finally{e.target.value=''}};
 $('#export-preset').onclick=()=>{const p={version:'2.1',name:params.name,base:params.base||params.name,controls:Object.fromEntries([...controls.map(([k])=>[k,params[k]]),['seed',params.seed]])};saveBlob(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}),safeName(p.name)+'-lomo-v2.1.json');status.textContent='Preset JSON preparado.'};
 $('#import-preset').onclick=()=>$('#preset-file').click();
 $('#preset-file').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>100000)throw Error('Preset demasiado grande');const p=parsePreset(JSON.parse(await f.text()));if([...PRESETS,...saved].some(x=>x.name.toLowerCase()===p.name.toLowerCase()))p.name=p.name+' (importado '+Date.now()+')';saved.push(p);try{localStorage.setItem('lomo-custom',JSON.stringify(saved))}catch{}select(p);renderPresets();status.textContent='Preset importado.'}catch(err){status.textContent='No se pudo importar: '+err.message}finally{e.target.value=''}};
 $('#batch').onclick=()=>startBatch();initBatchButtons();
}
function exportSettings(){return {profile:$('#output-profile').value,quality:Math.max(.5,Math.min(1,Number($('#jpeg-quality').value)/100)),meta:{camera:$('#meta-camera').checked,date:$('#meta-date').checked,description:$('#meta-description').checked}}}
let batchJob=null;
function batchButtons(){const active=!!batchJob;$('#batch').disabled=active;$('#batch-cancel').hidden=!active;$('#batch-next').hidden=!active||batchJob.mode!=='individual'||!batchJob.ready;$('#batch-save-ready').hidden=!active||batchJob.mode!=='individual'||!batchJob.ready}
function finishBatch(message,job=batchJob){if(batchJob!==job)return;batchJob=null;endHeavy(job.lock);batchButtons();$('#batch-status').textContent=message}
function initBatchButtons(){$('#batch-cancel').onclick=()=>{if(batchJob){batchJob.cancelled=true;batchJob.controller?.abort();if(!batchJob.running)finishBatch('Lote cancelado. Las descargas previas se conservan.');else $('#batch-status').textContent='Cancelando lote…'}};
$('#batch-save-ready').onclick=()=>{if(!batchJob?.ready)return;saveBlob(batchJob.ready.blob,batchJob.ready.name);batchJob.downloaded++;batchJob.ready=null;batchButtons();nextIndividual()};
$('#batch-next').onclick=()=>{if(!batchJob?.ready)return;batchJob.ready=null;batchButtons();nextIndividual()};batchButtons()}
async function startBatch(){
 const files=Array.from($('#batch-files').files);if(!files.length){$('#batch-status').textContent='Selecciona fotografías.';return}if(files.length>100){$('#batch-status').textContent='Máximo 100 fotografías por lote.';return}
 const lock=startHeavy('lote fotográfico',s=>$('#batch-status').textContent=s);if(!lock)return;const job={lock,running:false,files,params:cloneState(params),format:$('#format').value,options:exportSettings(),mode:$('#batch-mode').value,index:0,downloaded:0,failed:0,ready:null,cancelled:false,controller:new AbortController()};if(!$('#batch-geometry').checked)delete job.params.geometry;batchJob=job;batchButtons();
 if(job.mode==='individual'){nextIndividual();return}
 const results=[];let total=0;job.running=true;try{for(let i=0;i<files.length;i++){
  if(job.cancelled)return;$('#batch-status').textContent='ZIP · '+(i+1)+' / '+files.length;await new Promise(r=>setTimeout(r,0));
  try{const pic=await decodeFile(files[i]),blob=await renderBlob(pic,job.params,job.format,n=>{if(batchJob===job)$('#batch-status').textContent='ZIP '+(i+1)+' / '+files.length+' · '+n+' %'},job.controller.signal,job.options);if(job.cancelled)return;if(total+blob.size>128*1024*1024){job.failed+=files.length-i;break}total+=blob.size;results.push({name:String(i+1).padStart(3,'0')+'-'+resultName(files[i].name,job.params,job.format),blob})}catch(e){if(job.cancelled)return;job.failed++}
 }
 if(!results.length)throw Error('Sin resultados. Para archivos grandes usa descargas individuales.');
 const zip=await zipFiles(results);if(job.cancelled)return;saveBlob(zip,'Lomo-'+safeName(job.params.name)+'-'+job.params.i+'.zip');finishBatch(results.length+' fotos en ZIP'+(job.failed?' · '+job.failed+' omitidas/fallidas (límite ZIP 128 MiB).':''));
 }catch(e){if(batchJob===job&&!job.cancelled)finishBatch(e.message)}finally{job.running=false;if(job.cancelled&&batchJob===job)finishBatch('Lote cancelado. Las descargas previas se conservan.',job)}
}
async function nextIndividual(){const job=batchJob;if(!job||job.cancelled)return;if(job.index>=job.files.length){finishBatch(job.downloaded+' descargadas · '+job.failed+' fallidas.');return}const index=job.index++,file=job.files[index];job.running=true;$('#batch-status').textContent='Individual '+(index+1)+' / '+job.files.length;
 try{const pic=await decodeFile(file),blob=await renderBlob(pic,job.params,job.format,n=>{if(batchJob===job)$('#batch-status').textContent='Individual '+(index+1)+' / '+job.files.length+' · '+n+' %'},job.controller.signal,job.options);
 if(batchJob!==job||job.cancelled)return;job.ready={name:String(index+1).padStart(3,'0')+'-'+resultName(file.name,job.params,job.format),blob};$('#batch-status').textContent='Lista: '+file.name+' · descarga o salta para seguir';batchButtons()
 }catch(e){if(batchJob!==job||job.cancelled)return;job.failed++;setTimeout(nextIndividual,0)}finally{job.running=false;if(job.cancelled&&batchJob===job)finishBatch('Lote cancelado. Las descargas previas se conservan.',job)}}
