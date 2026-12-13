const paths = {
 boiler: 'M14 5h36v42H14zM20 12h24v8H20zM24 47v12m16-12v12M32 26v10',
 engine: 'M8 22h10l8-10h20v10h10v25H16V35H8zM32 12V5m-8 0h16',
  washer:
    'M12 4h40v56H12zM12 16h40M17 10h10M42 10h5M32 22a16 16 0 1 0 .01 0M32 26a12 12 0 1 0 .01 0M21 38q6 -4 11 0t11 0',
  dryer:
    'M12 4h40v56H12zM12 16h40M17 10h8M41 10h6M32 21a17 17 0 1 0 .01 0M25 43q-3 -3 0 -6t0 -6M32 43q-3 -3 0 -6t0 -6M39 43q-3 -3 0 -6t0 -6',
  dishwasher:
    'M10 5h44v54H10zM10 16h44M16 10h3m4 0h3m10 0h12M16 37h32M16 51h32M19 37l5 -10m2 10 5 -10m2 10 5 -10m2 10 5 -10M19 51v-8h8v8m7 0v-8h9v8',
  fridge: 'M15 3h34v58H15zM15 24h34M21 14v5m0 11v10',
  oven: 'M7 8h50v48H7zM7 20h50M14 25h36v25H14zM19 31h26M14 42h36M13 14h5m6 0h5m6 0h5m6 0h5',
  ac: 'M3 15h58v25H3zM8 40v-9h48v9M8 36h48M45 22h10M18 45l-4 8m18-8v8m14-8 4 8',
};
const drawing = (k) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const machine = `<svg class="machine" viewBox="0 0 400 224" aria-hidden="true">
<g stroke-width="1" stroke-dasharray="4 5" opacity=".55"><path d="M72 22H332M72 202H332M135 5V220M265 5V220M200 0V224M48 130H355"/></g>
<g stroke-width="1.7"><rect x="135" y="22" width="130" height="180" rx="4"/><path d="M135 62H265M135 189H265M145 34h35v15h-35zM222 34h32v13h-32zM228 54h4m6 0h4m6 0h4M239 168h16v13h-16z"/>
<circle cx="201" cy="42" r="11"/><path d="M201 31v6"/><circle cx="200" cy="126" r="52"/><circle cx="200" cy="126" r="44"/><circle cx="200" cy="126" r="38"/><path d="M164 134q18-13 36 0t36 0M164 141q18-13 36 0t36 0"/></g>
<path d="M155 42H76L53 65H35M240 41H311L330 60H350M239 126H306L336 156H357M118 22V202M111 22h14m-14 180h14M135 214H265M135 209v10m130-10v10"/>
<g fill="currentColor" stroke="none"><circle cx="155" cy="42" r="3"/><circle cx="240" cy="41" r="3"/><circle cx="239" cy="126" r="3"/></g>
${[
  [22, 65],
  [363, 60],
  [370, 156],
]
  .map(
    ([x, y], n) =>
      `<circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}" fill="currentColor" stroke="none" text-anchor="middle" direction="ltr">0${n + 1}</text>`,
  )
  .join('')}</svg>`;

export function home({
  examples,
  b,
  t,
  cat,
  brands,
  types,
  link,
  repair,
  esc,
  lang,
}) {
  const sheet = (n, title) =>
    `<div class="dimension"><span>${b.sheet} 0${n}</span><h2>${title}</h2></div>`;
  const options = (list, label) =>
    list
      .map((v) => `<option value="${esc(v)}">${esc(label(v))}</option>`)
      .join('');
  return `<section class="hero"><div><strong>${b.reference}</strong><h1>${t(0)}</h1><p>${t(9)}</p></div>${machine}</section>
 ${sheet(1, b.lookup)}
 <div class="lookup-box"><div class="filters">
 <label>${b.brand}<select id="finder-brand"><option value="">${t(2)}</option>${options(brands, (v) => v)}</select></label>
 <label>${b.type}<select id="finder-category"><option value="">${t(3)}</option>${options(types, cat)}</select></label>
 <label>${b.search}<input id="search" type="search" placeholder="${b.example}"></label></div>
 <div aria-live="polite"><p id="count" data-format="${b.showing}"></p>
 <table id="results"><thead><tr><th>${b.code}</th><th>${t(8)}</th></tr></thead><tbody></tbody></table>
 <div id="empty" hidden><p>${t(27)}</p><div class="chips">${examples}</div></div></div></div>
 <script defer src="/assets/index-${lang}.js"></script><script defer src="/assets/finder.js"></script>
 ${sheet(2, t(5))}<div class="drawings">${types.map((k) => `<a href="${lang === 'en' ? '' : '/' + lang}/appliances/${k}/">${drawing(k)}${cat(k)}</a>`).join('')}</div>
 ${sheet(3, t(4))}<div class="brands">${brands.map((v) => link('/brands/' + v.toLowerCase() + '/', v)).join('')}</div>
 ${sheet(4, b.notes)}<div class="notes"><p>${b.how}</p><div><h3>${link('/repair-vs-replace/', repair)}</h3>${b.decide}</div></div>`;
}

export function header(b, nav, root) {
  return `<div class="warning"><div class="wrap">${b.warning}</div></div>
 <header><nav class="wrap"><a class="brand" dir="ltr" href="${root}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M1 1h30v30H1zM7 8h18M7 15h11M7 22h6M22 19v8m-4-4h8"/></svg>FixFaultCodes<span>.com</span></a>
 <div class="switch"><button id="globe" aria-expanded="false" aria-controls="languages" aria-label="${b.language}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg></button>
 <div id="languages" hidden>${nav}</div></div>
 <button id="theme" aria-label="${b.theme}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18z"/></svg></button></nav></header>
 <script src="/assets/navigation.js" defer></script>`;
}

// Only process escaped visible text. Attributes, scripts, SVG and native options stay intact.
export function isolate(markup, code) {
  const pattern = code ? code.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '|' : '';
  const tokens = new RegExp(
    '(?<![A-Za-z0-9])(?:' +
      pattern +
      '[A-Za-z]*\\d[0-9A-Za-z:.-]*)(?![A-Za-z0-9])',
    'g',
  );
  return markup
    .split(
      /(<(?:svg|option|bdi|script)\b[^>]*>[\s\S]*?<\/(?:svg|option|bdi|script)>|<[^>]+>)/g,
    )
    .map((part, n) =>
      n % 2 ? part : part.replace(tokens, '<bdi dir="ltr">$&</bdi>'),
    )
    .join('');
}
