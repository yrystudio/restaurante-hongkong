/* Selector de fondo: papel, oscuro o rojo (para enseñar alternativas al cliente). */
(function () {
  var LOGO = { papel: 'assets/logo-papel.svg', oscuro: 'assets/logo-oscuro.svg', rojo: 'assets/logo-blanco.svg' };
  function poner(t) {
    if (!LOGO[t]) t = 'papel';
    document.documentElement.setAttribute('data-tema', t);
    document.querySelectorAll('img[src*="assets/logo-"]').forEach(function (i) { i.src = LOGO[t]; });
    document.querySelectorAll('.temas button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === t)); });
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = { papel: '#F4ECDF', oscuro: '#14100E', rojo: '#9A1A14' }[t];
    try { localStorage.setItem('hk11-tema', t); } catch (e) { }
  }
  var t0 = 'papel'; try { t0 = localStorage.getItem('hk11-tema') || 'papel'; } catch (e) { }
  poner(t0);
  document.querySelector('.temas').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) poner(b.dataset.t); });
})();
