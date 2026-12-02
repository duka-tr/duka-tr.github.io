/*
 * Games page: links marked data-play open the game in a frame that fills the
 * browser window, with a Close button above it. Close (or the browser's Back
 * button) removes the frame, which also stops the game's music. Esc is left to
 * the game, which uses it to pause. Without JavaScript, or with Ctrl/Cmd/Shift
 * or middle click, the links simply open the game page.
 */
(function () {
  'use strict';

  var overlay = document.getElementById('game-overlay');
  if (!overlay) return;
  var root = document.documentElement;
  var frame = null;
  var opener = null;

  function open(src, title, from) {
    opener = from;
    frame = document.createElement('iframe');
    frame.src = src;
    frame.title = title || '';
    frame.allow = 'autoplay';
    overlay.appendChild(frame);
    overlay.hidden = false;
    root.classList.add('game-open');
    history.pushState({ game: src }, '');
    frame.focus();
    frame.addEventListener('load', function () { if (frame) frame.focus(); });
  }

  function close() {
    if (!frame) return;
    frame.remove();
    frame = null;
    overlay.hidden = true;
    root.classList.remove('game-open');
    if (opener) opener.focus();
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var link = e.target.closest('[data-play]');
    if (link) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(link.getAttribute('data-play'), link.getAttribute('data-play-title'), link);
    } else if (e.target.closest('[data-game-close]')) {
      // Going back closes the game through popstate, so Back and Close behave alike.
      if (history.state && history.state.game) history.back();
      else close();
    }
  });

  window.addEventListener('popstate', close);
})();
