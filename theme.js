/* Light/dark theme. Loaded in <head> so the theme applies before first paint.
   Starts dark; a visitor's choice from the button is saved and wins. */
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var BAND = { light: '#D6E0F5', dark: '#26315A' }; // --band in each theme, for the phone browser bar
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function current() { return root.getAttribute('data-theme') || (media.matches ? 'dark' : 'light'); }
  function paintBar() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', BAND[current()]);
  }
  // Dark by default for every visitor; light only after they pick it with the button
  root.setAttribute('data-theme', saved() === 'light' ? 'light' : 'dark');
  paintBar();
  if (media.addEventListener) media.addEventListener('change', paintBar);

  var sun = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var moon = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
  // Both pages build their menu in JS and call this for the button markup
  window.themeButton = function () {
    return '<button class="theme-btn" type="button" data-theme-toggle aria-label="Switch between light and dark mode">' + sun + moon + '</button>';
  };
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-theme-toggle]')) return;
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (err) {}
    paintBar();
  });
})();
