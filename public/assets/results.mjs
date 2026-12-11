const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
export function results({rows,words:w},params){
 const [brand,category,q]=['brand','category','q'].map(k=>params.get(k)||'')
 const terms=norm(q.slice(0,120)).split(/\s+/)
 const exact=terms.find(t=>t&&rows.some(r=>norm(r.code)===t))
 const hits=rows.filter(r=>(!exact||norm(r.code)===exact)&&(!brand||brand===r.brand)&&(!category||category===r.category)&&terms.every(t=>r.key.includes(t)))
 if(q)hits.sort((a,b)=>Number(norm(b.code)===norm(q))-Number(norm(a.code)===norm(q)))
 const num=n=>'<bdi dir="ltr">'+n+'</bdi>'
 const row=r=>'<a class="part" href="'+r.url+'"><span><strong>'+num(r.code)+'</strong><span><bdi>'+r.brand+'</bdi> · '+r.type+'</span></span><span>'+r.meaning+'</span><span aria-hidden="true">→</span></a>'
 return hits.length?'<p>'+w[3]+' '+num(Math.min(8,hits.length))+' '+w[4]+' '+num(hits.length)+'</p>'+hits.slice(0,8).map(row).join(''):'<p>'+w[5]+'</p>'+rows.filter((r,i)=>rows.findIndex(x=>x.brand===r.brand)===i).slice(0,3).map(row).join('')
}
export const searchKey=norm
