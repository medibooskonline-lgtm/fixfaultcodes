import indexes from "../generated/search.mjs";import {results} from "../public/assets/results.mjs";
import {publication} from '../generated/publication.mjs';
const hosts=new Set(['fixfaultcodes.com','www.fixfaultcodes.com']),paths=new Set(publication);
export function indexingAllowed(request,env={}){const u=new URL(request.url),host=request.headers.get('Host');return env.PUBLIC_RELEASE==='1'&&hosts.has(u.hostname)&&(!host||host.toLowerCase()===u.hostname);}
export async function onRequest(context){
 const url=new URL(context.request.url),live=indexingAllowed(context.request,context.env);
 if(url.hostname==='www.fixfaultcodes.com'){url.hostname='fixfaultcodes.com';url.protocol='https:';url.port='';return new Response(null,{status:301,headers:{Location:url.toString(),'X-Robots-Tag':live?'index, follow':'noindex, nofollow'}});}
 const aliases={'/samsung/4e':'/codes/samsung-washer-4e/','/bosch/e15':'/codes/bosch-dishwasher-e15/'};
 const match=url.pathname.match(/^(\/(?:fr|ar|es))?(\/[^/]+\/[^/]+)\/?$/);
 if(match&&Object.hasOwn(aliases,match[2])){url.pathname=(match[1]||'')+aliases[match[2]];return new Response(null,{status:301,headers:{Location:url.toString(),'X-Robots-Tag':live?'index, follow':'noindex, nofollow'}});}
 const response=await context.next(),headers=new Headers(response.headers),html=headers.get('Content-Type')?.includes('text/html'),publishable=paths.has(url.pathname)||paths.has(url.pathname+'/'),index=live&&response.ok&&(html?publishable:['/sitemap.xml','/robots.txt','/ads.txt'].includes(url.pathname));
 headers.set('X-Robots-Tag',index?'index, follow':'noindex, nofollow');
 if(url.pathname==='/ads.txt'&&response.ok)headers.set('Content-Type','text/plain; charset=utf-8');
 if(html&&response.ok&&context.request.method==="GET"&&url.search&&Object.hasOwn(indexes,url.pathname)){
 const page=await response.text();headers.delete("Content-Length");headers.delete("ETag");headers.delete("Content-Encoding");headers.set("Cache-Control","no-store");headers.set("X-Robots-Tag","noindex, follow");
 return new Response(page.replace(/(<div id="matches"[^>]*>)[\s\S]*?<\/div><!--end-results-->/,(_,start)=>start+results(indexes[url.pathname],url.searchParams)+"</div>"),{headers});
 }
 if(context.request.method==='GET'&&html&&response.ok&&typeof HTMLRewriter!=='undefined'){headers.delete('Content-Length');headers.delete('ETag');return new HTMLRewriter().on('meta[name="robots"]',{element(el){el.setAttribute('content',index?'index, follow':'noindex, nofollow');}}).transform(new Response(response.body,{status:response.status,statusText:response.statusText,headers}));}
 // If HTML rewriting is unavailable, the static meta remains noindex; fail closed.
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}