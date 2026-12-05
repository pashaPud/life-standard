/* Life Standard — SVG-спрайт иконок (линейный стиль бренда, stroke 1.5, currentColor).
   Вставляется в страницу, чтобы <use href="#i-…"> работал и при открытии через file://. */
(function () {
  var I = {
 "leaf": "<path d=\"M12 20c-4.5-1-7-4.5-7-9 4 0 7 2.5 7 9z\"/><path d=\"M12 20c0-6 3-10 8-11 0 6-3.5 10-8 11z\"/><path d=\"M12 20c1.5-3.5 3.5-6.5 6-9\"/><path d=\"M12 20 7.5 13.5\"/>",
 "dumbbell": "<path d=\"M7 12h10\"/><rect x=\"4.5\" y=\"7.5\" width=\"2.5\" height=\"9\" rx=\".6\"/><rect x=\"17\" y=\"7.5\" width=\"2.5\" height=\"9\" rx=\".6\"/><path d=\"M4.5 10H3v4h1.5M19.5 10H21v4h-1.5\"/>",
 "lotus": "<path d=\"M12 19c-2-2-2.5-6 0-10 2.5 4 2 8 0 10z\"/><path d=\"M12 19c-3.5 0-6-3-6.5-7 3 .3 5 2 6.5 4\"/><path d=\"M12 19c3.5 0 6-3 6.5-7-3 .3-5 2-6.5 4\"/><path d=\"M12 19c-4 .5-7.5-1-9-4 2.5-.7 4.5-.3 6 .6\"/><path d=\"M12 19c4 .5 7.5-1 9-4-2.5-.7-4.5-.3-6 .6\"/>",
 "infinity": "<path d=\"M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4z\"/>",
 "heart": "<path d=\"M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z\"/>",
 "human": "<circle cx=\"12\" cy=\"6.5\" r=\"2.5\"/><path d=\"M8 20v-5.5a4 4 0 0 1 8 0V20\"/>",
 "truck": "<path d=\"M2.5 6.5h11v10h-11z\"/><path d=\"M13.5 9.5h4l3 3.5v3.5h-7\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/>",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>",
 "calendar": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 9.5h17M8 3v4M16 3v4\"/><path d=\"m9 14.5 2 2 4-4\"/>",
 "flame": "<path d=\"M12 21c-3.6 0-6-2.5-6-6 0-4 3.5-5.5 4-10 3 1.8 4.5 4.3 4.5 6.8.8-.7 1.3-1.6 1.5-2.8 1.3 1.4 2 3.4 2 6 0 3.5-2.4 6-6 6z\"/>",
 "bowl": "<path d=\"M3 11.5h18a9 9 0 0 1-18 0z\"/><path d=\"M9 20.5h6\"/><path d=\"M8.5 11.5c0-2 1.5-3.5 3.5-3.5M13 11.5c.3-2.5 2-4.5 4.5-5\"/>",
 "container": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M2 8h20M7 5h10l1.5 3h-13z\"/><path d=\"M8.5 13.5h7\"/>",
 "bag": "<path d=\"M5 8h14l-1 12.5H6z\"/><path d=\"M9 10V6.5a3 3 0 0 1 6 0V10\"/>",
 "scale": "<path d=\"M12 4v16M7 20h10M5 7h14\"/><path d=\"M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z\"/>",
 "drop": "<path d=\"M12 3.5s6 6.3 6 10.5a6 6 0 0 1-12 0c0-4.2 6-10.5 6-10.5z\"/><path d=\"M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5\"/>",
 "sprout": "<path d=\"M12 21v-9\"/><path d=\"M12 12c0-4-2.5-6.5-7-6.5 0 4 2.5 6.5 7 6.5z\"/><path d=\"M12 14c0-4 2.5-6.5 7-6.5 0 4-2.5 6.5-7 6.5z\"/>",
 "check-circle": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m8.5 12 2.5 2.5 4.5-5\"/>",
 "map-pin": "<path d=\"M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/>",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
 "chevron-right": "<path d=\"m9 6 6 6-6 6\"/>",
 "chevron-left": "<path d=\"M15 5l-7 7 7 7\"/>",
 "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9\"/><path d=\"M12 17.2h.01\"/>",
 "warn": "<path d=\"M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
 "excl": "<path d=\"M12 7v6\"/><path d=\"M12 17h.01\"/>",
 "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>",
 "shield": "<path d=\"M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z\"/><path d=\"m9 12 2 2 4-4\"/>",
 "thermo": "<path d=\"M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z\"/>",
 "microwave": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h7v4H7z\"/><path d=\"M17.5 10v.01M17.5 14v.01\"/>",
 "snow": "<path d=\"M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9\"/><path d=\"m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2\"/>",
 "qr": "<rect x=\"3.5\" y=\"3.5\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><rect x=\"14\" y=\"3.5\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><rect x=\"3.5\" y=\"14\" width=\"6.5\" height=\"6.5\" rx=\"1\"/><path d=\"M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 20.5h2M20.5 14v2\"/>",
 "phone": "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/>"
};
  var s = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">';
  for (var k in I) s += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</symbol>';
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  window.ico = function (name, cls, sw) {
    return '<svg class="' + (cls || 'icon') + '" aria-hidden="true" stroke-width="' + (sw || 1.5) + '"><use href="#i-' + name + '"/></svg>';
  };
})();
