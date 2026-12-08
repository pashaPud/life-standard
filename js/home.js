(function () {
  var LS = window.LS, esc = LS.esc;
  var $ = function (id) { return document.getElementById(id); };

  // иконки по data-ico
  document.querySelectorAll('[data-ico]').forEach(function (el) {
    el.outerHTML = el.classList.contains('ring')
      ? '<div class="ring">' + ico(el.dataset.ico) + '</div>'
      : ico(el.dataset.ico, 'icon', el.closest('.plan') ? 2 : 1.5);
  });

  // ===== Программы: цены и средние БЖУ =====
  document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = LS.rub(LS.PRICING.perDay[el.dataset.price]); });
  document.querySelectorAll('[data-macros]').forEach(function (el) {
    var m = LS.avgMacros(el.dataset.macros);
    el.textContent = 'Б ' + m.p + ' · Ж ' + m.f + ' · У ' + m.c + ' г в день';
  });
  $('flexOff').textContent = '−' + LS.pct(LS.PRICING.flexOff);
  var longest = LS.PRICING.durations[LS.PRICING.durations.length - 1];
  $('longOff').textContent = '−' + LS.pct(LS.PRICING.discount[longest] || 0);

  // общий сегмент-переключатель
  function seg(box, items, value, onPick) {
    box.innerHTML = items.map(function (it) {
      return '<button type="button" data-v="' + it.v + '" aria-pressed="' + (String(it.v) === String(value)) + '">' + it.html + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      onPick(b.dataset.v);
    });
    return function (v) { box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === String(v)); }); };
  }
  var lineItems = LS.LINE_KEYS.map(function (l) { return { v: l, html: LS.LINES[l].name + ' <span class="num">' + l + '</span>' }; });
  var skipItems = [{ v: -1, label: 'Все 5 приёмов', hint: 'полный рацион' }].concat(LS.MEALS.map(function (m, i) {
    return { v: i, label: 'Без: ' + m.name.toLowerCase(), hint: '4 приёма в день' };
  }));

  // свой выпадающий список (вместо системного <select>): кнопка + listbox, клавиатура, закрытие по клику вне
  var ddUid = 0;
  function dropdown(box, items, value, labelId, onPick) {
    var id = 'dd' + (++ddUid), cur = value, act = 0;
    box.innerHTML = '<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="' + labelId + ' ' + id + '-v" aria-controls="' + id + '-l">' +
      '<span id="' + id + '-v"></span>' + ico('chevron-down', 'dd-chev', 2) + '</button>' +
      '<ul class="dd-list" role="listbox" id="' + id + '-l" tabindex="-1" aria-labelledby="' + labelId + '">' + items.map(function (it, i) {
        return '<li role="option" id="' + id + '-' + i + '" data-i="' + i + '"><span><b>' + it.label + '</b><small>' + it.hint + '</small></span>' + ico('check', 'dd-tick', 2.4) + '</li>';
      }).join('') + '</ul>';
    var btn = box.querySelector('.dd-btn'), list = box.querySelector('.dd-list'), opts = [].slice.call(list.children);
    function idx(v) { for (var i = 0; i < items.length; i++) if (items[i].v === v) return i; return 0; }
    function paint() {
      box.querySelector('#' + id + '-v').textContent = items[idx(cur)].label;
      opts.forEach(function (o, i) { o.setAttribute('aria-selected', i === idx(cur)); o.classList.toggle('act', i === act); });
      list.setAttribute('aria-activedescendant', id + '-' + act);
    }
    function open(o) {
      box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o);
      if (o) { act = idx(cur); paint(); list.focus(); } 
    }
    function choose(i) { cur = items[i].v; open(false); paint(); btn.focus(); onPick(cur); }
    btn.addEventListener('click', function () { open(!box.classList.contains('open')); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
    list.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) choose(+li.dataset.i); });
    list.addEventListener('mousemove', function (e) { var li = e.target.closest('li'); if (li && +li.dataset.i !== act) { act = +li.dataset.i; paint(); } });
    list.addEventListener('keydown', function (e) {
      var n = items.length;
      if (e.key === 'ArrowDown') act = (act + 1) % n;
      else if (e.key === 'ArrowUp') act = (act + n - 1) % n;
      else if (e.key === 'Home') act = 0;
      else if (e.key === 'End') act = n - 1;
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(act); return; }
      else if (e.key === 'Escape' || e.key === 'Tab') { open(false); if (e.key === 'Escape') btn.focus(); return; }
      else return;
      e.preventDefault(); paint();
    });
    document.addEventListener('pointerdown', function (e) { if (!box.contains(e.target)) open(false); });
    paint();
  }

  // ===== Меню =====
  var mstate = { line: '1800', day: 0, skip: -1 };

  function photoHtml(x, mealName) {
    var src = LS.photo(x);
    return src
      ? '<div class="photo"><picture><source srcset="' + src + '.webp" type="image/webp"><img src="' + src + '.jpg" alt="' + esc(x.n) + '" loading="lazy"></picture></div>'
      : '<div class="photo photo--empty"><img src="assets/logo/ls-mark-alpha.png" alt=""><span>' + mealName + '</span></div>';
  }

  $('menuDays').innerHTML = LS.MENU.map(function (d, i) {
    return '<button type="button" role="tab" class="day-chip" data-d="' + i + '" aria-selected="' + (i === 0) + '"><small>день</small><b class="num">' + (i + 1) + '</b></button>';
  }).join('');
  $('menuDays').addEventListener('click', function (e) {
    var b = e.target.closest('.day-chip'); if (!b) return;
    mstate.day = +b.dataset.d;
    $('menuDays').querySelectorAll('.day-chip').forEach(function (x) { x.setAttribute('aria-selected', x === b); });
    renderMenu(true);
  });
  seg($('menuLine'), lineItems, mstate.line, function (v) { mstate.line = v; renderMenu(); });
  dropdown($('menuSkip'), skipItems, -1, 'menuSkipLbl', function (v) { mstate.skip = v; renderMenu(); });

  function renderMenu(anim) {
    var l = mstate.line, d = mstate.day, skip = mstate.skip;
    var t = LS.dayTotal(l, d, skip);
    $('menuTotal').innerHTML =
      '<div><small>День ' + (d + 1) + ' · ' + LS.LINES[l].name + (skip >= 0 ? ' · Life Flex' : '') + '</small><b class="num">' + LS.fmt(t.k) + ' ккал</b></div>' +
      '<div class="macros num"><span><b>' + t.p + '</b> белки, г</span><span><b>' + t.f + '</b> жиры, г</span><span><b>' + t.c + '</b> углеводы, г</span></div>';
    var grid = $('menuGrid');
    grid.classList.toggle('anim', !!anim);
    grid.innerHTML = LS.MENU[d][l].map(function (x, i) {
      var off = i === skip, mealName = LS.MEALS[i].name;
      var al = x.a.length ? '<div class="al">' + ico('excl', '', 2.4) + esc(x.a.map(LS.cap).join(', ')) + '</div>' : '';
      return '<a class="dish-card' + (off ? ' is-off' : '') + '" style="--i:' + i + '" data-vt href="dish.html#line=' + l + '&day=' + (d + 1) + '&meal=' + i + '">' +
        photoHtml(x, mealName) +
        '<div class="body"><span class="meal-of">' + mealName + (off ? ' · исключено' : '') + '</span><h3>' + esc(x.n) + '</h3>' +
        '<div class="kb num"><span><b>' + x.k + '</b> ккал</span><span>Б ' + x.p + '</span><span>Ж ' + x.f + '</span><span>У ' + x.c + '</span></div>' + al + '</div></a>';
    }).join('');
  }
  renderMenu();

  // ===== Калькулятор подписки и форма (пропускаются, пока блок заказа закомментирован в index.html) =====
  if ($('calc')) {
  var cstate = { line: '1800', days: LS.PRICING.durations[0], skip: -1 };
  var setCalcLine = seg($('calcLine'), lineItems, cstate.line, function (v) { cstate.line = v; renderCalc(); });
  seg($('calcDays'), LS.PRICING.durations.map(function (n) {
    var d = LS.PRICING.discount[n];
    return { v: n, html: n + ' дн.' + (d ? ' <span class="off">−' + LS.pct(d) + '</span>' : '') };
  }), cstate.days, function (v) { cstate.days = +v; renderCalc(); });
  dropdown($('calcSkip'), skipItems, -1, 'calcSkipLbl', function (v) { cstate.skip = v; renderCalc(); });

  function renderCalc() {
    var flex = cstate.skip >= 0, pr = LS.price(cstate.line, cstate.days, flex);
    var avg = 0; LS.MENU.forEach(function (d, i) { avg += LS.dayTotal(cstate.line, i, cstate.skip).k; });
    avg = Math.round(avg / LS.MENU.length / 10) * 10;
    var name = LS.LINES[cstate.line].name + ' ' + cstate.line;
    $('calcSum').innerHTML =
      '<div><dt>Программа</dt><dd>' + name + (flex ? ' + Life Flex' : '') + '</dd></div>' +
      '<div><dt>В день</dt><dd class="num">' + (flex ? 4 : 5) + ' приёмов · ≈' + LS.fmt(avg) + ' ккал</dd></div>' +
      '<div><dt>Цена дня</dt><dd class="num">' + LS.rub(pr.perDay) + '</dd></div>' +
      (pr.disc ? '<div class="save"><dt>Скидка ' + cstate.days + ' дней</dt><dd class="num">−' + LS.rub(pr.save) + '</dd></div>' : '') +
      '<div class="total"><dt>Итого за ' + cstate.days + ' дн.</dt><dd class="num">' + (pr.disc ? '<s>' + LS.rub(pr.full) + '</s>' : '') + LS.rub(pr.total) + '</dd></div>';
    $('planField').value = name + (flex ? ', Life Flex: без ' + LS.MEALS[cstate.skip].name.toLowerCase() : '') + ', ' + cstate.days + ' дн., ' + LS.rub(pr.total);
  }
  renderCalc();

  // «Выбрать» в карточке программы → калькулятор
  document.querySelectorAll('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { cstate.line = a.dataset.pick; setCalcLine(cstate.line); renderCalc(); });
  });
  }

  // тень шапки при скролле
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // форма (демо, без отправки)
  var form = $('orderForm');
  if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = form.phone;
    if (phone.value.replace(/\D/g, '').length < 10) { phone.focus(); phone.setCustomValidity('Введите номер телефона'); phone.reportValidity(); return; }
    phone.setCustomValidity('');
    form.classList.add('sent');
    form.querySelector('button[type=submit]').disabled = true;
  });
  form.phone.addEventListener('input', function () { this.setCustomValidity(''); });
  }
})();
