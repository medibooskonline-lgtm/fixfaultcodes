import {mkdir,writeFile,cp,rm} from 'node:fs/promises';
import {records} from './catalog.mjs';
import {issues,checks} from './locales.mjs';
import {editorialFor} from './editorial.mjs';
import {relatedFor,relatedHeading,relatedNote} from './related.mjs';
import {repairFor} from './repair.mjs';
import {finderWords,resetFor,resetWords} from './finder.mjs';
import {langs,categories,labels,legal} from './ui.mjs';
const origin='https://fixfaultcodes.com',out=new URL('../dist/',import.meta.url),release=false;
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});await cp(new URL('../public/',import.meta.url),out,{recursive:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const json=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const path=(l,p)=>l==='en'?p:'/'+l+(p==='/'?'/':p);
const all=[],brands=[...new Set(records.map(r=>r.brand))],legalRoutes=['about','privacy','terms','contact','disclaimer'];
const published=records.filter(r=>r.status==='reference-listed');
const listing=records; // Review candidates are visible as pending, but not indexed and have no diagnostic guide.
const codePath=r=>'/codes/'+r.slug+'/';
const catPath=c=>'/appliances/'+c+'/';
const brandPath=b=>'/brands/'+b.toLowerCase()+'/';
for(const lang of langs){
const i=langs.indexOf(lang),t=n=>labels[n][i],cat=c=>categories[c][i],link=(p,s)=>'<a href="'+path(lang,p)+'">'+esc(s)+'</a>';
const brandLinks=brands.map(b=>link(brandPath(b),b)).join(' ');
const catLinks=Object.keys(categories).map(c=>link(catPath(c),cat(c))).join(' ');
const safety='<aside class="safety"><h2>'+t(6)+'</h2><p>'+esc(resetWords[i][9])+'</p><p>'+t(7)+'</p></aside>';
const hub=rs=>{const w=repairFor(rs[0]||{},i).w;return '<label for="hub-search">'+w[15]+'</label><input id="hub-search" type="search" autocomplete="off"><p id="hub-empty" hidden role="status">'+w[16]+'</p><div class="table-scroll" tabindex="0" aria-label="'+w[15]+'"><table class="lookup"><thead><tr>'+w.slice(11,15).map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rs.map(r=>'<tr data-hub-row data-search="'+esc([r.brand,r.code,cat(r.category),categories[r.category][0],issues[r.issue]?.[i]||t(35)].join(' '))+'"><th scope="row">'+link(codePath(r),r.brand+' '+r.code)+'</th><td>'+esc(cat(r.category))+'</td><td>'+esc(r.status==='reference-listed'?issues[r.issue][i]:t(35))+'</td><td>'+esc(t(10))+'</td></tr>').join('')+'</tbody></table></div><script src="/assets/hub.js" defer></script>';};
const cards=rs=>'<div class="cards">'+rs.map(r=>'<article class="code-card" data-brand="'+r.brand+'" data-category="'+r.category+'" data-code="'+esc(r.code)+'" data-published="'+(r.status==='reference-listed'?'1':'0')+'" data-meaning="'+esc(r.status==='reference-listed'?issues[r.issue][i]:t(35))+'" data-search="'+esc([r.brand,r.code,cat(r.category),categories[r.category][0],r.status==='reference-listed'?issues[r.issue][i]:''].join(' ').toLowerCase())+'"><h2>'+link(codePath(r),r.brand+' '+r.code)+'</h2><p>'+esc(cat(r.category))+'</p><p>'+esc(r.status==='reference-listed'?issues[r.issue][i]:t(35))+'</p></article>').join('')+'</div>';
async function page(p,title,body,{faq=[],index=true,description=title}={}){
 const url=path(lang,p),canonical=origin+url;
 const alternates=langs.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+path(l,p)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+origin+p+'">';
 const schema=faq.length?'<script type="application/ld+json">'+json({'@context':'https://schema.org','@type':'FAQPage',inLanguage:lang,mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})+'</script>':'';
 const robots=index?(release?'index, follow':'noindex, nofollow'):'noindex, nofollow';
 const nav=langs.map(l=>'<a hreflang="'+l+'" lang="'+l+'" href="'+path(l,p)+'"'+(l===lang?' aria-current="page"':'')+'>'+({en:'EN',fr:'FR',ar:'العربية',es:'ES'}[l])+'</a>').join('');
 const footer=legalRoutes.map((s,n)=>link('/'+s+'/',t(29+n))).join(' · ');
 const html='<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="'+robots+'" data-publishable="'+(index?'1':'0')+'"><link rel="canonical" href="'+canonical+'">'+alternates+'<link rel="stylesheet" href="/assets/site.css">'+schema+'</head><body><header><nav class="wrap"><a class="brand" href="'+path(lang,'/')+'">FixFaultCodes<span>.com</span></a><div class="language">'+nav+'</div></nav></header><main class="wrap">'+body+'</main><footer class="wrap">'+footer+'<p>BICHARA SERVICES LLC · <a href="mailto:support@fixfaultcodes.com">support@fixfaultcodes.com</a></p><p>'+t(34)+'</p></footer></body></html>';
 const dest=new URL(url.slice(1)+'index.html',out);await mkdir(new URL('./',dest),{recursive:true});await writeFile(dest,html);if(index)all.push(canonical);
}
const fw=finderWords[i],finder='<section class="fault-finder"><h2>'+esc(fw[0])+'</h2><p>'+esc(fw[1])+'</p><div class="finder-grid"><label for="finder-brand">'+esc(fw[2])+'<select id="finder-brand"><option value="">'+esc(fw[5])+'</option>'+brands.filter(b=>published.some(r=>r.brand===b)).map(b=>'<option>'+esc(b)+'</option>').join('')+'</select></label><label for="finder-category">'+esc(fw[3])+'<select id="finder-category" disabled data-empty="'+esc(fw[6])+'" data-choice="'+esc(fw[5])+'"><option value="">'+esc(fw[6])+'</option>'+Object.keys(categories).map(c=>'<option value="'+c+'" hidden>'+esc(cat(c))+'</option>').join('')+'</select></label><label for="finder-code">'+esc(fw[4])+'<select id="finder-code" disabled data-empty="'+esc(fw[7])+'" data-choice="'+esc(fw[5])+'"><option value="">'+esc(fw[7])+'</option></select></label></div></section><script src="/assets/finder.js" defer></script>';
await page('/',t(0)+' | FixFaultCodes','<section class="hero"><h1>'+t(0)+'</h1><p>'+t(9)+'</p><label for="search">'+t(1)+'</label><input id="search" type="search" autocomplete="off" placeholder="Samsung 4E · LG OE · Bosch E15"><div class="filters"><label>'+t(2)+'<select id="brand"><option value="">'+t(2)+'</option>'+brands.map(b=>'<option>'+b+'</option>').join('')+'</select></label><label>'+t(3)+'<select id="category"><option value="">'+t(3)+'</option>'+Object.keys(categories).map(c=>'<option value="'+c+'">'+cat(c)+'</option>').join('')+'</select></label></div></section>'+finder+'<section><h2>'+t(4)+'</h2><div class="chips">'+brandLinks+'</div><h2>'+t(5)+'</h2><div class="chips">'+catLinks+'</div></section>'+safety+'<p id="empty" hidden role="status">'+t(27)+'</p>'+cards(listing)+'<script src="/assets/search.js" defer></script>');
for(const b of brands)await page(brandPath(b),b+' · '+t(4)+' | FixFaultCodes','<h1>'+b+'</h1>'+link('/',t(28))+safety+hub(listing.filter(r=>r.brand===b)),{index:published.some(r=>r.brand===b)});
for(const c of Object.keys(categories))await page(catPath(c),cat(c)+' | FixFaultCodes','<h1>'+cat(c)+'</h1>'+link('/',t(28))+safety+hub(listing.filter(r=>r.category===c)),{index:published.some(r=>r.category===c)});
for(const r of records){
 const title=r.brand+' '+r.code+' — '+cat(r.category)+' | FixFaultCodes';
 if(r.status!=='reference-listed'){await page(codePath(r),title,'<h1>'+esc(r.brand+' '+r.code)+'</h1><p>'+t(35)+'</p>'+safety+'<p><a href="'+esc(r.source)+'">'+t(26)+'</a></p>'+link(brandPath(r.brand),r.brand),{index:false});continue;}
 const meaning=issues[r.issue][i],scope=r.scope?.[i]||t(9),specific=checks[r.issue],ed=editorialFor(r,i,meaning,cat(r.category)),check=specific?.[0][i]||ed.observation,causes=specific?.[1][i]||ed.cause,parts=specific?.[2][i]||ed.parts;
 const faq=[[t(21),meaning+'. '+scope+' '+t(9)],[t(22),t(10)+'. '+t(19)],[t(23),check+' '+ed.observation],ed.partFAQ,[t(25),t(39)]];
 // Five user-facing FAQ questions; last question uses the exact localized confirmation label.
 faq[4][0]=labels[25][i]===t(25)?labels[25][i]:t(25);
 const stats=repairFor(r,i),w=stats.w,quick='<section class="quick-stats"><h2>'+esc(w[0])+'</h2><dl>'+[[w[1],stats.difficulty],[w[2],stats.time],[w[3],stats.cost]].map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><p>'+esc(w[17])+'</p></section>',oem='<h3>'+esc(w[7])+'</h3><p>'+esc(w[8])+'</p><h3>'+esc(w[9])+'</h3><p>'+esc(w[10])+'</p>';const body='<p class="crumb">'+link('/',t(28))+' · '+link(brandPath(r.brand),r.brand)+' · '+link(catPath(r.category),cat(r.category))+'</p><h1>'+esc(r.brand+' '+r.code)+' — '+esc(cat(r.category))+'</h1><p class="severity">'+t(10)+'</p><h2>'+t(8)+'</h2><p>'+esc(meaning)+'. '+t(9)+'</p><p class="scope">'+esc(scope)+'</p>'+safety+quick+'<section><h2>'+t(11)+'</h2><p>'+esc(causes)+'</p><p>'+t(12)+'</p><h2>'+esc(ed.heading)+'</h2><p>'+esc(ed.observation)+'</p><h2>'+t(13)+'</h2><ol><li>'+t(14)+'</li><li>'+esc(check)+'</li><li>'+t(15)+'</li></ol><h2>'+t(16)+'</h2><p>'+esc(parts)+'</p><p>'+t(17)+'</p><h3>'+esc(ed.partHeading)+'</h3><ol class="part-checklist">'+ed.partSteps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p>'+esc(ed.verify)+'</p>'+oem+'<div data-affiliate-slot hidden></div><h2>'+t(18)+'</h2><p>'+t(19)+'</p><h2>'+t(20)+'</h2>'+faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'<h2>'+t(26)+'</h2><p><a href="'+esc(r.source)+'" rel="noopener noreferrer">'+esc(r.brand)+'</a> · <time datetime="2026-12-10">2026-12-10</time></p></section>';
 const related='<section class="related-codes"><h2>'+esc(relatedHeading[i])+'</h2><p>'+esc(relatedNote[i])+'</p><ul>'+relatedFor(r,published).map(x=>'<li>'+link(codePath(x),x.brand+' '+x.code)+' — '+esc(issues[x.issue][i])+'</li>').join('')+'</ul></section>'; const reset=resetFor(r,i),resetHtml='<section class="safe-reset" data-reset-external="'+(reset.external?'1':'0')+'"><h2>'+esc(reset.title)+'</h2><ol>'+reset.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p><a href="'+esc(r.source)+'" rel="noopener noreferrer">'+esc(t(26))+'</a></p></section>'; await page(codePath(r),title,body+resetHtml+related,{faq,description:ed.meta});
}
for(let j=0;j<legalRoutes.length;j++)await page('/'+legalRoutes[j]+'/',t(29+j)+' | FixFaultCodes','<h1>'+t(29+j)+'</h1><p>'+legal[j][i]+'</p><p>BICHARA SERVICES LLC · <a href="mailto:support@fixfaultcodes.com">support@fixfaultcodes.com</a></p>'+ (j===4?safety:''));
}
await writeFile(new URL('sitemap.xml',out),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+all.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>');
await writeFile(new URL('robots.txt',out),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile(new URL('404.html',out),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Not found | FixFaultCodes</title></head><body><h1>Page not found</h1><a href="/">Home</a></body></html>');
console.log(records.length+' total records, '+published.length+' reference-listed; '+all.length+' sitemap URLs');

await writeFile(new URL('publication.json',out),JSON.stringify(all.map(x=>new URL(x).pathname)));
await mkdir(new URL('../generated/',import.meta.url),{recursive:true});await writeFile(new URL('../generated/publication.mjs',import.meta.url),'export const publication='+JSON.stringify(all.map(x=>new URL(x).pathname))+';\n');
