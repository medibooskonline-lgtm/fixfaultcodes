import {records} from './catalog.mjs'
import {issues} from './locales.mjs'
import {categories,langs} from './ui.mjs'
import {readFileSync} from 'node:fs'
const data=process.argv[2]?JSON.parse(readFileSync(process.argv[2],'utf8')):records
const missing=[],wrong=[],leaks=[],groups=new Map(),coverage={}
for(const [n,r] of data.entries()){
 const id=r.slug||n
 for(const k of ['brand','category','code','slug','issue','source','status','reviewed'])
  if(!String(r[k]??'').trim()) missing.push([id,k])
 coverage[r.brand]=(coverage[r.brand]||0)+1
 const desc=r.description??issues[r.issue]
 const en=typeof desc==='string'?desc:desc?.[0]??desc?.en??''
 if(!Object.hasOwn(categories,r.category)||Object.entries({oven:/\boven\b/i,dryer:/\bdryer\b/i,washer:/washing machine/i,dishwasher:/dishwasher/i,fridge:/refrigerator/i,ac:/air conditioner/i}).some(([c,re])=>c!==r.category&&re.test(en)))wrong.push(id)
 langs.forEach((l,i)=>{
 const v=(typeof desc==='string'?(i?'':desc):desc?.[i]??desc?.[l])?.trim()
 if(!r.scope?.[i]?.trim())missing.push([id,l,'scope'])
 if(!v)return missing.push([id,l,'description'])
 if(/i50 family|(?:famille|عائلة|familia) i50|\([^)]*(family|famille|عائلة|familia|internal|todo)[^)]*\)/i.test(v+' '+r.scope?.[i]))leaks.push([id,l])
 const key=l+' '+v.toLowerCase().replace(/\s+/g,' ')
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(r)
 })
}
const duplicates=[],siblings=[]
for(const [description,rows] of groups)if(rows.length>1){
 duplicates.push([description,rows.map(r=>r.slug)])
 for(const [a,b] of [['Whirlpool','Maytag'],['Bosch','Siemens']])
 for(const x of rows.filter(r=>r.brand===a))for(const y of rows.filter(r=>r.brand===b&&r.category===x.category&&r.code===x.code))siblings.push([description,x.slug,y.slug])
}
const details={wrong,leaks,missing,duplicates,siblings}
console.log(JSON.stringify({records:data.length,coverage,counts:Object.fromEntries(Object.entries(details).map(([k,v])=>[k,v.length])),...details},null,2))
