(() => {
  const brand = document.querySelector('#finder-brand'),
    type = document.querySelector('#finder-category'),
    query = document.querySelector('#search');
  const table = document.querySelector('#results'),
    count = document.querySelector('#count');
  const norm = (value) =>
    value
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[\p{M}\s:.-]/gu, '');
  const prepare = data => data.map((r) => ({
    ...r,
    terms: norm([r.label, r.meaning, r.category, r.group, r.symptom, r.sector, r.sectorLabel, r.brand].join(' ')),
  }));
  let rows=prepare(window.faultIndex||[]);
  function add(parent, tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }
  function render() {
    const q = norm(query.value);
    const scope = rows.filter(
      (r) =>
        (!brand.value || brand.value === r.brand) &&
        (!type.value || type.value === r.category),
    );
    const exact = scope.filter((r) =>
      [r.code, r.brand + r.code].some((v) => norm(v) === q),
    );
    const parts = query.value.trim().split(/\s+/).map(norm);
    const matches = exact.length
      ? exact
      : scope.filter(
          (r) =>
            parts.every((part) => r.terms.includes(part)) ||
            norm(r.brand + r.code).includes(q),
        );
    const list = table.tBodies[0];
    list.replaceChildren();
    for (const r of matches.slice(0, 8)) {
      const tr = add(list, 'tr'),
        cell = add(tr, 'th'),
        a = add(cell, 'a');
      cell.scope = 'row';
      a.href = r.href;
      add(a, 'bdi', r.code).dir = 'ltr';
      add(a, 'span', r.identity);
      add(tr, 'td', r.meaning);
    }
    count.replaceChildren();
    for (const part of count.dataset.format.split(/([#%])/)) {
      if (part === '#' || part === '%')
        add(
          count,
          'bdi',
          String(part === '#' ? list.rows.length : matches.length),
        ).dir = 'ltr';
      else count.append(part);
    }
    table.hidden = !matches.length;
    document.querySelector('#empty').hidden = !!matches.length;
  }
  for (const input of [brand, type, query])
    input.addEventListener('input', render);
  render();
  fetch('/search-index.json',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('index');return r.json();}).then(data=>{if(!Array.isArray(data))throw Error('index');rows=prepare(data.filter(r=>r.lang===document.documentElement.lang));render();}).catch(()=>{/* retain embedded localized fallback */});
})();
