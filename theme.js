/* Apply the saved palette before the page is painted. */
(function () {
  'use strict';
  var root = document.documentElement;
  window.rvdTheme = function (name, save) {
    name = name === 'midnight' ? 'midnight' : 'crimson';
    root.dataset.palette = name;
    root.dataset.theme = 'dark';
    document.getElementById('crimson-css').media = name === 'crimson' ? 'all' : 'not all';
    document.getElementById('midnight-css').media = name === 'midnight' ? 'all' : 'not all';
    if (save) try { localStorage.setItem('rvd-palette-v1', name); } catch (_) {}
  };
  var saved; try { saved = localStorage.getItem('rvd-palette-v1'); } catch (_) {}
  window.rvdTheme(saved, false);
})();
