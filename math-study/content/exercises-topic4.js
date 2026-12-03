/* Topic 4 exercise sheet: "Curve sketching, optimization and approximation" exercises 85–119. */
(function () {
  'use strict';
  var T = String.raw, H = MS.h, fmt = H.fmt, E = MS.ex, S = E.S, N = E.N, MC = E.MC, TUP = E.TUP, SET = E.SET;
  var ln = Math.log, ex_ = Math.exp, sq = Math.sqrt;
  function P(s) { return T`\(${s}\)`; }
  var INC = ['increasing', 'decreasing'];

  var M_SIGN = ['Domain of f.', 'Compute f′ (say which rule: power, product, quotient, chain).', 'Zeros of f′ (and points where f′ does not exist): the candidates.', 'Sign chart of f′: + means increasing, − decreasing (first-derivative test: + → − is a maximum, − → + a minimum).'];
  var M_CONC = ['Compute f″ = (f′)′.', 'Zeros of f″: candidate inflection points.', 'Sign chart of f″: + means concave up ∪, − concave down ∩.', 'An inflection point needs f″ to change sign (and a tangent line).'];
  var M_OPT = ['Step 1: define the variables (with units) and the constraint.', 'Step 2: write the objective function in ONE variable and give its domain.', 'Step 3: candidates: zeros of the derivative and boundary points.', 'Step 4: nature: sign chart of f′ (first-derivative test) or the sign of f″ (second-derivative test).', 'Step 5: answer the question in words, with units.'];
  var M_TAY = [T`Taylor polynomial of degree \(n\) at \(a\): \(f_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k\).`, T`Degree 1: \(f(a)+f'(a)(x-a)\) (the tangent line). Degree 2: add \(\frac{f''(a)}{2}(x-a)^2\).`, 'Compute the derivatives first, then plug in a.', 'Around a = 0 it is called a Maclaurin polynomial.'];

  var ex = [];

  /* ---------- 85: f, f', f'' matching ---------- */
  ex.push({ num: '85', title: 'Match f, f′ and f″', lesson: 'curve-sketch', similar: [['curve-sketch', 3]],
    method: ['Look for flat spots (tops and bottoms) of a function: its derivative crosses zero there.', 'Where a function rises, its derivative is above the axis; where it falls, below.', 'Then repeat one level down: g’s flat spots are zeros of h.', 'A vertical asymptote in a derivative means the function becomes vertical there.'],
    gen: function () {
      var f = [function (x) { return -x * x * x / 6 + 2 * x; }, function (x) { return Math.pow(x, 4) / 32 - x; }, function (x) { return ln(x + 5); }];
      var g = [function (x) { return x * x * x / 8 - 1; }, function (x) { return 1 / (x + 5); }, function (x) { return -x * x / 2 + 2; }];
      var h = [function (x) { return -1 / Math.pow(x + 5, 2); }, function (x) { return 3 * x * x / 8; }, function (x) { return -x; }];
      var mk = function (fs, names, yr, id) { return MS.plot({ id: 'e85' + id, w: 360, h: 220, x: [-6, 6], y: yr, tick: 2, label: names.join(', '), fns: fs.map(function (fn, i) { return { name: names[i], f: fn, from: (id === 'f' && i === 2) || (id === 'g' && i === 1) || (id === 'h' && i === 0) ? -4.97 : null }; }) }); };
      var ctx = '<p>Each \(g_i\) is the derivative of one \(f_j\); each \(h_i\) is the derivative of one \(g_j\).</p>' + mk(f, ['f1', 'f2', 'f3'], [-3, 3], 'f') + mk(g, ['g1', 'g2', 'g3'], [-3, 3], 'g') + mk(h, ['h1', 'h2', 'h3'], [-3, 3], 'h');
      var gch = ['g1', 'g2', 'g3'], hch = ['h1', 'h2', 'h3'];
      return { context: ctx, parts: [
        { label: 'f1', q: T`Which \(g\) is \(f_1'\), and which \(h\) is \(f_1''\)?`, steps: [S('f1 has a bottom at −2 and a top at 2, rising in between: its derivative is positive between −2 and 2 and zero at ±2.', MC(gch, 2, true), 'g3: the parabola through ±2.'), S('g3 has a top at 0 and falls to the right: its derivative is zero at 0, positive left, negative right.', MC(hch, 2, true), 'h3: the falling line through 0.')] },
        { label: 'f2', q: T`Which \(g\) is \(f_2'\), which \(h\) is \(f_2''\)?`, steps: [S('f2 falls until about x = 2 and then rises: derivative negative, zero at 2, then positive.', MC(gch, 0, true), 'g1.'), S('g1 is flat at 0 and rising everywhere else: its derivative is ≥ 0 and zero at 0.', MC(hch, 1, true), 'h2: the parabola touching 0.')] },
        { label: 'f3', q: T`Which \(g\) is \(f_3'\), which \(h\) is \(f_3''\)?`, steps: [S('f3 rises everywhere, very steeply near −5 and flattening out: derivative positive, huge near −5, tending to 0.', MC(gch, 1, true), 'g2.'), S('g2 falls everywhere, steeply near −5: derivative negative, very negative near −5.', MC(hch, 0, true), 'h1.')] }] };
    } });

  /* ---------- 86 ---------- */
  ex.push({ num: '86', title: 'Which graph is the derivative of which?', lesson: 'curve-sketch', similar: [['curve-sketch', 3]],
    method: ['Find the tops and bottoms of each graph; a derivative must cross zero exactly there.', 'Check signs: where the function rises, the derivative is positive.', 'A straight line is the derivative of a parabola; a parabola of a cubic-like curve.'],
    gen: function () {
      var plot = MS.plot({ id: 'e86', w: 380, h: 260, x: [-4, 4], y: [-4, 4], tick: 2, label: 'f, g, h', fns: [{ name: 'f', f: function (x) { return -x; } }, { name: 'g', f: function (x) { return 1.6 - x * x / 2; } }, { name: 'h', f: function (x) { return 1.6 * x - x * x * x / 6; } }] });
      return { context: '<p>Three functions f, g, h. For two of them the derivative is one of the other graphs.</p>' + plot, parts: [
        { label: 'h', q: T`What is \(h'\)?`, steps: [S('h has a bottom at about −1.8 and a top at about 1.8; which graph crosses zero there, positive in between?', MC(['f', 'g', 'none'], 1, true), T`\(h'=g\).`)] },
        { label: 'g', q: T`What is \(g'\)?`, steps: [S('g has its top at 0: rising for x < 0, falling for x > 0. Which graph is positive left of 0 and negative right of it?', MC(['f', 'h', 'none'], 0, true), T`\(g'=f\).`)] }] };
    } });

  /* ---------- 87 ---------- */
  var fp87 = function (x) { var a = Math.abs(x), c = Math.cos(Math.PI * x / 1.3); return 0.15 + 0.65 * c + 0.35 * c * (x / 2.6) * (x / 2.6) - 4.5 * ex_(-Math.pow((a - 3.95) / 0.25, 2)) + (a > 4.1 ? 30 * Math.pow(a - 4.1, 2) : 0); };
  ex.push({ num: '87', title: 'Reading the graph of f′', lesson: 'curve-sketch', similar: [['curve-sketch', 3]],
    method: ['The graph shows f′, not f: read SIGNS of f′ to know where f rises or falls.', 'A local extremum of f needs f′ = 0 with a sign change.', 'Concave down means f′ is decreasing (f″ < 0).', 'f′ tells you nothing about the height of f itself (f + 5 has the same derivative).'],
    gen: function () {
      var plot = MS.plot({ id: 'e87', w: 380, h: 260, x: [-4.6, 4.6], y: [-6, 5], tick: 1, label: "graph of f'", fns: [{ name: "f'", f: fp87 }] });
      var ch = ['correct', 'wrong', 'cannot be decided'];
      return { context: T`<p>This is the graph of the <strong>derivative</strong> \(f'\).</p>` + plot, parts: [
        { label: '(a)', q: T`\(f(0)\) is positive.`, steps: [S('Does f′ say anything about the height of f?', MC(ch, 2, true), T`Adding a constant to \(f\) does not change \(f'\): cannot be decided.`)] },
        { label: '(b)', q: T`\(f(2.5)>f(3)\).`, steps: [S(T`Sign of \(f'\) on \([2.5,3]\)?`, MC(ch, 1, true), T`\(f'>0\) there, so \(f\) increases: \(f(2.5)<f(3)\). Wrong.`)] },
        { label: '(c)', q: T`\(f\) has a local minimum at \(-4\).`, steps: [S(T`Is \(f'(-4)=0\)?`, MC(ch, 1, true), T`\(f'(-4)\approx-5.6\neq0\): \(f\) is falling steeply there. Wrong.`)] },
        { label: '(d)', q: T`On \([-1,1]\) the graph of \(f\) is concave down.`, steps: [S(T`Concave down means \(f'\) decreasing. Is \(f'\) decreasing on all of \([-1,1]\)?`, MC(ch, 1, true), T`\(f'\) rises on \([-1,0]\) and falls on \([0,1]\). Wrong.`)] }] };
    } });

  /* ---------- 88 ---------- */
  ex.push({ num: '88', title: 'Monotonicity and concavity of x⁴ − 2x²', lesson: 'curve-sketch', similar: [['curve-sketch', 0], ['curve-sketch', 3]], method: M_SIGN.concat(M_CONC),
    gen: function () { var r3 = 1 / sq(3); return { context: T`\(f(x)=x^4-2x^2\)`, parts: [
      { label: '(a)', q: 'Increasing and decreasing.', steps: [S(T`<em>Power rule</em>: \(f'(x)=4x^3-4x=4x(x^2-1)\). Zeros:`, SET([-1, 0, 1], 'x='), H.chart(['-1', '0', '1'], ['-', '0', '+', '0', '-', '0', '+'], "f'")),
        S(T`So on \([-1,0]\) the function is…`, MC(INC, 0, true), T`Decreasing on \(]-\infty,-1]\) and \([0,1]\); increasing on \([-1,0]\) and \([1,+\infty[\).`)] },
      { label: '(b)', q: 'Concavity.', steps: [S(T`\(f''(x)=12x^2-4\). Zeros \(\pm\frac1{\sqrt3}\):`, SET([-r3, r3], 'x='), H.chart([T`-\tfrac1{\sqrt3}`, T`\tfrac1{\sqrt3}`], ['+', '0', '-', '0', '+'], "f''")),
        S(T`On \(\left[-\frac1{\sqrt3},\frac1{\sqrt3}\right]\) the graph is concave…`, MC(['up ∪', 'down ∩'], 1, true), 'Concave up outside, concave down in between.')] }] }; } });

  /* ---------- 89 ---------- */
  ex.push({ num: '89', title: 'Full analysis of x³ + x² − x + 1', lesson: 'curve-sketch', similar: [['curve-sketch', 2], ['curve-sketch', 3]], method: M_SIGN.concat(M_CONC, ['Combine both charts: rising + ∪ = increasing at an increasing rate, etc.']),
    gen: function () { return { context: T`\(f(x)=x^3+x^2-x+1\)`, parts: [
      { label: '(a)–(b)', q: 'Concavity and inflection points.', steps: [S(T`<em>Power rule</em> twice: \(f''(x)=6x+2\). Zero:`, N(-1 / 3, 'x='), H.chart([T`-\tfrac13`], ['-', '0', '+'], "f''")), S(T`Inflection point: \(f\left(-\frac13\right)=\)`, N(38 / 27, 'y='), T`\(\left(-\frac13,\frac{38}{27}\right)\)`)] },
      { label: '(c)', q: 'Increasing / decreasing.', steps: [S(T`\(f'(x)=3x^2+2x-1=(3x-1)(x+1)\). Zeros:`, SET([-1, 1 / 3], 'x='), H.chart(['-1', T`\tfrac13`], ['+', '0', '-', '0', '+'], "f'") + 'Relative max at −1, relative min at 1/3.')] },
      { label: '(d)', q: T`Nature of the change on \(\left[-\frac13,\frac13\right]\)?`, steps: [S(T`There \(f'<0\) and \(f''>0\):`, MC(['decreasing at a decreasing rate', 'decreasing at an increasing rate', 'increasing at a decreasing rate', 'increasing at an increasing rate'], 0, true), T`Falling but flattening out. Overall: inc. at decr. rate on \(]-\infty,-1]\), decr. at incr. rate on \([-1,-\frac13]\), decr. at decr. rate on \([-\frac13,\frac13]\), inc. at incr. rate on \([\frac13,+\infty[\).`)] }] }; } });

  /* ---------- 90 ---------- */
  ex.push({ num: '90', title: 'The bell curve e^(−x²/2)', lesson: 'curve-sketch', similar: [['curve-sketch', 3]], method: M_SIGN.concat(M_CONC),
    gen: function () { return { context: T`\(f(x)=e^{-x^2/2}\)`, parts: [
      { label: '(c)', q: 'Increasing / decreasing.', steps: [S(T`<em>Chain rule</em>: \(f'(x)=e^{-x^2/2}\cdot(-x)\). Zero (note \(e^{\ldots}>0\)):`, N(0, 'x='), H.chart(['0'], ['+', '0', '-'], "f'") + 'Increasing on ]−∞, 0], decreasing on [0, +∞[, maximum f(0) = 1.')] },
      { label: '(a)–(b)', q: 'Concavity and inflection points.', steps: [S(T`<em>Product rule</em>: \(f''(x)=-e^{-x^2/2}+x^2e^{-x^2/2}=(x^2-1)e^{-x^2/2}\). Zeros:`, SET([-1, 1], 'x='), H.chart(['-1', '1'], ['+', '0', '-', '0', '+'], "f''")), S(T`Height of the inflection points \(f(\pm1)=e^{-1/2}\):`, N(ex_(-0.5), 'y='), T`\((\pm1,\ 0.607)\)`)] }] }; } });

  /* ---------- 91 (vary) ---------- */
  ex.push({ num: '91', title: 'Tangent at the inflection point', lesson: 'curve-sketch', vary: true, similar: [['curve-sketch', 2], ['deriv-intro', 2]], method: ['Find the inflection point: f″ = 0 (a cubic has exactly one).', 'Slope there: f′ at that x.', T`Tangent line: \(y-f(a)=f'(a)(x-a)\).`],
    gen: function (R, orig) {
      var cs = orig ? [1, -9, 26, -32] : (function () { var x0 = R.int(-2, 3), c = R.int(-6, 6), d = R.int(-9, 9); return [1, -3 * x0, c, d]; })();
      var x0 = -cs[1] / 3, y0 = ((cs[0] * x0 + cs[1]) * x0 + cs[2]) * x0 + cs[3], m = 3 * x0 * x0 + 2 * cs[1] * x0 + cs[2];
      return { context: T`\(f(x)=${H.poly(cs)}\)`, parts: [{ label: '', q: 'Equation of the tangent at the inflection point (m, q).', steps: [
        S(T`\(f''(x)=6x${H.signed(2 * cs[1])}=0\Rightarrow x=\)`, N(x0, 'x='), ''), S(T`\(f(${fmt(x0)})=\)`, N(y0, 'y='), ''), S(T`\(f'(x)=${H.poly([3, 2 * cs[1], cs[2]])}\), so the slope is`, N(m, 'm='), ''), S('m, q of y = mx + q:', TUP([m, y0 - m * x0]), T`\(y=${H.poly([m, y0 - m * x0])}\)`)] }] };
    } });

  /* ---------- 92 ---------- */
  ex.push({ num: '92', title: 'Find a, b, c from an inflection point', lesson: 'curve-sketch', similar: [['curve-sketch', 2]], method: ['Translate each condition into an equation: (0,0) on the graph: f(0) = 0; tangent y = x: f′(0) = 1; inflection point: f″(0) = 0.', 'Use the product rule for (polynomial)·eˣ.', 'Solve; then check that f″ really changes sign.'],
    gen: function () { return { context: T`\(f(x)=(ax^2+bx+c)e^x\); \((0,0)\) is an inflection point with tangent \(y=x\).`, parts: [{ label: '', q: T`Find \(a,b,c\).`, steps: [
      S(T`\(f(0)=c=0\):`, N(0, 'c='), ''), S(T`<em>Product rule</em>: \(f'(x)=(ax^2+(2a+b)x+b+c)e^x\), so \(f'(0)=b+c=1\):`, N(1, 'b='), ''),
      S(T`Product rule again: \(f''(x)=(ax^2+(4a+b)x+2a+2b+c)e^x\), so \(f''(0)=2a+2b+c=0\):`, N(-1, 'a='), T`Check: \(f''=-x(x+3)e^x\) changes sign at 0 ✓`)] }] }; } });

  /* ---------- 93 (vary) ---------- */
  ex.push({ num: '93', title: 'Relative and absolute extrema', lesson: 'curve-sketch', vary: true, similar: [['curve-sketch', 0], ['curve-sketch', 4]], method: M_SIGN.concat(['On ℝ a cubic has no absolute extrema (it goes to ±∞).', 'On a closed interval: compare f at the critical values inside AND at both ends.', 'The range on the interval goes from the absolute minimum to the absolute maximum.']),
    gen: function (R, orig) {
      var r1 = orig ? -2 : R.int(-3, -1), r2 = orig ? 3 : R.int(1, 3), d = orig ? 5 : R.int(-5, 9), lo = orig ? -4 : r1 - R.int(1, 2), hi = orig ? 6 : r2 + R.int(1, 3);
      var cs = [2, -3 * (r1 + r2), 6 * r1 * r2, d], f = function (x) { return ((cs[0] * x + cs[1]) * x + cs[2]) * x + cs[3]; };
      var vals = [lo, r1, r2, hi].map(f), mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      return { context: T`\(f(x)=${H.poly(cs)}\)`, parts: [
        { label: '(a)', q: 'Relative extrema.', steps: [S(T`<em>Power rule</em>: \(f'(x)=6x^2${H.signed(-6 * (r1 + r2))}x${H.signed(6 * r1 * r2)}=6(${H.lin(r1)})(${H.lin(r2)})\). Critical values:`, SET([r1, r2], 'x='), H.chart([String(r1), String(r2)], ['+', '0', '-', '0', '+'], "f'")),
          S(T`Relative maximum value \(f(${r1})\):`, N(f(r1), 'max='), ''), S(T`Relative minimum value \(f(${r2})\):`, N(f(r2), 'min='), '')] },
        { label: '(b)', q: 'Are they absolute extrema on ℝ?', steps: [S(T`\(\lim_{x\to\pm\infty}f=\pm\infty\):`, MC(['No, neither is absolute', 'Both are absolute', 'Only the maximum'], 0, true), '')] },
        { label: '(c)', q: T`Absolute max and min on \([${lo},${hi}]\).`, steps: [S(T`Ends: \(f(${lo})\) and \(f(${hi})\):`, TUP([f(lo), f(hi)]), ''), S('Absolute maximum and minimum value (max, min):', TUP([mx, mn]), '')] },
        { label: '(d)', q: T`Range of \(f\) on \([${lo},${hi}]\).`, steps: [S('From the minimum to the maximum (continuous function):', MC([[mn, mx], [f(lo), f(hi)], [f(r2), f(r1)], [mn, f(r1)], [f(r2), mx], [mn, mx + 10]].map(function (q) { return P(T`[${fmt(q[0])},${fmt(q[1])}]`); }).filter(function (c, i, arr) { return arr.indexOf(c) === i; }).slice(0, 3), 0), '')] }] };
    } });

  /* ---------- 94 ---------- */
  ex.push({ num: '94', title: 'Second- vs first-derivative test', lesson: 'optimisation', similar: [['curve-sketch', 1]], method: ['Critical points: f′ = 0 (factor!).', 'Second-derivative test: f″ > 0 min, f″ < 0 max, f″ = 0 no conclusion.', 'First-derivative test: sign change of f′ (always conclusive).', 'Absolute: compare values and the behaviour as x → ±∞.'],
    gen: function () { return { context: T`\(f(x)=-3x^4+4x^3+6x^2-12x-5\)`, parts: [
      { label: '(a)', q: 'Critical points.', steps: [S(T`\(f'(x)=-12x^3+12x^2+12x-12=-12(x-1)^2(x+1)\). Zeros:`, SET([-1, 1], 'x='), '')] },
      { label: '(b)', q: 'Second-derivative test.', steps: [S(T`\(f''(x)=-36x^2+24x+12\). \(f''(-1)\) and \(f''(1)\):`, TUP([-48, 0]), ''), S('Conclusion at −1 and at 1?', MC(['max at −1; no conclusion at 1', 'min at −1; max at 1', 'max at both'], 0, true), '')] },
      { label: '(c)', q: 'First-derivative test.', steps: [S(T`Sign of \(f'=-12(x-1)^2(x+1)\):`, MC(['+ 0 − 0 −: max at −1, nothing at 1', '− 0 + 0 −', '+ 0 − 0 +'], 0, true), H.chart(['-1', '1'], ['+', '0', '-', '0', '-'], "f'") + 'At 1 the sign does not change: no extremum.')] },
      { label: '(d)', q: 'Absolute extrema?', steps: [S(T`\(f\to-\infty\) at both ends; \(f(-1)=\)`, N(6, 'f(-1)='), 'Absolute maximum 6 at x = −1; no absolute minimum.')] }] }; } });

  /* ---------- 95 ---------- */
  ex.push({ num: '95', title: 'Sketch two rational functions', lesson: 'curve-sketch', similar: [['limits', 0], ['curve-sketch', 0]], method: ['1. Domain, zeros, sign. 2. Symmetry. 3. Asymptotes (limits).', '4. f′ (quotient rule): increasing/decreasing, extrema.', '5. f″: concavity, inflection points. Then draw.'],
    gen: function () { return { parts: [
      { label: '(a)', q: T`\(y=\dfrac{x^2-1}{x^2+1}\)`, steps: [S('Zeros (and symmetry: even function, mirror in the y-axis):', SET([-1, 1], 'x='), ''), S('Horizontal asymptote y = …', N(1, 'y='), 'No vertical asymptote (x² + 1 > 0).'),
        S(T`<em>Quotient rule</em>: \(y'=\frac{2x(x^2+1)-(x^2-1)2x}{(x^2+1)^2}=\frac{4x}{(x^2+1)^2}\). Minimum value at \(x=0\):`, N(-1, 'y='), ''), S(T`\(y''=\frac{4-12x^2}{(x^2+1)^3}\): inflection points at \(x=\pm\frac1{\sqrt3}\), height:`, N(-0.5, 'y='), '')] },
      { label: '(b)', q: T`\(y=\dfrac{5x}{1+x^2}\)`, steps: [S('Odd function (mirror in the origin); horizontal asymptote:', N(0, 'y='), ''), S(T`<em>Quotient rule</em>: \(y'=\frac{5(1-x^2)}{(1+x^2)^2}\). Maximum value (at \(x=1\)):`, N(2.5, 'y='), 'Minimum −2.5 at x = −1.'),
        S(T`\(y''=\frac{10x(x^2-3)}{(1+x^2)^3}\): inflection points at`, SET([-sq(3), 0, sq(3)], 'x='), '')] }] }; } });

  /* ---------- 96 ---------- */
  ex.push({ num: '96', title: 'Steepest tangent line', lesson: 'curve-sketch', similar: [['curve-sketch', 2]], method: ['The slope function is S(x) = f′(x).', 'To find its max/min, differentiate S: that is f″. Set it to 0.', 'The tangent of maximum slope goes through that point with that slope.'],
    gen: function () { return { context: T`\(f(x)=\dfrac{6}{x^2+3}\)`, parts: [
      { label: '(a)', q: T`Slope \(S(x)\).`, steps: [S(T`<em>Chain rule</em> on \(6(x^2+3)^{-1}\):`, E.FN(function (o) { return -12 * o.x / Math.pow(o.x * o.x + 3, 2); }, T`\(S(x)=-\dfrac{12x}{(x^2+3)^2}\)`, 'S(x)=', ['x'], { x: [-2, 2] }, '-12x/(x^2+3)^2'), '')] },
      { label: '(b)', q: 'Minimum and maximum slope.', steps: [S(T`<em>Quotient rule</em>: \(S'(x)=\frac{36(x^2-1)}{(x^2+3)^3}\), zeros \(\pm1\). Max and min of \(S\) (max, min):`, TUP([0.75, -0.75]), 'Maximum 0.75 at x = −1, minimum −0.75 at x = 1.')] },
      { label: '(c)', q: 'Tangent of maximum slope (m, q).', steps: [S(T`Through \((-1, f(-1))=(-1,1.5)\) with slope 0.75:`, TUP([0.75, 2.25]), T`\(y=0.75x+2.25\)`)] }] }; } });

  /* ---------- 97 ---------- */
  ex.push({ num: '97', title: 'Value of a good over time', lesson: 'curve-sketch', similar: [['limits', 0]], method: ['Use the two given values to make two equations in a and b.', 'Inequality: bring everything together (the denominator is positive for t ≥ 0).', 'Quotient rule for V′; the long run is the limit as t → ∞.'],
    gen: function () { return { context: T`\(V=\dfrac{7t+a}{t+b}\), \(V(0)=11\), \(V(8)=\frac{303}{29}\).`, parts: [
      { label: '(a)', q: T`Find \(a,b\).`, steps: [S(T`\(V(0)=\frac ab=11\Rightarrow a=11b\). Then \(29(56+11b)=303(8+b)\Rightarrow b=\)`, N(50, 'b='), ''), S('And a =', N(550, 'a='), T`\(V=\frac{7t+550}{t+50}\)`)] },
      { label: '(b)', q: 'When is V < 8?', steps: [S(T`\(7t+550<8(t+50)\iff t>\)`, E.INEQ('>', 150, 't'), '150 months')] },
      { label: '(c)', q: 'Increasing or decreasing?', steps: [S(T`<em>Quotient rule</em>: \(V'=\frac{7(t+50)-(7t+550)}{(t+50)^2}=\frac{-200}{(t+50)^2}\):`, MC(['always decreasing', 'always increasing', 'first up, then down'], 0, true), '')] },
      { label: '(d)', q: 'Long run?', steps: [S(T`\(\lim_{t\to\infty}\frac{7t+550}{t+50}\):`, N(7, '='), 'The value tends to 7.')] }] }; } });

  /* ---------- 98 ---------- */
  ex.push({ num: '98', title: 'Output for maximum profit', lesson: 'optimisation', similar: [['optimisation', 1]], method: M_OPT,
    gen: function () { return { context: T`\(C=\frac q2\), \(r=30\ln(2q+1)\).`, parts: [{ label: '', q: 'Output for maximum profit.', steps: [
      S(T`Profit \(P=30\ln(2q+1)-\frac q2\). <em>Chain rule</em>: \(P'=\frac{60}{2q+1}-\frac12=0\Rightarrow q=\)`, N(59.5, 'q='), ''), S(T`\(P''=-\frac{120}{(2q+1)^2}<0\):`, MC(['maximum', 'minimum'], 0, true), 'Maximum profit at q = 59.5.')] }] }; } });

  /* ---------- 99 ---------- */
  ex.push({ num: '99', title: 'Monopolist revenue', lesson: 'optimisation', similar: [['optimisation', 0]], method: M_OPT,
    gen: function () { return { context: T`\(p=\sqrt{600-2q}\)`, parts: [
      { label: '(a)', q: 'Units maximising revenue.', steps: [S(T`\(r=q\sqrt{600-2q}\). <em>Product + chain rule</em>: \(r'=\sqrt{600-2q}-\frac{q}{\sqrt{600-2q}}=\frac{600-3q}{\sqrt{600-2q}}\). Zero:`, N(200, 'q='), 'Sign + → −: maximum.')] },
      { label: '(b)', q: 'With 50 ≤ q ≤ 150?', steps: [S('r′ > 0 on [50, 150] (increasing), so the best is the right end:', N(150, 'q='), '')] }] }; } });

  /* ---------- 100 ---------- */
  ex.push({ num: '100', title: 'Two can sizes, one radius', lesson: 'optimisation', similar: [['optimisation', 3]], method: M_OPT.concat([T`Cylinder: \(V=\pi r^2h\), \(A=2\pi r^2+2\pi rh\). 0.5 L = 500 cm³.`]),
    gen: function () { var r = Math.cbrt(2e6 / (12000 * Math.PI)); return { context: '1000 cans of 0.5 L and 2000 cans of 0.25 L, same radius, least total material.', parts: [{ label: '', q: 'Radius and heights.', steps: [
      S(T`\(h_1=\frac{500}{\pi r^2}\), \(h_2=\frac{250}{\pi r^2}\). Total \(A=1000(2\pi r^2+\frac{1000}{r})+2000(2\pi r^2+\frac{500}{r})=6000\pi r^2+\frac{2\,000\,000}{r}\). \(A'=0\Rightarrow r=\)`, N(r, 'r='), T`\(r^3=\frac{2\,000\,000}{12\,000\pi}\)`),
      S('Heights (h1, h2):', TUP([500 / (Math.PI * r * r), 250 / (Math.PI * r * r)]), 'About 11.27 cm and 5.64 cm.')] }] }; } });

  /* ---------- 101 ---------- */
  ex.push({ num: '101', title: 'Tax that maximises tax revenue', lesson: 'optimisation', similar: [['optimisation', 4]], method: M_OPT.concat(['The monopolist maximises his own profit (with the tax as a cost); the government then gets t × q.']),
    gen: function () { return { context: T`\(c=20q\), \(p=30-0.01q\), tax \(t\) per unit.`, parts: [
      { label: '(a)–(b)', q: 't = 4: output and tax revenue.', steps: [S(T`Profit \((30-0.01q)q-20q-4q=6q-0.01q^2\), \(\Pi'=6-0.02q=0\Rightarrow q=\)`, N(300, 'q='), ''), S('Tax = 4 · 300:', N(1200, 'T='), '')] },
      { label: '(c)', q: 't = 7.', steps: [S(T`\(\Pi'=3-0.02q=0\Rightarrow q=\)`, N(150, 'q='), ''), S('Tax:', N(1050, 'T='), '')] },
      { label: '(d)', q: 'Why less tax with a higher rate?', steps: [S('What happens to the output?', MC(['It halves, which outweighs the higher rate', 'Nothing', 'It doubles'], 0, true), '')] },
      { label: '(e)–(h)', q: 'General t: best tax rate.', steps: [S(T`\(\Pi=(10-t)q-0.01q^2\Rightarrow q=50(10-t)\); \(T=50t(10-t)\), \(T'=500-100t=0\Rightarrow t=\)`, N(5, 't='), 'Maximum tax revenue 1250.')] }] }; } });

  /* ---------- 102 ---------- */
  ex.push({ num: '102', title: 'When to sell the cupboard', lesson: 'optimisation', similar: [['optimisation', 1], ['expeq', 0]], method: M_OPT.concat([T`Derivative of \(b^t\): \((b^t)'=\ln b\cdot b^t\).`]),
    gen: function () { var t = ln(5 / ln(1.08)) / ln(1.08); return { context: 'Bought for €500, worth €2000 now, +€25 per year; storage costs 5·1.08ᵗ.', parts: [
      { label: '(a)', q: 'Profit after t years.', steps: [S('Which formula?', MC([P(T`P=1500+25t-5\cdot1.08^t`), P(T`P=2000+25t-5\cdot1.08^t`), P(T`P=1500\cdot1.08^t+25t`)], 0), '')] },
      { label: '(b)', q: 'When to sell?', steps: [S(T`\(P'=25-5\ln(1.08)\cdot1.08^t=0\Rightarrow1.08^t=\frac{5}{\ln1.08}\Rightarrow t=\)`, N(t, 't='), 'Sign + → −: a maximum, after about 54.2 years.')] },
      { label: '(c)', q: 'Maximum profit.', steps: [S(T`\(P(54.23)\)`, N(1500 + 25 * t - 5 * Math.pow(1.08, t), 'P='), '')] }] }; } });

  /* ---------- 103 ---------- */
  ex.push({ num: '103', title: 'Diamond with largest area', lesson: 'optimisation', similar: [['optimisation', 2]], method: M_OPT.concat(['Side = k/4; Pythagoras: a² + b² = (k/4)². Area = 2ab (four right triangles).', 'Maximising the square of the area is easier (no root).']),
    gen: function () { return { context: 'A rhombus with perimeter k mm; half-diagonals a and b. Take k = 40.', parts: [{ label: '', q: 'Half-diagonals for maximal area.', steps: [
      S(T`Side 10, so \(b=\sqrt{100-a^2}\), area \(A=2a\sqrt{100-a^2}\). Maximise \(A^2=4a^2(100-a^2)\): derivative \(800a-16a^3=0\Rightarrow a=\)`, N(sq(50), 'a='), ''), S('Then b =', N(sq(50), 'b='), T`A square! In general \(a=b=\frac{k\sqrt2}{8}\).`)] }] }; } });

  /* ---------- 104 ---------- */
  ex.push({ num: '104', title: 'Advertising budget', lesson: 'optimisation', similar: [['optimisation', 1]], method: M_OPT.concat(['Constraint x + y = 60 000 removes y.', 'Product + chain rule; dividing by common factors keeps the zero.']),
    gen: function () { return { context: T`\(S=90x^{1/4}y^{3/4}\), \(x+y=60\,000\).`, parts: [
      { label: '(a)–(b)', q: 'Best newspaper budget x.', steps: [S(T`\(S=90x^{1/4}(60000-x)^{3/4}\); \(S'=90\left(\frac14x^{-3/4}(60000-x)^{3/4}-\frac34x^{1/4}(60000-x)^{-1/4}\right)=0\Rightarrow60000-x=3x\Rightarrow x=\)`, N(15000, 'x='), '')] },
      { label: '(c)', q: 'TV budget y.', steps: [S('y = 60 000 − x =', N(45000, 'y='), '')] },
      { label: '(d)', q: 'Maximum sales.', steps: [S(T`\(90\cdot15000^{1/4}\cdot45000^{3/4}\)`, N(90 * Math.pow(15000, 0.25) * Math.pow(45000, 0.75), 'S='), '')] }] }; } });

  /* ---------- 105 ---------- */
  ex.push({ num: '105', title: 'Two kinds of margarine', lesson: 'optimisation', similar: [['optimisation', 1]], method: M_OPT.concat(['Use qB = 25 to write pB in terms of pA.']),
    gen: function () { return { context: T`\(q_A=160-200p_A+100p_B\), \(q_B=60+100p_A-100p_B=25\); costs 0.7 and 0.8 €/kg.`, parts: [
      { label: '(a)', q: T`Profit in terms of \(p_A\).`, steps: [S(T`\(q_B=25\Rightarrow p_B=p_A+0.35\), so \(q_A=195-100p_A\). \(P=(p_A-0.7)(195-100p_A)+(p_A-0.45)\cdot25\). Derivative:`, MC([P(T`P'=290-200p_A`), P(T`P'=195-200p_A`), P(T`P'=265-100p_A`)], 0), '')] },
      { label: '(b)', q: 'Best prices (pA, pB).', steps: [S(T`\(P'=0\), \(P''=-200<0\):`, TUP([1.45, 1.8]), '')] },
      { label: '(c)', q: 'Maximum profit.', steps: [S(T`\(0.75\cdot50+1\cdot25\)`, N(62.5, 'P='), '€62.50 per day')] }] }; } });

  /* ---------- 106 (vary) ---------- */
  ex.push({ num: '106', title: 'Smallest plot of land', lesson: 'optimisation', vary: true, similar: [['optimisation', 2]], method: M_OPT,
    gen: function (R, orig) {
      var A = orig ? 6400 : R.pick([2500, 3600, 10000]), w = orig ? 20 : R.pick([10, 15, 25]), d = orig ? 5 : R.pick([4, 5, 10]);
      var x = Math.sqrt(A * 2 * w / (2 * d)), y = A / x;
      return { context: T`A shed of ${A} m² with ${d} m passage front and back, ${w} m left and right.`, parts: [{ label: '', q: 'Dimensions of the smallest plot.', steps: [
        S(T`Shed \(x\) (width) by \(\frac{${A}}{x}\). Land \((x+${2 * w})\left(\frac{${A}}{x}+${2 * d}\right)=${A + 4 * w * d}+${2 * d}x+\frac{${2 * w * A}}{x}\). Derivative 0: \(${2 * d}=\frac{${2 * w * A}}{x^2}\Rightarrow x=\)`, N(x, 'x='), ''),
        S('Land dimensions (width, depth):', TUP([x + 2 * w, y + 2 * d]), T`Area \(${fmt((x + 2 * w) * (y + 2 * d))}\) m².`)] }] };
    } });

  /* ---------- 107 (vary) ---------- */
  ex.push({ num: '107', title: 'Rain gutter', lesson: 'optimisation', vary: true, similar: [['optimisation', 3]], method: M_OPT,
    gen: function (R, orig) { var a = orig ? 20 : R.pick([12, 16, 24, 30]), L = orig ? 15 : R.pick([10, 20]);
      return { context: T`An aluminium sheet ${a} in wide and ${L} in long; both edges are turned up by \(x\).`, parts: [
        { label: '(a)', q: 'Volume V(x).', steps: [S('Cross-section x by (width − 2x):', MC([P(T`V=${L}x(${a}-2x)`), P(T`V=${L}x(${a}-x)`), P(T`V=x^2(${a}-2x)`)], 0), '')] },
        { label: '(b)–(c)', q: 'Best depth and maximum volume.', steps: [S(T`\(V'=${L}(${a}-4x)=0\Rightarrow x=\)`, N(a / 4, 'x='), T`\(V''=-${4 * L}<0\): maximum`), S('Maximum volume:', N(L * (a / 4) * (a / 2), 'V='), '')] },
        { label: '(d)', q: T`General width \(a\): maximum volume.`, steps: [S(T`\(x=\frac a4\), \(V=${L}\cdot\frac a4\cdot\frac a2\):`, MC([P(T`\frac{${L}a^2}{8}`), P(T`\frac{${L}a^2}{4}`), P(T`\frac{a^2}{8}`)], 0), '')] }] }; } });

  /* ---------- 108 ---------- */
  ex.push({ num: '108', title: 'Ordinary and luxury version', lesson: 'optimisation', similar: [['optimisation', 0]], method: M_OPT,
    gen: function () { return { context: T`\(q_1=40\,000-2p_1\), \(q_2=20\,000+p_1-p_2\), \(q_1+q_2=20\,000\).`, parts: [
      { label: '(a)', q: T`Relation between \(p_1\) and \(p_2\).`, steps: [S(T`\(60\,000-p_1-p_2=20\,000\):`, MC([P(T`p_2=40\,000-p_1`), P(T`p_2=p_1-40\,000`), P(T`p_2=20\,000-p_1`)], 0), '')] },
      { label: '(b)–(c)', q: T`Revenue \(r(p_1)\) and its maximum.`, steps: [S(T`\(r=p_1q_1+p_2q_2=-4p_1^2+140\,000p_1-800\,000\,000\). \(r'=0\Rightarrow p_1=\)`, N(17500, 'p_1='), T`\(r''=-8<0\): maximum.`)] },
      { label: '(f)', q: T`\(q_2\) and \(r\).`, steps: [S('(q2, r):', TUP([15000, 425000000]), '')] },
      { label: '(e)', q: 'What extra does the graph tell you?', steps: [S('The graph is a downward parabola:', MC(['the maximum is absolute, not just relative', 'there is no maximum', 'the revenue is constant'], 0, true), '')] }] }; } });

  /* ---------- 109 ---------- */
  ex.push({ num: '109', title: 'Exponential demand and elasticity', lesson: 'elasticity', similar: [['elasticity', 0], ['elasticity', 4]], method: [T`\(\eta=\frac pq\cdot\frac{dq}{dp}\); for \(q=10e^{-\alpha p}\) the chain rule gives \(\frac{dq}{dp}=-\alpha q\).`, 'Revenue is maximal where the elasticity is −1.'],
    gen: function () { return { context: T`\(q=10e^{-\alpha p}\), \(\alpha>0\).`, parts: [
      { label: '(b)', q: T`Elasticity \(\eta\).`, steps: [S(T`\(\eta=\frac{p}{q}\cdot(-\alpha q)\):`, MC([P(T`\eta=-\alpha p`), P(T`\eta=-\alpha`), P(T`\eta=-\frac{p}{\alpha}`)], 0), T`Perfectly inelastic at \(p=0\), inelastic for \(p<\frac1\alpha\), unit at \(p=\frac1\alpha\), elastic for \(p>\frac1\alpha\); never perfectly elastic.`)] },
      { label: '(c)–(d)', q: T`Price with maximum revenue (take \(\alpha=0.5\)).`, steps: [S(T`Unit elasticity \(p=\frac1\alpha\). Check: \(r=10pe^{-\alpha p}\), \(r'=10e^{-\alpha p}(1-\alpha p)=0\).`, N(2, 'p='), '')] }] }; } });

  /* ---------- 110 ---------- */
  ex.push({ num: '110', title: 'Maclaurin polynomial of eˣ', lesson: 'approximation', similar: [['approximation', 2]], method: M_TAY,
    gen: function () { return { parts: [{ label: '', q: T`Degree-2 Maclaurin polynomial of \(e^x\).`, steps: [
      S(T`\(f(0)=f'(0)=f''(0)=e^0=1\). Coefficient of \(x^2\) is \(\frac{f''(0)}{2!}\):`, N(0.5, 'c_2='), ''), S('So f₂(x) =', E.FN(function (o) { return 1 + o.x + o.x * o.x / 2; }, T`\(1+x+\frac{x^2}{2}\)`, 'f_2(x)=', ['x'], null, '1+x+x^2/2'), 'And f₂(0) = 1, f₂′(0) = 1, f₂″(0) = 1 ✓')] }] }; } });

  /* ---------- 111 ---------- */
  ex.push({ num: '111', title: 'Cube root of 1001', lesson: 'approximation', similar: [['approximation', 0], ['approximation', 1]], method: M_TAY,
    gen: function () { return { context: T`\(f(x)=\sqrt[3]{x}=x^{1/3}\) around \(a=1000\).`, parts: [
      { label: '(a)–(b)', q: 'Degree 1 estimate of ∛1001.', steps: [S(T`<em>Power rule</em>: \(f'(x)=\frac13x^{-2/3}\), \(f'(1000)=\)`, N(1 / 300, "f'(1000)="), ''), S(T`\(f_1(1001)=10+\frac1{300}\)`, N(10 + 1 / 300, '\\approx'), 'Exact: 10.0033322.')] },
      { label: '(c)–(d)', q: 'Degree 2 estimate.', steps: [S(T`\(f''(x)=-\frac29x^{-5/3}\), \(f''(1000)=-\frac{2}{900\,000}\). Add \(\frac{f''}{2}\cdot1^2\):`, N(10 + 1 / 300 - 1 / 900000, '\\approx'), 'Even closer to the exact value.')] }] }; } });

  /* ---------- 112 ---------- */
  ex.push({ num: '112', title: 'A polynomial copying ln x at 1', lesson: 'approximation', similar: [['approximation', 2]], method: M_TAY,
    gen: function () { return { parts: [{ label: '', q: T`Find \(f_2\) with the same value, slope and second derivative as \(\ln x\) at 1.`, steps: [
      S(T`\(f(1)=0\), \(f'(1)=1\), \(f''(1)=-1\). Coefficient of \((x-1)^2\):`, N(-0.5, 'c_2='), ''), S('Name of f₂:', MC(['the degree-2 Taylor polynomial of ln x at 1', 'the Maclaurin polynomial', 'the inverse of ln x'], 0, true), T`\(f_2(x)=(x-1)-\frac{(x-1)^2}{2}\)`)] }] }; } });

  /* ---------- 113 (vary) ---------- */
  ex.push({ num: '113', title: 'Estimate f(1.8)', lesson: 'approximation', vary: true, similar: [['approximation', 1]], method: M_TAY,
    gen: function (R, orig) { var fa = orig ? 2.5 : R.pick([1, 3, 4]), d1 = orig ? 0.5 : R.pick([-1, 0.4, 2]), d2 = orig ? -0.25 : R.pick([-0.5, 0.3, 1]), x = orig ? 1.8 : R.pick([1.5, 1.6, 0.6]);
      var h = x - 1, v = fa + d1 * h + d2 / 2 * h * h;
      return { context: T`\(f(1)=${fa}\), \(f'(1)=${d1}\), \(f''(1)=${d2}\).`, parts: [{ label: '', q: T`Estimate \(f(${x})\).`, steps: [
        S(T`Degree-2 Taylor at 1: \(${fa}${H.signed(d1)}(x-1)+\frac{${d2}}{2}(x-1)^2\) with \(x-1=${fmt(h)}\):`, N(v, '\\approx'), '')] }] }; } });

  /* ---------- 114 ---------- */
  ex.push({ num: '114', title: 'Inflation and purchasing power', lesson: 'approximation', similar: [['growth', 0], ['approximation', 3]], method: ['Price grows by factor 1 + i/100 per year.', 'Amount you can buy = budget / price: the factor is 1/(1 + i/100).', 'For small i, use the Taylor approximation 1/(1+x) ≈ 1 − x.'],
    gen: function () { return { context: '€10/kg, inflation 25% per year, budget €100.', parts: [
      { label: '(a)–(c)', q: 'Growth factor of the amount A(t) you can buy.', steps: [S(T`\(p=10\cdot1.25^t\), \(A=\frac{100}{p}=10\cdot\left(\frac1{1.25}\right)^t\). Factor:`, N(0.8, 'g='), '')] },
      { label: '(d)', q: 'Yearly decrease in %.', steps: [S('1 − 0.8:', N(20, '\\%='), 'Not 25%!')] },
      { label: '(f)–(g)', q: T`\(q=\frac{100i}{100+i}\) for \(i=10\).`, steps: [S(T`\(\frac{1000}{110}\)`, N(1000 / 110, 'q='), 'i = 100: 50%; i = 1: 0.990%; i = 0.1: 0.0999%.')] },
      { label: '(h)', q: 'Small inflation?', steps: [S(T`For small \(i\): \(\frac{100i}{100+i}\approx\)`, MC([P('i'), P('2i'), P(T`\frac i2`)], 0), 'Purchasing power falls by about i%.')] }] }; } });

  /* ---------- 115 ---------- */
  ex.push({ num: '115', title: 'Website users in the near future', lesson: 'approximation', similar: [['approximation', 1]], method: ['N(0) is the value now, N′(0) the growth rate now, N″(0) how fast that rate grows.', 'Degree-2 Taylor polynomial at 0.'],
    gen: function () { return { context: '10 000 users, growing 2000/month now, growing 3000/month in a month.', parts: [{ label: '', q: T`Approximate \(N(t)\).`, steps: [
      S(T`\(N''(0)\approx\frac{3000-2000}{1}\):`, N(1000, "N''(0)="), ''), S(T`\(N(t)\approx10\,000+2000t+\frac{1000}{2}t^2\). Coefficient of \(t^2\):`, N(500, 'c_2='), 'A second-degree Taylor (Maclaurin) polynomial.')] }] }; } });

  /* ---------- 116 ---------- */
  ex.push({ num: '116', title: 'Rule of 72 / 69.3', lesson: 'approximation', similar: [['growth', 2], ['approximation', 2]], method: [T`Exact doubling time: \((1+\frac p{100})^T=2\Rightarrow T=\frac{\ln2}{\ln(1+p/100)}\).`, T`Maclaurin: \(\ln(1+x)\approx x\) (degree 1), \(\approx x-\frac{x^2}2\) (degree 2).`],
    gen: function () { return { parts: [
      { label: '(a)', q: 'Exact doubling time at 6%.', steps: [S(T`\(\frac{\ln2}{\ln1.06}\)`, N(ln(2) / ln(1.06), 'T='), '')] },
      { label: '(b)', q: 'Rule of 69.3 at 6%.', steps: [S(T`\(\ln(1+x)\approx x\) gives \(T\approx\frac{69.3}{p}\):`, N(69.3 / 6, 'T\\approx'), '')] },
      { label: '(c)', q: 'Eckart–McHale rule at 6%.', steps: [S(T`\(\ln(1+x)\approx x(1-\frac x2)\) gives \(T\approx\frac{69.3}{p}\cdot\frac{200}{200-p}\):`, N(69.3 / 6 * 200 / 194, 'T\\approx'), 'Very close to the exact value.')] }] }; } });

  /* ---------- 117 ---------- */
  ex.push({ num: '117', title: 'Production on log scales', lesson: 'approximation', similar: [['approximation', 5]], method: ['Take log of both sides of the power law.', 'log of a product = sum of logs; log of a power = exponent × log.', 'On log–log axes the slope is the elasticity.'],
    gen: function () { return { context: T`\(q=320\,q_C^{1/3}\)`, parts: [
      { label: '(a)–(b)', q: T`\(\log q\) in terms of \(\log q_C\).`, steps: [S(T`<em>Log rules</em>: \(\log q=\log320+\frac13\log q_C\). Slope:`, N(1 / 3, 'b='), 'A straight line on log–log axes.')] },
      { label: '(c)', q: 'Meaning of the slope.', steps: [S('Capital +1% ⇒ production ≈', N(1 / 3, '\\%\\Delta q\\approx', { unit: '%' }), 'The slope is the elasticity of production with respect to capital.')] }] }; } });

  /* ---------- 118 ---------- */
  ex.push({ num: '118', title: 'Chicken demand as a power law', lesson: 'approximation', similar: [['approximation', 4], ['approximation', 5]], method: ['A power law q = a·pᵇ becomes a straight line on log–log axes: log q = log a + b log p.', 'Slope b = elasticity; intercept log a.', 'Use the graphs on your sheet to read the slope.'],
    gen: function () { return { context: 'Uses the two graphs on your sheet (data 1950–1988).', parts: [
      { label: '(b)', q: 'Power law on log–log axes looks like…', steps: [S('Take log of both sides:', MC(['a straight line with slope b', 'a parabola', 'an exponential curve'], 0, true), 'Intercept log a, slope b.')] },
      { label: '(e)', q: T`If \(b\approx-1.121\) (from the log–log fit), interpret it.`, steps: [S('Price +1% ⇒ demand ≈', N(-1.121, '\\%\\Delta q\\approx', { unit: '%' }), 'The price elasticity of demand.')] }] }; } });

  /* ---------- 119 ---------- */
  var Y = { 2010: 33509.07, 2011: 33641.30, 2012: 33443.71, 2013: 33259.76, 2014: 33728.14, 2015: 34028.24, 2016: 34209.76 };
  ex.push({ num: '119', title: 'Belgian GDP: returns and log-returns', lesson: 'approximation', similar: [['approximation', 3]], method: [T`Percentage change \(r_t=\frac{Y_t-Y_{t-1}}{Y_{t-1}}\); log-return \(\ln\frac{Y_t}{Y_{t-1}}\).`, 'Small changes: almost equal. Large changes (many years): they differ.', 'Log-returns add up over time; percentage changes must be multiplied: (1 + r₁)(1 + r₂)… − 1.'],
    gen: function () { return { parts: [
      { label: '(a)', q: '2014: percentage change and log-return (in %).', steps: [S('(percentage, log-return):', TUP([(Y[2014] - Y[2013]) / Y[2013] * 100, ln(Y[2014] / Y[2013]) * 100]), 'About 1.408% and 1.398%: almost equal.')] },
      { label: '(b)', q: '1990 (25 039.06) → 2016: both in %.', steps: [S('(percentage, log-return):', TUP([(34209.76 / 25039.06 - 1) * 100, ln(34209.76 / 25039.06) * 100]), 'Large change: 36.6% vs 31.2%, clearly different.')] },
      { label: '(c)–(d)', q: 'Over 2013–2016, which adds up simply?', steps: [S(T`\(\ln\frac{Y_{2016}}{Y_{2013}}=\ln\frac{Y_{2016}}{Y_{2015}}+\ln\frac{Y_{2015}}{Y_{2014}}+\ln\frac{Y_{2014}}{Y_{2013}}\) (<em>product rule for logs</em>). Total log-return in %:`, N(ln(Y[2016] / Y[2013]) * 100, '='), T`Percentage: \((1+r_{2016})(1+r_{2015})(1+r_{2014})-1=2.856\%\).`)] }] }; } });

  MS.addSheet({ id: 't4q', topic: 't4', title: 'Curve sketching, optimisation, approximation: exercises', sub: 'Exercises 85–119', exercises: ex });
})();
