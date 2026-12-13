import {readFileSync,readdirSync} from 'node:fs';
import {retiredCodeTargets} from './legacy-redirects.mjs';
export const sectors=Object.freeze(['appliances','hvac','boilers','automotive','printers','solar-industrial','electronics']);
const sourceRecords=[],seen=new Set();
for(const sector of sectors){const dir=new URL('../data/'+sector+'/',import.meta.url);let files;try{files=readdirSync(dir).filter(n=>n.endsWith('.json')).sort();}catch(e){if(e.code==='ENOENT')continue;throw e;}for(const file of files){const rows=JSON.parse(readFileSync(new URL(file,dir),'utf8'));if(!Array.isArray(rows))throw Error('Invalid data '+file);for(const r of rows){if(!r.slug||seen.has(r.slug)||!r.brand||!r.category||!r.issue||!Array.isArray(r.scope)||r.scope.length!==4||new URL(r.source).protocol!=='https:')throw Error('Invalid or duplicate record '+r.slug);seen.add(r.slug);sourceRecords.push({...r,sector});}}}
const order=new Map(JSON.parse(readFileSync(new URL('../data/order.json',import.meta.url),'utf8')).map((s,i)=>[s,i]));sourceRecords.sort((a,b)=>(order.get(a.slug)??Number.MAX_SAFE_INTEGER)-(order.get(b.slug)??Number.MAX_SAFE_INTEGER));
export const retiredRecords=sourceRecords.filter(r=>Object.hasOwn(retiredCodeTargets,r.slug));
export const records=sourceRecords.filter(r=>!Object.hasOwn(retiredCodeTargets,r.slug));
