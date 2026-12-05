/* «Мой набор» по QR: set.html#line=1800&day=1[&n=2][&skip=4]
   line — программа, day — первый день меню (1–24), n — дней в наборе, skip — исключённый приём (Life Flex). */
(function () {
  var LS = window.LS, esc = LS.esc;
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.hash.slice(1) || location.search.slice(1));
  var total = LS.MENU.length;

  var line = LS.line(q.get('line'));
  var start = clamp(parseInt(q.get('day'), 10) - 1, total);
  var n = Math.min(Math.max(parseInt(q.get('n'), 10) || 2, 1), 6);
  var skip = parseInt(q.get('skip'), 10); if (!(skip >= 0 && skip < LS.MEALS.length)) skip = -1;
  var days = []; for (var k = 0; k < n; k++) days.push((start + k) % total);
  var cur = 0;
  var open = { 0: true, 1: true };

  function clamp(v, len) { return isNaN(v) || v < 0 || v >= len ? 0 : v; }
  function link(i, meal) { return 'dish.html#line=' + line + '&day=' + (days[i] + 1) + '&meal=' + meal + '&from=' + (start + 1) + '&n=' + n + (skip >= 0 ? '&skip=' + skip : ''); }

  $('helpBtn').innerHTML = ico('help', 'icon', 1.8);
  $('setMeta').textContent = LS.LINES[line].name + ' ' + line + (skip >= 0 ? ' · Life Flex' : '') + ' · рацион на ' + n + ' дн.';

  function photoHtml(d, cls, chips, mealName) {
    var src = LS.photo(d);
    var img = src
      ? '<img src="' + src + '.webp" alt="' + esc(d.n) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + src + '.jpg\'">'
      : '<img src="assets/logo/ls-mark-alpha.png" alt=""><span>' + mealName + '</span>';
    return '<div class="photo ' + cls + (src ? '' : ' photo--empty') + '">' + img + (chips || '') + '</div>';
  }

  var tabsBox = $('tabs');
  tabsBox.style.setProperty('--n', n);
  tabsBox.innerHTML = '<span class="tab-ind" aria-hidden="true"></span>' + days.map(function (d, i) {
    return '<button class="tab" role="tab" type="button" data-i="' + i + '"><span>день</span><span class="num">' + (i + 1) + '</span></button>';
  }).join('');
  var tabs = [].slice.call(tabsBox.querySelectorAll('.tab'));

  function syncTabs() {
    tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === cur); t.tabIndex = i === cur ? 0 : -1; });
    tabsBox.style.setProperty('--i', cur);
  }

  function render(dir) {
    var day = days[cur], list = LS.MENU[day][line];
    var title = $('dayTitle');
    title.textContent = 'День ' + (cur + 1) + ' из ' + n;
    title.classList.remove('swap'); void title.offsetWidth; title.classList.add('swap');
    document.title = 'День ' + (cur + 1) + ' — Мой набор · Life Standard';

    var t = LS.dayTotal(line, day, skip), seen = {}, all = [];
    list.forEach(function (x, i) {
      if (i === skip) return;
      x.a.forEach(function (a) { if (!seen[a]) { seen[a] = 1; all.push(a); } });
    });
    tween($('kcal'), t.k); tween($('p'), t.p); tween($('f'), t.f); tween($('c'), t.c);
    $('dayAllergens').innerHTML = ico('warn', '', 2) + '<span><b>Аллергены дня:</b> ' + (all.length ? esc(all.join(', ')) : 'нет') + '</span>';

    var box = $('meals');
    box.dataset.dir = dir || 'none';
    var html = [];
    list.forEach(function (x, i) {
      if (i === skip) return;
      var m = LS.MEALS[i], isOpen = !!open[i];
      var chips = '<div class="chips">' + (x.cold ? '<span class="chip">' + ico('snow', '', 2) + 'Подавать холодным</span>' : '<span class="chip">' + ico('microwave', '', 2) + 'Разогреть</span>') + '</div>';
      var tags = x.a.length
        ? x.a.map(function (a) { return '<span class="chip chip--warn">' + ico('excl', '', 2.6) + esc(LS.cap(a)) + '</span>'; }).join('')
        : '<span class="chip chip--ok">Без основных аллергенов</span>';
      html.push('<article class="card meal" style="--i:' + html.length + '">' +
        '<button type="button" class="meal-toggle" data-i="' + i + '" aria-expanded="' + isOpen + '" aria-controls="meal-' + i + '">' +
          '<span class="meal-title"><b>' + m.name + '</b><span>' + esc(x.n) + '</span></span>' +
          '<span class="meal-kcal num">' + x.k + ' ккал</span>' +
          '<span class="chev">' + ico('chevron-down', '', 2.2) + '</span>' +
        '</button>' +
        '<div class="collapse' + (isOpen ? ' open' : '') + '" id="meal-' + i + '"' + (isOpen ? '' : ' inert') + '><div class="collapse-in">' +
        '<a class="meal-body" data-vt href="' + link(cur, i) + '">' +
          photoHtml(x, 'meal-photo', chips, m.name) +
          '<div class="meal-info"><div><h3>' + esc(x.n) + '</h3>' +
            '<p class="num">≈' + x.g + ' г · Б ' + x.p + ' · Ж ' + x.f + ' · У ' + x.c + '</p></div>' +
            '<span class="go" aria-hidden="true">' + ico('chevron-right', '', 2.4) + '</span></div>' +
          '<div class="meal-tags">' + tags + '</div>' +
        '</a></div></div></article>');
    });
    box.innerHTML = html.join('');
  }

  function pick(i) {
    if (i === cur) return;
    var dir = i > cur ? 'next' : 'prev';
    cur = i;
    syncTabs(); render(dir);
  }

  tabsBox.addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (b) pick(+b.dataset.i); });
  tabsBox.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    pick((cur + (e.key === 'ArrowRight' ? 1 : n - 1)) % n);
    tabs[cur].focus();
  });
  $('meals').addEventListener('click', function (e) {
    var b = e.target.closest('.meal-toggle'); if (!b) return;
    var i = +b.dataset.i, nowOpen = !open[i], box = $('meal-' + i);
    open[i] = nowOpen;
    b.setAttribute('aria-expanded', nowOpen);
    box.classList.toggle('open', nowOpen);
    box.inert = !nowOpen;
  });

  syncTabs(); render();
})();
