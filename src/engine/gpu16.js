// Preview-only GPU stages. CPU exports never import a backend at call time.
// Exact separable tonal lookup over all 65,536 integer codes; no film LUT.
import {compileTonal,applyTonal} from './tonal.js';
const clamp=x=>Math.max(0,Math.min(1,x));
export function tonalTable16(layers,stage){
 const nodes=(layers||[]).filter(l=>l.stage===stage&&l.enabled&&l.opacity>0);
 if(!nodes.length||nodes.some(l=>!['levels','curves'].includes(l.type)||l.channels?.lum))return null;
 const op=compileTonal(nodes,stage);if(!op)return null;
 const table=new Uint16Array(65536*4);
 for(let i=0;i<65536;i++){const v=i/65535,rgb=op(v,v,v);for(let c=0;c<3;c++)table[i*4+c]=Math.round(clamp(rgb[c])*65535);}
 return table;
}
export function lookupTonal16(data,table){const out=new Uint16Array(data.length);for(let i=0;i<data.length;i+=4){out[i]=table[data[i]*4];out[i+1]=table[data[i+1]*4+1];out[i+2]=table[data[i+2]*4+2];out[i+3]=data[i+3]}return out}
export function compare16(reference,actual){if(!(actual instanceof Uint16Array)||actual.length!==reference.length)return {maxError:65535,alphaError:65535,mismatches:reference.length};let maxError=0,alphaError=0,mismatches=0;
 for(let i=0;i<reference.length;i++){const e=Math.abs(reference[i]-actual[i]);if(i%4===3)alphaError=Math.max(alphaError,e);else maxError=Math.max(maxError,e);if(e)mismatches++}return {maxError,alphaError,mismatches};}
const vertex=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.0-1.0,0,1);}`;
const tonalFragment=`#version 300 es
precision highp usampler2D; precision highp int;
uniform usampler2D src, lut;
layout(location=0) out uvec4 dst;
ivec2 location16(uint v){return ivec2(int(v&255u),int(v>>8u));}
void main(){uvec4 p=texelFetch(src,ivec2(gl_FragCoord.xy),0);
 dst=uvec4(texelFetch(lut,location16(p.r),0).r,texelFetch(lut,location16(p.g),0).g,texelFetch(lut,location16(p.b),0).b,p.a);}`;
const blurFragment=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D src;uniform ivec2 size;uniform int radius,axis,channels;
layout(location=0) out vec4 dst;
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 acc=vec4(0.0);
 for(int k=-32;k<=32;k++){if(abs(k)>radius)continue;ivec2 q=clamp(p+(axis==0?ivec2(k,0):ivec2(0,k)),ivec2(0),size-1);acc+=texelFetch(src,q,0);}
 dst=acc/float(2*radius+1);dst.a=0.0;if(channels==1){dst.g=0.0;dst.b=0.0;}}`;
export class GPU16Preview{
 constructor(canvas){this.canvas=canvas;const g=this.gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!g)throw Error('WebGL2 no disponible');
 this.maxTexture=g.getParameter(g.MAX_TEXTURE_SIZE);this.floatSupported=!!g.getExtension('EXT_color_buffer_float');
 this.precision=g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT)?.precision||0;
 this.programs={};this.fb=g.createFramebuffer();this.vao=g.createVertexArray();this.lost=false;
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true});}
 program(key,fragment,names){if(this.programs[key])return this.programs[key];const g=this.gl;
 const compile=(type,source)=>{const s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)){const msg=g.getShaderInfoLog(s);g.deleteShader(s);throw Error(msg||'Shader no compatible')}return s};
 let v=null,f=null,p=null;try{v=compile(g.VERTEX_SHADER,vertex);f=compile(g.FRAGMENT_SHADER,fragment);p=g.createProgram();g.attachShader(p,v);g.attachShader(p,f);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p)||'Programa no compatible');
 return this.programs[key]={p,u:Object.fromEntries(names.map(n=>[n,g.getUniformLocation(p,n)]))};}catch(e){if(p)g.deleteProgram(p);throw e}finally{if(v)g.deleteShader(v);if(f)g.deleteShader(f)}}
 begin(w,h){const g=this.gl;if(this.lost||g.isContextLost())throw Error('Contexto GPU perdido');if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>this.maxTexture||h>this.maxTexture||w*h>1300000)throw Error('Vista previa fuera del presupuesto GPU');g.bindVertexArray(this.vao);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,w,h);g.disable(g.DITHER);g.disable(g.BLEND);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.PACK_ALIGNMENT,1);g.activeTexture(g.TEXTURE0);}
 texture(w,h,internal,format,type,data,list){const g=this.gl,t=g.createTexture();list.push(t);g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,internal,w,h,0,format,type,data);return t;}
 target(t){const g=this.gl;g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer de alta precisión no compatible');}
 end(list){const g=this.gl;g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,null,0);for(const t of list)g.deleteTexture(t);g.activeTexture(g.TEXTURE0);g.bindFramebuffer(g.FRAMEBUFFER,null);}
 check(){const g=this.gl;if(this.lost||g.isContextLost()||g.getError()!==g.NO_ERROR)throw Error('Error WebGL2 de alta precisión');}
 tonal(data,w,h,table){const g=this.gl,list=[];if(!(data instanceof Uint16Array)||data.length!==w*h*4||!(table instanceof Uint16Array)||table.length!==262144)throw Error('Entrada tonal GPU inválida');this.begin(w,h);
 try{const p=this.program('tonal',tonalFragment,['src','lut']);const src=this.texture(w,h,g.RGBA16UI,g.RGBA_INTEGER,g.UNSIGNED_SHORT,data,list),dst=this.texture(w,h,g.RGBA16UI,g.RGBA_INTEGER,g.UNSIGNED_SHORT,null,list);g.activeTexture(g.TEXTURE1);const lut=this.texture(256,256,g.RGBA16UI,g.RGBA_INTEGER,g.UNSIGNED_SHORT,table,list);this.target(dst);g.useProgram(p.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,src);g.uniform1i(p.u.src,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,lut);g.uniform1i(p.u.lut,1);g.drawArrays(g.TRIANGLES,0,3);const readback=new Uint32Array(data.length);g.readPixels(0,0,w,h,g.RGBA_INTEGER,g.UNSIGNED_INT,readback);this.check();return new Uint16Array(readback);}finally{this.end(list)}}
 blur(input,w,h,radius,channels=3){if(!this.floatSupported||this.precision<23)throw Error('RGBA32F o precisión float32 no disponible');if(!(input instanceof Float32Array)||input.length!==w*h*4||radius<1||radius>32||!Number.isInteger(radius)||![1,3].includes(channels))throw Error('Desenfoque GPU fuera de límites');const g=this.gl,list=[];this.begin(w,h);
 try{const p=this.program('blur',blurFragment,['src','size','radius','axis','channels']);const a=this.texture(w,h,g.RGBA32F,g.RGBA,g.FLOAT,input,list),b=this.texture(w,h,g.RGBA32F,g.RGBA,g.FLOAT,null,list),textures=[a,b];g.useProgram(p.p);g.uniform1i(p.u.src,0);g.uniform2i(p.u.size,w,h);g.uniform1i(p.u.radius,radius);g.uniform1i(p.u.channels,channels);
 for(let i=0;i<4;i++){g.bindTexture(g.TEXTURE_2D,textures[i%2]);this.target(textures[1-i%2]);g.uniform1i(p.u.axis,i%2);g.drawArrays(g.TRIANGLES,0,3)}const out=new Float32Array(input.length);g.readPixels(0,0,w,h,g.RGBA,g.FLOAT,out);this.check();if(out.some(v=>!Number.isFinite(v)))throw Error('Resultado GPU no finito');return out;}finally{this.end(list)}}
 close(){const g=this.gl;for(const {p} of Object.values(this.programs))g.deleteProgram(p);g.deleteFramebuffer(this.fb);g.deleteVertexArray(this.vao);g.getExtension('WEBGL_lose_context')?.loseContext()}
}
export const referenceTonal=applyTonal;
