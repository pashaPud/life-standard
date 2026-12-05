/* Life Standard — общие анимации: счётчики, 3D-наклон, подсветка, переходы между страницами. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Плавный пересчёт числа: tween(el, 1450) или tween(el, 12.5, { decimals: 1 })
  window.tween = function (el, to, opts) {
    opts = opts || {};
    var dec = opts.decimals || 0;
    var fmt = opts.format || function (v) {
      var s = dec ? (Math.round(v * 10) / 10).toFixed(dec).replace(/,?0+$/, '').replace(/\.$/, '') : String(Math.round(v));
      s = s.replace('.', ',');
      return dec ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };
    var from = parseFloat(String(el.dataset.v != null ? el.dataset.v : 0));
    el.dataset.v = to;
    if (reduce || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now(), dur = opts.duration || 650;
    cancelAnimationFrame(el._raf);
    clearTimeout(el._end);
    // время берём из performance.now(): метка rAF во встроенных рамках бывает с другим началом отсчёта
    (function step() {
      var k = Math.max(0, Math.min(1, (performance.now() - t0) / dur));
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(step);
    })();
    // страховка: если кадры не идут (фоновая вкладка, рамка), всё равно показать итог
    el._end = setTimeout(function () { cancelAnimationFrame(el._raf); el.textContent = fmt(to); }, dur + 120);
  };

  // 3D-наклон и подсветка под курсором: [data-tilt], [data-spot]
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('[data-tilt],[data-spot]');
      if (!el) return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', (x * 100) + '%');
      el.style.setProperty('--my', (y * 100) + '%');
      if (el.hasAttribute('data-tilt')) {
        var max = parseFloat(el.dataset.tilt) || 6;
        el.style.setProperty('--rx', ((.5 - y) * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - .5) * max).toFixed(2) + 'deg');
      }
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var el = e.target.closest && e.target.closest('[data-tilt]');
      if (el && !el.contains(e.relatedTarget)) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }
    }, { passive: true });
  }

  // Общий элемент для перехода между страницами: фото блюда «перелетает» в карточку
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-vt]');
    if (!a) return;
    document.querySelectorAll('[style*="view-transition-name"]').forEach(function (n) { n.style.viewTransitionName = ''; });
    document.querySelectorAll('.dish-hero').forEach(function (n) { n.style.viewTransitionName = 'none'; });
    var ph = a.querySelector('.photo');
    if (ph) ph.style.viewTransitionName = 'dish-photo';
  });
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('a[data-vt] .photo, .dish-hero').forEach(function (n) { n.style.viewTransitionName = ''; });
  });
})();
