export const copy=[
['Gas, electrical or refrigerant work requires a qualified technician. Never open the casing.','Language','Code or symptom','Showing','of','No matches. Try one of these examples.','Sheet','How to use this guide','Choose the appliance and brand. Copy the display exactly, including any leading zeros.','Sources and last review','Change theme','Search','Independent reference · Unaffiliated with manufacturers','Page not found','Home','Last reviewed','Editorial policy'],
['Pour toute intervention sur le gaz, l’électricité ou le circuit frigorifique, faites appel à un professionnel qualifié. N’ouvrez jamais le capot.','Langue','Code ou symptôme','Résultats affichés','sur','Aucun résultat. Essayez l’un de ces exemples.','Planche','Mode d’emploi','Choisissez le type d’appareil et la marque. Recopiez le code affiché en gardant les zéros du début.','Sources et dernière vérification','Changer de thème','Rechercher','Guide indépendant · Sans affiliation aux fabricants','Page introuvable','Accueil','Dernière vérification','Politique éditoriale'],
['لا تفتح غطاء الجهاز. استعِن بفنّي مؤهل لأي عمل يتعلق بالغاز أو الكهرباء أو دائرة التبريد.','اللغة','رمز العطل أو أعراضه','النتائج المعروضة','من أصل','لم نجد نتائج مطابقة. جرّب أحد هذه الأمثلة.','لوحة','طريقة استخدام الدليل','اختر نوع الجهاز والعلامة التجارية، ثم اكتب الرمز كما يظهر على الشاشة، بما في ذلك الأصفار في بدايته.','المصادر وآخر مراجعة','تغيير المظهر','بحث','مرجع مستقل غير تابع للشركات المصنّعة','الصفحة غير موجودة','الرئيسية','آخر مراجعة','السياسة التحريرية'],
['Para intervenir en los sistemas de gas, electricidad o refrigeración, acude a un técnico cualificado. No abras la carcasa.','Idioma','Código o síntoma','Se muestran','de','Sin resultados. Prueba uno de estos ejemplos.','Lámina','Cómo usar la guía','Elige el aparato y la marca. Copia el código tal como aparece, incluidos los ceros iniciales.','Fuentes y última revisión','Cambiar tema','Buscar','Guía independiente · Sin afiliación a fabricantes','Página no encontrada','Inicio','Última revisión','Política editorial']
]
export const drawing=`<svg viewBox="0 0 360 255" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
<path d="M92 24H268V236H92ZM92 65H268M105 35H151V52H105ZM207 35H255V52H207ZM102 236v6h18v-6m118 0v6h18v-6"/>
<circle cx="180" cy="44" r="13"/><path d="M180 32v8"/><circle cx="180" cy="144" r="65"/><circle cx="180" cy="144" r="57"/><circle cx="180" cy="144" r="44"/>
<path d="M140 160q20-16 40 0t40 0M155 130q4-12 17-14M220 216h32v12h-32z"/>
<path stroke-dasharray="5 5" opacity=".6" d="M180 70v150M80 144h200M92 18V5m176 13V5M88 11h184"/>
<path d="M226 44h88M120 120H46M236 222h80"/><g fill="currentColor" stroke="none" font-family="monospace" font-size="16" direction="ltr"><text x="320" y="49">01</text><text x="19" y="126">02</text><text x="320" y="227">03</text></g></svg>`
export function trust(r,i,esc){
 const w=copy[i],ln=s=>s?'<p>'+s+'</p>':''
 const safe=u=>/^(https:\/\/|\/(?!\/))/.test(u||'')
 const content=ln([r.reviewer,r.credentials].filter(Boolean).map(esc).join(' · '))+ln(r.reviewed&&w[15]+' <bdi dir="ltr">'+esc(r.reviewed)+'</bdi>')+(r.sources||[r.source]).filter(safe).map(u=>ln('<a href="'+esc(u)+'">'+esc(u)+'</a>')).join('')+ln(safe(r.policy)&&'<a href="'+esc(r.policy)+'">'+w[16]+'</a>')
 return content?'<section><h2>'+w[9]+'</h2>'+content+'</section>':''
}
