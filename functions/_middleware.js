import {publication} from '../generated/publication.mjs';
const hosts=new Set(['fixfaultcodes.com','www.fixfaultcodes.com']),paths=new Set(publication);
export async function onRequest(context){
 const url=new URL(context.request.url),host=context.request.headers.get('Host'),live=hosts.has(url.hostname)&&(!host||host.toLowerCase()===url.hostname)&&context.env.PUBLIC_RELEASE==='1';
 if(url.hostname==='www.fixfaultcodes.com'){url.hostname='fixfaultcodes.com';url.protocol='https:';url.port='';return new Response(null,{status:301,headers:{Location:url.toString(),'X-Robots-Tag':live?'index, follow':'noindex, nofollow'}});}
 const response=await context.next(),headers=new Headers(response.headers),html=headers.get('Content-Type')?.includes('text/html'),publishable=paths.has(url.pathname)||paths.has(url.pathname+'/'),index=live&&response.ok&&(html?publishable:['/sitemap.xml','/robots.txt','/ads.txt'].includes(url.pathname));
 headers.set('X-Robots-Tag',index?'index, follow':'noindex, nofollow');
 if(url.pathname==='/ads.txt'&&response.ok)headers.set('Content-Type','text/plain; charset=utf-8');
 const result=new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 if(context.request.method==='GET'&&html&&response.ok&&typeof HTMLRewriter!=='undefined')return new HTMLRewriter().on('meta[name="robots"]',{element(el){el.setAttribute('content',index?'index, follow':'noindex, nofollow');}}).transform(result);
 return result;
}