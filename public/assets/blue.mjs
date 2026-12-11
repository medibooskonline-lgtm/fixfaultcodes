import {results} from './results.mjs'
const $=s=>document.getElementById(s)
const globe=$('globe'),menu=$('menu'),form=$('finder'),root=document.documentElement
function open(show){
 menu.hidden=!show
 globe.setAttribute('aria-expanded',String(show))
}
globe.onclick=()=>open(menu.hidden)
for(const event of ['click','focusin'])document.addEventListener(event,e=>{
 if(!e.target.closest('.tools')||e.target.closest('#theme'))open(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!menu.hidden){open(false);globe.focus()}
})
try{root.dataset.mode=localStorage.getItem('mode')||''}catch{}
$('theme').onclick=()=>{
 root.dataset.mode=getComputedStyle(root).colorScheme==='dark'?'light':'dark'
 try{localStorage.setItem('mode',root.dataset.mode)}catch{}
}
if(form){
 const params=new URLSearchParams(location.search)
 for(const k of ['brand','category','q'])form.elements.namedItem(k).value=params.get(k)||''
 let data,timer
 async function update(){
 const query=new URLSearchParams(new FormData(form))
 try{
 data??=await fetch('/assets/'+root.lang+'.json').then(r=>r.json())
 if(query.toString()===new URLSearchParams(new FormData(form)).toString())$('matches').innerHTML=results(data,query)
 }catch{data=null}
 }
 form.oninput=()=>{clearTimeout(timer);timer=setTimeout(update,130)}
 form.onsubmit=e=>{if(data){e.preventDefault();update()}}
 update()
}
