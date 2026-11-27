(function () {
  'use strict';

  const key = 'portfolio-theme';
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const system = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let preference = null;
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (error) {
    // El sitio sigue funcionando si el almacenamiento está bloqueado, también en file://.
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      button.setAttribute('title', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    }
  }
  function systemTheme() { return system && system.matches ? 'dark' : 'light'; }
  applyTheme(preference || systemTheme());

  if (button) button.addEventListener('click', function () {
    preference = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(preference);
    try { window.localStorage.setItem(key, preference); } catch (error) { /* Preferencia solo en memoria. */ }
  });
  if (system) {
    const onSystemChange = function () { if (!preference) applyTheme(systemTheme()); };
    if (system.addEventListener) system.addEventListener('change', onSystemChange);
    else if (system.addListener) system.addListener(onSystemChange);
  }
}());