/*
 * Colour theme (automatic / light / dark).
 *
 * By default the page follows the system setting (prefers-color-scheme).
 * The theme button cycles automatic -> light -> dark. A light or dark choice
 * is saved and set as <html data-theme>, which style.css puts above the
 * system setting; choosing automatic again forgets it. This script runs in
 * <head>, before the page is drawn, so the page never flashes the wrong
 * colours. It also keeps the browser bar colour (meta theme-color) and the
 * button's label in step. Without JavaScript the page follows the system.
 */
(function () {
  'use strict';

  var KEY = 'duka.theme';
  var ORDER = ['auto', 'light', 'dark'];
  var BAR = { light: '#fafaf7', dark: '#0e1015' };
  var LABELS = {
    en: { auto: 'Theme: automatic', light: 'Theme: light', dark: 'Theme: dark' },
    tr: { auto: 'Tema: otomatik', light: 'Tema: açık', dark: 'Tema: koyu' }
  };
  var root = document.documentElement;

  function isChoice(v) { return v === 'light' || v === 'dark'; }

  function savedMode() {
    try {
      var v = localStorage.getItem(KEY);
      return isChoice(v) ? v : 'auto';
    } catch (e) { return 'auto'; }
  }

  function saveMode(mode) {
    try {
      if (isChoice(mode)) localStorage.setItem(KEY, mode);
      else localStorage.removeItem(KEY);
    } catch (e) { /* storage blocked */ }
  }

  function currentMode() {
    var v = root.getAttribute('data-theme');
    return isChoice(v) ? v : 'auto';
  }

  // The pages carry one theme-color per system scheme. With a fixed choice
  // both get the chosen colour; on automatic they get their own back.
  function syncBar(mode) {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      var m = metas[i];
      if (!m.hasAttribute('data-auto')) m.setAttribute('data-auto', m.getAttribute('content'));
      m.setAttribute('content', isChoice(mode) ? BAR[mode] : m.getAttribute('data-auto'));
    }
  }

  function syncButtons() {
    var mode = currentMode();
    var labels = LABELS[root.lang] || LABELS.en;
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', labels[mode]);
      buttons[i].setAttribute('title', labels[mode]);
    }
  }

  function setMode(mode) {
    if (isChoice(mode)) root.setAttribute('data-theme', mode);
    else root.removeAttribute('data-theme');
    syncBar(mode);
    if (document.readyState !== 'loading') syncButtons();
  }

  setMode(savedMode());

  document.addEventListener('DOMContentLoaded', function () {
    syncButtons();
    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-theme-toggle]');
      if (!el) return;
      var next = ORDER[(ORDER.indexOf(currentMode()) + 1) % ORDER.length];
      setMode(next);
      saveMode(next);
    });
    // lang.js changes <html lang>; follow it so the label stays translated.
    if (window.MutationObserver) {
      new MutationObserver(syncButtons).observe(root, { attributes: true, attributeFilter: ['lang'] });
    }
  });

  // A choice made in another tab applies here too.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) setMode(savedMode());
  });
})();
