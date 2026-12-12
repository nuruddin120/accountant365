// A revisioned, bounded snapshot of personal data, not the public template library.
export const MAX_BYTES=6*1024*1024, CHUNK_CHARS=100000;
export class ConflictError extends Error {constructor(){super('Another device changed this workspace. Export your unsaved changes, then reload cloud data.');this.name='ConflictError';}}
export function splitSnapshot(json){
  if(typeof json!=='string'||new TextEncoder().encode(json).length>MAX_BYTES)throw Error('Workspace exceeds the 6 MiB cloud snapshot limit. Export a backup and reduce old records.');
  const parts=[];for(let i=0;i<json.length;){let end=Math.min(i+CHUNK_CHARS,json.length);if(end<json.length&&/^[\uD800-\uDBFF]$/.test(json[end-1]))end--;parts.push(json.slice(i,end));i=end;}return parts;
}
export async function digest(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),n=>n.toString(16).padStart(2,'0')).join('');}
export function validateHead(data){if(!data||!Number.isSafeInteger(data.revision)||data.revision<1||!Array.isArray(data.hashes)||data.hashes.length<1||data.hashes.length>64||data.hashes.some(h=>typeof h!=='string'||!/^[0-9a-f]{64}$/.test(h)))throw Error('Invalid cloud workspace metadata. No data was overwritten.');return data;}
export function planChanges(previous,next){const write=[],remove=[];next.forEach((h,i)=>{if(h!==previous[i])write.push(i)});for(let i=next.length;i<previous.length;i++)remove.push(i);return {write,remove};}
