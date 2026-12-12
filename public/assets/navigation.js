(() => {
  const toggle = document.querySelector('#globe'),
    menu = document.querySelector('#languages'),
    theme = document.querySelector('#theme');
  const open = (show) => {
    menu.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
  };
  toggle.addEventListener('click', () => open(menu.hidden));
  for (const event of ['click', 'focusin'])
    document.addEventListener(event, (e) => {
      if (!toggle.parentElement.contains(e.target)) open(false);
    });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      open(false);
      toggle.focus();
    }
  });
  function paint(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
  }
  let choice;
  try {
    choice = localStorage.getItem('ffc-theme');
  } catch {}
  paint(
    choice
      ? choice === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches,
  );
  theme.addEventListener('click', () => {
    paint(document.documentElement.dataset.theme !== 'dark');
    try {
      localStorage.setItem('ffc-theme', document.documentElement.dataset.theme);
    } catch {}
  });
})();
