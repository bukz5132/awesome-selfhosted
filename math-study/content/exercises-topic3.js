/* Topic 3 exercise sheet: "Derivatives" exercises 63–84. */
(function () {
  'use strict';
  var T = String.raw, H = MS.h, fmt = H.fmt, E = MS.ex, S = E.S, N = E.N, MC = E.MC;
  var ln = Math.log, ex_ = Math.exp, sq = Math.sqrt;
  function P(s) { return T`\(${s}\)`; }
  function F(f, show, expr, vars, dom, prompt) { var a = E.FN(f, T`\(${show}\)`, prompt || "", vars || ['x'], dom); a.expr = expr; return a; }

  var RULE = ['Power rule (after rewriting as a power)', 'Product rule', 'Quotient rule', 'Chain rule', 'Basic rule (e, ln, constant)'];
  function rule(i) { return MC(RULE, i, true); }

  /* 63 (a)–(ae): [label, question tex, rule index, hint, f(o), answer tex, typed form, vars, domain, prompt] */
  var D = [
    ['(a)', T`(x^5)'`, 0, T`Power rule with \(r=5\).`, function (o) { return 5 * Math.pow(o.x, 4); }, T`5x^4`, '5x^4'],
    ['(b)', T`\frac{d}{dq}\left(\frac1{q^2}\right)`, 0, T`\(\frac1{q^2}=q^{-2}\).`, function (o) { return -2 / Math.pow(o.q, 3); }, T`-\frac{2}{q^3}`, '-2/q^3', ['q']],
    ['(c)', T`y'\ \text{if}\ y=\sqrt[4]{x}`, 0, T`\(\sqrt[4]x=x^{1/4}\).`, function (o) { return 0.25 * Math.pow(o.x, -0.75); }, T`\tfrac14x^{-3/4}`, '0.25x^(-0.75)'],
    ['(d)', T`\frac{dq}{dL}\ \text{if}\ q=\frac1{\sqrt L}`, 0, T`\(\frac1{\sqrt L}=L^{-1/2}\).`, function (o) { return -0.5 * Math.pow(o.L, -1.5); }, T`-\tfrac12L^{-3/2}`, '-0.5L^(-1.5)', ['L']],
    ['(e)', T`\left(x^{2n+1}\right)'`, 0, 'The exponent is a constant (n is a number).', function (o) { return (2 * o.n + 1) * Math.pow(o.x, 2 * o.n); }, T`(2n+1)x^{2n}`, '(2n+1)x^(2n)', ['x', 'n'], { x: [0.3, 2.5], n: [1, 3] }],
    ['(g)', T`\frac{d\,e^q}{dq}`, 4, T`\(e^q\) is its own derivative.`, function (o) { return ex_(o.q); }, T`e^q`, 'e^q', ['q']],
    ['(h) i', T`(x^e)'`, 0, T`Here the base is the variable and \(e\) is just a number: power rule.`, function (o) { return Math.E * Math.pow(o.x, Math.E - 1); }, T`e\,x^{e-1}`, 'e*x^(e-1)'],
    ['(h) ii', T`(e^x)'`, 4, 'Here the exponent is the variable.', function (o) { return ex_(o.x); }, T`e^x`, 'e^x'],
    ['(i)', T`\frac{d\ln y}{dy}`, 4, T`\((\ln y)'=\frac1y\).`, function (o) { return 1 / o.y; }, T`\frac1y`, '1/y', ['y']],
    ['(j) i', T`\frac{d}{dx}\frac xa`, 0, T`\(\frac xa=\frac1a\cdot x\); \(a\) is a constant.`, function (o) { return 1 / o.a; }, T`\frac1a`, '1/a', ['x', 'a']],
    ['(j) ii', T`\frac{d}{da}\frac xa`, 0, T`Now \(a\) is the variable: \(\frac xa=x\cdot a^{-1}\).`, function (o) { return -o.x / (o.a * o.a); }, T`-\frac{x}{a^2}`, '-x/a^2', ['x', 'a']],
    ['(k)', T`(x^2\ln x)'`, 1, T`\(f=x^2,\ g=\ln x\).`, function (o) { return 2 * o.x * ln(o.x) + o.x; }, T`2x\ln x+x`, '2x*ln(x)+x'],
    ['(l)', T`\frac{d}{dr}\sqrt r\,e^r`, 1, T`\((\sqrt r)'=\frac1{2\sqrt r}\).`, function (o) { return ex_(o.r) * (1 / (2 * sq(o.r)) + sq(o.r)); }, T`e^r\left(\frac{1}{2\sqrt r}+\sqrt r\right)`, 'e^r*(1/(2sqrt(r))+sqrt(r))', ['r']],
    ['(m) i', T`\frac{d}{dt}(at+b)e^t`, 1, T`\((at+b)'=a\).`, function (o) { return (o.a * o.t + o.a + o.b) * ex_(o.t); }, T`(at+a+b)e^t`, '(at+a+b)e^t', ['t', 'a', 'b']],
    ['(m) ii', T`\frac{d}{da}(at+b)e^t`, 0, T`Now \(a\) is the variable: \((at+b)e^t=e^t t\cdot a+be^t\), linear in \(a\).`, function (o) { return o.t * ex_(o.t); }, T`te^t`, 't*e^t', ['t', 'a', 'b']],
    ['(n)', T`\left(\frac{x^2+1}{x^2-1}\right)'`, 2, 'Low d-high minus high d-low, over low squared.', function (o) { return -4 * o.x / Math.pow(o.x * o.x - 1, 2); }, T`-\frac{4x}{(x^2-1)^2}`, '-4x/(x^2-1)^2', ['x'], { x: [1.2, 3] }],
    ['(o)', T`\frac{d}{dt}\frac{t}{t^3+t+1}`, 2, T`Derivative of the bottom: \(3t^2+1\).`, function (o) { return (1 - 2 * Math.pow(o.t, 3)) / Math.pow(o.t * o.t * o.t + o.t + 1, 2); }, T`\frac{1-2t^3}{(t^3+t+1)^2}`, '(1-2t^3)/(t^3+t+1)^2', ['t']],
    ['(p)', T`\left(\frac{3x^2-1}{2}\right)'`, 0, 'Dividing by the number 2 is just a constant factor; no quotient rule needed.', function (o) { return 3 * o.x; }, T`3x`, '3x'],
    ['(q)', T`g'(x)\ \text{if}\ g(x)=\sqrt{x^2+3x+1}`, 3, T`Outside \(\sqrt u\to\frac1{2\sqrt u}\), inside \(x^2+3x+1\).`, function (o) { return (2 * o.x + 3) / (2 * sq(o.x * o.x + 3 * o.x + 1)); }, T`\frac{2x+3}{2\sqrt{x^2+3x+1}}`, '(2x+3)/(2sqrt(x^2+3x+1))'],
    ['(r)', T`y'\ \text{if}\ y=\frac{2}{\sqrt{x^2-3x+1}}`, 3, T`Write \(y=2(x^2-3x+1)^{-1/2}\).`, function (o) { return -(2 * o.x - 3) * Math.pow(o.x * o.x - 3 * o.x + 1, -1.5); }, T`-\frac{2x-3}{(x^2-3x+1)^{3/2}}`, '-(2x-3)(x^2-3x+1)^(-1.5)', ['x'], { x: [3, 5] }],
    ['(s)', T`(\ln^3x)'`, 3, T`\(\ln^3x=(\ln x)^3\).`, function (o) { return 3 * Math.pow(ln(o.x), 2) / o.x; }, T`\frac{3\ln^2x}{x}`, '3ln(x)^2/x', ['x'], { x: [1.2, 4] }],
    ['(t)', T`f'(x)\ \text{if}\ f(x)=\ln(\ln x)`, 3, T`Outside \(\ln u\), inside \(\ln x\).`, function (o) { return 1 / (o.x * ln(o.x)); }, T`\frac{1}{x\ln x}`, '1/(x*ln(x))', ['x'], { x: [1.5, 5] }],
    ['(u)', T`f'(x)\ \text{if}\ f(x)=\ln(2-x)`, 3, T`Inside \(2-x\) has derivative \(-1\).`, function (o) { return 1 / (o.x - 2); }, T`\frac{1}{x-2}`, '1/(x-2)', ['x'], { x: [-2, 1.5] }],
    ['(v)', T`(e^{ax})'`, 3, T`Inside \(ax\) has derivative \(a\).`, function (o) { return o.a * ex_(o.a * o.x); }, T`a\,e^{ax}`, 'a*e^(ax)', ['x', 'a'], { x: [-1, 1], a: [-2, 2] }],
    ['(w)', T`\frac{d}{dt}\left((at^2+bt+c)^3\right)`, 3, T`Outside \(u^3\), inside derivative \(2at+b\).`, function (o) { return 3 * Math.pow(o.a * o.t * o.t + o.b * o.t + o.c, 2) * (2 * o.a * o.t + o.b); }, T`3(at^2+bt+c)^2(2at+b)`, '3(at^2+bt+c)^2(2at+b)', ['t', 'a', 'b', 'c'], { t: [-1, 1], a: [-1, 1], b: [-1, 1], c: [-1, 1] }],
    ['(x)', T`\left(5\ln(2x)-e^{3x}\right)'`, 3, T`\((\ln 2x)'=\frac{2}{2x}=\frac1x\), \((e^{3x})'=3e^{3x}\).`, function (o) { return 5 / o.x - 3 * ex_(3 * o.x); }, T`\frac5x-3e^{3x}`, '5/x-3e^(3x)'],
    ['(y)', T`\frac{dq}{dt}\ \text{if}\ q=t\sqrt{t^2+1}`, 1, T`Product rule; \((\sqrt{t^2+1})'=\frac{t}{\sqrt{t^2+1}}\).`, function (o) { return (2 * o.t * o.t + 1) / sq(o.t * o.t + 1); }, T`\frac{2t^2+1}{\sqrt{t^2+1}}`, '(2t^2+1)/sqrt(t^2+1)', ['t']],
    ['(z)', T`\left(x^2\sqrt{x^3+1}\right)'`, 1, T`Product rule; \((\sqrt{x^3+1})'=\frac{3x^2}{2\sqrt{x^3+1}}\).`, function (o) { return (7 * Math.pow(o.x, 4) + 4 * o.x) / (2 * sq(Math.pow(o.x, 3) + 1)); }, T`\frac{7x^4+4x}{2\sqrt{x^3+1}}`, '(7x^4+4x)/(2sqrt(x^3+1))'],
    ['(aa)', T`\frac{d}{dq}q^3e^{aq}`, 1, T`\((e^{aq})'=ae^{aq}\).`, function (o) { return o.q * o.q * ex_(o.a * o.q) * (3 + o.a * o.q); }, T`q^2e^{aq}(3+aq)`, 'q^2e^(aq)(3+aq)', ['q', 'a'], { q: [0.3, 2], a: [-1, 1] }],
    ['(ab)', T`\left(\frac{(x+1)^2}{(x-1)^3}\right)'`, 2, 'Quotient rule, then factor (x+1)(x−1)² out of the numerator.', function (o) { return -(o.x + 1) * (o.x + 5) / Math.pow(o.x - 1, 4); }, T`-\frac{(x+1)(x+5)}{(x-1)^4}`, '-(x+1)(x+5)/(x-1)^4', ['x'], { x: [1.3, 4] }],
    ['(ac)', T`\left(\frac{1+e^{ax}}{1-e^{ax}}\right)'`, 2, T`Both top and bottom have derivative \(\pm ae^{ax}\).`, function (o) { return 2 * o.a * ex_(o.a * o.x) / Math.pow(1 - ex_(o.a * o.x), 2); }, T`\frac{2a\,e^{ax}}{(1-e^{ax})^2}`, '2a*e^(ax)/(1-e^(ax))^2', ['x', 'a'], { x: [0.3, 2], a: [0.5, 2] }],
    ['(ad)', T`\left(\frac{x^n}{e^x}\right)'`, 2, T`Or write it as \(x^ne^{-x}\) and use the product rule.`, function (o) { return Math.pow(o.x, o.n - 1) * (o.n - o.x) * ex_(-o.x); }, T`x^{n-1}(n-x)e^{-x}`, 'x^(n-1)(n-x)e^(-x)', ['x', 'n'], { x: [0.3, 3], n: [1, 4] }],
    ['(ae)', T`\frac{dy}{dx}\ \text{if}\ y=\frac{10}{1+3e^{-x}}`, 3, T`Write \(y=10(1+3e^{-x})^{-1}\); inside derivative \(-3e^{-x}\).`, function (o) { return 30 * ex_(-o.x) / Math.pow(1 + 3 * ex_(-o.x), 2); }, T`\frac{30e^{-x}}{(1+3e^{-x})^2}`, '30e^(-x)/(1+3e^(-x))^2']
  ];

  var ex = [];
  ex.push({ num: '63', title: 'Compute derivatives', lesson: 'deriv-rules', similar: [['deriv-rules', 0], ['deriv-rules', 1], ['deriv-rules', 2], ['deriv-rules', 3], ['deriv-rules', 5]],
    method: ['Rewrite first: roots and fractions as powers (√x = x^½, 1/x² = x⁻²). Is the bottom of a fraction just a number? Then it is a constant factor.', 'Find the outermost operation: sum → do each term; product → product rule; fraction with the variable below → quotient rule; function inside a function → chain rule.', 'Apply the rule; inside it you may need the other rules again.', 'Tidy up: factor out common pieces.', 'Watch which letter is the variable (d/dq, d/da, …); all other letters are constants.'],
    gen: function () {
      var parts = D.map(function (d) {
        var vars = d[7] || ['x'];
        return { label: d[0], q: T`\(${d[1]}\)`, steps: [S('Which rule do you need first?', rule(d[2]), d[3]), S('Now compute it. Type the derivative as a formula.', F(d[4], d[5], d[6], vars, d[8], ''), T`\(${d[5]}\)`)] };
      });
      parts.splice(5, 0, { label: '(f)', q: T`\(f'(5)\ \text{if}\ f(x)=\frac1x\)`, steps: [S(T`\(f'(x)=-\frac1{x^2}\). Plug in 5.`, N(-0.04, "f'(5)="), T`\(-\frac1{25}\)`)] });
      return { context: 'Compute each derivative. Any equivalent form of the answer counts.', parts: parts };
    } });

  ex.push({ num: '64', title: 'Tangent lines', lesson: 'deriv-intro', similar: [['deriv-intro', 2]], method: [T`Point: compute \(f(a)\).`, T`Slope: compute \(f'(x)\) and plug in \(a\).`, T`Line: \(y-f(a)=f'(a)(x-a)\), then write it as \(y=mx+q\).`, 'If the tangent is vertical the derivative does not exist; the tangent is then x = a.'],
    gen: function () { return { context: T`Find the tangent line at the point with first coordinate \(a\). Give \(m\) and \(q\) of \(y=mx+q\).`, parts: [
      { label: '(a)', q: T`\(f(x)=\frac1x,\ a=3\)`, steps: [S('f(3) =', N(1 / 3, 'f(3)='), ''), S(T`\(f'(x)=-\frac1{x^2}\), so \(f'(3)=\)`, N(-1 / 9, "f'(3)="), ''), S('m, q:', E.TUP([-1 / 9, 2 / 3]), T`\(y=-\frac19x+\frac23\)`)] },
      { label: '(b)', q: T`\(f(x)=\frac{x^2+1}{x-1},\ a=2\)`, steps: [S('f(2) =', N(5, 'f(2)='), ''), S(T`\(f'(x)=\frac{2x(x-1)-(x^2+1)}{(x-1)^2}=\frac{x^2-2x-1}{(x-1)^2}\). \(f'(2)=\)`, N(-1, "f'(2)="), ''), S('m, q:', E.TUP([-1, 7]), T`\(y=-x+7\)`)] },
      { label: '(c)', q: T`\(f(x)=\frac{4x}{x^2+1},\ a=-1\)`, steps: [S('f(−1) =', N(-2, 'f(-1)='), ''), S(T`\(f'(x)=\frac{4(x^2+1)-4x\cdot2x}{(x^2+1)^2}=\frac{4-4x^2}{(x^2+1)^2}\). \(f'(-1)=\)`, N(0, "f'(-1)="), ''), S('m, q:', E.TUP([0, -2]), T`\(y=-2\), a horizontal tangent`)] },
      { label: '(d)', q: T`\(f(x)=\sqrt[3]{x},\ a=0\)`, steps: [S(T`\(f'(x)=\frac13x^{-2/3}=\frac{1}{3\sqrt[3]{x^2}}\). What happens at \(x=0\)?`, MC(['Division by 0: the slope is infinite, the tangent is vertical: x = 0', 'The tangent is y = 0', 'The tangent is y = x/3'], 0, true), 'The graph becomes vertical at the origin.')] }] }; } });

  ex.push({ num: '65', title: 'Where two tangents meet', lesson: 'deriv-intro', similar: [['deriv-intro', 2]], method: ['Find both tangent lines (point + slope).', 'Set the two equations equal to find x; then y.'],
    gen: function () { return { context: T`\(f(x)=\frac1x\), tangents at \((\frac12,2)\) and \((2,\frac12)\).`, parts: [{ label: '', q: 'Find the intersection point.', steps: [
      S(T`Slope at \(\frac12\): \(-\frac1{x^2}=\)`, N(-4, 'm_1='), T`\(y=-4x+4\)`), S('Slope at 2:', N(-0.25, 'm_2='), T`\(y=-\frac14x+1\)`), S(T`\(-4x+4=-\frac14x+1\)`, E.TUP([0.8, 0.8], ''), T`\((0.8,\ 0.8)\)`)] }] }; } });

  ex.push({ num: '66', title: 'Intersection of two tangents', lesson: 'deriv-intro', similar: [['deriv-intro', 2], ['deriv-rules', 3]], method: ['Compute the two points.', T`Derivative with the chain rule: \(f'(x)=\frac{2x+3}{2\sqrt{x^2+3x+6}}\).`, 'Write both tangents and intersect them.'],
    gen: function () { return { context: T`\(f(x)=\sqrt{x^2+3x+6}\), points with first coordinate \(-1\) and \(2\).`, parts: [{ label: '', q: 'Find the intersection of the tangents.', steps: [
      S('f(−1) and f(2):', E.TUP([2, 4]), ''), S(T`Slopes \(f'(-1)\) and \(f'(2)\):`, E.TUP([0.25, 7 / 8]), T`\(y=\frac14x+2.25\) and \(y=\frac78x+2.25\)`), S('Intersection (x, y):', E.TUP([0, 2.25]), T`\((0,\ 2.25)\)`)] }] }; } });

  ex.push({ num: '67', title: 'Tangent parallel to a line', lesson: 'deriv-intro', similar: [['deriv-intro', 3]], method: ['Parallel lines have the same slope.', T`Set \(f'(x)\) equal to that slope and solve.`],
    gen: function () { return { context: T`\(y=x^2\), tangent parallel to \(y=3x-1\).`, parts: [{ label: '', q: 'At which point?', steps: [S(T`\(y'=2x=3\Rightarrow x=\)`, N(1.5, 'x='), ''), S('The point:', E.TUP([1.5, 2.25]), T`\((1.5,\ 2.25)\)`)] }] }; } });

  ex.push({ num: '68', title: 'A triangle with constant area', lesson: 'deriv-intro', similar: [['deriv-intro', 2]], method: [T`Take a general point \((a,\frac1a)\) and its tangent line.`, 'Find where the tangent hits the x-axis and the y-axis.', 'Area of the triangle = ½ · base · height.'],
    gen: function () { return { context: T`\(f(x)=\frac1x\). Tangent at \((a,\frac1a)\): \(y=-\frac{1}{a^2}x+\frac2a\).`, parts: [{ label: '', q: 'Show the area does not depend on a.', steps: [
      S(T`Intercepts for \(a=1\) (x-intercept, y-intercept):`, E.TUP([2, 2]), T`In general: \(x=2a\) and \(y=\frac2a\).`), S(T`Area \(\frac12\cdot2a\cdot\frac2a=\)`, N(2, 'A='), 'Always 2, whatever a is.')] }] }; } });

  ex.push({ num: '69', title: 'Two graphs that touch', lesson: 'deriv-intro', similar: [['deriv-intro', 2]], method: ['Find the intersection point(s).', 'Compare the slopes of both graphs there: equal slopes means they touch.'],
    gen: function () { return { context: T`\(y=x^2\) and \(y=2x^2+2x+1\).`, parts: [{ label: '', q: 'Show they touch at their intersection point.', steps: [
      S(T`\(x^2=2x^2+2x+1\iff(x+1)^2=0\Rightarrow x=\)`, N(-1, 'x='), 'The point (−1, 1).'), S('Slopes 2x and 4x + 2 at x = −1:', E.TUP([-2, -2]), 'Same slope: same tangent, so they touch.')] }] }; } });

  ex.push({ num: '70', title: 'Orthogonal tangent', lesson: 'deriv-intro', similar: [['deriv-intro', 2]], method: [T`Orthogonal lines: slopes multiply to \(-1\).`, 'Write the slope of the tangent in terms of a and solve.'],
    gen: function () { return { context: T`\(y=x^2+2ax+a^2\), tangent at \(x=2\) orthogonal to \(y=3-x\).`, parts: [{ label: '', q: 'Find a.', steps: [
      S(T`The line has slope \(-1\), so the tangent needs slope:`, N(1, 'm='), ''), S(T`\(y'=2x+2a\), at 2: \(4+2a=1\Rightarrow a=\)`, N(-1.5, 'a='), '')] }] }; } });

  ex.push({ num: '71', title: 'Tangent to x√(25 − x²)', lesson: 'deriv-rules', similar: [['deriv-rules', 1], ['deriv-intro', 2]], method: ['Product rule, with the chain rule for the root.', 'Then point + slope → line.'],
    gen: function () { return { context: T`\(f(x)=x\sqrt{25-x^2}\) at \(x=4\).`, parts: [{ label: '', q: 'Tangent line y = mx + q.', steps: [
      S('f(4) =', N(12, 'f(4)='), ''), S(T`\(f'(x)=\sqrt{25-x^2}-\frac{x^2}{\sqrt{25-x^2}}=\frac{25-2x^2}{\sqrt{25-x^2}}\). \(f'(4)=\)`, N(-7 / 3, "f'(4)="), ''), S('m, q:', E.TUP([-7 / 3, 64 / 3]), T`\(y=-\frac73x+\frac{64}3\)`)] }] }; } });

  ex.push({ num: '72', title: 'Find k for a parallel tangent', lesson: 'deriv-rules', similar: [['deriv-rules', 3]], method: ['Parallel to y = x means slope 1.', T`\(f'(x)=\frac{3x^2}{x^3+k}\) (chain rule); set \(f'(2)=1\).`],
    gen: function () { return { context: T`\(f(x)=\ln(x^3+k)\), tangent at \(x=2\) parallel to \(y=x\).`, parts: [{ label: '', q: 'Find k.', steps: [S(T`\(\frac{12}{8+k}=1\Rightarrow k=\)`, N(4, 'k='), '')] }] }; } });

  ex.push({ num: '73', title: 'Match functions with their derivatives', lesson: 'deriv-intro', vary: true, similar: [['deriv-intro', 4]],
    method: ['Where f rises, f′ is above the axis; where f falls, f′ is below.', 'Where f has a top or a bottom (flat tangent), f′ crosses zero.', 'Where f is very steep, f′ is far from 0; a vertical asymptote in f′ means f becomes vertical there.'],
    gen: function (R, orig) {
      var fs = [
        { n: 'ln(x+3)', f: function (x) { return Math.log(x + 3); }, d: function (x) { return 1 / (x + 3); }, why: 'always rising, steep near x = −3, flattening out: its derivative is positive, huge near −3 and decreasing towards 0' },
        { n: 'S-curve', f: function (x) { return Math.atan(x); }, d: function (x) { return 1 / (1 + x * x); }, why: 'always rising, steepest at 0: its derivative is a positive bump with its top at 0' },
        { n: 'wave', f: Math.sin, d: Math.cos, why: 'tops and bottoms at about ±1.6: its derivative crosses zero there, positive in the middle' },
        { n: 'steep valley', f: function (x) { return 4 * Math.pow(x - 0.7, 4) - 2; }, d: function (x) { return 16 * Math.pow(x - 0.7, 3); }, why: 'falls very steeply, flat bottom at 0.7, then rises very steeply: its derivative crosses zero at 0.7 and shoots up' }];
      var order = orig ? [0, 1, 2, 3] : R.shuffle([0, 1, 2, 3]), dOrder = orig ? [3, 2, 1, 0] : R.shuffle([0, 1, 2, 3]);
      var Lf = 'ABCD', Ld = 'abcd';
      var id = orig ? 'o' : R.seed;
      var mini = function (fn, name, k, yr, tag) { return '<figure class="mini-plot"><figcaption>' + name + '</figcaption>' + MS.plot({ id: 'e73' + tag + name + id, w: 220, h: 170, x: [-4, 4], y: yr, tick: 2, label: 'graph ' + name, fns: [{ name: name, f: fn, from: k === 0 ? -2.99 : null }] }) + '</figure>'; };
      var p1 = order.map(function (k, i) { return mini(fs[k].f, Lf[i], k, [-3, 3], 'f'); }).join('');
      var p2 = dOrder.map(function (k, i) { return mini(fs[k].d, Ld[i], k, [-3, 4], 'd'); }).join('');
      var choices = dOrder.map(function (k, i) { return 'graph ' + Ld[i]; });
      return { context: '<p>Four functions A–D, and their derivatives a–d in a different order.</p><p class="muted">Functions</p><div class="plot-grid">' + p1 + '</div><p class="muted">Derivatives</p><div class="plot-grid">' + p2 + '</div>',
        parts: order.map(function (k, i) { return { label: 'Function ' + Lf[i], q: T`Which graph is the derivative of ${Lf[i]}?`, steps: [S('Where is it rising, falling, flat?', MC(choices, dOrder.indexOf(k), true), 'Function ' + Lf[i] + ' is ' + fs[k].why + '.')] }; }) };
    } });

  ex.push({ num: '74', title: 'Implicit curve 2y = 1 + xy³', lesson: 'implicit-diff', similar: [['implicit-diff', 1]], method: ['Check the point by substituting.', T`Differentiate both sides with respect to \(x\); a \(y\)-term gets a \(y'\); \(xy^3\) needs the product rule.`, T`Solve for \(y'\), plug in the point, write the tangent.`],
    gen: function () { return { context: T`\(2y=1+xy^3\).`, parts: [
      { label: '(a)', q: 'Is (1, 1) on the curve?', steps: [S('Left side 2·1 and right side 1 + 1·1³:', E.TUP([2, 2]), 'Equal: yes.')] },
      { label: '(b)', q: T`\(y'\) at \((1,1)\).`, steps: [S(T`\(2y'=y^3+3xy^2y'\Rightarrow y'=\frac{y^3}{2-3xy^2}\). At \((1,1)\):`, N(-1, "y'="), '')] },
      { label: '(c)', q: 'Tangent line y = mx + q.', steps: [S('m, q:', E.TUP([-1, 2]), T`\(y=-x+2\)`)] }] }; } });

  ex.push({ num: '75', title: 'Explicit vs implicit: rs + ln s = 1', lesson: 'implicit-diff', similar: [['implicit-diff', 4]], method: ['Explicit: solve for r, then differentiate (quotient rule).', T`Implicit: differentiate with respect to \(s\): \(r's+r+\frac1s=0\).`, 'Substitute r to see both answers agree.'],
    gen: function () { return { context: T`\(rs+\ln s=1\).`, parts: [
      { label: '(a)', q: 'Explicit r(s).', steps: [S('Solve for r:', MC([P(T`r=\frac{1-\ln s}{s}`), P(T`r=1-\frac{\ln s}{s}`), P(T`r=\frac{1}{s}-\ln s`)], 0), '')] },
      { label: '(b)', q: 'r′ explicitly.', steps: [S("Quotient rule. Type r'(s):", F(function (o) { return (ln(o.s) - 2) / (o.s * o.s); }, T`\frac{\ln s-2}{s^2}`, '(ln(s)-2)/s^2', ['s'], { s: [0.5, 4] }, "r'="), '')] },
      { label: '(c)', q: 'r′ implicitly; check.', steps: [S(T`\(r's+r+\frac1s=0\Rightarrow r'=-\frac{r+1/s}{s}\). At \(s=1\) (then \(r=1\)):`, N(-2, "r'="), T`Explicit formula at \(s=1\): \(\frac{0-2}{1}=-2\) ✓`)] }] }; } });

  ex.push({ num: '76', title: 'Implicit differentiation drill', lesson: 'implicit-diff', similar: [['implicit-diff', 1], ['implicit-diff', 0]], method: ['Differentiate both sides with respect to x.', 'Every y-term: usual derivative × y′. Products: product rule.', 'Collect the y′ terms on one side and solve.', 'To check a formula, evaluate it at a point on the curve.'],
    gen: function () { return { parts: [
      { label: '(a)', q: T`\(e^y-x-y=0\)`, steps: [S(T`\(e^yy'-1-y'=0\). Which is \(y'\)?`, MC([P(T`\frac{1}{e^y-1}`), P(T`e^y-1`), P(T`\frac{1}{e^y}`)], 0), ''), S(T`Value at the point with \(y=1\) (so \(x=e-1\)):`, N(1 / (Math.E - 1), "y'="), '')] },
      { label: '(b)', q: T`\(x=3y+y^3\)`, steps: [S(T`\(1=3y'+3y^2y'\). Which is \(y'\)?`, MC([P(T`\frac{1}{3+3y^2}`), P(T`3+3y^2`), P(T`\frac{1-3y^2}{3}`)], 0), ''), S('Value at y = 1 (x = 4):', N(1 / 6, "y'="), '')] },
      { label: '(c)', q: T`\(x^3+y^3=3xy\)`, steps: [S(T`\(3x^2+3y^2y'=3y+3xy'\). Which is \(\frac{dy}{dx}\)?`, MC([P(T`\frac{y-x^2}{y^2-x}`), P(T`\frac{x^2-y}{y^2-x}`), P(T`\frac{y}{x}`)], 0), T`and \(\frac{dx}{dy}=\frac{y^2-x}{y-x^2}\)`), S(T`At \((1.5,1.5)\) (on the curve):`, N(-1, "y'="), '')] },
      { label: '(d)', q: T`\(rs+\ln s=1\): \(\frac{dr}{ds}\)`, steps: [S('At s = 1 (r = 1):', N(-2, T`\frac{dr}{ds}=`), T`\(\frac{dr}{ds}=-\frac{rs+1}{s^2}\)`)] },
      { label: '(e)', q: T`\(x^2+ay^2=1\)`, steps: [S(T`\(2x+2ayy'=0\Rightarrow y'=\)`, MC([P(T`-\frac{x}{ay}`), P(T`-\frac{ax}{y}`), P(T`\frac{x}{ay}`)], 0), ''), S(T`With \(a=4\) at \((0.6,0.4)\):`, N(-0.375, "y'="), '')] }] }; } });

  ex.push({ num: '77', title: 'A circle in disguise', lesson: 'implicit-diff', similar: [['implicit-diff', 2], ['implicit', 1]], method: ['Substitute y = 2 to find the points.', T`Implicit derivative: \(2x+2yy'-2+2y'=0\Rightarrow y'=-\frac{x-1}{y+1}\).`, 'Parallel: equal slopes. Parallel to the y-axis: vertical tangent, the denominator is 0.', 'Complete the squares to recognise the curve.'],
    gen: function () { return { context: T`\(x^2+y^2-2x+2y=23\).`, parts: [
      { label: '(a)', q: 'Points with y = 2.', steps: [S(T`\(x^2-2x+8=23\Rightarrow x^2-2x-15=0\)`, E.SET([5, -3], 'x='), '(5, 2) and (−3, 2)')] },
      { label: '(b)', q: 'Tangents at both points and their intersection.', steps: [S(T`\(y'=-\frac{x-1}{y+1}\) at \((5,2)\) and \((-3,2)\):`, E.TUP([-4 / 3, 4 / 3]), T`\(y=-\frac43x+\frac{26}3\) and \(y=\frac43x+6\)`), S('Intersection (x, y):', E.TUP([1, 22 / 3]), T`\((1,\frac{22}3)\)`)] },
      { label: '(c)', q: T`Tangent parallel to \(3x+4y=0\) (slope \(-\frac34\)).`, steps: [S(T`\(\frac{x-1}{y+1}=\frac34\), so \((x-1,y+1)=\pm(3,4)\). The two x-values:`, E.SET([4, -2], 'x='), '(4, 3) and (−2, −5)')] },
      { label: '(d)', q: 'Tangent parallel to the y-axis.', steps: [S(T`Vertical: \(y+1=0\). Then \((x-1)^2=25\):`, E.SET([6, -4], 'x='), '(6, −1) and (−4, −1)')] },
      { label: '(e)', q: 'What curve is it?', steps: [S(T`\((x-1)^2+(y+1)^2=25\). Centre and radius (x, y, r):`, E.TUP([1, -1, 5]), 'A circle with centre (1, −1) and radius 5.')] }] }; } });

  ex.push({ num: '78', title: 'Consumption function', lesson: 'marginal', similar: [['marginal', 3], ['marginal', 4]], method: ['Average rate of change: (C(15) − C(10)) / 5, the slope of the secant.', 'Marginal propensity to consume: the derivative dC/dI, the slope of the tangent.', 'Interpret with units: billion euro.'],
    gen: function () { var C = function (I) { return 20 + sq(8 * I); }; return { context: T`\(C=20+\sqrt{8I}\) (billion €), \(I\ge10\).`, parts: [
      { label: '(b)–(d)', q: 'Average rate of change from I = 10 to I = 15.', steps: [S('C(10), C(15):', E.TUP([C(10), C(15)]), ''), S('Average rate:', N((C(15) - C(10)) / 5, '='), 'Between 10 and 15 billion income, each extra billion income adds on average about 0.40 billion consumption: the slope of the secant.')] },
      { label: '(e)–(g)', q: 'Marginal propensity to consume at I = 10.', steps: [S(T`\(\frac{dC}{dI}=\frac{8}{2\sqrt{8I}}\). At 10:`, N(4 / sq(80), '='), 'At an income of 10 billion, about 45% of a small extra income is consumed: the slope of the tangent.')] }] }; } });

  ex.push({ num: '79', title: 'Marginal cost', lesson: 'marginal', similar: [['marginal', 1], ['marginal', 2]], method: ['Marginal cost = dc/dq (quotient rule here).', 'Δc/Δq over [3, 4] is an average, not a marginal value.', 'For “does not exceed”: solve c′(q) ≤ 2.5 (units of €1000).'],
    gen: function () { var c = function (q) { return 5 * q * q / (q + 3) + 5; }; return { context: T`\(c=\frac{5q^2}{q+3}+5\) (€1000, \(q\) in 1000 pieces).`, parts: [
      { label: '(a)–(b)', q: 'Marginal cost at q = 3.', steps: [S(T`\(c'(q)=\frac{5(q^2+6q)}{(q+3)^2}\). At 3:`, N(3.75, "c'(3)="), 'At 3000 pieces, 1000 extra pieces cost about €3750 extra.')] },
      { label: '(c)–(d)', q: 'Δc/Δq on [3, 4].', steps: [S(T`\(\frac{c(4)-c(3)}{1}\)`, N(c(4) - c(3), '='), 'Going from 3000 to 4000 pieces costs on average about €3929 per 1000 pieces.')] },
      { label: '(e)', q: 'For which q is the marginal cost at most €2500?', steps: [S(T`\(\frac{5(q^2+6q)}{(q+3)^2}\le2.5\iff q^2+6q-9\le0\). Largest q:`, N(-3 + sq(18), 'q\\le'), T`\(q\in[0;\ 1.243]\)`)] }] }; } });

  ex.push({ num: '80', title: 'Elasticity of q = 20 − 2p', lesson: 'elasticity', similar: [['elasticity', 0], ['elasticity', 1]], method: [T`\(\eta=\frac pq\cdot\frac{dq}{dp}=\frac{-2p}{20-2p}\).`, 'Compare |η| with 1. At q = 0 the elasticity is −∞.'],
    gen: function () { var pts = [[0, 0, 3], [2, -0.25, 2], [5, -1, 1], [8, -4, 0]]; var parts = pts.map(function (t) { return { label: 'p = ' + t[0], q: T`Elasticity at \(p=${t[0]}\).`, steps: [S(T`\(\eta=\frac{-2\cdot${t[0]}}{${20 - 2 * t[0]}}\)`, N(t[1], T`\eta=`), ''), S('Classify:', MC(['elastic', 'unit elasticity', 'inelastic', 'perfectly inelastic'], t[2], true), '')] }; });
      parts.push({ label: 'p = 10', q: T`Elasticity at \(p=10\).`, steps: [S('q = 0: dividing by 0.', MC(['perfectly elastic (η = −∞)', 'perfectly inelastic', 'unit elasticity'], 0, true), '')] });
      return { context: T`\(q=20-2p\).`, parts: parts }; } });

  ex.push({ num: '81', title: 'Revenue and elasticity', lesson: 'elasticity', similar: [['elasticity', 3], ['marginal', 1]], method: ['Revenue r = p·q; marginal revenue = dr/dq.', 'Elasticity needs q as a function of p: solve the inverse demand for q.', T`\(\frac{dr}{dp}=q(1+\eta)\), and \(\Delta r\approx\frac{dr}{dp}\Delta p\).`],
    gen: function () { return { context: T`\(p=5-0.1q\).`, parts: [
      { label: '(a)–(c)', q: 'Marginal revenue at q = 5.', steps: [S(T`\(r=5q-0.1q^2\Rightarrow r'(q)=5-0.2q\). At 5:`, N(4, "r'(5)="), 'Selling one more unit at q = 5 brings in about 4 extra.')] },
      { label: '(d)', q: 'Elasticity at p = 3.', steps: [S(T`\(q=50-10p\), \(q(3)=20\), \(\eta=\frac{3}{20}\cdot(-10)\)`, N(-1.5, T`\eta=`), 'Elastic.')] },
      { label: '(e)', q: 'Price up slightly: revenue?', steps: [S('Elastic demand:', MC(['revenue decreases', 'revenue increases'], 0, true), T`\(\frac{dr}{dp}=q(1+\eta)<0\)`)] },
      { label: '(f)', q: 'Estimate Δr for p: 3 → 3.06.', steps: [S(T`\(\frac{dr}{dp}=20(1-1.5)=-10\); \(\Delta r\approx-10\cdot0.06\)`, N(-0.6, T`\Delta r\approx`), '')] },
      { label: '(g)', q: 'Exact Δr.', steps: [S(T`\(r(p)=p(50-10p)\): \(r(3.06)-r(3)\)`, N(3.06 * 19.4 - 60, T`\Delta r=`), '−0.636')] }] }; } });

  ex.push({ num: '82', title: 'Demand 3q + 4p = 10', lesson: 'elasticity', similar: [['elasticity', 2], ['elasticity', 4]], method: ['Make p explicit for revenue in terms of q; make q explicit for elasticity.', 'The limit of the average rate as Δq → 0 is the derivative: the marginal revenue.', '%Δq ≈ η · %Δp.'],
    gen: function () { var r = function (q) { return (10 * q - 3 * q * q) / 4; }; return { context: T`\(3q+4p=10\).`, parts: [
      { label: '(a)–(b)', q: 'Average rate of change of r at q = 0.75, Δq = 0.1.', steps: [S(T`\(r=\frac{10q-3q^2}{4}\). \(\frac{r(0.85)-r(0.75)}{0.1}\)`, N((r(0.85) - r(0.75)) / 0.1, '='), '')] },
      { label: '(c)–(e)', q: 'The limit value (marginal revenue) at q = 0.75.', steps: [S('It is called the derivative, economically the marginal revenue. dr/dq at 0.75:', N(1.375, T`\frac{dr}{dq}=`), '')] },
      { label: '(f)', q: 'Elasticity at p = 1.', steps: [S(T`\(q=\frac{10-4p}{3}\), \(q(1)=2\), \(\frac{dq}{dp}=-\frac43\)`, N(-2 / 3, T`\eta=`), 'Inelastic.')] },
      { label: '(g)', q: 'Price +0.25%: % change in demand?', steps: [S(T`\(-\frac23\cdot0.25\)`, N(-1 / 6, T`\%\Delta q\approx`, { unit: '%' }), '')] },
      { label: '(h)', q: 'Revenue when the price rises slightly from 1?', steps: [S('Inelastic:', MC(['revenue increases', 'revenue decreases'], 0, true), '')] },
      { label: '(i)', q: 'Price with unit elasticity.', steps: [S(T`\(\frac{-4p}{10-4p}=-1\)`, N(1.25, 'p='), '')] }] }; } });

  ex.push({ num: '83', title: 'Aluminium doors', lesson: 'elasticity', similar: [['elasticity', 5]], method: ['Estimate the elasticity from data: %Δq / %Δp.', T`Then \(\frac{dr}{dp}=q(1+\eta)\) estimates the revenue change for +1 in price.`],
    gen: function () { return { context: '500 doors at $80; at $75, 50 more doors.', parts: [
      { label: '(a)', q: 'Estimate η.', steps: [S(T`\(\frac{50/500}{-5/80}\)`, N(-1.6, T`\eta\approx`), '')] },
      { label: '(b)', q: 'Revenue change if the price rises by $1.', steps: [S(T`\(500(1-1.6)\)`, N(-300, T`\Delta r\approx`), 'About $300 less.')] }] }; } });

  ex.push({ num: '84', title: 'Demand q = 250 − 0.5p', lesson: 'elasticity', similar: [['elasticity', 0], ['elasticity', 3]], method: [T`\(\eta=\frac{-0.5p}{250-0.5p}\).`, 'Elastic: |η| > 1. Perfectly inelastic: η = 0.', T`\(\%\Delta q\approx\eta\,\%\Delta p\); \(\Delta r\approx q(1+\eta)\Delta p\).`],
    gen: function () { return { context: T`\(q=250-0.5p\), \(0\le p<500\).`, parts: [
      { label: '(a)', q: 'Price levels where demand is elastic.', steps: [S(T`\(0.5p>250-0.5p\iff p>\)`, N(250, 'p>'), T`\(]250,500[\)`), S('There, a price increase makes revenue…', MC(['decrease', 'increase'], 0, true), '')] },
      { label: '(c)', q: 'Perfectly inelastic?', steps: [S('η = 0 when p =', N(0, 'p='), '')] },
      { label: '(d)', q: 'Elasticity at p = 200.', steps: [S(T`\(\frac{-100}{150}\)`, N(-2 / 3, T`\eta=`), 'Inelastic.')] },
      { label: '(e)', q: 'Price 200 → 197: % change in quantity?', steps: [S(T`\(\%\Delta p=-1.5\%\), so \(\%\Delta q\approx-\frac23\cdot(-1.5)\)`, N(1, T`\%\Delta q\approx`, { unit: '%' }), '+1%')] },
      { label: '(f)', q: 'Revenue change?', steps: [S(T`Inelastic, price down: revenue down. \(\Delta r\approx150\cdot\frac13\cdot(-3)\)`, N(-150, T`\Delta r\approx`), '')] }] }; } });

  MS.addSheet({ id: 't3q', topic: 't3', title: 'Derivatives: exercises', sub: 'Exercises 63–84: computing, tangent lines, implicit differentiation, applications', exercises: ex });
})();
