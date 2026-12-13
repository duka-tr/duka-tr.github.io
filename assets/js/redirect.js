/*
 * Old address of a page that has moved. The page names its new address in
 * <link rel="canonical">; this script goes there at once and keeps the
 * #fragment (for example #turkce in a privacy policy). Without JavaScript the
 * <meta http-equiv="refresh"> in the page does the same, without the fragment.
 */
(function () {
  'use strict';
  var link = document.querySelector('link[rel="canonical"]');
  if (link) location.replace(new URL(link.href).pathname + location.hash);
})();
