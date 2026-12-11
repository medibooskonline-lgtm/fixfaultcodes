import {records} from '../src/catalog.mjs';
import {issues,checks} from '../src/locales.mjs';
import {confirmedGroups,profiles11a} from '../src/phase11a.mjs';
import {hasOfficialReference} from '../src/reference-gate.mjs';
import {editorialFor} from '../src/editorial.mjs';
import {diagnosticFor} from '../src/diagnostic.mjs';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const leak=/\([^)]*(?:\bi50\b|family|famille|familia|عائلة)[^)]*\)/iu;
const allowed=new Set(['washer','dryer','dishwasher','fridge','oven','ac','water_heater']);
export function audit(input=records){
 const errors=[],warnings=[],ids=new Set(),groups=new Map();
 const report={total:input.length,published:0,pending:0,confirmed:0,legacyReferenceListed:0,generic:{},duplicateMeaningGroups:0,recordsInDuplicateGroups:0,errors,warnings};
 for(const r of input){
  const id=r.slug||'(missing slug)';
  if(!r.slug||ids.has(r.slug))errors.push(id+': missing or duplicate slug');
  ids.add(r.slug);
  if(!r.brand||!r.code||!allowed.has(r.category)||!r.issue||r.scope?.length!==4||r.scope.some(s=>typeof s!=='string'||!s.trim()))errors.push(id+': missing basic fields');
  const expected=r.brand?.toLowerCase()+'-'+r.category+'-'+r.code?.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  if(id!==expected)errors.push(id+': slug mismatch');
  if(r.status==='needs_verification'){
   report.pending++;
   if(r.needs_verification!==true)errors.push(id+': pending flag missing');
   continue;
  }
  if(r.status!=='reference-listed'||r.needs_verification===true||!hasOfficialReference(r)){
   errors.push(id+': unsafe publication eligibility');continue;
  }
  report.published++;
  const meaning=issues[r.issue];
  if(!Array.isArray(meaning)||meaning.length!==4||meaning.some(s=>typeof s!=='string'||!s.trim())){errors.push(id+': missing localized meaning');continue;}
  const en=meaning[0];
  const applianceWords=[['oven',/\boven\b/i],['dryer',/\bdryer\b/i],['washer',/\bwasher\b/i],['dishwasher',/\bdishwasher\b/i],['fridge',/\b(?:refrigerator|fridge|freezer)\b/i]];
  for(const [category,pattern] of applianceWords)if(pattern.test(en)&&r.category!==category)errors.push(id+': appliance mismatch '+category);
  for(let i=0;i<4;i++){
   const ed=editorialFor(r,i,meaning[i],r.category),d=diagnosticFor(r,i);
   const publicText=[meaning[i],r.scope[i],ed.observation,ed.cause,ed.parts,ed.meta,...ed.partFAQ,d.symptom,...d.priorities,d.step,...(checks[r.issue]?.map(v=>v[i])||[])];
   if(publicText.some(s=>leak.test(s)))errors.push(id+': leaked internal annotation locale '+i);
  }
  const k=JSON.stringify(meaning);groups.set(k,(groups.get(k)||0)+1);
  if(['drain','control','sensor','motor','heat','communication'].includes(r.issue))report.generic[r.issue]=(report.generic[r.issue]||0)+1;
  const group=confirmedGroups.find(g=>g.brand===r.brand&&g.category===r.category&&g.codes.includes(r.code));
  if(group){
   report.confirmed++;
   if(r.issue!==group.issue||r.source!==group.source||r.evidence_review?.section!==group.section||r.evidence_review?.date!=='2026-12-11')errors.push(id+': confirmed mapping/evidence regression');
  }else report.legacyReferenceListed++;
 }
 for(const [k,n] of groups)if(n>1){report.duplicateMeaningGroups++;report.recordsInDuplicateGroups+=n;}
 for(const g of confirmedGroups)for(const code of g.codes)if(!input.some(r=>r.brand===g.brand&&r.category===g.category&&r.code===code&&r.issue===g.issue&&r.status==='reference-listed'))errors.push(g.brand+' '+code+': missing confirmed record');
 warnings.push('Legacy reference-listed records are not individually reverified by this audit; official URL presence is not proof of exact model applicability.');
 warnings.push('Shared meanings and generic descriptions need editorial review; do not fabricate differences for aliases.');
 return report;
}
export async function auditBuilt(report,root=new URL('../dist/',import.meta.url)){
 const sitemap=await readFile(new URL('sitemap.xml',root),'utf8');
 const publication=JSON.parse(await readFile(new URL('publication.json',root),'utf8'));
 for(const r of records)for(const [i,lang] of ['en','fr','ar','es'].entries()){
  const route=(lang==='en'?'':'/'+lang)+'/codes/'+r.slug+'/';
  const html=await readFile(new URL(route.slice(1)+'index.html',root),'utf8');
  if(leak.test(html))report.errors.push(route+': leaked annotation in built page');
  const published=r.status==='reference-listed';
  if(publication.includes(route)!==published||sitemap.includes('https://fixfaultcodes.com'+route+'</loc>')!==published)report.errors.push(route+': publication mismatch');
  if(!published&&(!html.includes('data-publishable="0"')||!html.includes('content="noindex, nofollow"')||/class="diagnostic-depth"|class="part-checklist"|data-affiliate-slot/.test(html)))report.errors.push(route+': pending page exposes diagnosis');
  if(published&&r.evidence_review){
   if(!html.includes(profiles11a[r.issue].meaning[i].replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')))report.errors.push(route+': missing confirmed meaning');
   if(r.issue==='dryerStuckButton'&&/Oven keypad fault|Défaut du clavier du four|خلل لوحة مفاتيح الفرن|Fallo del teclado del horno/.test(html))report.errors.push(route+': oven wording');
  }
 }
 return report;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const report=audit();
 if(process.argv.includes('--built'))await auditBuilt(report);
 console.log(JSON.stringify(report,null,2));
 if(report.errors.length)process.exitCode=1;
}
