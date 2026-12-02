/*
 * Games page: links marked data-play open the game in a frame that covers the
 * page and ask the browser for full screen. Leaving full screen (Esc) keeps the
 * game open, with Full screen / Close buttons above it; Close removes the frame,
 * which also stops the game's music. Without JavaScript, or with Ctrl/Cmd/Shift
 * or middle click, the links simply open the game page.
 */
(function () {
  'use strict';

  var overlay = document.getElementById('game-overlay');
  if (!overlay) return;
  var root = document.documentElement;
  var frame = null;
  var opener = null;

  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterFullscreen() {
    var req = overlay.requestFullscreen || overlay.webkitRequestFullscreen;
    if (!req) return; // e.g. iPhone Safari: the frame still covers the screen
    try {
      var p = req.call(overlay, { navigationUI: 'hide' });
      if (p && p.then) p.then(lockEscape, function () { /* refused: stay in the page */ });
    } catch (e) { /* refused */ }
  }

  // The game pauses on Esc. Where the browser allows it, a short Esc press goes
  // to the game and holding Esc leaves full screen.
  function lockEscape() {
    if (navigator.keyboard && navigator.keyboard.lock) {
      navigator.keyboard.lock(['Escape']).catch(function () {});
    }
  }

  function open(src, title, from) {
    opener = from;
    frame = document.createElement('iframe');
    frame.src = src;
    frame.title = title || '';
    frame.allow = 'fullscreen; autoplay';
    overlay.appendChild(frame);
    overlay.hidden = false;
    root.classList.add('game-open');
    enterFullscreen();
    frame.focus();
    frame.addEventListener('load', function () { frame && frame.focus(); });
  }

  function close() {
    if (isFullscreen()) {
      var exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) { try { exit.call(document); } catch (e) { /* ignore */ } }
    }
    if (frame) { frame.remove(); frame = null; }
    overlay.hidden = true;
    root.classList.remove('game-open');
    if (opener) opener.focus();
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('[data-play]');
    if (link) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(link.getAttribute('data-play'), link.getAttribute('data-play-title'), link);
      return;
    }
    if (e.target.closest && e.target.closest('[data-game-close]')) close();
    else if (e.target.closest && e.target.closest('[data-game-fullscreen]')) {
      enterFullscreen();
      if (frame) frame.focus();
    }
  });

  function onFullscreenChange() {
    overlay.classList.toggle('is-fullscreen', isFullscreen());
    if (!isFullscreen() && navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock();
    if (frame) frame.focus();
  }
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);
})();
