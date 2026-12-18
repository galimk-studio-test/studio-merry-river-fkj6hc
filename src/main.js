const root = document.documentElement;
const scheme = matchMedia('(prefers-color-scheme: dark)');
/** Align native rendering with the active platform or system theme. @returns {void} */
function syncTheme() {
  const mode = root.dataset.theme;
  root.style.colorScheme = mode === 'light' || mode === 'dark' ? mode : scheme.matches ? 'dark' : 'light';
}
syncTheme();
scheme.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
