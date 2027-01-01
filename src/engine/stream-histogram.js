import {geometryCollector} from './geometry.js';
export function accumulator(Type){
 const max=Type===Uint16Array?65535:255,bins=Object.fromEntries(['r','g','b','lum'].map(c=>[c,new Uint32Array(256)]));let n=0;
 return {addPixel(data,i=0){if(!data[i+3])return;n++;const r=data[i]/max,g=data[i+1]/max,b=data[i+2]/max;bins.r[Math.round(r*255)]++;bins.g[Math.round(g*255)]++;bins.b[Math.round(b*255)]++;bins.lum[Math.round((.2126*r+.7152*g+.0722*b)*255)]++},result:()=>({bins,n})};
}
export function geometryHistogramCollector(plan,Type){
 const a=accumulator(Type),g=geometryCollector(plan,Type,px=>a.addPixel(px));
 return {write:g.write,finish(){g.finish();return a.result()}};
}
