import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {onRequest} from '../functions/_middleware.js'
import {trust} from '../src/blueprint.mjs'
test('server renders filtered localized results and safe empty examples',async()=>{
 for(const prefix of ['/','/fr/','/ar/','/es/']){
 const html=await readFile('dist'+prefix+'index.html','utf8')
 for(const [q,count] of [['E15',1],['%3Cscript%3E',3]]){
 const request=new Request('https://fixfaultcodes.com'+prefix+'?brand=Bosch&category=dishwasher&q='+q)
 const response=await onRequest({request,env:{},next:()=>new Response(html,{headers:{'Content-Type':'text/html'}})})
 const body=await response.text()
 assert.equal(body.match(/class="part"/g).length,count)
 if(count===1)assert.ok(body.includes(prefix+'codes/bosch-dishwasher-e15/'))
 assert.match(response.headers.get('x-robots-tag'),/noindex/)
 }
 }
})
test('trust fields optional',()=>{assert.equal(trust({},0,String),'');assert.ok(trust({reviewer:'Example'},0,String).includes('Example'))})
