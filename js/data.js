/* Life Standard — программы, цены и общие хелперы.
   Меню (блюда, КБЖУ, состав) лежит в menu-data.js и генерируется из Excel.
   ЦЕНЫ — ПРОЕКТ: поменяйте числа в PRICING, сайт пересчитает всё сам. */
window.LS = (function () {
  var MENU = window.LS_MENU || [];

  var LINES = {
    1400: { name: 'Balance Light', desc: 'Умеренная калорийность для индивидуальных задач' },
    1800: { name: 'Balance', desc: 'Сбалансированное питание на каждый день' },
    2200: { name: 'Active', desc: 'Для людей с более высокой потребностью в энергии' }
  };
  var LINE_KEYS = ['1400', '1800', '2200'];

  var MEALS = [
    { name: 'Завтрак' },
    { name: 'Второй завтрак' },
    { name: 'Обед' },
    { name: 'Полдник' },
    { name: 'Ужин' }
  ];

  var PRICING = {
    perDay: { 1400: 1890, 1800: 2190, 2200: 2490 }, // ₽ за день
    durations: [2, 4, 6],                           // дней в подписке (рацион привозим на 2 дня)
    discount: { 6: 0.05 },                          // скидка за длительность: 6 дней → −5 %
    flexOff: 0.15                                   // Life Flex (минус 1 приём пищи) → −15 % к дню
  };

  function line(l) { return LINE_KEYS.indexOf(String(l)) >= 0 ? String(l) : '1800'; }
  function dish(l, day, meal) { return MENU[day][line(l)][meal]; }

  // итог дня с учётом исключённого приёма (skip = -1, если Life Flex выключен)
  function dayTotal(l, day, skip) {
    var t = { k: 0, p: 0, f: 0, c: 0 };
    MENU[day][line(l)].forEach(function (x, i) {
      if (i === skip) return;
      t.k += x.k; t.p += x.p; t.f += x.f; t.c += x.c;
    });
    return t;
  }

  // средние Б/Ж/У программы по всем 24 дням
  function avgMacros(l) {
    var s = { p: 0, f: 0, c: 0 };
    MENU.forEach(function (d, i) { var t = dayTotal(l, i, -1); s.p += t.p; s.f += t.f; s.c += t.c; });
    var n = MENU.length || 1;
    return { p: Math.round(s.p / n), f: Math.round(s.f / n), c: Math.round(s.c / n) };
  }

  function price(l, days, flex) {
    var perDay = PRICING.perDay[line(l)] * (flex ? 1 - PRICING.flexOff : 1);
    perDay = Math.round(perDay / 10) * 10;
    var full = perDay * days;
    var disc = PRICING.discount[days] || 0;
    var total = Math.round(full * (1 - disc) / 10) * 10;
    return { perDay: perDay, full: full, disc: disc, total: total, save: full - total };
  }

  function photo(d) { return d.ph ? 'assets/photos/' + d.ph : null; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function rub(n) { return fmt(n) + ' ₽'; }
  function pct(x) { return Math.round(x * 100) + ' %'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }

  return {
    MENU: MENU, LINES: LINES, LINE_KEYS: LINE_KEYS, MEALS: MEALS, PRICING: PRICING,
    line: line, dish: dish, dayTotal: dayTotal, avgMacros: avgMacros, price: price,
    photo: photo, cap: cap, fmt: fmt, rub: rub, pct: pct, esc: esc
  };
})();
