import {adjustmentTypes,defaultParams,pointActive} from './adjustment-layers.js';
import {defaultMask,compileMask,blend,blendNames,maskNames,combineNames} from './composite.js';
import {runNode,extraHalo} from './spatial.js';
export {adjustmentTypes,defaultParams,defaultMask,compileMask,blendNames,maskNames,combineNames,extraHalo};
export const defaultLomo=()=>({enabled:true,opacity:100,mode:'normal',mask:defaultMask()});
export function createLayer(type,id){if(!Object.hasOwn(adjustmentTypes,type))throw Error('Tipo de capa inválido');return {id,type,name:adjustmentTypes[type].label,enabled:true,stage:'post',opacity:100,mode:'normal',mask:defaultMask(),params:defaultParams(type),group:''}}
export function advancedActive(p){const l=p.lomo;return !!(l&&(!l.enabled||l.opacity!==100||l.mode!=='normal'||l.mask?.type!=='none'))||!!p.layers?.some(x=>x.enabled&&x.opacity>0&&pointActive(x))}
export function runLayers(data,w,h,p,stage,offset,fullH){for(const node of p.layers||[]){if(node.stage===stage&&node.enabled&&node.opacity>0)data=runNode(data,w,h,node,(p.seed||21)+17,0,offset,w,fullH,null)}return data}
export function compositeLomo(input,changed,w,fullH,offset,p){
 const l=p.lomo;if(!l||l.enabled&&l.opacity===100&&l.mode==='normal'&&(!l.mask?.enabled||l.mask.type==='none'))return changed;
 if(!l.enabled||l.opacity===0||!p.i)return input;
 const out=new Uint16Array(changed.length),mask=compileMask(l.mask);
 for(let i=0;i<out.length;i+=4){const x=(i/4)%w,y=Math.floor(i/4/w)+offset,a=[input[i]/65535,input[i+1]/65535,input[i+2]/65535],b=[changed[i]/65535,changed[i+1]/65535,changed[i+2]/65535],q=mask(x/Math.max(1,w-1),y/Math.max(1,fullH-1),...a)*l.opacity/100,v=blend(a,b,l.mode);for(let c=0;c<3;c++)out[i+c]=Math.round((a[c]+(v[c]-a[c])*q)*65535);out[i+3]=input[i+3]}
 return out;
}
// A separate comparison recipe: never mutates the editable state.
export function isolatedRecipe(p,id,group=false){
 const copy=JSON.parse(JSON.stringify(p)),nodes=copy.layers||[],target=nodes.find(l=>l.id===id);
 if(id!=='lomo'&&!target)throw Error('Capa no encontrada');
 if(group&&!target?.group)throw Error('Capa sin grupo');
 copy.tonal=[];copy.layers=id==='lomo'?[]:nodes.filter(l=>group?l.group===target.group:l.id===id);
 copy.lomo=id==='lomo'?{...(copy.lomo||defaultLomo()),enabled:true}:{...defaultLomo(),enabled:false};
 // Preserve layer visibility inside a group; an individual layer can be inspected even if hidden.
 if(!group&&id!=='lomo')copy.layers[0].enabled=true;
 return copy;
}
