const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** @returns {void} */
function syncTheme() {
  root.classList.toggle('dark-mode', root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && preference.matches));
}
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
syncTheme();
