// Language switch: both languages are in the page; this toggles which one shows.
(function () {
  var root = document.documentElement;
  var button = document.getElementById('lang-toggle');

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    button.textContent = lang === 'en' ? 'PL' : 'EN';
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* storage unavailable */ }
  var browserPl = (navigator.language || '').toLowerCase().indexOf('pl') === 0;
  apply(saved || (browserPl ? 'pl' : 'en'));

  button.addEventListener('click', function () {
    apply(root.getAttribute('data-lang') === 'en' ? 'pl' : 'en');
  });
})();
