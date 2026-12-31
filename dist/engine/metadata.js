// Local-only metadata: reconstruct a deliberately narrow whitelist; never copy raw EXIF/XMP/IPTC.
const enc=new TextEncoder(),utf=new TextDecoder('utf-8'),dec=new TextDecoder('latin1');
const MAX_META=1024*1024;
const sizes={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
const dv=b=>new DataView(b.buffer,b.byteOffset,b.byteLength);
const text=(v,n=256)=>typeof v==='string'?v.replace(/[\x00-\x1f\x7f]/g,' ').trim().slice(0,n):'';
const date=v=>/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(v||'')?v:'';
const rational=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=0xffffffff)&&v[1]>0?v.slice():null;
const int=v=>Number.isSafeInteger(v)&&v>0&&v<=65535?v:0;
const ascii=v=>new Uint8Array([...text(v).replace(/[^\x20-\x7e]/g,'?')].map(c=>c.charCodeAt(0)).concat(0));
const cameraKeys=['make','model','lens','exposure','aperture','iso','focalLength'];
const descriptionKeys=['title','caption','creator','copyright','keywords'];
export function selectMetadata(raw={},options={}){
 raw=raw&&typeof raw==='object'?raw:{};const m={};
 if(options.camera){for(const k of ['make','model','lens']){const v=text(raw[k]);if(v)m[k]=v;}for(const k of ['exposure','aperture','focalLength']){const v=rational(raw[k]);if(v)m[k]=v;}const n=int(raw.iso);if(n)m.iso=n;}
 if(options.date){const v=date(raw.captured);if(v)m.captured=v;}
 if(options.description){for(const k of descriptionKeys.filter(k=>k!=='keywords')){const v=text(raw[k],k==='caption'?2000:256);if(v)m[k]=v;}if(Array.isArray(raw.keywords)){const v=[...new Set(raw.keywords.slice(0,40).map(x=>text(x,64)).filter(Boolean))];if(v.length)m.keywords=v;}}
 return m;
}
export function cleanMetadata(raw={}){return selectMetadata(raw,{camera:true,date:true,description:true});}
export function metadataAvailability(raw={}){const m=cleanMetadata(raw);return {camera:cameraKeys.some(k=>k in m),date:!!m.captured,description:descriptionKeys.some(k=>k in m)};}
function entry(tag,type,data,count=data.length/(sizes[type]||1)){return {tag,type,count,data};}
const asciiEntry=(tag,s)=>entry(tag,2,ascii(s));
function numEntry(tag,v,type=3){const b=new Uint8Array(sizes[type]);type===3?dv(b).setUint16(0,v,true):dv(b).setUint32(0,v,true);return entry(tag,type,b,1);}
function ratEntry(tag,v){const b=new Uint8Array(8),d=dv(b);d.setUint32(0,v[0],true);d.setUint32(4,v[1],true);return entry(tag,5,b,1);}
export function metadataIFDs(raw={},includeIPTC=false,profile="srgb"){
 const m=cleanMetadata(raw),main=[],exif=[];
 if(m.make)main.push(asciiEntry(271,m.make));if(m.model)main.push(asciiEntry(272,m.model));
 if(m.lens)exif.push(asciiEntry(42036,m.lens));if(m.captured)exif.push(asciiEntry(36867,m.captured));
 if(m.exposure)exif.push(ratEntry(33434,m.exposure));if(m.aperture)exif.push(ratEntry(33437,m.aperture));if(m.iso)exif.push(numEntry(34855,m.iso));if(m.focalLength)exif.push(ratEntry(37386,m.focalLength));
 if(exif.length){exif.push(entry(36864,7,enc.encode('0232')));exif.push(numEntry(40961,profile==="srgb"?1:65535));}
 if(includeIPTC){const iim=encodeIPTC(m);if(iim.length)main.push(entry(33723,7,iim));const xmp=encodeXMP(m);if(xmp.length)main.push(entry(700,1,xmp));}
 return {main,exif};
}
export function placeMetadata(ifds,alloc){
 const main=ifds.main.slice(),exif=ifds.exif.slice().sort((a,b)=>a.tag-b.tag),sub=exif.length?alloc(2+exif.length*12+4):0;
 if(sub)main.push(numEntry(34665,sub,4));
 for(const field of [...main,...exif])if(field.data.length>4)field.offset=alloc(field.data.length);
 return {main,exif,sub};
}
export function writeMetadataEntry(header,field,o){const d=dv(header);d.setUint16(o,field.tag,true);d.setUint16(o+2,field.type,true);d.setUint32(o+4,field.count,true);if(field.offset){d.setUint32(o+8,field.offset,true);header.set(field.data,field.offset);}else header.set(field.data,o+8);}
export function writeExifSubIFD(header,layout){if(!layout.sub)return;dv(header).setUint16(layout.sub,layout.exif.length,true);layout.exif.forEach((f,i)=>writeMetadataEntry(header,f,layout.sub+2+i*12));}
export function encodeExif(raw,profile="srgb"){const ifds=metadataIFDs(raw,false,profile),n=ifds.main.length+(ifds.exif.length?1:0);if(!n)return new Uint8Array();let pos=8+2+n*12+4;const alloc=k=>{const o=pos;pos+=k+(k%2);return o;},layout=placeMetadata(ifds,alloc),header=new Uint8Array(pos),d=dv(header);d.setUint16(0,0x4949,true);d.setUint16(2,42,true);d.setUint32(4,8,true);d.setUint16(8,n,true);layout.main.sort((a,b)=>a.tag-b.tag).forEach((f,i)=>writeMetadataEntry(header,f,10+i*12));writeExifSubIFD(header,layout);return header;}
function concat(parts){const out=new Uint8Array(parts.reduce((n,b)=>n+b.length,0));let o=0;for(const b of parts){out.set(b,o);o+=b.length;}return out;}
export function encodeIPTC(raw){const m=cleanMetadata(raw),parts=[];const add=(r,k,b)=>{if(!b.length)return;parts.push(Uint8Array.of(0x1c,r,k,b.length>>8,b.length&255),b);};for(const [k,id] of [['title',5],['caption',120],['creator',80],['copyright',116]])if(m[k])add(2,id,enc.encode(m[k]));for(const kw of m.keywords||[])add(2,25,enc.encode(kw));if(!parts.length)return new Uint8Array();return concat([Uint8Array.of(0x1c,1,90,0,3,27,37,71),...parts]);}
export function parseIPTC(bytes){const out={},keywords=[];let i=0,steps=0;while(i+5<=bytes.length&&steps++<1024){if(bytes[i]!==0x1c)break;const r=bytes[i+1],k=bytes[i+2],len=(bytes[i+3]<<8)|bytes[i+4];i+=5;if(len&0x8000||i+len>bytes.length)break;const b=bytes.subarray(i,i+len);i+=len;if(r!==2)continue;let v;try{v=new TextDecoder('utf-8',{fatal:true}).decode(b);}catch{v=dec.decode(b);}v=text(v,k===120?2000:256);if(!v)continue;if(k===25)keywords.push(v);else{const name={5:'title',120:'caption',80:'creator',116:'copyright'}[k];if(name&&!out[name])out[name]=v;}}if(keywords.length)out.keywords=keywords;return cleanMetadata(out);}
const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function encodeXMP(raw){const m=selectMetadata(raw,{description:true});if(!Object.keys(m).length)return new Uint8Array();const alt=(tag,v)=>v?'<dc:'+tag+'><rdf:Alt><rdf:li xml:lang="x-default">'+xml(v)+'</rdf:li></rdf:Alt></dc:'+tag+'>':'';
 return enc.encode('<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">'+alt('title',m.title)+alt('description',m.caption)+alt('rights',m.copyright)+(m.creator?'<dc:creator><rdf:Seq><rdf:li>'+xml(m.creator)+'</rdf:li></rdf:Seq></dc:creator>':'')+(m.keywords?.length?'<dc:subject><rdf:Bag>'+m.keywords.map(k=>'<rdf:li>'+xml(k)+'</rdf:li>').join('')+'</rdf:Bag></dc:subject>':'')+'</rdf:Description></rdf:RDF></x:xmpmeta>');}
function parseXMP(bytes){if(typeof DOMParser==='undefined'||bytes.length>MAX_META)return {};try{const xmlText=utf.decode(bytes);if(/<!DOCTYPE|<!ENTITY/i.test(xmlText))return {};const doc=new DOMParser().parseFromString(xmlText,'application/xml');if(doc.querySelector('parsererror'))return {};const dc='http://purl.org/dc/elements/1.1/',rdf='http://www.w3.org/1999/02/22-rdf-syntax-ns#',get=k=>{const tag=doc.getElementsByTagNameNS(dc,k)[0];if(!tag)return [];const values=[...tag.getElementsByTagNameNS(rdf,'li')].map(x=>x.textContent);return values.length?values:[tag.textContent];};return cleanMetadata({title:get('title')[0],caption:get('description')[0],creator:get('creator')[0],copyright:get('rights')[0],keywords:get('subject')});}catch{return {};}}
function irb(iim){const h=enc.encode('Photoshop 3.0\0'),r=new Uint8Array(12),d=dv(r);r.set(enc.encode('8BIM'));d.setUint16(4,0x0404);d.setUint32(8,iim.length);return concat([h,r,iim,new Uint8Array(iim.length%2)]);}
function parseIRB(bytes){if(!utf.decode(bytes.subarray(0,14)).startsWith('Photoshop 3.0'))return {};let i=14;while(i+12<=bytes.length){if(utf.decode(bytes.subarray(i,i+4))!=='8BIM')break;const id=dv(bytes).getUint16(i+4),name=bytes[i+6]+1;i+=6+name+(name%2);if(i+4>bytes.length)break;const size=dv(bytes).getUint32(i);i+=4;if(size>MAX_META||i+size>bytes.length)break;if(id===0x0404)return parseIPTC(bytes.subarray(i,i+size));i+=size+size%2;}return {};}
function jpegSegment(marker,payload){const n=payload.length+2;if(n>65535)throw Error('Metadatos JPEG demasiado grandes.');return concat([Uint8Array.of(255,marker,n>>8,n&255),payload]);}
let crcTable;function crc32(bytes){if(!crcTable){crcTable=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});}let n=0xffffffff;for(const b of bytes)n=crcTable[(n^b)&255]^(n>>>8);return (n^0xffffffff)>>>0;}
export function pngChunk(type,payload){const b=new Uint8Array(payload.length+12),d=dv(b);d.setUint32(0,payload.length);b.set(enc.encode(type),4);b.set(payload,8);d.setUint32(b.length-4,crc32(b.subarray(4,b.length-4)));return b;}
export async function embedMetadata(blob,raw,profile="srgb"){const m=cleanMetadata(raw);if(!Object.keys(m).length)return blob;const exif=encodeExif(m,profile),iim=encodeIPTC(m),xmp=encodeXMP(m);
 if(blob.type==='image/jpeg'){const h=new Uint8Array(await blob.slice(0,2).arrayBuffer());if(h[0]!==255||h[1]!==216)throw Error('Salida JPEG inválida.');const segments=[];if(exif.length)segments.push(jpegSegment(0xe1,concat([enc.encode('Exif\0\0'),exif])));if(iim.length)segments.push(jpegSegment(0xed,irb(iim)));if(xmp.length)segments.push(jpegSegment(0xe1,concat([enc.encode('http://ns.adobe.com/xap/1.0/\0'),xmp])));return new Blob([blob.slice(0,2),...segments,blob.slice(2)],{type:blob.type});}
 if(blob.type==='image/png'){const h=new Uint8Array(await blob.slice(0,33).arrayBuffer());if(h.length!==33||h[0]!==137||utf.decode(h.subarray(12,16))!=='IHDR')throw Error('Salida PNG inválida.');const chunks=[];if(exif.length)chunks.push(pngChunk('eXIf',exif));if(xmp.length)chunks.push(pngChunk('iTXt',concat([enc.encode('XML:com.adobe.xmp\0'),Uint8Array.of(0,0,0,0),xmp])));return new Blob([blob.slice(0,33),...chunks,blob.slice(33)],{type:blob.type});}
 return blob;
}
const range=(blob,o,n)=>{if(!Number.isSafeInteger(o)||!Number.isSafeInteger(n)||o<0||n<0||n>MAX_META||o+n>blob.size)throw Error('Metadatos truncados o fuera de límite.');return blob.slice(o,o+n).arrayBuffer().then(b=>new Uint8Array(b));};
async function readTIFFMeta(blob){const out={},head=dv(await range(blob,0,8)),mark=head.getUint16(0),le=mark===0x4949;if(!le&&mark!==0x4d4d||head.getUint16(2,le)!==42)return out;let gpsPresent=false;
 async function readIFD(offset,sub=false){if(!offset)return;const n=dv(await range(blob,offset,2)).getUint16(0,le);if(n>512)throw Error('Directorio de metadatos excesivo.');const fields=await range(blob,offset+2,n*12),d=dv(fields),wanted=sub?new Set([33434,33437,34855,36867,37386,42036]):new Set([271,272,270,315,33432,34665,34853,33723,700]);let exifOffset=0;
 for(let i=0;i<n;i++){const o=i*12,tag=d.getUint16(o,le),type=d.getUint16(o+2,le),count=d.getUint32(o+4,le);if(!wanted.has(tag))continue;if(!sub&&tag===34853){gpsPresent=true;continue;}const length=sizes[type]*count;if(!sizes[type]||!count||length>MAX_META)continue;let b;try{b=length<=4?fields.subarray(o+8,o+8+length):await range(blob,d.getUint32(o+8,le),length);}catch{continue;}const v=dv(b);
 if(!sub&&tag===34665&&type===4){exifOffset=v.getUint32(0,le);continue;}
 if(!sub&&tag===33723){Object.assign(out,parseIPTC(b));continue;}if(!sub&&tag===700){Object.assign(out,parseXMP(b));continue;}
 const key=({271:'make',272:'model',270:'caption',315:'creator',33432:'copyright',42036:'lens',36867:'captured',33434:'exposure',33437:'aperture',34855:'iso',37386:'focalLength'})[tag];if(!key)continue;
 if(type===2){const value=text(dec.decode(b).split('\0')[0],key==='caption'?2000:256);if(value&&!out[key])out[key]=value;}else if(type===5&&b.length>=8)out[key]=[v.getUint32(0,le),v.getUint32(4,le)];else if(type===3&&b.length>=2)out[key]=v.getUint16(0,le);
 }if(exifOffset&&!sub)await readIFD(exifOffset,true);}
 await readIFD(head.getUint32(4,le));return {...cleanMetadata(out),gpsPresent};
}
export async function readPhotoMetadata(blob){if(!blob||blob.size<8)return {};const out={};try{const h=await range(blob,0,8);if((h[0]===73&&h[1]===73)||(h[0]===77&&h[1]===77))return await readTIFFMeta(blob);
 if(h[0]===255&&h[1]===216){let pos=2;for(let i=0;i<512&&pos+4<=Math.min(blob.size,8*MAX_META);i++){const b=await range(blob,pos,4);if(b[0]!==255||b[1]===218||b[1]===217)break;if(b[1]===255){pos++;continue;}const len=dv(b).getUint16(2);if(len<2||pos+2+len>blob.size)break;if([225,237].includes(b[1])){const data=await range(blob,pos+4,len-2),prefix=utf.decode(data.subarray(0,29));if(b[1]===225&&prefix.startsWith('Exif\0\0'))Object.assign(out,await readTIFFMeta(new Blob([data.subarray(6)])));else if(b[1]===237)Object.assign(out,parseIRB(data));else if(prefix.startsWith('http://ns.adobe.com/xap/1.0/\0'))Object.assign(out,parseXMP(data.subarray(29)));}pos+=2+len;}return {...cleanMetadata(out),gpsPresent:!!out.gpsPresent};}
 if(h[0]===137&&h[1]===80&&h[2]===78&&h[3]===71){let pos=8;for(let i=0;i<4096&&pos+12<=blob.size;i++){const b=await range(blob,pos,8),len=dv(b).getUint32(0),type=utf.decode(b.subarray(4));if(pos+len+12>blob.size)break;if(len<=MAX_META&&type==='eXIf')Object.assign(out,await readTIFFMeta(blob.slice(pos+8,pos+8+len)));if(len<=MAX_META&&type==='iTXt'){const v=await range(blob,pos+8,len),key=enc.encode('XML:com.adobe.xmp\0');if(v.length>key.length+4&&key.every((c,j)=>v[j]===c)&&v[key.length]===0&&v[key.length+2]===0&&v[key.length+3]===0)Object.assign(out,parseXMP(v.subarray(key.length+4)));}if(type==='IEND')break;pos+=len+12;}return {...cleanMetadata(out),gpsPresent:!!out.gpsPresent};}
 if(utf.decode(h.subarray(0,4))==='RIFF'&&blob.size>=12){const header=await range(blob,0,12);if(utf.decode(header.subarray(8,12))==='WEBP'){let pos=12;for(let i=0;i<512&&pos+8<=blob.size;i++){const b=await range(blob,pos,8),type=utf.decode(b.subarray(0,4)),len=dv(b).getUint32(4,true);if(pos+8+len>blob.size)break;if(len<=MAX_META&&type==='EXIF'){const bytes=await range(blob,pos+8,len),skip=utf.decode(bytes.subarray(0,6))==='Exif\0\0'?6:0;Object.assign(out,await readTIFFMeta(new Blob([bytes.subarray(skip)])));}if(len<=MAX_META&&type==='XMP ')Object.assign(out,parseXMP(await range(blob,pos+8,len)));pos+=8+len+(len%2);}return {...cleanMetadata(out),gpsPresent:!!out.gpsPresent};}}
 }catch{return {...cleanMetadata(out),gpsPresent:!!out.gpsPresent,warning:'No se han podido leer todos los metadatos.'};}return {};
}
