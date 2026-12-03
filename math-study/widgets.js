/* Interactive pictures for Topic 3 (derivatives): secant → tangent, slope explorer, elasticity. */
(function () {
  'use strict';
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888'; }
  function setup(cv, ratio, rx, ry) {
    var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 560, H = Math.round(W * ratio);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
    var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var pad = 26;
    var X = function (x) { return pad + ((x - rx[0]) / (rx[1] - rx[0])) * (W - pad - 8); };
    var Y = function (y) { return H - pad - ((y - ry[0]) / (ry[1] - ry[0])) * (H - pad - 8); };
    var P = {
      c: c, X: X, Y: Y, W: W, H: H,
      frame: function (sx, sy, lx, ly) {
        c.fillStyle = css('--card'); c.fillRect(0, 0, W, H);
        c.strokeStyle = css('--grid'); c.lineWidth = 1;
        for (var gx = Math.ceil(rx[0] / sx) * sx; gx <= rx[1]; gx += sx) { c.beginPath(); c.moveTo(X(gx), Y(ry[0])); c.lineTo(X(gx), Y(ry[1])); c.stroke(); }
        for (var gy = Math.ceil(ry[0] / sy) * sy; gy <= ry[1]; gy += sy) { c.beginPath(); c.moveTo(X(rx[0]), Y(gy)); c.lineTo(X(rx[1]), Y(gy)); c.stroke(); }
        c.strokeStyle = css('--muted'); c.lineWidth = 1.2; c.beginPath();
        var ax = Math.min(Math.max(0, ry[0]), ry[1]), ay = Math.min(Math.max(0, rx[0]), rx[1]);
        c.moveTo(X(rx[0]), Y(ax)); c.lineTo(X(rx[1]), Y(ax)); c.moveTo(X(ay), Y(ry[0])); c.lineTo(X(ay), Y(ry[1])); c.stroke();
        c.fillStyle = css('--muted'); c.font = '11px ' + (css('--font-mono') || 'monospace');
        for (var t = Math.ceil(rx[0] / sx) * sx; t <= rx[1]; t += sx) if (Math.abs(t) > 1e-9) c.fillText(String(+t.toFixed(2)), X(t) - 4, Y(ax) + 13);
        for (var u = Math.ceil(ry[0] / sy) * sy; u <= ry[1]; u += sy) if (Math.abs(u) > 1e-9 && Y(u) > 16) c.fillText(String(+u.toFixed(2)), X(ay) + 4, Y(u) - 3);
        if (lx) c.fillText(lx, X(rx[1]) - 14, Y(ax) - 6);
        if (ly) c.fillText(ly, X(ay) + 6, Y(ry[1]) + 12);
      },
      curve: function (f, color, w, from, to) {
        c.strokeStyle = color; c.lineWidth = w || 2.5; c.beginPath(); var pen = false;
        from = from == null ? rx[0] : from; to = to == null ? rx[1] : to;
        for (var i = 0; i <= 500; i++) { var x = from + ((to - from) * i) / 500, y = f(x); if (!isFinite(y) || y < ry[0] - (ry[1] - ry[0]) || y > ry[1] + (ry[1] - ry[0])) { pen = false; continue; } if (!pen) { c.moveTo(X(x), Y(y)); pen = true; } else c.lineTo(X(x), Y(y)); }
        c.stroke();
      },
      line: function (x0, y0, m, color, dash) { c.save(); c.setLineDash(dash || []); this.curve(function (x) { return y0 + m * (x - x0); }, color, 1.8); c.restore(); },
      dot: function (x, y, color, r) { c.fillStyle = color; c.beginPath(); c.arc(X(x), Y(y), r || 4.5, 0, 7); c.fill(); }
    };
    return P;
  }
  function onTheme(fn) { window.addEventListener('resize', fn); if (window.matchMedia) { var mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', fn); } }
  function f2(x) { return (Math.round(x * 1000) / 1000).toString(); }

  /* secant line turning into the tangent line: N = 40 + t^2 at t = 3 */
  MS.widgets.secant = function (el) {
    el.innerHTML = '<div class="explorer"><canvas aria-label="Secant and tangent line on N = 40 + t squared"></canvas><div class="ex-ctrl">' +
      '<label for="' + el.id + '-d">Length of the period Δt = <output>5</output> years</label><input id="' + el.id + '-d" type="range" min="0" max="1" step="0.001" value="0">' +
      '<button type="button" class="btn sm">Shrink Δt to 0</button>' +
      '<div class="legend"><span class="lg exp">curve \\(N=40+t^2\\)</span><span class="lg log">secant (average)</span><span class="lg mir">tangent (instant)</span></div>' +
      '<table class="mini readout"><tbody><tr><td>\\(\\Delta N\\)</td><td class="r1"></td></tr><tr><td>\\(\\Delta N/\\Delta t\\) (secant slope)</td><td class="r2"></td></tr><tr><td>tangent slope \\(N\'(3)\\)</td><td>6</td></tr></tbody></table>' +
      '<p class="ex-read muted"></p></div></div>';
    MS.typeset(el);
    var cv = el.querySelector('canvas'), sl = el.querySelector('input'), out = el.querySelector('output'), rd = el.querySelector('.ex-read'), btn = el.querySelector('button');
    var f = function (t) { return 40 + t * t; };
    function dt() { var v = +sl.value; return Math.max(0.001, 5 * Math.pow(1 - v, 2.2)); }
    function draw() {
      var d = dt(), P = setup(cv, 0.72, [0, 10], [0, 150]);
      P.frame(1, 30, 't', 'N');
      P.curve(f, css('--accent'));
      var s = (f(3 + d) - f(3)) / d;
      P.line(3, 49, 6, css('--muted'), [5, 5]);
      P.line(3, 49, s, css('--accent-2'));
      P.dot(3, 49, css('--ink')); P.dot(3 + d, f(3 + d), css('--accent-2'));
      out.textContent = f2(d);
      el.querySelector('.r1').textContent = f2(f(3 + d) - 49);
      el.querySelector('.r2').textContent = f2(s);
      rd.textContent = d > 0.05 ? 'The secant through t = 3 and t = ' + f2(3 + d) + ' has slope ' + f2(s) + ': the average growth over that period. Make the period shorter.' :
        'The period is tiny now: the secant has become the tangent, and its slope is (almost) 6. That is the derivative N′(3) = 6, the growth speed at the moment t = 3.';
    }
    sl.addEventListener('input', draw);
    btn.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { sl.value = 1; draw(); return; }
      sl.value = 0; var t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 2500); sl.value = k; draw(); if (k < 1) requestAnimationFrame(step); })(t0);
    });
    onTheme(draw); draw();
  };

  /* slope explorer: drag a point along a curve, see the tangent and the derivative function */
  var FUNCS = {
    para: { label: 'y = −0.25x² + 2x', f: function (x) { return -0.25 * x * x + 2 * x; }, d: function (x) { return -0.5 * x + 2; }, rx: [-1, 9], ry: [-3, 5], dy: [-3, 3], x0: 2 },
    cube: { label: 'y = x³ − 3x', f: function (x) { return x * x * x - 3 * x; }, d: function (x) { return 3 * x * x - 3; }, rx: [-2.5, 2.5], ry: [-4, 4], dy: [-4, 8], x0: -1.5 },
    inv: { label: 'y = 1/x', f: function (x) { return 1 / x; }, d: function (x) { return -1 / (x * x); }, rx: [0.2, 5], ry: [0, 5], dy: [-5, 1], x0: 2 },
    exp: { label: 'y = eˣ', f: Math.exp, d: Math.exp, rx: [-3, 2], ry: [-0.5, 7], dy: [-0.5, 7], x0: 0 },
    ln: { label: 'y = ln x', f: Math.log, d: function (x) { return 1 / x; }, rx: [0.2, 6], ry: [-2, 2.5], dy: [0, 5], x0: 1 }
  };
  MS.widgets.slope = function (el) {
    el.innerHTML = '<div class="explorer tall"><div class="cv-stack"><canvas class="c1" aria-label="Function with tangent line"></canvas><p class="cv-cap muted">Below: the derivative function f′(x), the slope at every point.</p><canvas class="c2" aria-label="Derivative function"></canvas></div><div class="ex-ctrl">' +
      '<label for="' + el.id + '-f">Function</label><select id="' + el.id + '-f" class="ans-op">' + Object.keys(FUNCS).map(function (k) { return '<option value="' + k + '">' + FUNCS[k].label + '</option>'; }).join('') + '</select>' +
      '<label for="' + el.id + '-x">Point: x = <output>2</output></label><input id="' + el.id + '-x" type="range" min="0" max="1" step="0.002" value="0.3">' +
      '<table class="mini readout"><tbody><tr><td>f(x)</td><td class="r1"></td></tr><tr><td>slope f′(x)</td><td class="r2"></td></tr></tbody></table><p class="ex-read muted"></p></div></div>';
    var c1 = el.querySelector('.c1'), c2 = el.querySelector('.c2'), sel = el.querySelector('select'), sl = el.querySelector('input'), out = el.querySelector('output'), rd = el.querySelector('.ex-read');
    function cur() { return FUNCS[sel.value]; }
    function xOf(F) { return F.rx[0] + (F.rx[1] - F.rx[0]) * (0.04 + 0.92 * +sl.value); }
    function draw() {
      var F = cur(), x = xOf(F), y = F.f(x), m = F.d(x);
      var P = setup(c1, 0.6, F.rx, F.ry); P.frame(1, 1, 'x', 'y'); P.curve(F.f, css('--accent'));
      P.line(x, y, m, css('--accent-2')); P.dot(x, y, css('--accent-2'));
      var Q = setup(c2, 0.36, F.rx, F.dy); Q.frame(1, F.dy[1] - F.dy[0] > 6 ? 2 : 1, 'x', "f'"); Q.curve(F.d, css('--good'));
      Q.c.strokeStyle = css('--muted'); Q.c.setLineDash([3, 4]); Q.c.beginPath(); Q.c.moveTo(Q.X(x), Q.Y(F.dy[0])); Q.c.lineTo(Q.X(x), Q.Y(F.dy[1])); Q.c.stroke(); Q.c.setLineDash([]);
      Q.dot(x, m, css('--accent-2'));
      out.textContent = f2(x); el.querySelector('.r1').textContent = f2(y); el.querySelector('.r2').textContent = f2(m);
      rd.textContent = Math.abs(m) < 0.02 ? 'The tangent is flat: slope 0. The graph stops rising or falling here (a top or a bottom).' :
        m > 0 ? 'The graph rises here, so the slope is positive. Steeper means a bigger number.' : 'The graph falls here, so the slope is negative.';
    }
    sel.addEventListener('change', function () { var F = cur(); sl.value = (F.x0 - F.rx[0]) / (F.rx[1] - F.rx[0]) / 0.92 - 0.04 / 0.92; draw(); });
    sl.addEventListener('input', draw); onTheme(draw);
    sl.value = (FUNCS.para.x0 - FUNCS.para.rx[0]) / (FUNCS.para.rx[1] - FUNCS.para.rx[0]) / 0.92 - 0.04 / 0.92; draw();
  };

  /* elasticity on the linear demand q = 8 - 0.5p, with the revenue rectangle */
  MS.widgets.elastic = function (el) {
    el.innerHTML = '<div class="explorer"><canvas aria-label="Demand line with revenue rectangle"></canvas><div class="ex-ctrl">' +
      '<label for="' + el.id + '-p">Price p = <output>4</output></label><input id="' + el.id + '-p" type="range" min="0.2" max="15.8" step="0.1" value="4">' +
      '<table class="mini readout"><tbody><tr><td>demand q = 8 − 0.5p</td><td class="r1"></td></tr><tr><td>revenue r = p·q</td><td class="r2"></td></tr><tr><td>elasticity η</td><td class="r3"></td></tr><tr><td>dr/dp = q(1+η)</td><td class="r4"></td></tr></tbody></table>' +
      '<p class="el-tag"></p><p class="ex-read muted"></p></div></div>';
    var cv = el.querySelector('canvas'), sl = el.querySelector('input'), out = el.querySelector('output'), rd = el.querySelector('.ex-read'), tag = el.querySelector('.el-tag');
    function draw() {
      var p = +sl.value, q = 8 - 0.5 * p, eta = -0.5 * p / q, drdp = q * (1 + eta);
      var P = setup(cv, 0.72, [0, 9], [0, 17]); P.frame(1, 2, 'q', 'p');
      P.c.fillStyle = css('--accent-soft'); P.c.fillRect(P.X(0), P.Y(p), P.X(q) - P.X(0), P.Y(0) - P.Y(p));
      P.c.strokeStyle = css('--accent'); P.c.lineWidth = 1; P.c.strokeRect(P.X(0), P.Y(p), P.X(q) - P.X(0), P.Y(0) - P.Y(p));
      P.curve(function (qq) { return 16 - 2 * qq; }, css('--ink'), 2.5, 0, 8);
      P.dot(q, p, css('--accent-2'));
      P.c.fillStyle = css('--accent'); P.c.font = '12px ' + css('--font-body'); P.c.fillText('revenue = area', P.X(q / 2) - 40, P.Y(p / 2));
      out.textContent = p.toFixed(1);
      el.querySelector('.r1').textContent = f2(q); el.querySelector('.r2').textContent = f2(p * q); el.querySelector('.r3').textContent = f2(eta); el.querySelector('.r4').textContent = f2(drdp);
      var kind = Math.abs(eta + 1) < 0.03 ? ['unit elasticity', 'mid'] : eta > -1 ? ['inelastic', 'good'] : ['elastic', 'bad'];
      tag.innerHTML = '<span class="pill ' + (kind[1] === 'good' ? 'good' : '') + '">' + kind[0] + '</span>';
      rd.textContent = kind[0] === 'inelastic' ? 'Customers barely react: raise the price 1% and demand drops only ' + f2(-eta) + '%. Raising the price makes the rectangle (revenue) bigger.' :
        kind[0] === 'elastic' ? 'Customers react strongly: raise the price 1% and demand drops about ' + f2(-eta) + '%. Raising the price makes the rectangle (revenue) smaller.' :
          'Demand drops by the same percentage as the price rises: revenue is at its maximum here.';
    }
    sl.addEventListener('input', draw); onTheme(draw); draw();
  };
  /* curve sketching: f with the sign of f' and f'' shown as coloured strips, extrema and inflection points marked */
  var SK = {
    cubic: { label: 'f(x) = x³ − 3x² + 3', f: function (x) { return x * x * x - 3 * x * x + 3; }, d1: function (x) { return 3 * x * x - 6 * x; }, d2: function (x) { return 6 * x - 6; }, rx: [-1.5, 3.5], ry: [-2.5, 4.5] },
    quart: { label: 'f(x) = x⁴ − 2x²', f: function (x) { return Math.pow(x, 4) - 2 * x * x; }, d1: function (x) { return 4 * x * x * x - 4 * x; }, d2: function (x) { return 12 * x * x - 4; }, rx: [-2, 2], ry: [-1.5, 3] },
    bell: { label: 'f(x) = e^(−x²/2)', f: function (x) { return Math.exp(-x * x / 2); }, d1: function (x) { return -x * Math.exp(-x * x / 2); }, d2: function (x) { return (x * x - 1) * Math.exp(-x * x / 2); }, rx: [-3.5, 3.5], ry: [-0.3, 1.3] },
    xex: { label: 'f(x) = x·e^(−x)', f: function (x) { return x * Math.exp(-x); }, d1: function (x) { return (1 - x) * Math.exp(-x); }, d2: function (x) { return (x - 2) * Math.exp(-x); }, rx: [-0.8, 6], ry: [-0.8, 0.6] }
  };
  function roots(g, a, b) { var out = [], n = 800, prev = g(a), px = a; for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = g(x); if (prev === 0 || prev * v < 0) { var lo = px, hi = x; for (var k = 0; k < 50; k++) { var m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; px = x; } return out; }
  MS.widgets.sketch = function (el) {
    el.innerHTML = '<div class="explorer tall"><div class="cv-stack"><canvas class="c1" aria-label="Graph with extrema and inflection points"></canvas><canvas class="c2" aria-label="Sign strips of the first and second derivative"></canvas></div><div class="ex-ctrl">' +
      '<label for="' + el.id + '-f">Function</label><select id="' + el.id + '-f" class="ans-op">' + Object.keys(SK).map(function (k) { return '<option value="' + k + '">' + SK[k].label + '</option>'; }).join('') + '</select>' +
      '<label for="' + el.id + '-x">Move along the curve: x = <output>0</output></label><input id="' + el.id + '-x" type="range" min="0" max="1" step="0.002" value="0.5">' +
      '<table class="mini readout"><tbody><tr><td>f′(x) (slope)</td><td class="r1"></td></tr><tr><td>f″(x) (bending)</td><td class="r2"></td></tr></tbody></table><p class="sk-say"></p>' +
      '<div class="legend"><span class="lg exp">rising/falling strip: f′</span><span class="lg log">bending strip: f″</span></div><p class="ex-read muted">Dots: <b>●</b> extremum (f′ changes sign), <b>◆</b> inflection point (f″ changes sign).</p></div></div>';
    var c1 = el.querySelector('.c1'), c2 = el.querySelector('.c2'), sel = el.querySelector('select'), sl = el.querySelector('input'), out = el.querySelector('output'), say = el.querySelector('.sk-say');
    function draw() {
      var F = SK[sel.value], x = F.rx[0] + (F.rx[1] - F.rx[0]) * (+sl.value);
      var P = setup(c1, 0.6, F.rx, F.ry); P.frame(1, F.ry[1] - F.ry[0] > 3 ? 1 : 0.5, 'x', 'y');
      P.curve(F.f, css('--accent'));
      roots(F.d1, F.rx[0], F.rx[1]).forEach(function (r) { P.dot(r, F.f(r), css('--ink'), 5); });
      roots(F.d2, F.rx[0], F.rx[1]).forEach(function (r) { var c = P.c; c.fillStyle = css('--accent-2'); c.beginPath(); var X = P.X(r), Y = P.Y(F.f(r)); c.moveTo(X, Y - 6); c.lineTo(X + 6, Y); c.lineTo(X, Y + 6); c.lineTo(X - 6, Y); c.fill(); });
      P.line(x, F.f(x), F.d1(x), css('--muted'), [4, 4]); P.dot(x, F.f(x), css('--accent-2'), 4);
      var Q = setup(c2, 0.16, F.rx, [0, 2]), c = Q.c; c.fillStyle = css('--card'); c.fillRect(0, 0, Q.W, Q.H);
      var rows = [[F.d1, 1.45, 'f′', 'rising', 'falling'], [F.d2, 0.55, 'f″', 'concave up ∪', 'concave down ∩']];
      rows.forEach(function (rw) {
        for (var i = 0; i < 300; i++) { var a = F.rx[0] + (F.rx[1] - F.rx[0]) * i / 300, b = F.rx[0] + (F.rx[1] - F.rx[0]) * (i + 1) / 300, v = rw[0]((a + b) / 2);
          c.fillStyle = v > 0 ? css('--good-soft') : css('--bad-soft'); c.fillRect(Q.X(a), Q.Y(rw[1] + 0.35), Q.X(b) - Q.X(a) + 0.5, Q.Y(rw[1] - 0.35) - Q.Y(rw[1] + 0.35)); }
        c.fillStyle = css('--ink'); c.font = '11px ' + (css('--font-mono') || 'monospace'); c.fillText(rw[2] + ': green +, red −', Q.X(F.rx[0]) + 4, Q.Y(rw[1]) + 4);
      });
      c.strokeStyle = css('--accent-2'); c.beginPath(); c.moveTo(Q.X(x), 0); c.lineTo(Q.X(x), Q.H); c.stroke();
      var d1 = F.d1(x), d2 = F.d2(x);
      out.textContent = f2(x); el.querySelector('.r1').textContent = f2(d1); el.querySelector('.r2').textContent = f2(d2);
      var up = Math.abs(d1) < 0.02 ? 'flat (possible top or bottom)' : d1 > 0 ? 'rising' : 'falling';
      var bend = Math.abs(d2) < 0.02 ? 'switching its bending (possible inflection point)' : d2 > 0 ? 'bending up ∪' : 'bending down ∩';
      var rate = Math.abs(d1) < 0.02 || Math.abs(d2) < 0.02 ? '' : ' So it is ' + (d1 > 0 ? 'increasing' : 'decreasing') + ' at ' + ((d1 > 0) === (d2 > 0) ? 'an increasing' : 'a decreasing') + ' rate.';
      say.textContent = 'Here the graph is ' + up + ' and ' + bend + '.' + rate;
    }
    sel.addEventListener('change', draw); sl.addEventListener('input', draw); onTheme(draw); draw();
  };

  /* Taylor polynomials: f and its degree-1 and degree-2 approximations around a */
  var TY = {
    exp: { label: 'f(x) = eˣ', f: Math.exp, d: [Math.exp, Math.exp], rx: [-3, 3], ry: [-1, 8], a: [-2, 2], a0: 0 },
    ln: { label: 'f(x) = ln x', f: Math.log, d: [function (x) { return 1 / x; }, function (x) { return -1 / (x * x); }], rx: [0.05, 5], ry: [-3, 2.5], a: [0.5, 4], a0: 1 },
    cbrt: { label: 'f(x) = ∛x', f: Math.cbrt, d: [function (x) { return 1 / (3 * Math.cbrt(x * x)); }, function (x) { return -2 / (9 * Math.pow(Math.cbrt(x), 5)); }], rx: [0.05, 10], ry: [-0.5, 3], a: [0.5, 8], a0: 1 },
    sqrt: { label: 'f(x) = √x', f: Math.sqrt, d: [function (x) { return 0.5 / Math.sqrt(x); }, function (x) { return -0.25 * Math.pow(x, -1.5); }], rx: [0, 9], ry: [-0.5, 4], a: [0.5, 7], a0: 4 }
  };
  MS.widgets.taylor = function (el) {
    el.innerHTML = '<div class="explorer"><canvas aria-label="Function and its Taylor polynomials"></canvas><div class="ex-ctrl">' +
      '<label for="' + el.id + '-f">Function</label><select id="' + el.id + '-f" class="ans-op">' + Object.keys(TY).map(function (k) { return '<option value="' + k + '">' + TY[k].label + '</option>'; }).join('') + '</select>' +
      '<label for="' + el.id + '-a">Centre a = <output>0</output></label><input id="' + el.id + '-a" type="range" min="0" max="1" step="0.002" value="0.5">' +
      '<label for="' + el.id + '-h">Estimate f at x = a + h, h = <output class="oh">0.5</output></label><input id="' + el.id + '-h" type="range" min="-1" max="1" step="0.01" value="0.5">' +
      '<div class="legend"><span class="lg exp">f</span><span class="lg log">degree 1 (tangent line)</span><span class="lg mir">degree 2</span></div>' +
      '<table class="mini readout"><tbody><tr><td>exact f(a+h)</td><td class="r0"></td></tr><tr><td>degree 1 estimate</td><td class="r1"></td></tr><tr><td>degree 2 estimate</td><td class="r2"></td></tr></tbody></table><p class="ex-read muted"></p></div></div>';
    var cv = el.querySelector('canvas'), sel = el.querySelector('select'), sa = el.querySelector('#' + el.id + '-a'), sh = el.querySelector('#' + el.id + '-h'), oa = el.querySelector('output'), oh = el.querySelector('.oh'), rd = el.querySelector('.ex-read');
    function draw() {
      var F = TY[sel.value], a = F.a[0] + (F.a[1] - F.a[0]) * (+sa.value), h = +sh.value * (sel.value === 'exp' ? 1.5 : sel.value === 'cbrt' ? 3 : 1.5);
      if (a + h <= F.rx[0]) h = F.rx[0] - a + 0.05;
      var fa = F.f(a), d1 = F.d[0](a), d2 = F.d[1](a);
      var T1 = function (x) { return fa + d1 * (x - a); }, T2 = function (x) { return fa + d1 * (x - a) + d2 / 2 * (x - a) * (x - a); };
      var P = setup(cv, 0.72, F.rx, F.ry); P.frame(1, 1, 'x', 'y');
      P.curve(F.f, css('--accent'), 2.5, F.rx[0] + 0.001); P.curve(T1, css('--accent-2'), 1.8);
      P.c.save(); P.c.setLineDash([5, 4]); P.curve(T2, css('--muted'), 1.8); P.c.restore();
      P.dot(a, fa, css('--ink')); P.dot(a + h, F.f(a + h), css('--accent'), 3.5);
      oa.textContent = f2(a); oh.textContent = f2(h);
      var ex = F.f(a + h), e1 = T1(a + h), e2 = T2(a + h);
      el.querySelector('.r0').textContent = f2(ex); el.querySelector('.r1').textContent = f2(e1); el.querySelector('.r2').textContent = f2(e2);
      rd.textContent = 'Near a both polynomials hug the curve; the degree 2 one stays close for longer because it also copies how the curve bends (f″). Errors here: degree 1 ' + f2(Math.abs(ex - e1)) + ', degree 2 ' + f2(Math.abs(ex - e2)) + '.';
    }
    sel.addEventListener('change', function () { var F = TY[sel.value]; sa.value = (F.a0 - F.a[0]) / (F.a[1] - F.a[0]); draw(); });
    sa.addEventListener('input', draw); sh.addEventListener('input', draw); onTheme(draw);
    sa.value = (TY.exp.a0 - TY.exp.a[0]) / (TY.exp.a[1] - TY.exp.a[0]); draw();
  };
})();
