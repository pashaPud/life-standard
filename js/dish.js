/* Карточка блюда: dish.html#line=1800&day=1&meal=0[&from=1&n=2&skip=4] */
(function () {
  var LS = window.LS, esc = LS.esc;
  var q = new URLSearchParams(location.hash.slice(1) || location.search.slice(1));
  var total = LS.MENU.length;
  var line = LS.line(q.get('line'));
  var di = clamp(parseInt(q.get('day'), 10) - 1, total);
  var mi = clamp(parseInt(q.get('meal'), 10), LS.MEALS.length);
  var from = q.get('from'), n = q.get('n'), skip = null; // Life Flex отключён
  var x = LS.dish(line, di, mi), meal = LS.MEALS[mi];
  var per100 = false;

  function clamp(v, len) { return isNaN(v) || v < 0 || v >= len ? 0 : v; }

  document.title = x.n + ' — Life Standard';

  var back = from ? 'set.html#line=' + line + '&day=' + from + (n ? '&n=' + n : '') + (skip ? '&skip=' + skip : '') : 'index.html#menu';
  var tail = from ? '&from=' + from + (n ? '&n=' + n : '') + (skip ? '&skip=' + skip : '') : '';

  var src = LS.photo(x);
  var hero = '<div class="photo dish-hero' + (src ? '' : ' photo--empty') + '">' +
    (src ? '<img src="' + src + '.webp" alt="' + esc(x.n) + '" onerror="this.onerror=null;this.src=\'' + src + '.jpg\'">'
         : '<img src="assets/logo/ls-mark-alpha.png" alt="" style="width:150px;height:auto">') +
    '<a class="icon-btn" href="' + back + '" aria-label="Назад">' + ico('chevron-left', '', 2) + '</a>' +
    '<div class="chips"><span class="chip chip--lg">' + meal.name + '</span>' +
      '<span class="chip chip--lg">' + LS.LINES[line].name + ' ' + line + '</span>' +
      (src ? '<span class="chip chip--lg chip--muted">фото для примера</span>' : '') +
    '</div></div>';

  var allergens = x.a.length
    ? '<section class="allergens" aria-label="Аллергены">' +
        '<div class="allergens-title">' + ico('warn', '', 2) + 'Содержит аллергены</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' + x.a.map(function (a) { return '<span class="chip chip--lg">' + esc(LS.cap(a)) + '</span>'; }).join('') + '</div></section>'
    : '<section class="allergens ok" aria-label="Аллергены">' +
        '<div class="allergens-title">' + ico('check-circle', '', 2) + 'Без основных аллергенов</div></section>';

  var hasAl = x.i.some(function (i) { return i[2]; });
  var ingredients = '<section><h2>Состав</h2><div class="list">' + x.i.map(function (i) {
    return '<div class="list-row' + (i[2] ? ' al' : '') + '"><div><div class="nm">' + esc(i[0]) + '</div></div><div class="gr num">' + esc(i[1]) + '</div></div>';
  }).join('') + '</div>' + (hasAl ? '<div class="legend"><i></i>Выделены ингредиенты-аллергены</div>' : '') + '</section>';

  var storage = '<section><h2>Хранение и подача</h2><div class="list">' +
    '<div class="info-row">' + ico('clock', '', 1.8) + '<div><b>Срок хранения 48 часов</b><span>С момента приготовления. Точная дата на контейнере</span></div></div>' +
    '<div class="info-row">' + ico('thermo', '', 1.8) + '<div><b>Хранить при +2…+6 °C</b><span>В закрытом контейнере, не замораживать</span></div></div>' +
    (x.cold
      ? '<div class="info-row">' + ico('snow', '', 1.8) + '<div><b>Подавать охлаждённым</b><span>Разогрев не требуется</span></div></div>'
      : '<div class="info-row">' + ico('microwave', '', 1.8) + '<div><b>Разогреть 2 минуты при 800 Вт</b><span>Снимите плёнку, приоткройте крышку контейнера</span></div></div>') +
    '</div></section>';

  // следующее блюдо дня (с учётом Life Flex)
  var ni = mi + 1, nd = di;
  if (skip !== null && +skip === ni) ni++;
  if (ni >= LS.MEALS.length) { ni = skip !== null && +skip === 0 ? 1 : 0; nd = (di + 1) % total; }
  var nx = LS.dish(line, nd, ni), nsrc = LS.photo(nx);
  var next = '<section><h2>Дальше по плану</h2><a class="next-dish" data-vt href="dish.html?n=' + di + ni + '#line=' + line + '&day=' + (nd + 1) + '&meal=' + ni + tail + '">' +
    '<div class="photo' + (nsrc ? '' : ' photo--empty') + '">' + (nsrc ? '<img src="' + nsrc + '.jpg" alt="" loading="lazy">' : '<img src="assets/logo/ls-mark-alpha.png" alt="">') + '</div>' +
    '<div><small>' + (nd !== di ? 'Завтра · ' : '') + LS.MEALS[ni].name + '</small><b>' + esc(nx.n) + '</b></div>' +
    '<span class="go">' + ico('chevron-right', '', 2.4) + '</span></a></section>';

  document.getElementById('app').innerHTML = hero +
    '<div class="dish">' +
      '<div><h1>' + esc(x.n) + '</h1><p class="dish-sub">День ' + (di + 1) + ' меню · порция ≈' + x.g + ' г</p></div>' +
      '<section aria-label="КБЖУ"><div class="sec-head"><h2>КБЖУ</h2>' +
        '<div class="seg" role="group" aria-label="Расчёт"><span class="seg-ind" aria-hidden="true"></span><button type="button" data-v="0" aria-pressed="true">Порция</button><button type="button" data-v="1" aria-pressed="false">100 г</button></div></div>' +
        '<div class="kbju" id="kbju">' +
          '<div><b class="num" id="kK">0</b><span>ккал</span></div>' +
          '<div><b class="num" id="kP">0</b><span>белки, г</span></div>' +
          '<div><b class="num" id="kF">0</b><span>жиры, г</span></div>' +
          '<div><b class="num" id="kC">0</b><span>углев., г</span></div></div></section>' +
      allergens + ingredients + storage + next +
    '</div>';

  [].forEach.call(document.querySelectorAll('.dish > *, .list-row'), function (el, i) { el.style.setProperty('--i', i); });

  function renderKbju() {
    var k = per100 && x.g ? 100 / x.g : 1, dec = per100 ? 1 : 0;
    tween(document.getElementById('kK'), Math.round(x.k * k));
    tween(document.getElementById('kP'), x.p * k, { decimals: dec });
    tween(document.getElementById('kF'), x.f * k, { decimals: dec });
    tween(document.getElementById('kC'), x.c * k, { decimals: dec });
  }
  document.querySelector('.seg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    per100 = b.dataset.v === '1';
    this.classList.toggle('alt', per100);
    this.querySelectorAll('button').forEach(function (btn) { btn.setAttribute('aria-pressed', btn === b); });
    renderKbju();
  });
  renderKbju();
  window.addEventListener('hashchange', function () { location.reload(); });
})();
