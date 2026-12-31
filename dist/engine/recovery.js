// One optional local draft. Does not contain the original image, only project state.
const dbName='lomo-pro-recovery-v1',storeName='drafts',key='latest';
function openDb(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(Error('Recuperación local no disponible'));return}const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore(storeName);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Almacenamiento bloqueado'))})}
async function request(mode,operation){const db=await openDb();return new Promise((resolve,reject)=>{let response;const tx=db.transaction(storeName,mode);tx.oncomplete=()=>{db.close();resolve(response)};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error||Error('Almacenamiento local no disponible'))};const req=operation(tx.objectStore(storeName));req.onsuccess=()=>response=req.result;})}
export function readRecovery(){return request('readonly',s=>s.get(key))}
export function saveRecovery(blob,time=new Date().toISOString()){if(!(blob instanceof Blob)||blob.size>8*1024*1024+12)throw Error('Borrador superior a 8 MB');return request('readwrite',s=>s.put({blob,time},key))}
export function deleteRecovery(){return request('readwrite',s=>s.delete(key))}
