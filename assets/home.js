// Home page: the night map of a town, and the search line above it
(function () {
  var svg = document.getElementById("town");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // a small fixed random generator, so the town looks the same on every visit
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  // put houses and shops along every street; a few have their lights on
  var g = document.getElementById("lights");
  svg.querySelectorAll(".road path").forEach(function (p) {
    var len = p.getTotalLength();
    for (var d = 8; d < len; d += 15 + rnd() * 16) {
      var a = p.getPointAtLength(d), b = p.getPointAtLength(Math.min(len, d + 1));
      var nx = -(b.y - a.y), ny = b.x - a.x, n = Math.hypot(nx, ny) || 1;
      var side = rnd() < 0.5 ? -1 : 1, off = 7 + rnd() * 7;
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", (a.x + side * off * nx / n).toFixed(1));
      c.setAttribute("cy", (a.y + side * off * ny / n).toFixed(1));
      c.setAttribute("r", (1.4 + rnd() * 1.1).toFixed(1));
      if (rnd() < 0.22) {
        c.setAttribute("fill", "#E9E2CF");
        if (!still) { c.setAttribute("class", "lit"); c.style.animationDelay = (-rnd() * 6).toFixed(2) + "s"; }
      } else c.setAttribute("fill", "#454750");
      g.appendChild(c);
    }
  });

  // the search line types out a few everyday searches
  var q = document.getElementById("q");
  if (!q || still) return;
  var words = ["plumber near me", "physio near me", "electrician open now", "dentist near me", "accountant near me"];
  var w = 0, i = words[0].length, del = true;
  setTimeout(function step() {
    var t = words[w];
    if (del) { i--; if (i <= 0) { del = false; w = (w + 1) % words.length; } }
    else { i++; if (i >= words[w].length) { del = true; q.textContent = words[w]; return setTimeout(step, 2400); } }
    q.textContent = words[w].slice(0, Math.max(0, i));
    setTimeout(step, del ? 35 : 70);
  }, 2400);
})();
