// WebGL2 integer box blur. Only 8-bit preview spatial stages; CPU remains canonical.
class LomoIntegerBlur {
 constructor(){
  this.canvas=document.createElement('canvas');
  const g=this.gl=this.canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});
  if(!g)throw Error('WebGL2 no disponible');
  this.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.failed=true});
  this.max=g.getParameter(g.MAX_TEXTURE_SIZE);
  const compile=(type,src)=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){const e=g.getShaderInfoLog(s);g.deleteShader(s);throw Error(e)}return s};
  const v=compile(g.VERTEX_SHADER,`#version 300 es
  void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.0-1.0,0,1);}`);
  const f=compile(g.FRAGMENT_SHADER,`#version 300 es
  precision highp float; precision highp int; precision highp usampler2D;
  uniform usampler2D src; uniform ivec2 size; uniform int radius; uniform int axis; uniform int channels;
  layout(location=0) out uvec4 dst;
  void main(){ivec2 p=ivec2(gl_FragCoord.xy);uvec4 acc=uvec4(0);
    for(int k=-64;k<=64;k++){if(abs(k)>radius)continue;ivec2 q=clamp(p+(axis==0?ivec2(k,0):ivec2(0,k)),ivec2(0),size-1);acc+=texelFetch(src,q,0);}
    uint span=uint(2*radius+1);dst=(acc+uvec4(span/2u))/span;dst.a=0u;if(channels==1){dst.g=0u;dst.b=0u;}}
  `);
  const p=this.program=g.createProgram();g.attachShader(p,v);g.attachShader(p,f);g.linkProgram(p);g.deleteShader(v);g.deleteShader(f);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
  this.uniform=Object.fromEntries(['src','size','radius','axis','channels'].map(n=>[n,g.getUniformLocation(p,n)]));
  this.fb=g.createFramebuffer();this.vao=g.createVertexArray();this.textures=[g.createTexture(),g.createTexture()];this.w=0;this.h=0;
 }
 render(input,w,h,radius,channels=3){
  const g=this.gl;if(this.failed||g.isContextLost()||w>this.max||h>this.max||radius>64||radius<1)throw Error('GPU fuera de límites');
  g.useProgram(this.program);g.bindVertexArray(this.vao);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.disable(g.DITHER);g.disable(g.BLEND);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.PACK_ALIGNMENT,1);g.activeTexture(g.TEXTURE0);
  if(w!==this.w||h!==this.h){for(const t of this.textures){g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8UI,w,h,0,g.RGBA_INTEGER,g.UNSIGNED_BYTE,null)}this.w=w;this.h=h}
  g.bindTexture(g.TEXTURE_2D,this.textures[0]);g.texSubImage2D(g.TEXTURE_2D,0,0,0,w,h,g.RGBA_INTEGER,g.UNSIGNED_BYTE,new Uint8Array(input.buffer,input.byteOffset,input.byteLength));
  g.viewport(0,0,w,h);g.uniform1i(this.uniform.src,0);g.uniform2i(this.uniform.size,w,h);g.uniform1i(this.uniform.radius,radius);g.uniform1i(this.uniform.channels,channels);
  for(let pass=0;pass<4;pass++){g.bindTexture(g.TEXTURE_2D,this.textures[pass%2]);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.textures[1-pass%2],0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer entero no compatible');g.uniform1i(this.uniform.axis,pass%2);g.drawArrays(g.TRIANGLES,0,3)}
  const out=new Uint8ClampedArray(input.length);g.readPixels(0,0,w,h,g.RGBA_INTEGER,g.UNSIGNED_BYTE,new Uint8Array(out.buffer));if(g.getError()!==g.NO_ERROR)throw Error('Error WebGL2');return out;
 }
 close(){const g=this.gl;for(const t of this.textures)g.deleteTexture(t);g.deleteFramebuffer(this.fb);g.deleteVertexArray(this.vao);g.deleteProgram(this.program);g.getExtension('WEBGL_lose_context')?.loseContext()}
}
let gpuBlur=null,gpuChecked=false,gpuAvailable=false,gpuFaster=false,gpuReason='Sin comprobar',gpuMode='auto',gpuUsed=false;
function verifyGpuBlur(){
 if(gpuChecked)return gpuAvailable;gpuChecked=true;
 try{
  gpuBlur=new LomoIntegerBlur();
  for(const [w,h,r,c] of [[17,13,1,3],[37,19,4,3],[9,21,12,1],[53,25,23,3],[65,9,64,1]]){
   const a=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*31+Math.floor(i/7)*17)%256);
   const ref=opticalBlur(a,w,h,r,c),out=gpuBlur.render(a,w,h,r,c);if(out.some((v,i)=>v!==ref[i]))throw Error('La comprobación exacta GPU/CPU no coincide');
  }
  // Also compare all 30 official filters end-to-end on a deterministic RGBA fixture.
  const w=83,h=61,a=Uint8ClampedArray.from({length:w*h*4},(_,i)=>(i*83+Math.floor(i/17)*59)%256);
  for(const p of PRESETS){const settings={...p,i:75};const ref=filterPixels(a,w,h,settings),out=filterPixels(a,w,h,settings,(...args)=>gpuBlur.render(...args));if(out.some((v,i)=>v!==ref[i]))throw Error('Regresión GPU: '+p.name)}
  gpuAvailable=true;const bw=512,bh=384,b=new Uint8ClampedArray(bw*bh*4);for(let i=0;i<b.length;i++)b[i]=(i*19)%256;
  let t=performance.now();opticalBlur(b,bw,bh,7);const cpu=performance.now()-t;t=performance.now();gpuBlur.render(b,bw,bh,7);const gpu=performance.now()-t;gpuFaster=gpu<cpu*.8;gpuReason=gpuFaster?'GPU validada; rápida en muestra':'GPU validada; CPU más rápida en muestra';
 }catch(e){gpuAvailable=false;gpuReason=e.message;try{gpuBlur?.close()}catch{}gpuBlur=null}
 return gpuAvailable;
}
function previewBlur(input,w,h,r,c=3){
 if(gpuMode==='cpu'||w*h<100000||r>64||!verifyGpuBlur()||(gpuMode==='auto'&&!gpuFaster))return opticalBlur(input,w,h,r,c);
 try{const a=gpuBlur.render(input,w,h,r,c);gpuUsed=true;return a}catch(e){gpuAvailable=false;gpuReason='Respaldo CPU: '+e.message;try{gpuBlur?.close()}catch{}gpuBlur=null;return opticalBlur(input,w,h,r,c)}
}
function initGpu(){
 const select=document.querySelector('#engine-mode');select.onchange=()=>{gpuMode=select.value;schedule();if(gpuMode==='gpu'&&!gpu16Report.checked)verifyGpu16().then(schedule).catch(()=>{})};
 document.querySelector('#gpu-check').onclick=async()=>{const button=document.querySelector('#gpu-check');button.disabled=true;try{verifyGpuBlur();document.querySelector('#gpu-info').textContent=gpuReason;await verifyGpu16(true)}finally{button.disabled=false;schedule()}};
}
function showGpuState(high){document.querySelector('#engine-indicator').textContent=high?(gpu16Used.size?'Híbrido GPU16 + CPU · '+[...gpu16Used].map(x=>x==='tonal'?'tono':'óptica').join(' / '):'Vista 16 bits · CPU o caché'):gpuUsed?'Híbrido · WebGL2 + CPU':'CPU · edición local';document.querySelector('#gpu-info').textContent=gpuReason}
