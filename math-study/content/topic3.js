/* Topic 3 — Derivatives (MB A, slides 3.1–3.5). Every theory section has a course version (body) and a plain-words version (simple). */
(function () {
  'use strict';
  var T = String.raw, H = MS.h, fmt = H.fmt;
  var ln = Math.log, E_ = Math.E;

  /* ---------- helpers for writing terms like 3x^2, 2/x, 5√x ---------- */
  function mono(c, n, v) {
    v = v || 'x';
    var a = Math.abs(c), s = '';
    if (n === 0) s = fmt(a);
    else if (n === 0.5) s = (a === 1 ? '' : fmt(a)) + T`\sqrt{${v}}`;
    else if (n === -0.5) s = T`\frac{${fmt(a)}}{\sqrt{${v}}}`;
    else if (n < 0) s = T`\frac{${fmt(a)}}{${v}${n === -1 ? '' : '^{' + fmt(-n) + '}'}}`;
    else s = (a === 1 ? '' : fmt(a)) + v + (n === 1 ? '' : '^{' + fmt(n) + '}');
    return { neg: c < 0, s: s };
  }
  function sum(terms, v) {
    var out = '';
    terms.forEach(function (t) { if (t[0] === 0) return; var m = mono(t[0], t[1], v); out += out === '' ? (m.neg ? '-' : '') + m.s : (m.neg ? ' - ' : ' + ') + m.s; });
    return out || '0';
  }
  function FN(f, show, expr, dom, vars, prompt) { return { type: 'fn', ans: f, show: show, expr: expr, dom: dom || { x: [0.3, 2.7] }, vars: vars || ['x'], prompt: prompt || "f'(x)=" }; }
  function P_(s) { return T`\(${s}\)`; }

  /* ===================== 3.1 Introducing the derivative ===================== */
  var intro = {
    id: 'deriv-intro', code: '3.1', title: 'Introducing the derivative',
    summary: 'Slope of a curve, average vs instantaneous rate of change, tangent lines.',
    formulas: [
      { n: 'Slope of a line', t: T`m=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}`, plain: 'how much you go up for every step to the right.' },
      { n: 'Average rate of change', t: T`\frac{\Delta y}{\Delta x}=\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}`, plain: 'the slope of the secant line: the average change per unit over a stretch.' },
      { n: 'Derivative (definition)', t: T`f'(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}`, plain: 'make the stretch tiny: the average becomes the change right at that point.' },
      { n: 'Notations', t: T`\begin{aligned}f'(x_0)&=\frac{df}{dx}(x_0)\\ &=\frac{dy}{dx}\Big|_{x=x_0}=y'(x_0)\end{aligned}`, plain: 'all mean the same: the slope at x₀.' },
      { n: 'Tangent line at x₀', t: T`y-f(x_0)=f'(x_0)\,(x-x_0)`, plain: 'a straight line through the point, with the slope of the curve there.' },
      { n: 'Sign of the derivative', t: T`\begin{aligned}f'>0&:\ \text{rising}\\ f'<0&:\ \text{falling}\\ f'=0&:\ \text{flat}\end{aligned}` }
    ],
    learn: [
      { h: 'Slope of a curve', widget: 'slope',
        simple: T`<p>A straight line has <strong>one</strong> slope everywhere. A curve does not: in some places it is steep, in others flat, sometimes it goes down.</p>
<p>So we ask: <em>how steep is the curve right at this point?</em> Put a ruler against the curve so that it just touches it there. That ruler is the <strong>tangent line</strong>. Its slope is the slope of the curve at that point, and we call it the <strong>derivative</strong>, written \(f'(x)\).</p>
<p>Play with the picture: drag the point. When the curve goes up, \(f'\) is positive; when it goes down, negative; at the top it is exactly 0. The bottom graph shows all those slopes together: that is the <strong>derivative function</strong> \(f'\).</p>`,
        body: T`<p>The slope of a line through \((x_1,y_1)\) and \((x_2,y_2)\) is the difference quotient \(\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}\). A line has the same slope everywhere.</p>
<p>The slope of a curve differs from point to point. For \(f(x)=\frac1x\): the slope at 2 is the slope of the tangent line at \((2,f(2))\), which is \(-0.25\); the slope at 0.5 is \(-4\). This slope is called the <strong>derivative</strong> of \(f\) at that point: \(f'(2)=-0.25\), \(f'(0.5)=-4\).</p>
<p>Since the slope varies, we get a new function \(f':x\mapsto f'(x)\), the <strong>derivative function</strong>. Where \(f\) is increasing, \(f'>0\); the steeper, the larger \(f'\).</p>` },
      { h: 'Average and instantaneous rate of change', widget: 'secant',
        simple: T`<p>Think of a car trip. You drive 120 km in 2 hours: your <strong>average speed</strong> is 60 km/h. But your speedometer shows how fast you go <strong>right now</strong>. That speedometer reading is the derivative.</p>
<p>The town grows as \(N=40+t^2\) (thousands of people, \(t\) years after 2020). From 2023 to 2028 it grows 55 thousand in 5 years: on average 11 thousand per year. That average is the slope of the line through the two points: the <strong>secant</strong>.</p>
<p>Now make the period shorter and shorter (2 years, 1 year, 1 month, 1 day…). The averages settle down to <strong>6</strong>. That number is the growth speed <em>at the moment</em> \(t=3\): \(N'(3)=6\) thousand people per year. In the picture: shrink \(\Delta t\) and watch the secant turn into the tangent.</p>`,
        body: T`<p>For \(N=40+t^2\) (population in thousands, \(t\) in years from 1 Jan 2020): from \(t=3\) to \(t=8\), \(\Delta N=N(8)-N(3)=55\) over \(\Delta t=5\): the <strong>average rate of change</strong> is \(\frac{\Delta N}{\Delta t}=11\), the slope of the secant line.</p>
<p>Over \([3,3+\Delta t]\): \(\Delta N=(3+\Delta t)^2+40-49=6\Delta t+\Delta t^2\), so \(\frac{\Delta N}{\Delta t}=6+\Delta t\). The limit as \(\Delta t\to0\) is the <strong>instantaneous rate of change</strong>: \(\lim_{\Delta t\to0}\frac{\Delta N}{\Delta t}=6\), written \(N'(3)=\frac{dN}{dt}(3)=6\).</p>
<p>The secant line tends to the <strong>tangent line</strong> at \((3,49)\); its slope is the derivative. In general \(f'(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}\). Note: \(\frac{dN}{dt}\) is not a fraction; \(dN\) and \(dt\) mean nothing on their own.</p>` },
      { h: 'Tangent line and where the derivative fails',
        simple: T`<p>Once you know the slope at a point, the tangent line is easy: it goes through the point \((x_0,f(x_0))\) and has slope \(f'(x_0)\). Fill in \(y-f(x_0)=f'(x_0)(x-x_0)\) and tidy up to \(y=mx+q\).</p>
<p>Sometimes there is no derivative: when the tangent is <strong>vertical</strong> (a vertical line has no slope), or when the graph has a <strong>sharp corner</strong> (two different tangents, so no single slope).</p>
<p>On the GC: <span class="kbd">2nd</span> <span class="kbd">CALC</span> → <span class="kbd">6: dy/dx</span>, then type the \(x\)-value.</p>`,
        body: T`<p>The tangent line at \((x_0,f(x_0))\) passes through that point with slope \(f'(x_0)\): \(y-f(x_0)=f'(x_0)(x-x_0)\).</p>
<p>The derivative does not always exist: at a point with a vertical tangent (no slope) or with a corner (two one-sided tangents), \(f\) is <strong>not differentiable</strong>.</p>
<p>GC: <span class="kbd">Y=</span> enter \(f\); <span class="kbd">2nd</span> <span class="kbd">CALC</span> → 6: dy/dx; enter the \(x\)-value.</p>` }
    ],
    pitfalls: [
      'The secant (average over a stretch) is not the tangent (at one point). Read the question: “over the period” or “at the moment”?',
      T`\(f'(x_0)\) is a number (a slope); \(f(x_0)\) is a height. Do not mix them up in the tangent line formula.`,
      T`In \(\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}\), expand the brackets fully before dividing by \(\Delta x\).`
    ],
    examples: [
      { t: 'Average growth', p: T`\(N=40+t^2\). Find the average growth per year from 2023 \((t=3)\) to 2028 \((t=8)\).`, s: [
        T`\(N(8)=104\), \(N(3)=49\), so \(\Delta N=55\) (thousand).`, T`\(\Delta t=5\): \(\frac{\Delta N}{\Delta t}=\frac{55}{5}=11\): on average 11 000 people per year.`] },
      { t: 'Derivative from the definition', p: T`Revenue \(r=100q-q^2\). Compute \(\frac{dr}{dq}(20)\) using only the definition.`, s: [
        T`\(r(20+\Delta q)-r(20)=100(20+\Delta q)-(20+\Delta q)^2-(2000-400)\).`,
        T`Expand: \(2000+100\Delta q-400-40\Delta q-\Delta q^2-1600=60\Delta q-\Delta q^2\).`,
        T`Divide by \(\Delta q\): \(60-\Delta q\).`, T`Let \(\Delta q\to0\): \(\frac{dr}{dq}(20)=60\).`] },
      { t: 'Slopes on a parabola', p: T`\(f(x)=-0.25x^2+2x\). Find \(f'(0)\), \(f'(6)\) and where \(f'(x)=0\).`, s: [
        T`With the rules of 3.2: \(f'(x)=-0.5x+2\). (Or read the tangent slopes from the graph.)`, T`\(f'(0)=2\), \(f'(6)=-1\).`, T`\(-0.5x+2=0\Rightarrow x=4\): the top of the parabola.`] },
      { t: 'Tangent line', p: T`Find the tangent line to \(f(x)=\frac1x\) at \(x=2\).`, s: [
        T`Point: \(f(2)=0.5\). Slope: \(f'(x)=-\frac1{x^2}\), so \(f'(2)=-0.25\).`, T`\(y-0.5=-0.25(x-2)\Rightarrow y=-0.25x+1\).`] }
    ],
    practice: [
      { name: 'Average rate of change', gen: function (R) {
        var a = R.nz(-3, 3), b = R.int(-6, 6), c = R.int(-5, 10), x1 = R.int(-2, 4), x2 = x1 + R.int(1, 4);
        var f = function (x) { return a * x * x + b * x + c; };
        return { q: T`\(f(x)=${H.poly([a, b, c])}\). Find the average rate of change of \(f\) from \(x=${x1}\) to \(x=${x2}\).`, type: 'num', ans: (f(x2) - f(x1)) / (x2 - x1), prompt: T`\frac{\Delta y}{\Delta x}=`,
          hint: 'Slope of the secant: difference in heights divided by difference in x.',
          sol: [T`\(f(${x2})=${f(x2)}\), \(f(${x1})=${f(x1)}\).`, T`\(\frac{${f(x2)}-(${f(x1)})}{${x2}-(${x1})}=${fmt((f(x2) - f(x1)) / (x2 - x1))}\).`] };
      } },
      { name: 'Derivative from the definition', gen: function (R) {
        var a = R.nz(-3, 3), b = R.int(-6, 6), c = R.int(-5, 9), x0 = R.int(-3, 4), d = 2 * a * x0 + b;
        return { q: T`Use the definition to find \(f'(${x0})\) for \(f(x)=${H.poly([a, b, c])}\).`, type: 'num', ans: d, prompt: T`f'(${x0})=`,
          hint: T`Work out \(f(${x0}+h)-f(${x0})\), divide by \(h\), then let \(h\to0\).`,
          sol: [T`\(f(${x0}+h)-f(${x0})=${a}\big((${x0}+h)^2-${x0 * x0}\big)${b ? H.signed(b) + 'h' : ''}=${H.poly([a, d, 0], 'h')}\).`, T`Divide by \(h\): \(${d}${H.signed(a)}h\).`, T`Let \(h\to0\): \(f'(${x0})=${d}\).`] };
      } },
      { name: 'Tangent line', gen: function (R) {
        var kind = R.pick(['quad', 'quad', 'inv']);
        if (kind === 'inv') {
          var k = R.pick([1, 2, 4, 6]), x0 = R.pick([1, 2, -1, -2, 3]), y0 = k / x0, m = -k / (x0 * x0);
          return { q: T`Find the tangent line \(y=mx+q\) to \(f(x)=\frac{${k}}{x}\) at \(x=${x0}\). Enter \(m, q\).`, type: 'tuple', ans: [m, y0 - m * x0],
            sol: [T`Point \((${x0},\ ${fmt(y0)})\). \(f'(x)=-\frac{${k}}{x^2}\Rightarrow m=${fmt(m)}\).`, T`\(q=y_0-mx_0=${fmt(y0)}-(${fmt(m)})(${x0})=${fmt(y0 - m * x0)}\).`] };
        }
        var a = R.nz(-2, 2), b = R.int(-5, 5), c = R.int(-4, 6), x1 = R.int(-2, 3), y1 = a * x1 * x1 + b * x1 + c, m1 = 2 * a * x1 + b;
        return { q: T`Find the tangent line \(y=mx+q\) to \(f(x)=${H.poly([a, b, c])}\) at \(x=${x1}\). Enter \(m, q\).`, type: 'tuple', ans: [m1, y1 - m1 * x1],
          hint: T`Slope \(m=f'(${x1})\); then use the point \((${x1}, f(${x1}))\).`,
          sol: [T`\(f(${x1})=${y1}\), \(f'(x)=${H.poly([2 * a, b])}\Rightarrow m=${m1}\).`, T`\(y-${y1}=${m1}(x-${x1})\Rightarrow y=${H.poly([m1, y1 - m1 * x1])}\).`] };
      } },
      { name: 'Where is the slope 0?', gen: function (R) {
        var a = R.nz(-3, 3), x0 = R.int(-4, 5), b = -2 * a * x0, c = R.int(-5, 5);
        return { q: T`For which \(x\) is \(f'(x)=0\) if \(f(x)=${H.poly([a, b, c])}\)?`, type: 'num', ans: x0, prompt: 'x=',
          sol: [T`\(f'(x)=${H.poly([2 * a, b])}\).`, T`\(${H.poly([2 * a, b])}=0\Rightarrow x=${x0}\): the ${a < 0 ? 'top' : 'bottom'} of the parabola.`] };
      } },
      { name: 'Read the meaning', gen: function (R) {
        var x0 = R.int(1, 9), v = R.pick([-3, -1.5, 2, 4, 0]);
        var ch = ['f is rising at x = ' + x0, 'f is falling at x = ' + x0, 'f has a horizontal tangent at x = ' + x0, 'f(' + x0 + ') = ' + v];
        var ans = v > 0 ? 0 : v < 0 ? 1 : 2;
        return { q: T`You are told \(f'(${x0})=${v}\). What does that tell you?`, type: 'mc', choices: ch, ans: ans, keepOrder: true,
          sol: [T`\(f'(${x0})\) is the slope of the tangent at \(x=${x0}\), not the height \(f(${x0})\).`, v > 0 ? 'A positive slope: rising.' : v < 0 ? 'A negative slope: falling.' : 'Slope 0: a horizontal tangent.'] };
      } }
    ],
    course: [
      { q: T`\(f(x)=-0.25x^2+2x\): find \(f'(0)\), \(f'(6)\), and \(x\) with \(f'(x)=0\).`, a: T`\(2\), \(-1\), \(x=4\).` },
      { q: T`Revenue \(r=100q-q^2\): compute \(\frac{dr}{dq}(20)\) with the definition, then check with the GC.`, a: T`\(60\).` }
    ]
  };

  /* ===================== 3.2 Computing derivatives ===================== */
  var rules = {
    id: 'deriv-rules', code: '3.2', title: 'Computing derivatives',
    summary: 'Basic rules, product and quotient rule, chain rule.',
    formulas: [
      { n: 'Constant', t: T`c'=0`, plain: 'a flat line has slope 0.' },
      { n: 'Power rule', t: T`\left(x^r\right)'=r\,x^{r-1}`, plain: 'bring the power down in front, then lower the power by 1.' },
      { n: 'Exponential', t: T`\left(e^x\right)'=e^x,\qquad \left(b^x\right)'=\ln b\cdot b^x` },
      { n: 'Logarithm', t: T`\left(\ln x\right)'=\frac1x,\qquad \left(\log_bx\right)'=\frac{1}{x\ln b}` },
      { n: 'Constant multiple & sum', t: T`(cf)'=c\,f',\qquad (f\pm g)'=f'\pm g'`, plain: 'numbers in front stay; do each term separately.' },
      { n: 'Product rule', t: T`(f\cdot g)'=f'\cdot g+f\cdot g'`, plain: '(derivative of the first × second) + (first × derivative of the second).' },
      { n: 'Quotient rule', t: T`\left(\frac fg\right)'=\frac{f'\cdot g-f\cdot g'}{g^2}`, plain: '(low · d-high − high · d-low) over low squared.' },
      { n: 'Chain rule', t: T`\begin{gathered}\big(g(f(x))\big)'=g'\big(f(x)\big)\cdot f'(x)\\ \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}\end{gathered}`, plain: 'derivative of the outside (keep the inside as it is) × derivative of the inside.' }
    ],
    learn: [
      { h: 'The basic recipes',
        simple: T`<p>You do not have to use limits every time. There is a short list of <strong>recipes</strong>:</p>
<ul><li><strong>A number on its own</strong> disappears: \((7)'=0\).</li><li><strong>Powers</strong>: bring the power down, take 1 off: \((x^5)'=5x^4\). Roots and fractions are powers too: \(\sqrt x=x^{1/2}\), \(\frac1{x^2}=x^{-2}\).</li><li>\(e^x\) is its own derivative. \(\ln x\) becomes \(\frac1x\).</li><li>Numbers in front just stay: \((3x^2)'=3\cdot2x=6x\). And in a sum you do each piece separately.</li></ul>
<p>So \(\left(4x^3-\frac2x+5\right)'=12x^2+\frac2{x^2}\). Rewrite first (roots and fractions as powers), then apply the recipe.</p>`,
        body: T`<p>Basic derivatives: \(c'=0\); \((x^r)'=rx^{r-1}\) for every real \(r\); \((e^x)'=e^x\), \((b^x)'=\ln b\cdot b^x\); \((\ln x)'=\frac1x\), \((\log_bx)'=\frac1{x\ln b}\).</p>
<p>Combinations: \((cf)'=cf'\) and \((f\pm g)'=f'\pm g'\). Example: \((2\log_2x)'=\frac{2}{x\ln2}\).</p>` },
      { h: 'Product and quotient',
        simple: T`<p>When two pieces are <strong>multiplied</strong>, you cannot just take the derivative of each. Use the product rule: take turns. First you differentiate the first piece and leave the second alone, then the other way round, and add:</p>
<p>\((x^2e^x)'=\underbrace{2x}_{\text{first}'}\cdot e^x+x^2\cdot\underbrace{e^x}_{\text{second}'}=x(x+2)e^x\).</p>
<p>For a <strong>fraction</strong> the rhyme is “low d-high minus high d-low, over low squared”: \(\left(\frac{e^x}{x^2}\right)'=\frac{e^x\cdot x^2-e^x\cdot2x}{x^4}=\frac{e^x(x-2)}{x^3}\).</p>
<p>Tip: if the bottom is just a number, it is not a real fraction: \(\left(\frac{3x^2-1}{2}\right)'=\frac{6x}{2}=3x\).</p>`,
        body: T`<p>Product rule: \((f\cdot g)'=f'g+fg'\). Example: \((x^2e^x)'=2xe^x+x^2e^x=x(x+2)e^x\).</p>
<p>Quotient rule: \(\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\). Example: \(\left(\frac{e^x}{x^2}\right)'=\frac{e^x(x-2)}{x^3}\).</p>` },
      { h: 'The chain rule',
        simple: T`<p>Some functions are a function <strong>inside</strong> another function, like an onion: \((x^2+1)^2\) is “something squared”, and the something is \(x^2+1\).</p>
<p>Recipe: <strong>peel from the outside in</strong>.</p><ol><li>Differentiate the outer layer as if the inside were just one letter \(u\): \((u^2)'=2u\).</li><li>Put the inside back: \(2(x^2+1)\).</li><li><strong>Multiply by the derivative of the inside</strong>: \(\cdot\,2x\).</li></ol>
<p>Result: \(2(x^2+1)\cdot2x=4x(x^2+1)\). Forgetting step 3 is the most common mistake.</p>
<p>More: \((e^{x^2})'=e^{x^2}\cdot2x\), \((\ln(x^3))'=\frac1{x^3}\cdot3x^2=\frac3x\), \((\ln x)^3\) gives \(3(\ln x)^2\cdot\frac1x\).</p>`,
        body: T`<p>For a composition \(y=g(f(x))\): \(\big(g(f(x))\big)'=g'(f(x))\cdot f'(x)\), or with \(u=f(x)\): \(\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}\).</p>
<p>Example: \(\left((x^2+1)^2\right)'=2(x^2+1)\cdot(x^2+1)'=4x(x^2+1)\), the same as expanding first.</p>
<p>Always start from the <strong>outermost operation</strong>: \(\left(\log_2(x^2+5x)\right)'=\frac{1}{(x^2+5x)\ln2}\cdot(2x+5)=\frac{2x+5}{x(x+5)\ln2}\); \(\left((2x+1)e^{x^2}\right)'=2e^{x^2}+(2x+1)e^{x^2}\cdot2x=2e^{x^2}(2x^2+x+1)\).</p>` }
    ],
    pitfalls: [
      T`\((fg)'\neq f'g'\). Use the product rule.`,
      T`Chain rule: do not forget to multiply by the derivative of the inside: \((e^{3x})'=3e^{3x}\), not \(e^{3x}\).`,
      T`\((e^x)'=e^x\) but \((x^e)'=e\,x^{e-1}\): which one is the variable, the base or the exponent?`,
      T`Rewrite roots and fractions as powers first: \(\frac{1}{\sqrt q}=q^{-1/2}\).`
    ],
    examples: [
      { t: 'Powers in disguise', p: T`Differentiate \(y=\sqrt[4]{x}\) and \(q=\frac{1}{\sqrt L}\).`, s: [
        T`\(\sqrt[4]x=x^{1/4}\Rightarrow y'=\tfrac14x^{-3/4}\).`, T`\(\frac1{\sqrt L}=L^{-1/2}\Rightarrow\frac{dq}{dL}=-\tfrac12L^{-3/2}\).`] },
      { t: 'Product rule', p: T`Differentiate \(x^2\ln x\).`, s: [T`\(f=x^2\), \(g=\ln x\): \(f'=2x\), \(g'=\frac1x\).`, T`\(f'g+fg'=2x\ln x+x^2\cdot\frac1x=2x\ln x+x\).`] },
      { t: 'Quotient rule', p: T`Differentiate \(\dfrac{x^2+1}{x^2-1}\).`, s: [T`High \(x^2+1\) (derivative \(2x\)), low \(x^2-1\) (derivative \(2x\)).`, T`\(\dfrac{2x(x^2-1)-(x^2+1)2x}{(x^2-1)^2}=\dfrac{-4x}{(x^2-1)^2}\).`] },
      { t: 'Chain rule', p: T`Differentiate \(\log_2(x^2+5x)\).`, s: [T`Outside: \(\log_2 u\), derivative \(\frac1{u\ln2}\). Inside: \(u=x^2+5x\), derivative \(2x+5\).`, T`\(\dfrac{1}{(x^2+5x)\ln2}\cdot(2x+5)=\dfrac{2x+5}{x(x+5)\ln2}\).`] },
      { t: 'Product and chain together', p: T`Differentiate \((2x+1)e^{x^2}\).`, s: [T`Outermost: a product. \((2x+1)'=2\), \((e^{x^2})'=e^{x^2}\cdot2x\) (chain rule).`, T`\(2e^{x^2}+(2x+1)e^{x^2}2x=2e^{x^2}(2x^2+x+1)\).`] },
      { t: 'Course exercises', p: T`a) \(\frac{d}{dx}\sqrt{ax^2+bx+c}\) b) \(\left(e^{-t^2/2}\right)'\) c) \(\big(\ln(3-x)-\ln(3+x)\big)'\)`, s: [
        T`a) \(\dfrac{2ax+b}{2\sqrt{ax^2+bx+c}}\).`, T`b) \(e^{-t^2/2}\cdot(-t)=-te^{-t^2/2}\).`, T`c) \(\frac{-1}{3-x}-\frac1{3+x}=\dfrac{6}{(x-3)(x+3)}\).`] }
    ],
    practice: [
      { name: 'Power rule', gen: function (R) {
        var pows = R.sample([4, 3, 2, 0.5, -1, -2, 1.5], 2), a = R.nz(-6, 6), b = R.nz(-5, 5), c = R.int(-9, 9);
        var t = [[a, pows[0]], [b, pows[1]], [c, 0]], d = [[a * pows[0], pows[0] - 1], [b * pows[1], pows[1] - 1]];
        var f = function (o) { return a * pows[0] * Math.pow(o.x, pows[0] - 1) + b * pows[1] * Math.pow(o.x, pows[1] - 1); };
        var ex = '(' + a + ')*' + pows[0] + '*x^(' + (pows[0] - 1) + ')+(' + b + ')*' + pows[1] + '*x^(' + (pows[1] - 1) + ')';
        return { q: T`Differentiate \(f(x)=${sum(t)}\).`, type: 'fn', ans: f, expr: ex, vars: ['x'], dom: { x: [0.3, 2.7] }, prompt: "f'(x)=", show: T`\(f'(x)=${sum(d)}\)`,
          hint: T`Write every term as \(c\,x^r\) (roots: \(x^{1/2}\), \(\frac1{x^n}=x^{-n}\)), then \(r\,c\,x^{r-1}\).`,
          sol: [T`As powers: ${t.filter(function (u) { return u[1] !== 0; }).map(function (u) { return T`\(${fmt(u[0])}x^{${fmt(u[1])}}\)`; }).join(' and ')}; the constant disappears.`, T`\(f'(x)=${sum(d)}\).`] };
      } },
      { name: 'Product rule', gen: function (R) {
        var n = R.pick([1, 2, 3]), kind = R.pick(['exp', 'ln', 'lin']);
        var xn = n === 1 ? 'x' : 'x^{' + n + '}';
        if (kind === 'exp') return { q: T`Differentiate \(f(x)=${xn}e^x\).`, type: 'fn', ans: function (o) { return (n * Math.pow(o.x, n - 1) + Math.pow(o.x, n)) * Math.exp(o.x); }, expr: n + '*x^(' + (n - 1) + ')*e^x+x^' + n + '*e^x',
          vars: ['x'], prompt: "f'(x)=", show: T`\(f'(x)=${n === 1 ? '' : n}${n - 1 > 1 ? 'x^{' + (n - 1) + '}' : n - 1 === 1 ? 'x' : ''}e^x+${xn}e^x\)`, hint: T`\((fg)'=f'g+fg'\) with \(f=${xn}\), \(g=e^x\).`,
          sol: [T`\(f'=${n}${n > 1 ? 'x^{' + (n - 1) + '}' : ''}\), \(g'=e^x\).`, T`Result: \(${n}${n > 1 ? 'x^{' + (n - 1) + '}' : ''}e^x+${xn}e^x=${n > 1 ? 'x^{' + (n - 1) + '}' : ''}(x+${n})e^x\).`] };
        if (kind === 'ln') return { q: T`Differentiate \(f(x)=${xn}\ln x\).`, type: 'fn', ans: function (o) { return n * Math.pow(o.x, n - 1) * ln(o.x) + Math.pow(o.x, n - 1); }, expr: n + '*x^(' + (n - 1) + ')*ln(x)+x^(' + (n - 1) + ')',
          vars: ['x'], prompt: "f'(x)=", show: T`\(f'(x)=${n}${n > 1 ? 'x^{' + (n - 1) + '}' : ''}\ln x+${n > 1 ? (n - 1 > 1 ? 'x^{' + (n - 1) + '}' : 'x') : '1'}\)`, hint: T`\(g=\ln x\Rightarrow g'=\frac1x\).`,
          sol: [T`\(f'g=${n}${n > 1 ? 'x^{' + (n - 1) + '}' : ''}\ln x\), \(fg'=${xn}\cdot\frac1x\).`, T`Simplify: \(${xn}\cdot\frac1x=${n > 1 ? (n - 1 > 1 ? 'x^{' + (n - 1) + '}' : 'x') : '1'}\).`] };
        var a = R.nz(-4, 4), b = R.int(-5, 5);
        return { q: T`Differentiate \(f(x)=(${H.poly([a, b])})e^x\).`, type: 'fn', ans: function (o) { return (a + a * o.x + b) * Math.exp(o.x); }, expr: '(' + a + '+' + a + '*x+(' + b + '))*e^x',
          vars: ['x'], prompt: "f'(x)=", show: T`\(f'(x)=(${H.poly([a, a + b])})e^x\)`, sol: [T`\(${a}\cdot e^x+(${H.poly([a, b])})e^x\).`, T`\(=(${H.poly([a, a + b])})e^x\).`] };
      } },
      { name: 'Quotient rule', gen: function (R) {
        var kind = R.pick(['lin', 'lin', 'lnx', 'expx']);
        if (kind === 'lin') {
          var a = R.nz(-4, 4), b = R.int(-5, 5), c = R.nz(-3, 3), d = R.nz(-5, 5); if (a * d - b * c === 0) d += 1;
          var num = a * d - b * c;
          return { q: T`Differentiate \(f(x)=\dfrac{${H.poly([a, b])}}{${H.poly([c, d])}}\).`, type: 'fn', ans: function (o) { return num / Math.pow(c * o.x + d, 2); }, expr: num + '/(' + c + '*x+(' + d + '))^2',
            vars: ['x'], dom: { x: [-d / c + 0.5, -d / c + 3] }, prompt: "f'(x)=", show: T`\(f'(x)=\dfrac{${num}}{(${H.poly([c, d])})^2}\)`, hint: 'low · d-high − high · d-low, over low squared.',
            sol: [T`\(\dfrac{${a}(${H.poly([c, d])})-(${H.poly([a, b])})\cdot${c}}{(${H.poly([c, d])})^2}\).`, T`The \(x\)-terms cancel: numerator \(${a}\cdot${d}-${b}\cdot${c}=${num}\).`] };
        }
        if (kind === 'lnx') return { q: T`Differentiate \(f(x)=\dfrac{\ln x}{x}\).`, type: 'fn', ans: function (o) { return (1 - ln(o.x)) / (o.x * o.x); }, expr: '(1-ln(x))/x^2', vars: ['x'], prompt: "f'(x)=",
          show: T`\(f'(x)=\dfrac{1-\ln x}{x^2}\)`, sol: [T`\(\dfrac{\frac1x\cdot x-\ln x\cdot1}{x^2}=\dfrac{1-\ln x}{x^2}\).`] };
        var n = R.pick([1, 2, 3]);
        return { q: T`Differentiate \(f(x)=\dfrac{e^x}{x^{${n}}}\).`, type: 'fn', ans: function (o) { return Math.exp(o.x) * (o.x - n) / Math.pow(o.x, n + 1); }, expr: 'e^x*(x-' + n + ')/x^' + (n + 1), vars: ['x'], prompt: "f'(x)=",
          show: T`\(f'(x)=\dfrac{e^x(x-${n})}{x^{${n + 1}}}\)`, sol: [T`\(\dfrac{e^x\cdot x^{${n}}-e^x\cdot${n}x^{${n - 1}}}{x^{${2 * n}}}\).`, T`Factor out \(e^xx^{${n - 1}}\): \(\dfrac{e^x(x-${n})}{x^{${n + 1}}}\).`] };
      } },
      { name: 'Chain rule', gen: function (R) {
        var kind = R.pick(['pow', 'exp', 'ln', 'sqrt', 'lnpow']), a = R.nz(-4, 4), b = R.nz(-5, 5);
        if (kind === 'pow') { var n = R.pick([2, 3, 4, 5]);
          return { q: T`Differentiate \(f(x)=(${H.poly([a, b])})^{${n}}\).`, type: 'fn', ans: function (o) { return n * a * Math.pow(a * o.x + b, n - 1); }, expr: n * a + '*(' + a + '*x+(' + b + '))^' + (n - 1), vars: ['x'], prompt: "f'(x)=",
            show: T`\(f'(x)=${n * a}(${H.poly([a, b])})^{${n - 1}}\)`, hint: T`Outside: \(u^{${n}}\). Inside: \(${H.poly([a, b])}\), derivative \(${a}\).`,
            sol: [T`Outside: \(${n}u^{${n - 1}}\) with \(u=${H.poly([a, b])}\).`, T`Times the inside’s derivative \(${a}\): \(${n * a}(${H.poly([a, b])})^{${n - 1}}\).`] }; }
        if (kind === 'exp') { var k = R.nz(-3, 3);
          return { q: T`Differentiate \(f(x)=e^{${k === 1 ? '' : k === -1 ? '-' : k}x^2}\).`, type: 'fn', ans: function (o) { return 2 * k * o.x * Math.exp(k * o.x * o.x); }, expr: 2 * k + '*x*e^(' + k + '*x^2)', vars: ['x'], dom: { x: [-1.2, 1.2] }, prompt: "f'(x)=",
            show: T`\(f'(x)=${2 * k}x\,e^{${k === 1 ? '' : k === -1 ? '-' : k}x^2}\)`, sol: [T`\((e^u)'=e^u\), inside \(u=${k}x^2\) with \(u'=${2 * k}x\).`, T`\(f'(x)=e^{${k}x^2}\cdot${2 * k}x\).`] }; }
        if (kind === 'ln') { var c = R.pick([1, 2, 3, 5]), a2 = Math.abs(a);
          return { q: T`Differentiate \(f(x)=\ln(${a2 === 1 ? '' : a2}x^2+${c})\).`, type: 'fn', ans: function (o) { return 2 * a2 * o.x / (a2 * o.x * o.x + c); }, expr: 2 * a2 + '*x/(' + a2 + '*x^2+' + c + ')', vars: ['x'], dom: { x: [-2, 2] }, prompt: "f'(x)=",
            show: T`\(f'(x)=\dfrac{${2 * a2}x}{${a2 === 1 ? '' : a2}x^2+${c}}\)`, sol: [T`\((\ln u)'=\frac1u\cdot u'\) with \(u'=${2 * a2}x\).`] }; }
        if (kind === 'sqrt') { var c2 = R.pick([1, 4, 9]), a3 = Math.abs(a);
          return { q: T`Differentiate \(f(x)=\sqrt{${a3 === 1 ? '' : a3}x^2+${c2}}\).`, type: 'fn', ans: function (o) { return a3 * o.x / Math.sqrt(a3 * o.x * o.x + c2); }, expr: a3 + '*x/sqrt(' + a3 + '*x^2+' + c2 + ')', vars: ['x'], dom: { x: [-2, 2] }, prompt: "f'(x)=",
            show: T`\(f'(x)=\dfrac{${a3 === 1 ? '' : a3}x}{\sqrt{${a3 === 1 ? '' : a3}x^2+${c2}}}\)`, sol: [T`\((\sqrt u)'=\frac{1}{2\sqrt u}\cdot u'\) with \(u'=${2 * a3}x\).`, T`\(\frac{${2 * a3}x}{2\sqrt{\cdots}}=\frac{${a3 === 1 ? '' : a3}x}{\sqrt{\cdots}}\).`] }; }
        var m = R.pick([2, 3, 4]);
        return { q: T`Differentiate \(f(x)=(\ln x)^{${m}}\).`, type: 'fn', ans: function (o) { return m * Math.pow(ln(o.x), m - 1) / o.x; }, expr: m + '*ln(x)^' + (m - 1) + '/x', vars: ['x'], dom: { x: [1.2, 4] }, prompt: "f'(x)=",
          show: T`\(f'(x)=\dfrac{${m}(\ln x)^{${m - 1}}}{x}\)`, sol: [T`Outside \(u^{${m}}\), inside \(\ln x\): \(${m}(\ln x)^{${m - 1}}\cdot\frac1x\).`] };
      } },
      { name: 'Derivative at a point', gen: function (R) {
        var pick = R.pick([
          [T`x^3-4x`, function (x) { return 3 * x * x - 4; }, 2, T`3x^2-4`],
          [T`\frac1x`, function (x) { return -1 / (x * x); }, 5, T`-\frac1{x^2}`],
          [T`x^2e^x`, function (x) { return x * (x + 2) * Math.exp(x); }, 1, T`x(x+2)e^x`],
          [T`\ln(x^2+1)`, function (x) { return 2 * x / (x * x + 1); }, 2, T`\frac{2x}{x^2+1}`],
          [T`\sqrt{x^2+3x+1}`, function (x) { return (2 * x + 3) / (2 * Math.sqrt(x * x + 3 * x + 1)); }, 1, T`\frac{2x+3}{2\sqrt{x^2+3x+1}}`],
          [T`\frac{x}{x+1}`, function (x) { return 1 / Math.pow(x + 1, 2); }, 1, T`\frac{1}{(x+1)^2}`],
          [T`10\ln(x^2+2x+10)`, function (x) { return 10 * (2 * x + 2) / (x * x + 2 * x + 10); }, 8, T`\frac{10(2x+2)}{x^2+2x+10}`]]);
        return { q: T`\(f(x)=${pick[0]}\). Compute \(f'(${pick[2]})\).`, type: 'num', ans: pick[1](pick[2]), prompt: T`f'(${pick[2]})=`,
          sol: [T`\(f'(x)=${pick[3]}\).`, T`\(f'(${pick[2]})\approx${fmt(pick[1](pick[2]))}\).`] };
      } },
      { name: 'Which rule first?', gen: function (R) {
        var it = R.pick([[T`x^3\ln x`, 1], [T`\frac{x^2+1}{x-3}`, 2], [T`e^{5x^2}`, 3], [T`(4x-1)^7`, 3], [T`3x^4-\frac2x`, 0], [T`\ln(\ln x)`, 3], [T`\sqrt{x}\,e^x`, 1], [T`\frac{e^x}{1+e^x}`, 2]]);
        return { q: T`What is the first rule you need for \(${it[0]}\)?`, type: 'mc', keepOrder: true, choices: ['Sum and power rules only', 'Product rule', 'Quotient rule', 'Chain rule'], ans: it[1],
          sol: ['Look at the outermost operation: ' + ['a sum of powers', 'two factors multiplied', 'a fraction with x below', 'a function inside another function'][it[1]] + '.'] };
      } }
    ],
    course: [
      { q: T`a) \(\frac{d}{dx}\sqrt{ax^2+bx+c}\) b) \(\left(e^{-t^2/2}\right)'\) c) \(\big(\ln(3-x)-\ln(3+x)\big)'\)`, a: T`a) \(\frac{2ax+b}{2\sqrt{ax^2+bx+c}}\) b) \(-te^{-t^2/2}\) c) \(\frac{6}{(x-3)(x+3)}\)` }
    ]
  };

  /* ===================== 3.3 Interpreting rate of change ===================== */
  var marg = {
    id: 'marginal', code: '3.3', title: 'Interpreting rate of change',
    summary: 'Local linear approximation; marginal cost, revenue, utility, propensity to consume.',
    formulas: [
      { n: 'Local linear approximation', t: T`\Delta y\approx\frac{dy}{dx}\cdot\Delta x=f'(x_0)\,\Delta x`, plain: 'change in output ≈ slope × change in input (only for small changes).' },
      { n: 'Estimate a value', t: T`f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\,\Delta x` },
      { n: 'Marginal revenue / cost / utility', t: T`\frac{dr}{dq},\qquad\frac{dc}{dq},\qquad\frac{dU}{dq}`, plain: 'the extra revenue / cost / utility of (about) one more unit.' },
      { n: 'Propensity to consume and save', t: T`\frac{dC}{dI},\qquad \frac{dS}{dI}=1-\frac{dC}{dI}`, plain: 'of one extra euro of income: the part spent and the part saved.' }
    ],
    learn: [
      { h: 'The derivative as “change per unit”',
        simple: T`<p>For a straight line \(c=2+0.5q\), each extra unit always costs exactly 0.5 more.</p>
<p>For a curve, zoom in far enough and it looks like a straight line: its tangent. So for a <strong>small</strong> step you can pretend the curve is that tangent line:</p>
<p style="text-align:center">change in \(y\) ≈ slope × change in \(x\)</p>
<p>Example: you know \(f(1)=2.5\) and the slope there \(f'(1)=0.5\). What is \(f(1.8)\) roughly? Walk 0.8 to the right along the tangent: \(2.5+0.5\cdot0.8=2.9\).</p>
<p>Three warnings: the slope depends on <strong>where</strong> you start, the answer is only <strong>approximate</strong>, and it only works for <strong>small</strong> steps.</p>`,
        body: T`<p>For a linear function \(c=2+0.5q\): \(\Delta c=0.5\,\Delta q\); the slope is the extra cost of one unit, everywhere.</p>
<p>For a general curve, the change along the curve is approximated by the change along the tangent (<strong>local linear approximation</strong>): if \(\Delta x\) is small, \(\frac{\Delta y}{\Delta x}\approx\frac{dy}{dx}\), so \(\Delta y\approx f'(x_0)\Delta x\).</p>
<p>Example: \(f(1)=2.5\), \(f'(1)=0.5\): \(f(1.8)\approx2.5+0.5(1.8-1)=2.9\).</p>
<p>Interpretation: if \(x\) changes by a small amount from \(x_0\), \(y\) changes by approximately \(f'(x_0)\) times that amount; if 1 unit counts as small, \(y\) changes by about \(f'(x_0)\) units. Differences with a line: it depends on \(x_0\), it is an approximation, and only for small changes.</p>` },
      { h: 'Marginal quantities in economics',
        simple: T`<p>Economists say <strong>marginal</strong> when they mean <strong>derivative</strong>. It answers: “what does <em>one more</em> unit add?”</p>
<ul><li><strong>Marginal cost</strong> \(\frac{dc}{dq}\): extra cost of producing one more unit.</li><li><strong>Marginal revenue</strong> \(\frac{dr}{dq}\): extra money from selling one more unit.</li><li><strong>Marginal utility</strong> \(\frac{dU}{dq}\): extra satisfaction from consuming one more unit.</li><li><strong>Marginal propensity to consume</strong> \(\frac{dC}{dI}\): of one extra euro income, how much is spent. The rest is saved: \(\frac{dS}{dI}=1-\frac{dC}{dI}\).</li></ul>
<p>Always say it with the real units and the starting point, e.g. “at 8 units, one more unit costs about €2000 extra”.</p>`,
        body: T`<p><strong>Marginal revenue</strong> \(\frac{dr}{dq}\). For \(r=100q-q^2\): \(r'(q)=100-2q\), \(r'(20)=60\): starting from \(q=20\), a small change in quantity changes revenue by about 60 times that change.</p>
<p><strong>Marginal cost</strong> \(\frac{dc}{dq}\). For \(c=10\ln(q^2+2q+10)\) (in €1000): \(\frac{dc}{dq}=\frac{10(2q+2)}{q^2+2q+10}\); at \(q=8\): \(\frac{180}{90}=2\): about €2000 per extra unit. Going from 8 to 7.5: \(\Delta c\approx2\cdot(-0.5)=-1\) (exact: \(-1.02279\)).</p>
<p><strong>Marginal utility</strong> \(\frac{dU}{dq}\). <strong>Marginal propensity to consume</strong> \(\frac{dC}{dI}\), <strong>to save</strong> \(\frac{dS}{dI}=1-\frac{dC}{dI}\) since \(S=I-C\).</p>` }
    ],
    pitfalls: [
      'The derivative gives an approximation for small changes only; the exact change needs f(new) − f(old).',
      'Always state the starting point: the marginal cost at q = 8 is not the marginal cost at q = 20.',
      'Watch the units: c in thousands of euro means a marginal cost of 2 is €2000.'
    ],
    examples: [
      { t: 'Estimate a value', p: T`\(f(1)=2.5\) and \(f'(1)=0.5\). Estimate \(f(1.8)\).`, s: [T`\(\Delta x=0.8\), so \(\Delta y\approx0.5\cdot0.8=0.4\).`, T`\(f(1.8)\approx2.5+0.4=2.9\).`] },
      { t: 'Marginal cost', p: T`\(c=10\ln(q^2+2q+10)\) in €1000. Find the marginal cost at \(q=8\) and estimate the change in cost if output goes from 8 to 7.5.`, s: [
        T`\(\frac{dc}{dq}=\frac{10(2q+2)}{q^2+2q+10}\Rightarrow\frac{dc}{dq}\big|_{q=8}=\frac{180}{90}=2\).`, T`Interpretation: at \(q=8\), one more unit costs about €2000.`, T`\(\Delta c\approx2\cdot(-0.5)=-1\): about €1000 less (exact: €1022.79 less).`] },
      { t: 'Marginal utility', p: T`\(U=q^r\) (\(r>0\)). The marginal utility at \(q=2\) is twice that at \(q=8\). Find \(r\).`, s: [
        T`\(\frac{dU}{dq}=rq^{r-1}\). Condition: \(r\,2^{r-1}=2\cdot r\,8^{r-1}\).`, T`Cancel \(r\), take \(\log_2\): \(r-1=1+3(r-1)\).`, T`So \(r=\frac12\).`] },
      { t: 'Propensity to consume', p: T`\(C=\frac{3(I^2+150I)}{5(I+50)}\) (billion €). Marginal propensities at \(I=120\)?`, s: [
        T`Quotient rule: \(\frac{dC}{dI}=\frac{3(I^2+100I+7500)}{5(I+50)^2}\).`, T`At 120: \(\approx0.7037\); to save: \(1-0.7037=0.2963\).`, T`Of an extra (small) amount of income, about 70% is consumed and 30% saved. For very high incomes \(\frac{dC}{dI}\to0.6\).`] }
    ],
    practice: [
      { name: 'Local linear approximation', gen: function (R) {
        var x0 = R.int(1, 10), A = R.int(-5, 20), B = R.pick([-2, -0.5, 0.5, 1.5, 3, 4]), h = R.pick([0.1, 0.2, 0.3, -0.2, 0.5]);
        return { q: T`\(f(${x0})=${A}\) and \(f'(${x0})=${B}\). Estimate \(f(${fmt(x0 + h)})\).`, type: 'num', ans: A + B * h, prompt: T`f(${fmt(x0 + h)})\approx`,
          sol: [T`\(\Delta x=${fmt(h)}\), \(\Delta y\approx${B}\cdot${fmt(h)}=${fmt(B * h)}\).`, T`\(f(${fmt(x0 + h)})\approx${A}${H.signed(B * h)}=${fmt(A + B * h)}\).`] };
      } },
      { name: 'Marginal cost or revenue', gen: function (R) {
        if (R.chance()) {
          var a = R.pick([0.5, 1, 2]), b = R.pick([3, 5, 10]), F = R.pick([50, 100]), q0 = R.int(2, 20);
          return { q: T`Cost \(c(q)=${fmt(a)}q^2+${b}q+${F}\). Find the marginal cost at \(q=${q0}\).`, type: 'num', ans: 2 * a * q0 + b, prompt: T`c'(${q0})=`,
            sol: [T`\(c'(q)=${fmt(2 * a)}q+${b}\).`, T`\(c'(${q0})=${fmt(2 * a * q0 + b)}\): producing one more unit at \(q=${q0}\) costs about ${fmt(2 * a * q0 + b)} extra.`] };
        }
        var p = R.pick([50, 100, 80]), k = R.pick([0.5, 1, 2]), qq = R.int(5, 20);
        return { q: T`Inverse demand \(p=${p}-${fmt(k)}q\). Find the marginal revenue at \(q=${qq}\).`, type: 'num', ans: p - 2 * k * qq, prompt: T`r'(${qq})=`,
          sol: [T`\(r=pq=${p}q-${fmt(k)}q^2\).`, T`\(r'(q)=${p}-${fmt(2 * k)}q\Rightarrow r'(${qq})=${fmt(p - 2 * k * qq)}\).`] };
      } },
      { name: 'Estimate a change', gen: function (R) {
        var M = R.pick([2, 3.5, 12, 40, 0.8]), dq = R.pick([0.5, -0.5, 0.2, -0.25, 1]), what = R.pick(['cost', 'revenue']);
        return { q: T`At the current output the marginal ${what} is ${M} (thousand euro per unit). Estimate the change in ${what} if output changes by ${fmt(dq)} units.`, type: 'num', ans: M * dq, prompt: T`\Delta\approx`, unit: 'thousand euro',
          sol: [T`\(\Delta\approx\text{marginal}\times\Delta q=${M}\cdot${fmt(dq)}=${fmt(M * dq)}\).`] };
      } },
      { name: 'Propensity to consume and save', gen: function (R) {
        if (R.chance()) { var m = R.pick([0.6, 0.72, 0.85, 0.9]);
          return { q: T`The marginal propensity to consume is ${m}. What is the marginal propensity to save?`, type: 'num', ans: 1 - m, prompt: T`\frac{dS}{dI}=`, sol: [T`\(\frac{dS}{dI}=1-\frac{dC}{dI}=${fmt(1 - m)}\).`] }; }
        var a = R.pick([10, 20]), k = R.pick([2, 8, 18]), I = R.pick([8, 18, 50]);
        return { q: T`\(C=${a}+\sqrt{${k}I}\). Find the marginal propensity to consume at \(I=${I}\).`, type: 'num', ans: k / (2 * Math.sqrt(k * I)), prompt: T`\frac{dC}{dI}=`,
          sol: [T`Chain rule: \(\frac{dC}{dI}=\frac{${k}}{2\sqrt{${k}I}}\).`, T`At \(I=${I}\): \(\frac{${k}}{2\sqrt{${k * I}}}\approx${fmt(k / (2 * Math.sqrt(k * I)))}\).`] };
      } },
      { name: 'Interpret a marginal value', gen: function (R) {
        var q0 = R.int(5, 50), M = R.pick([3, 12, 40]);
        return { q: T`\(\frac{dc}{dq}\big|_{q=${q0}}=${M}\) (cost in euro). Which interpretation is correct?`, type: 'mc',
          choices: [T`Starting from ${q0} units, one more unit costs approximately €${M} extra.`, T`Producing ${q0} units costs €${M}.`, T`Every extra unit always costs exactly €${M}.`, T`The average cost per unit is €${M}.`], ans: 0,
          sol: ['A derivative is a rate of change at one point: approximate, for small changes, starting from that level.'] };
      } }
    ],
    course: [
      { q: T`\(U=q^r\): the marginal utility at \(q=2\) is twice that at \(q=8\). a) Interpret. b) Find \(r\).`, a: T`a) An extra unit at 2 units gives about twice the extra utility as at 8 units. b) \(r=\frac12\).` },
      { q: T`\(C=\frac{3(I^2+150I)}{5(I+50)}\): a) domain (with \(C\le I\)) b) marginal propensities at \(I=120\) c) for very high income.`, a: T`a) \([100,+\infty[\) b) 0.7037 and 0.2963 c) \(0.6\).` }
    ]
  };

  /* ===================== 3.4 Elasticity ===================== */
  var elas = {
    id: 'elasticity', code: '3.4', title: 'Elasticity',
    summary: 'Percentage changes, price elasticity of demand, revenue.',
    formulas: [
      { n: 'Relative and % change', t: T`\frac{\Delta y}{y_1},\qquad \frac{\Delta y}{y_1}\cdot100\%` },
      { n: 'Price elasticity of demand', t: T`\eta=\frac{p}{q}\cdot\frac{dq}{dp}`, plain: '% change in demand when the price goes up 1%.' },
      { n: 'Approximation', t: T`\frac{\Delta q}{q}\cdot100\%\approx\eta\cdot\frac{\Delta p}{p}\cdot100\%` },
      { n: 'Arc elasticity (estimate)', t: T`\eta\approx\frac{\%\ \text{change in }q}{\%\ \text{change in }p}` },
      { n: 'Classification', t: T`\begin{aligned}|\eta|>1&:\ \text{elastic}\\ |\eta|=1&:\ \text{unit elasticity}\\ |\eta|<1&:\ \text{inelastic}\\ \eta=0&:\ \text{perfectly inelastic}\end{aligned}` },
      { n: 'Revenue', t: T`\frac{dr}{dp}=q\,(1+\eta)`, plain: 'inelastic: raising the price raises revenue; elastic: it lowers revenue.' }
    ],
    learn: [
      { h: 'Why percentages?',
        simple: T`<p>“Demand drops by 10 units when the price goes up €1”: is that a lot? For a product selling 20 units at €2, huge. For one selling 10 000 units at €500, nothing. Absolute numbers depend on the scale.</p>
<p>Percentages do not. <strong>Elasticity</strong> answers: <em>if the price goes up 1%, by what % does demand change?</em></p>
<p>\(\eta=-6\) means: price +1% → demand −6%. Customers are very touchy. \(\eta=-0.3\) means: price +1% → demand only −0.3%. Customers hardly care.</p>
<p>The formula is just the derivative with two correction factors: \(\eta=\frac pq\cdot\frac{dq}{dp}\). In this course always keep the minus sign.</p>`,
        body: T`<p>Absolute change \(\Delta y=y_2-y_1\); relative change \(\frac{\Delta y}{y_1}\); percentage change \(\frac{\Delta y}{y_1}\cdot100\%\).</p>
<p>From \(\Delta q\approx\frac{dq}{dp}\Delta p\): divide by \(q\) and multiply and divide by \(p\): \(\frac{\Delta q}{q}\approx\frac pq\frac{dq}{dp}\cdot\frac{\Delta p}{p}\). The <strong>price elasticity of demand</strong> is \(\eta=\frac pq\frac{dq}{dp}\).</p>
<p>Interpretation: if \(p\) increases by a small percentage, \(q\) changes by approximately \(\eta\) times that percentage; if 1% is small: \(\eta\) is the approximate % change in demand for a 1% price increase.</p>
<p>Example: \(q=p^2-40p+400\), \(p=15\): \(q=25\), \(\frac{dq}{dp}=2p-40=-10\), \(\eta=\frac{15}{25}(-10)=-6\).</p>
<p>Point vs arc elasticity: from data, \(\eta\approx\frac{\%\Delta q}{\%\Delta p}\); e.g. price +5%, demand −2%: \(\eta\approx-0.4\). Usually \(\frac{dq}{dp}<0\), so \(\eta<0\); always keep the sign.</p>` },
      { h: 'Elastic or inelastic, and what it means for revenue', widget: 'elastic',
        simple: T`<p>Look at the size of \(\eta\) (ignore the minus sign):</p>
<ul><li><strong>Bigger than 1: elastic.</strong> Customers react strongly. If you raise the price, you lose so many customers that revenue goes <strong>down</strong>.</li><li><strong>Exactly 1: unit elasticity.</strong> The two effects cancel: revenue is at its top.</li><li><strong>Smaller than 1: inelastic.</strong> Customers barely react. Raising the price brings in <strong>more</strong> revenue.</li><li><strong>0: perfectly inelastic</strong>; \(\infty\): perfectly elastic.</li></ul>
<p>In the picture, revenue \(p\cdot q\) is the blue rectangle. Slide the price: at low prices (inelastic) raising the price makes the rectangle bigger; at high prices (elastic) smaller. For a straight demand line the slope is the same everywhere, but the elasticity is not!</p>`,
        body: T`<div class="table-wrap"><table class="mini"><tbody><tr><td>\(\eta=-\infty\)</td><td>perfectly elastic</td></tr><tr><td>\(-\infty<\eta<-1\)</td><td>elastic: demand responds strongly</td></tr><tr><td>\(\eta=-1\)</td><td>unit elasticity</td></tr><tr><td>\(-1<\eta<0\)</td><td>inelastic: demand responds weakly</td></tr><tr><td>\(\eta=0\)</td><td>perfectly inelastic</td></tr></tbody></table></div>
<p>Revenue \(r=p\cdot q(p)\): product rule gives \(\frac{dr}{dp}=q+p\frac{dq}{dp}=q(1+\eta)\). Elastic: \(\frac{dr}{dp}<0\), a small price increase lowers revenue; unit: \(\frac{dr}{dp}=0\); inelastic: \(\frac{dr}{dp}>0\), revenue increases.</p>
<p>Example \(q=8-0.5p\): \(\eta=\frac{-0.5p}{q}\). At \(p=4\): \(\eta=-\frac13\) (inelastic), \(\frac{dr}{dp}=6\cdot\frac23=4\). At \(p=12\): \(\eta=-3\) (elastic), \(\frac{dr}{dp}=2\cdot(-2)=-4\). The derivative of a linear demand is constant; the elasticity is not.</p>
<p>Other elasticities: income elasticity of demand \(\frac Iq\frac{dq}{dI}\), price elasticity of supply \(\frac pq\frac{dq}{dp}\).</p>` }
    ],
    pitfalls: [
      'Keep the minus sign: η = −2, not 2.',
      'Elastic/inelastic depends on |η| compared to 1, not on the slope of the demand line.',
      T`\(\eta=\frac pq\frac{dq}{dp}\), with \(q\) as a function of \(p\). If you get \(p\) in terms of \(q\), solve for \(q\) first.`
    ],
    examples: [
      { t: 'Chocolate cakes', p: T`\(q=p^2-40p+400\). Find and interpret the elasticity at \(p=15\).`, s: [T`\(q(15)=25\), \(\frac{dq}{dp}=2p-40=-10\).`, T`\(\eta=\frac{15}{25}\cdot(-10)=-6\).`, T`If the price rises 1% from €15, demand drops about 6%. Elastic.`] },
      { t: 'Linear demand', p: T`\(q=8-0.5p\). Elasticity at \(p=4\) and \(p=12\), and the effect of a price increase on revenue.`, s: [
        T`\(\eta=\frac{p}{q}\cdot(-0.5)\). At 4: \(\frac{4}{6}(-0.5)=-\frac13\): inelastic, revenue goes up.`, T`At 12: \(\frac{12}{2}(-0.5)=-3\): elastic, revenue goes down.`] },
      { t: 'Arc elasticity', p: 'Snow boots: price +5% from €200, demand −2%. Estimate η.', s: [T`\(\eta\approx\frac{-2\%}{5\%}=-0.4\): inelastic.`] }
    ],
    practice: [
      { name: 'Elasticity of linear demand', gen: function (R) {
        var a = R.pick([20, 50, 100, 250]), b = R.pick([0.5, 1, 2, 4]), pmax = a / b, p0 = R.int(1, Math.floor(pmax) - 1), q0 = a - b * p0, eta = -b * p0 / q0;
        return { q: T`Demand \(q=${a}-${fmt(b)}p\). Find the price elasticity at \(p=${p0}\).`, type: 'num', ans: eta, prompt: T`\eta=`,
          hint: T`\(\eta=\frac pq\cdot\frac{dq}{dp}\), and \(\frac{dq}{dp}=-${fmt(b)}\).`,
          sol: [T`\(q(${p0})=${fmt(q0)}\), \(\frac{dq}{dp}=-${fmt(b)}\).`, T`\(\eta=\frac{${p0}}{${fmt(q0)}}\cdot(-${fmt(b)})=${fmt(eta)}\): ${Math.abs(eta + 1) < 1e-9 ? 'unit elasticity' : eta < -1 ? 'elastic' : 'inelastic'}.`] };
      } },
      { name: 'Classify demand', gen: function (R) {
        var eta = R.pick([-3, -1.4, -1, -0.6, -0.25, 0, -6]);
        var ans = eta === 0 ? 3 : eta === -1 ? 1 : eta < -1 ? 0 : 2;
        return { q: T`At the current price \(\eta=${eta}\). The demand is…`, type: 'mc', keepOrder: true, choices: ['elastic', 'of unit elasticity', 'inelastic', 'perfectly inelastic'], ans: ans,
          sol: [T`Compare \(|\eta|=${Math.abs(eta)}\) with 1.`] };
      } },
      { name: 'Estimate % change in demand', gen: function (R) {
        var eta = R.pick([-0.4, -0.8, -1.5, -2, -6, -2 / 3]), dp = R.pick([1, 2, -1.5, 0.25, -3, 5]);
        return { q: T`The price elasticity is \(${fmt(eta)}\). The price changes by ${dp > 0 ? '+' : ''}${dp}%. Estimate the % change in demand.`, type: 'num', ans: eta * dp, prompt: T`\%\Delta q\approx`, unit: '%',
          sol: [T`\(\%\Delta q\approx\eta\cdot\%\Delta p=${fmt(eta)}\cdot${dp}=${fmt(eta * dp)}\%\).`] };
      } },
      { name: 'Revenue up or down?', gen: function (R) {
        var eta = R.pick([-0.3, -0.7, -1.6, -4]), up = R.chance();
        var revUp = (eta > -1) === up;
        return { q: T`\(\eta=${eta}\). The firm ${up ? 'raises' : 'lowers'} the price slightly. What happens to revenue?`, type: 'mc', keepOrder: true, choices: ['Revenue increases', 'Revenue decreases'], ans: revUp ? 0 : 1,
          sol: [T`\(\frac{dr}{dp}=q(1+\eta)\) is ${eta > -1 ? 'positive (inelastic)' : 'negative (elastic)'}.`, (eta > -1 ? 'Revenue moves in the same direction as the price.' : 'Revenue moves opposite to the price.')] };
      } },
      { name: 'Price with unit elasticity', gen: function (R) {
        var a = R.pick([10, 20, 60, 250]), b = R.pick([0.5, 2, 4]);
        return { q: T`Demand \(q=${a}-${fmt(b)}p\). At which price is the elasticity \(-1\)?`, type: 'num', ans: a / (2 * b), prompt: 'p=',
          sol: [T`\(\eta=\frac{-${fmt(b)}p}{${a}-${fmt(b)}p}=-1\Rightarrow ${fmt(b)}p=${a}-${fmt(b)}p\).`, T`\(p=\frac{${a}}{${fmt(2 * b)}}=${fmt(a / (2 * b))}\).`] };
      } },
      { name: 'Arc elasticity from data', gen: function (R) {
        var q1 = R.pick([500, 200, 1000]), p1 = R.pick([80, 20, 50]), dp = R.pick([-5, -2, 4]), dq = R.pick([50, 20, -30]);
        if (dp * dq > 0) dq = -dq;
        var e = (dq / q1) / (dp / p1);
        return { q: T`At €${p1} a firm sells ${q1} units. At €${p1 + dp} it would sell ${q1 + dq}. Estimate the elasticity.`, type: 'num', ans: e, prompt: T`\eta\approx`,
          sol: [T`\(\%\Delta q=\frac{${dq}}{${q1}}\cdot100=${fmt(100 * dq / q1)}\%\), \(\%\Delta p=\frac{${dp}}{${p1}}\cdot100=${fmt(100 * dp / p1)}\%\).`, T`\(\eta\approx${fmt(e)}\).`] };
      } }
    ],
    course: [
      { q: T`Check that \(\frac{dq}{dp}=-10\) and \(\eta=-6\) (cakes, \(p=15\)) predict the same change in demand for a price increase of €0.15.`, a: T`Rate: \(-10\cdot0.15=-1.5\) units. Elasticity: \(+1\%\) price \(\Rightarrow-6\%\) of 25 = \(-1.5\) units. Same.` }
    ]
  };

  /* ===================== 3.5 Implicit differentiation ===================== */
  var impl = {
    id: 'implicit-diff', code: '3.5', title: 'Implicit differentiation',
    summary: 'Slopes of curves given by an equation in x and y; marginal rate of substitution.',
    formulas: [
      { n: 'Technique', t: T`\frac{d}{dx}\big(y^n\big)=n\,y^{n-1}\cdot y'`, plain: 'differentiate every y like an x, then stick a y′ on it (chain rule).' },
      { n: 'Circle', t: T`x^2+y^2=r^2\ \Rightarrow\ y'=-\frac{x}{y}` },
      { n: 'Product with y', t: T`\frac{d}{dx}(xy)=y+x\,y'` },
      { n: 'Marginal rate of substitution', t: T`\left|\frac{dK}{dL}\right|`, plain: 'how much of one input replaces one unit of the other, keeping output the same.' }
    ],
    learn: [
      { h: 'Differentiating without solving for y',
        simple: T`<p>Some curves are given by an equation like \(x^2+y^2=25\) (a circle). You cannot write \(y=\ldots\) as one formula, but you can still find the slope at a point.</p>
<p>Trick: pretend \(y\) is a function of \(x\) and differentiate <strong>both sides</strong>. Every time you differentiate something with \(y\) in it, do it as usual and then <strong>multiply by \(y'\)</strong> (that is the chain rule, because \(y\) depends on \(x\)).</p>
<p>\(x^2+y^2=25\) becomes \(2x+2y\cdot y'=0\). Solve for \(y'\): \(y'=-\frac xy\). At the point \((3,-4)\): \(y'=-\frac{3}{-4}=\frac34\).</p>
<p>The catch: the answer contains both \(x\) and \(y\), so you need the full point, not just \(x\).</p>`,
        body: T`<p>Tangent to \(x^2+y^2=25\) at \((3,-4)\).</p><p><strong>Method 1</strong> (explicit): the lower half is \(y=-\sqrt{25-x^2}\), \(y'=\frac{x}{\sqrt{25-x^2}}\), at 3: \(\frac34\). Tangent: \(y=\frac34x-\frac{25}4\).</p>
<p><strong>Method 2</strong> (implicit): the equation defines \(y(x)\) near \((3,-4)\). Differentiate \(x^2+y(x)^2=25\) with respect to \(x\), using the chain rule: \(2x+2y\,y'=0\Rightarrow y'=-\frac xy=\frac34\).</p>
<p>Technique: treat \(y\) as a function of \(x\); differentiate both sides; solve for \(y'\) in terms of \(x\) and \(y\). Pros: no need to make the equation explicit (sometimes impossible), often easier. Con: \(y'\) contains \(x\) and \(y\), so you need both.</p>` },
      { h: 'Marginal rate of substitution',
        simple: T`<p>A factory uses capital \(K\) and labour \(L\). All the combinations that give the same output (700 units) lie on one curve: \(K^2+L^2+KL=700\).</p>
<p>Question: if I use one worker less, how much extra capital do I need to keep producing 700? That is \(\frac{dK}{dL}\), and we get it by implicit differentiation.</p>
<p>At \(L=10\): \(K=20\) and \(\frac{dK}{dL}=-0.8\). So one worker less needs about 0.8 extra units of capital. That 0.8 (without the minus) is the <strong>marginal rate of substitution</strong>.</p>`,
        body: T`<p>Isoquant \(K^2+L^2+KL=700\). Differentiate with respect to \(L\): \(2KK'+2L+(K'L+K)=0\) (chain rule and product rule), so \(K'(2K+L)=-2L-K\), \(K'=\frac{-2L-K}{2K+L}\).</p>
<p>At \(L=10\): \(K^2+10K-600=0\Rightarrow K=20\) (discard \(-30\)). \(\frac{dK}{dL}\big|_{L=10}=\frac{-40}{50}=-0.8\).</p>
<p>Interpretation: if labour decreases by 1 unit from 10, capital must increase by about 0.8 units to keep production at 700. The marginal rate of substitution of labour for capital is \(|{-0.8}|=0.8\).</p>` }
    ],
    pitfalls: [
      T`Forgetting the \(y'\): \(\frac{d}{dx}(y^2)=2y\,y'\), not \(2y\).`,
      T`Products like \(xy\) need the product rule: \(y+xy'\).`,
      T`You need both coordinates of the point to evaluate \(y'\); find the missing one from the equation first.`
    ],
    examples: [
      { t: 'Circle', p: T`Slope of \(x^2+y^2=25\) at \((3,-4)\) and the tangent line.`, s: [T`\(2x+2yy'=0\Rightarrow y'=-\frac xy=\frac34\).`, T`\(y+4=\frac34(x-3)\Rightarrow y=\frac34x-\frac{25}4\).`] },
      { t: 'Isoquant', p: T`\(K^2+L^2+KL=700\). Find \(\frac{dK}{dL}\) at \(L=10\).`, s: [T`\(2KK'+2L+K'L+K=0\Rightarrow K'=\frac{-2L-K}{2K+L}\).`, T`\(L=10\Rightarrow K=20\).`, T`\(K'=\frac{-40}{50}=-0.8\).`] },
      { t: 'Coffee and tea', p: T`\(\sqrt{c+2}\sqrt{t+4}=10\). Find \(\frac{dt}{dc}\) at \(c=3\).`, s: [
        T`Differentiate w.r.t. \(c\): \(\frac{\sqrt{t+4}}{2\sqrt{c+2}}+\frac{\sqrt{c+2}}{2\sqrt{t+4}}\frac{dt}{dc}=0\Rightarrow\frac{dt}{dc}=-\frac{t+4}{c+2}\).`, T`\(c=3\): \(5(t+4)=100\Rightarrow t=16\).`, T`\(\frac{dt}{dc}=-\frac{20}{5}=-4\): one cup of coffee more replaces about 4 cups of tea. And \(\frac{dc}{dt}=-\frac14\).`] }
    ],
    practice: [
      { name: 'Slope on a circle', gen: function (R) {
        var tr = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), x = tr[0] * R.sign(), y = tr[1] * R.sign();
        return { q: T`Find the slope \(y'\) of \(x^2+y^2=${tr[2] * tr[2]}\) at \((${x},${y})\).`, type: 'num', ans: -x / y, prompt: "y'=",
          sol: [T`\(2x+2yy'=0\Rightarrow y'=-\frac xy\).`, T`\(y'=-\frac{${x}}{${y}}=${fmt(-x / y)}\).`] };
      } },
      { name: 'Implicit slope with xy', gen: function (R) {
        var x = R.nz(-3, 3), y = R.nz(-3, 3); while (x + 2 * y === 0) y = R.nz(-3, 3);
        var c = x * x + x * y + y * y;
        return { q: T`The point \((${x},${y})\) lies on \(x^2+xy+y^2=${c}\). Find \(y'\) there.`, type: 'num', ans: -(2 * x + y) / (x + 2 * y), prompt: "y'=",
          hint: T`\(\frac{d}{dx}(xy)=y+xy'\).`, sol: [T`\(2x+(y+xy')+2yy'=0\).`, T`\(y'(x+2y)=-(2x+y)\Rightarrow y'=-\frac{2x+y}{x+2y}\).`, T`At the point: \(y'=-\frac{${2 * x + y}}{${x + 2 * y}}=${fmt(-(2 * x + y) / (x + 2 * y))}\).`] };
      } },
      { name: 'Tangent line to a circle', gen: function (R) {
        var tr = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), x = tr[0] * R.sign(), y = tr[1] * R.sign(), m = -x / y;
        return { q: T`Tangent line \(y=mx+q\) to \(x^2+y^2=${tr[2] * tr[2]}\) at \((${x},${y})\). Enter \(m, q\).`, type: 'tuple', ans: [m, y - m * x],
          sol: [T`\(y'=-\frac xy=${fmt(m)}\).`, T`\(q=${y}-(${fmt(m)})(${x})=${fmt(y - m * x)}\).`] };
      } },
      { name: 'Marginal rate of substitution', gen: function (R) {
        var L = R.pick([5, 10, 20]), K = R.pick([10, 20, 30]), c = K * K + L * L + K * L, d = (-2 * L - K) / (2 * K + L);
        return { q: T`Isoquant \(K^2+L^2+KL=${c}\). At \(L=${L}\), \(K=${K}\). Find \(\frac{dK}{dL}\).`, type: 'num', ans: d, prompt: T`\frac{dK}{dL}=`,
          sol: [T`\(K'=\frac{-2L-K}{2K+L}\).`, T`\(\frac{-${2 * L + K}}{${2 * K + L}}=${fmt(d)}\): the marginal rate of substitution is ${fmt(-d)}.`] };
      } },
      { name: 'Differentiate a y-term', gen: function (R) {
        var n = R.pick([2, 3, 4]), it = R.pick([[T`y^{${n}}`, [T`${n}y^{${n - 1}}y'`, T`${n}y^{${n - 1}}`, T`${n}x^{${n - 1}}`, T`y'^{${n}}`]], [T`e^{y}`, [T`e^yy'`, T`e^y`, T`ye^{y-1}`, T`e^{y'}`]], [T`\ln y`, [T`\frac{y'}{y}`, T`\frac1y`, T`\frac1x`, T`\ln y'`]], [T`xy`, [T`y+xy'`, T`y'`, T`xy'`, T`1\cdot y'`]]]);
        return { q: T`With \(y\) a function of \(x\), what is \(\frac{d}{dx}\left(${it[0]}\right)\)?`, type: 'mc', choices: it[1].map(P_), ans: 0, sol: ['Differentiate as usual, then multiply by y′ (chain rule); for a product use the product rule.'] };
      } }
    ],
    course: [
      { q: T`Coffee and tea: \(\sqrt{c+2}\sqrt{t+4}=10\). a) \(\frac{dt}{dc}\) at \(c=3\) b) check explicitly c) interpret d) \(\frac{dc}{dt}\).`, a: T`a), b) \(-4\) c) one cup of coffee more replaces about 4 cups of tea d) \(-\frac14\).` }
    ]
  };

  MS.addTopic({ id: 't3', code: 'Topic 3', title: 'Derivatives', lessons: [intro, rules, marg, elas, impl] });
})();
