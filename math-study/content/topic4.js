/* Topic 4 — Applications of derivatives (MB A, slides 4.1–4.3): curve sketching, optimisation, approximation. */
(function () {
  'use strict';
  var T = String.raw, H = MS.h, fmt = H.fmt;
  var ln = Math.log;
  function P_(s) { return T`\(${s}\)`; }
  function cubicFromRoots(R, a, r1, r2, c) { return [a / 3, -a * (r1 + r2) / 2, a * r1 * r2, c]; }
  function polyVal(cs, x) { var v = 0; cs.forEach(function (c) { v = v * x + c; }); return v; }

  /* ===================== 4.1 Curve sketching ===================== */
  var sketch = {
    id: 'curve-sketch', code: '4.1', title: 'Curve sketching',
    summary: 'Increasing/decreasing, extrema, concavity, inflection points, full sketch.',
    formulas: [
      { n: 'Increasing / decreasing', t: T`\begin{aligned}f'>0&\Rightarrow f\ \text{increasing}\\ f'<0&\Rightarrow f\ \text{decreasing}\\ f'=0&\Rightarrow f\ \text{constant}\end{aligned}`, plain: 'positive slope means going up, negative slope means going down.' },
      { n: 'Where extrema can be', t: T`\begin{aligned}&f'(a)=0\ \text{(critical value)}\\ &f'(a)\ \text{does not exist (singular)}\\ &a\ \text{is a boundary point}\end{aligned}`, plain: 'only these spots are candidates; check each one.' },
      { n: 'First-derivative test', t: T`\begin{aligned}f':\ +\ 0\ -&\Rightarrow\text{max}\\ f':\ -\ 0\ +&\Rightarrow\text{min}\end{aligned}`, plain: 'up then down is a top; down then up is a bottom.' },
      { n: 'Second derivative', t: T`f''=(f')',\qquad \frac{d^2y}{dx^2}` },
      { n: 'Concavity', t: T`\begin{aligned}f''>0&\Rightarrow\cup\ \text{concave up}\\ f''<0&\Rightarrow\cap\ \text{concave down}\end{aligned}`, plain: 'f″ > 0: the graph smiles; f″ < 0: it frowns.' },
      { n: 'Inflection point', t: T`\begin{gathered}f''(a)=0\ \text{and}\\ f''\ \text{changes sign at}\ a\end{gathered}`, plain: 'where the bending switches from ∪ to ∩ or back.' },
      { n: 'Sketching checklist', t: T`\begin{aligned}&\text{1. domain, zeros, sign}\\ &\text{2. symmetry}\quad\text{3. asymptotes}\\ &\text{4. sign of }f'\quad\text{5. sign of }f''\end{aligned}` }
    ],
    learn: [
      { h: 'Rising, falling and the top and bottom points', widget: 'sketch',
        simple: T`<p>Walk along the graph from left to right. The derivative \(f'\) is the slope under your feet:</p>
<ul><li>\(f'>0\): you are walking <strong>uphill</strong>, \(f\) is increasing.</li><li>\(f'<0\): <strong>downhill</strong>, \(f\) is decreasing.</li><li>\(f'=0\): flat for a moment.</li></ul>
<p>A <strong>top</strong> (relative maximum) is where you go from uphill to downhill; a <strong>bottom</strong> (relative minimum) from downhill to uphill. So: find where \(f'=0\) (or does not exist, or the domain ends), make a <strong>sign chart of \(f'\)</strong>, and read off the tops and bottoms.</p>
<p>Careful: a flat spot is not always a top or bottom. For \(x^3\) the slope is 0 at 0, but you keep going uphill on both sides. Only a <strong>change of sign</strong> of \(f'\) gives an extremum.</p>
<p>“Relative” means: highest/lowest in the neighbourhood. “Absolute” means: highest/lowest of the whole domain.</p>`,
        body: T`<p>\(f\) is increasing on \(I\) if \(x_1<x_2\Rightarrow f(x_1)<f(x_2)\), decreasing if \(x_1<x_2\Rightarrow f(x_1)>f(x_2)\). If \(f'(x)>0\) on \(I\), \(f\) increases there; if \(f'(x)<0\), it decreases; if \(f'(x)=0\), it is constant. A boundary point where \(f\) is continuous may be added to the interval.</p>
<p>Example \(f(x)=e^{-x^2}\): \(f'(x)=-2xe^{-x^2}\), zero at 0; \(f'\): \(+\ 0\ -\), so \(f\) increases on \(]-\infty,0]\), decreases on \([0,+\infty[\).</p>
<p><strong>Relative maximum</strong> at \(a\): an open interval around \(a\) with \(f(x)\le f(a)\) there. <strong>Absolute maximum</strong>: \(f(x)\le f(a)\) on the whole domain. Same for minimum. Candidates: critical values (\(f'=0\)), singular values (\(f'\) does not exist), boundary points. <strong>First-derivative test</strong>: if \(f'\) changes sign at a candidate (where \(f\) is continuous), there is a relative extremum: \(+\to-\) maximum, \(-\to+\) minimum. At a boundary point: look at the sign next to it.</p>
<p>Method: domain → \(f'\) → sign chart of \(f'\) with conclusions about \(f\).</p>` },
      { h: 'Bending: concavity and inflection points',
        simple: T`<p>The <strong>second derivative</strong> \(f''\) is just the derivative of the derivative. It tells you how the slope itself is changing, i.e. how the graph <strong>bends</strong>.</p>
<ul><li>\(f''>0\): the slope keeps increasing; the graph bends like a cup or a smile \(\cup\) (<strong>concave up</strong>).</li><li>\(f''<0\): the slope keeps decreasing; the graph bends like a cap or a frown \(\cap\) (<strong>concave down</strong>).</li></ul>
<p>Combine both signs to say <em>how</em> it rises or falls: rising and \(\cup\) = rising faster and faster (“increasing at an increasing rate”); rising and \(\cap\) = still rising but slowing down (“increasing at a decreasing rate”).</p>
<p>An <strong>inflection point</strong> is where the bending switches. Find where \(f''=0\) and check in a sign chart that \(f''\) really changes sign there (for \(x^4\), \(f''(0)=0\) but it stays \(\cup\): no inflection point). At an inflection point the graph is locally at its steepest (or least steep).</p>`,
        body: T`<p>Second derivative: \(f''=(f')'\), notation \(\frac{d^2y}{dx^2}\). Example \(f=x^4+x^3+x^2+x+1\): \(f''=12x^2+6x+2\), \(f'''=24x+6\).</p>
<p>If \(f''>0\) on \(I\): concave up; \(f''<0\): concave down; \(f''=0\): no concavity (linear). Combined sign chart of \(f'\) and \(f''\): e.g. \(f=x^3-3x^2+3\), \(f'=3x^2-6x\) (zeros 0, 2), \(f''=6x-6\) (zero 1):</p>
${H.chart(['0', '1', '2'], ['+', '0', '-', '-', '-', '0', '+'], "f'")}${H.chart(['0', '1', '2'], ['-', '-', '-', '0', '+', '+', '+'], "f''")}
<p>increasing at a decreasing rate on \(]-\infty,0]\), decreasing at an increasing rate on \([0,1]\), decreasing at a decreasing rate on \([1,2]\), increasing at an increasing rate on \([2,+\infty[\).</p>
<p><strong>Inflection point</strong> \(P(a,f(a))\): the graph has a tangent at \(P\) and the concavity changes there. If \(f''(a)=0\) and \(f''\) changes sign at \(a\), then \(P\) is an inflection point. (The course book’s definition is wrong; use this one.) Example \(f=xe^{-x}\): \(f''=(x-2)e^{-x}\), inflection point \((2,2e^{-2})\).</p>` },
      { h: 'Sketching a graph step by step',
        simple: T`<p>To draw a graph from its formula, collect information in five steps and put it in one big table:</p>
<ol><li><strong>Domain, zeros, sign</strong> of \(f\): where does the graph exist, where does it cross the \(x\)-axis, where is it above or below?</li><li><strong>Symmetry</strong>: is it a mirror image of itself (even/odd)?</li><li><strong>Asymptotes</strong>: lines the graph creeps towards (limits).</li><li><strong>Sign of \(f'\)</strong>: up/down, tops and bottoms.</li><li><strong>Sign of \(f''\)</strong>: bending, inflection points.</li></ol>
<p>Then connect the dots in the right shape. You do not need exact heights everywhere: the table tells you the shape.</p>`,
        body: T`<p>Example \(f(x)=\dfrac{x+7}{\sqrt{x^2-1}}\):</p><ol><li>Domain \(x<-1\) or \(x>1\); zero \(-7\); \(-\) on \(]-\infty,-7[\), \(+\) elsewhere.</li><li>No symmetry (e.g. \(f(-7)=0\) but \(f(0)\neq-7\)).</li><li>Vertical asymptotes \(x=\pm1\) (limits \(+\infty\)); horizontal: \(y=1\) on the right, \(y=-1\) on the left.</li><li>\(f'(x)=-\dfrac{7x+1}{(x^2-1)^{3/2}}\): no zeros; \(+\) for \(x<-1\), \(-\) for \(x>1\).</li><li>\(f''(x)=\dfrac{14x^2+3x+7}{(x^2-1)^{5/2}}>0\): concave up everywhere, no inflection points.</li></ol>` }
    ],
    pitfalls: [
      T`\(f'(a)=0\) alone does not give an extremum: check that \(f'\) changes sign.`,
      T`\(f''(a)=0\) alone does not give an inflection point: check that \(f''\) changes sign (and that a tangent exists).`,
      'Do not forget boundary points of the domain as candidates for extrema.',
      'Relative is not absolute: compare the values (and the behaviour at the ends) before calling something the absolute maximum.'
    ],
    examples: [
      { t: 'Increasing, decreasing and extrema', p: T`Where is \(f(x)=x^3-3x+1\) increasing/decreasing? Find the relative extrema.`, s: [
        T`Domain \(\mathbb R\). <em>Power rule</em>: \(f'(x)=3x^2-3=3(x-1)(x+1)\).`, T`Zeros of \(f'\): \(-1\) and \(1\). Sign chart:` + H.chart(['-1', '1'], ['+', '0', '-', '0', '+'], "f'"),
        T`<em>First-derivative test</em>: \(+\to-\) at \(-1\): relative maximum \(f(-1)=3\); \(-\to+\) at 1: relative minimum \(f(1)=-1\).`, T`Increasing on \(]-\infty,-1]\) and \([1,+\infty[\), decreasing on \([-1,1]\).`] },
      { t: 'Concavity and inflection point', p: T`Find the inflection points of \(f(x)=xe^{-x}\).`, s: [
        T`<em>Product rule</em>: \(f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}\).`, T`Product rule again: \(f''(x)=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}\).`, T`\(f''=0\iff x=2\) (\(e^{-x}>0\)). Sign: \(-\) before, \(+\) after: it changes.`, T`Inflection point \((2,\,2e^{-2})\approx(2,\,0.27)\).`] },
      { t: 'Cost functions', p: T`\(c(q)=\sqrt{5q+10}\). Where are the cost, the marginal cost and the average cost increasing or decreasing?`, s: [
        T`<em>Chain rule</em>: \(c'=\frac{5}{2\sqrt{5q+10}}>0\): the cost increases on \([0,+\infty[\).`, T`\((c')'=\frac{-25}{4(5q+10)^{3/2}}<0\): the marginal cost decreases.`,
        T`Average cost \(\bar c=\frac{\sqrt{5q+10}}{q}\), <em>quotient rule</em>: \(\bar c'=\frac{-5q-20}{2q^2\sqrt{5q+10}}<0\): decreasing on \(]0,+\infty[\).`] },
      { t: 'Logistic growth', p: T`\(N=\dfrac{L}{1+e^{-k(t-t_1)}}\). Long run, monotonicity, inflection point.`, s: [
        T`\(e^{-k(t-t_1)}\to0\Rightarrow N\to L\): the carrying capacity.`, T`\(N'=\dfrac{kLe^{-k(t-t_1)}}{(1+e^{-k(t-t_1)})^2}>0\): always increasing.`,
        T`\(N''\) has the sign of \(e^{-k(t-t_1)}-1\): zero at \(t=t_1\), \(+\) before, \(-\) after: one inflection point.`, T`Slope there: \(N'(t_1)=\frac{kL}{4}\), the highest growth speed.`] }
    ],
    practice: [
      { name: 'Find the relative extrema', gen: function (R) {
        var r1 = R.int(-4, 2), r2 = r1 + R.int(1, 4), a = R.pick([3, -3, 6]), c = R.int(-5, 5), cs = cubicFromRoots(R, a, r1, r2, c);
        var maxAt = a > 0 ? r1 : r2, minAt = a > 0 ? r2 : r1, d = [a, -a * (r1 + r2), a * r1 * r2];
        var askMax = R.chance();
        return { q: T`\(f(x)=${H.poly(cs)}\). At which \(x\) does \(f\) have a relative ${askMax ? 'maximum' : 'minimum'}?`, type: 'num', ans: askMax ? maxAt : minAt, prompt: 'x=',
          hint: "Find the zeros of f′ and make a sign chart of f′.",
          sol: [T`<em>Power rule</em>: \(f'(x)=${H.poly(d)}=${a}(${H.lin(r1)})(${H.lin(r2)})\).`, T`Zeros: \(${r1}\) and \(${r2}\).`, H.chart([String(r1), String(r2)], a > 0 ? ['+', '0', '-', '0', '+'] : ['-', '0', '+', '0', '-'], "f'"),
            T`<em>First-derivative test</em>: maximum at \(x=${maxAt}\) (\(+\to-\)), minimum at \(x=${minAt}\) (\(-\to+\)).`] };
      } },
      { name: 'Second-derivative test', gen: function (R) {
        var r1 = R.int(-3, 1), r2 = r1 + R.int(1, 4), a = R.pick([3, -3]), cs = cubicFromRoots(R, a, r1, r2, R.int(-4, 4)), pt = R.pick([r1, r2]);
        var f2 = 2 * a * pt - a * (r1 + r2), ans = f2 > 0 ? 0 : 1;
        return { q: T`\(f(x)=${H.poly(cs)}\) has a critical point at \(x=${pt}\). Use the second derivative: what is it?`, type: 'mc', keepOrder: true, choices: ['A relative minimum', 'A relative maximum', 'No conclusion possible'], ans: ans,
          sol: [T`\(f''(x)=${H.poly([2 * a, -a * (r1 + r2)])}\).`, T`\(f''(${pt})=${f2}\) ${f2 > 0 ? '> 0: concave up ∪, a minimum' : '< 0: concave down ∩, a maximum'}.`] };
      } },
      { name: 'Inflection point of a cubic', gen: function (R) {
        var a = R.nz(-3, 3), x0 = R.int(-3, 3), b = -3 * a * x0, c = R.int(-6, 6), d = R.int(-9, 9), cs = [a, b, c, d];
        return { q: T`Find the \(x\)-coordinate of the inflection point of \(f(x)=${H.poly(cs)}\).`, type: 'num', ans: x0, prompt: 'x=',
          sol: [T`\(f'(x)=${H.poly([3 * a, 2 * b, c])}\), \(f''(x)=${H.poly([6 * a, 2 * b])}\).`, T`\(f''=0\iff x=${x0}\); a line changes sign there, so it is an inflection point.`] };
      } },
      { name: 'Read the sign chart', gen: function (R) {
        var s1 = R.sign(), s2 = R.sign();
        var labels = ['increasing at an increasing rate', 'increasing at a decreasing rate', 'decreasing at an increasing rate', 'decreasing at a decreasing rate'];
        var ans = s1 > 0 ? (s2 > 0 ? 0 : 1) : (s2 < 0 ? 2 : 3);
        return { q: T`On an interval \(f'(x)${s1 > 0 ? '>' : '<'}0\) and \(f''(x)${s2 > 0 ? '>' : '<'}0\). The function is…`, type: 'mc', keepOrder: true, choices: labels, ans: ans,
          sol: [T`\(f'${s1 > 0 ? '>' : '<'}0\): ${s1 > 0 ? 'increasing' : 'decreasing'}. \(f''${s2 > 0 ? '>' : '<'}0\): concave ${s2 > 0 ? 'up ∪ (the slope grows)' : 'down ∩ (the slope shrinks)'}.`,
            s1 > 0 ? (s2 > 0 ? 'Going up ever more steeply.' : 'Still going up, but less and less steeply.') : (s2 < 0 ? 'Going down ever more steeply.' : 'Still going down, but flattening out.')] };
      } },
      { name: 'Absolute extremum on an interval', gen: function (R) {
        var r1 = R.int(-3, 0), r2 = r1 + R.int(2, 4), a = 3, cs = cubicFromRoots(R, a, r1, r2, R.int(-5, 5));
        var lo = r1 - R.int(1, 2), hi = r2 + R.int(0, 2), wantMax = R.chance();
        var cands = [lo, hi, r1, r2].filter(function (x) { return x >= lo && x <= hi; }), vals = cands.map(function (x) { return polyVal(cs, x); });
        var best = wantMax ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
        return { q: T`\(f(x)=${H.poly(cs)}\) on \([${lo},${hi}]\). What is the absolute ${wantMax ? 'maximum' : 'minimum'} value?`, type: 'num', ans: best, prompt: wantMax ? 'max=' : 'min=',
          hint: 'Candidates: the boundary points and the critical values inside the interval. Compare their function values.',
          sol: [T`\(f'(x)=${H.poly([a, -a * (r1 + r2), a * r1 * r2])}\), critical values \(${r1},\ ${r2}\).`, cands.map(function (x, i) { return T`\(f(${x})=${fmt(vals[i])}\)`; }).join(', '), T`The ${wantMax ? 'largest' : 'smallest'}: \(${fmt(best)}\).`] };
      } }
    ],
    course: [
      { q: T`Where is \(f(x)=x^3+ax^2\) increasing/decreasing? (3 cases)`, a: T`\(a>0\): max at \(-\frac{2a}3\), min at 0. \(a=0\): increasing on \(\mathbb R\). \(a<0\): max at 0, min at \(-\frac{2a}3\).` },
      { q: T`Sketch a continuous \(f\) with \(f(0)=2\), \(f'<0\) everywhere, \(f''<0\) for \(x<0\), \(f''>0\) for \(x>0\), \(\lim_{x\to+\infty}f=0\).`, a: 'Decreasing everywhere, ∩ left of 0 and ∪ right of 0 (inflection point at (0, 2)), creeping down towards the x-axis on the right.' }
    ]
  };

  /* ===================== 4.2 Optimisation ===================== */
  var opt = {
    id: 'optimisation', code: '4.2', title: 'Optimisation',
    summary: 'Five-step method for applied maximum and minimum problems.',
    formulas: [
      { n: 'The five steps', t: T`\begin{aligned}&\text{1. variables, constraint}\\ &\text{2. objective function + domain}\\ &\text{3. candidates}\quad\text{4. nature}\\ &\text{5. conclusion}\end{aligned}` },
      { n: 'Candidates', t: T`\begin{aligned}&f'(x)=0\\ &f'\ \text{does not exist}\\ &\text{boundary points}\end{aligned}` },
      { n: 'Second-derivative test', t: T`\begin{aligned}&f'(a)=0\ \text{and}\\ &f''(a)>0\Rightarrow\min\\ &f''(a)<0\Rightarrow\max\\ &f''(a)=0\Rightarrow\ ?\end{aligned}`, plain: '∪ at a flat spot is a bottom, ∩ is a top; 0 tells you nothing.' },
      { n: 'Cylinder', t: T`V=\pi r^2h,\qquad A=2\pi r^2+2\pi rh` },
      { n: 'Absolute extremum', t: T`\begin{gathered}\text{compare } f \text{ at all relative extrema}\\ \text{and at the boundary points}\end{gathered}` }
    ],
    learn: [
      { h: 'The recipe for “find the best”',
        simple: T`<p>Business questions are often “what is the cheapest / the most profitable / the biggest?”. The recipe:</p>
<ol><li><strong>Name things.</strong> What must be as big or small as possible (the <em>objective</em>)? What can you choose (the <em>variables</em>)? What rule must hold (the <em>constraint</em>, e.g. the can holds 300 ml)?</li><li><strong>One formula, one variable.</strong> Use the constraint to get rid of the extra variable. Write down which values are allowed (domain).</li><li><strong>Candidates.</strong> Where is the derivative 0? Also the ends of the domain.</li><li><strong>Check them.</strong> Sign chart of \(f'\) (up then down = top), or the quick test with \(f''\).</li><li><strong>Answer the question</strong> in words, with units.</li></ol>
<p>Last step matters: if the domain has ends, the best value can be at an end. Compare the heights of all candidates.</p>`,
        body: T`<p>Economic problems of choice come down to maximising (utility, profit) or minimising (cost). Economists say optimum, mathematicians extremum. An absolute extremum is also a relative one, so look for it among the relative extrema and the boundary points.</p>
<p><strong>Guide</strong>: 1. define the variable to optimise, the independent variable(s) and the constraint(s); 2. set up the objective function and its domain; 3. find candidates (boundary points, critical values; singular values if the function is not differentiable); 4. investigate their nature (first- or second-derivative test); 5. formulate the conclusion.</p>
<p><strong>Second-derivative test</strong> for a critical value \(a\): \(f''(a)>0\) relative minimum, \(f''(a)<0\) relative maximum, \(f''(a)=0\) no conclusion (use the first-derivative test). It works only for critical values; the first-derivative test works for all candidates.</p>` },
      { h: 'Worked case: the cheapest can',
        simple: T`<p>A can must hold 300 ml. Which shape uses the least metal?</p>
<p>Two things to choose (radius \(r\), height \(h\)), but the volume rule ties them: \(\pi r^2h=300\Rightarrow h=\frac{300}{\pi r^2}\). Now the metal (surface) depends on \(r\) only: \(A=2\pi r^2+\frac{600}{r}\).</p>
<p>Too thin a can is very tall (lots of side); too wide a can has huge lids. Somewhere in between is best: \(A'=4\pi r-\frac{600}{r^2}=0\Rightarrow r=\sqrt[3]{150/\pi}\approx3.63\) cm, and then \(h\approx7.26\) cm. Notice \(h=2r\): the best can is as tall as it is wide.</p>`,
        body: T`<p>Variables \(r\) (cm), \(h\) (cm), \(A\) (cm²). Constraint \(\pi r^2h=300\Rightarrow h=\frac{300}{\pi r^2}\). Objective \(A=2\pi r^2+2\pi rh=2\pi r^2+\frac{600}{r}\), domain \(r>0\).</p>
<p>\(A'=4\pi r-\frac{600}{r^2}=0\Rightarrow r=\sqrt[3]{\frac{150}{\pi}}\). Sign chart of \(A'\): \(-\ 0\ +\): relative (and absolute) minimum. Or \(A''=4\pi+\frac{1200}{r^3}>0\).</p>
<p>Conclusion: \(r\approx3.63\) cm and \(h=\frac{300}{\pi r^2}\approx7.26\) cm.</p>` }
    ],
    pitfalls: [
      'Forgetting the constraint: the objective must depend on one variable before you differentiate.',
      'Forgetting boundary points: with a restricted domain the best value is often at an end.',
      T`\(f''(a)=0\) does not mean “no extremum”; use the first-derivative test.`,
      'Answering with the x-value only when the question asks for the maximum profit (the y-value), or the other way round.'
    ],
    examples: [
      { t: 'Profit, unrestricted and restricted', p: T`\(P=-q^3+59.25q^2-328.5q-2000\). Maximum profit a) for \(q\ge0\), b) for \(5\le q\le30\).`, s: [
        T`<em>Power rule</em>: \(P'=-3q^2+118.5q-328.5\), zeros \(q=3\) and \(q=36.5\).`, H.chart(['0', '3', '36.5'], ['/', '-', '-', '0', '+', '0', '-'], "P'"),
        T`a) Relative maxima at 0 and 36.5: \(P(0)=-2000\), \(P(36.5)=16\,318.44\). Maximum profit €16 318.44 at \(q=36.5\).`,
        T`b) On \([5,30]\): no critical values, \(P'>0\): increasing. Maximum at \(q=30\): €14 470.`] },
      { t: 'The cheapest can', p: 'Volume 300 ml; minimise the surface area.', s: [T`\(h=\frac{300}{\pi r^2}\), \(A=2\pi r^2+\frac{600}{r}\).`, T`\(A'=4\pi r-\frac{600}{r^2}=0\Rightarrow r=\sqrt[3]{150/\pi}\approx3.63\).`, T`\(A''>0\): minimum. \(h\approx7.26\) cm.`] }
    ],
    practice: [
      { name: 'Maximise revenue', gen: function (R) {
        var a = R.pick([60, 100, 120, 200]), b = R.pick([0.5, 1, 2, 4]), q = a / (2 * b);
        return { q: T`Inverse demand \(p=${a}-${fmt(b)}q\). Which quantity maximises revenue?`, type: 'num', ans: q, prompt: 'q=',
          sol: [T`Step 2: \(r=pq=${a}q-${fmt(b)}q^2\), domain \([0,${fmt(a / b)}]\).`, T`Step 3: \(r'=${a}-${fmt(2 * b)}q=0\Rightarrow q=${fmt(q)}\).`, T`Step 4: \(r''=-${fmt(2 * b)}<0\): maximum. Revenue \(${fmt(a * q - b * q * q)}\).`] };
      } },
      { name: 'Maximise profit', gen: function (R) {
        var a = R.pick([0.5, 1, 2]), q0 = R.pick([10, 15, 20, 40]), b = 2 * a * q0, c = R.pick([50, 100, 300]), askP = R.chance();
        var Pmax = -a * q0 * q0 + b * q0 - c;
        return { q: T`Profit \(P=-${fmt(a)}q^2+${fmt(b)}q-${c}\). ${askP ? 'What is the maximum profit?' : 'Which output maximises profit?'}`, type: 'num', ans: askP ? Pmax : q0, prompt: askP ? 'P_{max}=' : 'q=',
          sol: [T`\(P'=-${fmt(2 * a)}q+${fmt(b)}=0\Rightarrow q=${q0}\).`, T`\(P''=-${fmt(2 * a)}<0\): maximum.`, T`\(P(${q0})=${fmt(Pmax)}\).`] };
      } },
      { name: 'Fence along a river', gen: function (R) {
        var A = R.pick([200, 800, 1250, 3200, 5000]), x = Math.sqrt(A / 2), L = 2 * x + A / x;
        return { q: T`A rectangular field of ${A} m² lies along a river; the river side needs no fence. What is the least length of fence needed?`, type: 'num', ans: L, prompt: 'L=', unit: 'm',
          hint: T`Let \(x\) be the two sides perpendicular to the river; the side along the river is \(\frac{${A}}{x}\).`,
          sol: [T`Fence \(L=2x+\frac{${A}}{x}\), \(x>0\).`, T`\(L'=2-\frac{${A}}{x^2}=0\Rightarrow x=\sqrt{${A / 2}}=${fmt(x)}\).`, T`\(L''=\frac{${2 * A}}{x^3}>0\): minimum. \(L=${fmt(L)}\) m.`] };
      } },
      { name: 'Open box from a square sheet', gen: function (R) {
        var s = R.pick([6, 12, 18, 30, 24]), x = s / 6, V = x * Math.pow(s - 2 * x, 2), askV = R.chance();
        return { q: T`Squares of side \(x\) are cut from the corners of a ${s} cm square sheet and the sides folded up. ${askV ? 'What is the largest possible volume?' : 'Which x gives the largest volume?'}`, type: 'num', ans: askV ? V : x, prompt: askV ? 'V=' : 'x=', unit: askV ? 'cm³' : 'cm',
          sol: [T`\(V=x(${s}-2x)^2\), domain \(]0,${s / 2}[\).`, T`<em>Product + chain rule</em>: \(V'=(${s}-2x)^2-4x(${s}-2x)=(${s}-2x)(${s}-6x)\).`, T`Zero in the domain: \(x=${fmt(x)}\); sign \(+\to-\): maximum. \(V=${fmt(V)}\).`] };
      } },
      { name: 'Tax that maximises tax revenue', gen: function (R) {
        var A = R.pick([10, 20, 30]), b = R.pick([0.01, 0.02, 0.05]);
        return { q: T`A monopolist’s profit with a tax \(t\) per unit is \(\Pi=(${A}-t)q-${b}q^2\). He produces the profit-maximising \(q\). Which \(t\) maximises the government’s tax revenue \(T=t\cdot q\)?`, type: 'num', ans: A / 2, prompt: 't=',
          sol: [T`\(\Pi'=${A}-t-${2 * b}q=0\Rightarrow q=\frac{${A}-t}{${2 * b}}\).`, T`\(T=t\cdot\frac{${A}-t}{${2 * b}}\), \(T'=\frac{${A}-2t}{${2 * b}}=0\Rightarrow t=${A / 2}\).`] };
      } }
    ],
    course: [
      { q: T`Cylindrical can of 300 ml: least material.`, a: T`\(r=\sqrt[3]{150/\pi}\approx3.63\) cm, \(h\approx7.26\) cm.` },
      { q: T`\(P=-q^3+59.25q^2-328.5q-2000\): a) \(q\ge0\) b) \(5\le q\le30\).`, a: T`a) €16 318.44 at \(q=36.5\) b) €14 470 at \(q=30\).` }
    ]
  };

  /* ===================== 4.3 Approximation ===================== */
  var approx = {
    id: 'approximation', code: '4.3', title: 'Approximation and logarithms',
    summary: 'Maclaurin and Taylor polynomials, interest/growth/inflation approximations, log-returns, log models, power laws.',
    formulas: [
      { n: 'Maclaurin polynomials (near 0)', t: T`\begin{aligned}f_1(x)&=f(0)+f'(0)\,x\\ f_2(x)&=f(0)+f'(0)\,x+\tfrac12f''(0)\,x^2\end{aligned}`, plain: 'the best degree-1 / degree-2 copy of f close to 0.' },
      { n: 'Taylor polynomial, degree 1', t: T`f_1(x)=f(a)+f'(a)(x-a)`, plain: 'the tangent line: copies the height and the slope at a.' },
      { n: 'Taylor polynomial, degree 2', t: T`\begin{aligned}f_2(x)=f(a)&+f'(a)(x-a)\\ &+\frac{f''(a)}{2}(x-a)^2\end{aligned}`, plain: 'also copies how the curve bends at a.' },
      { n: 'Why these coefficients', t: T`\begin{aligned}f_2(a)&=f(a)\\ f_2'(a)&=f'(a)\\ f_2''(a)&=f''(a)\end{aligned}`, plain: 'same value, same slope, same concavity at a.' },
      { n: 'Compound ≈ simple interest', t: T`(1+r)^k\approx1+kr\quad(r\ \text{small})` },
      { n: 'Growth rate of b·e^(kt)', t: T`g=e^k\approx1+k\quad(k\ \text{small})`, plain: 'y = b·e^(kt) grows by about k·100% per period.' },
      { n: 'Interest and inflation', t: T`\begin{gathered}1+R=(1+r)(1+i)\\ R\approx r+i\quad\text{(all small)}\end{gathered}`, note: T`\(R\) nominal interest rate, \(r\) real interest rate, \(i\) inflation rate. Uses \(\ln(1+x)\approx x\).` },
      { n: 'Log-return ≈ relative change', t: T`\ln x-\ln x_0\approx\frac{x-x_0}{x_0}`, plain: 'ln turns (small) relative changes into absolute changes.' },
      { n: 'Linear-log model', t: T`y=a+b\ln x`, plain: 'x up m·100% ⇒ y up about b·m units.' },
      { n: 'Log-linear model', t: T`\ln y=a+bx`, plain: 'x up m units ⇒ y up about b·m·100%.' },
      { n: 'Log-log model = power law', t: T`\ln y=a+b\ln x\iff y=e^a x^b`, plain: 'x up m·100% ⇒ y up about b·m·100%: b is the elasticity.' },
      { n: 'Elasticity as a slope', t: T`\frac{d\log y}{d\log x}=\frac xy\cdot\frac{dy}{dx}`, plain: 'on a graph with log scales on both axes, the slope is the elasticity.' }
    ],
    learn: [
      { h: 'Maclaurin and Taylor polynomials: copying a function near a point', widget: 'taylor',
        simple: T`<p>Some values are hard to compute by hand (\(\sqrt{4.1}\), \(e^{0.1}\), \(\ln1.05\)). Idea: near a point where you know everything, replace the function by a <strong>simple polynomial that looks the same there</strong>.</p>
<ul><li><strong>Degree 1</strong> = the tangent line: same <strong>height</strong> and same <strong>slope</strong>. Near 0: \[f_1(x)=f(0)+f'(0)\,x\] For \(e^x\): \(1+x\).</li>
<li><strong>Degree 2</strong> = a “tangent parabola”: also the same <strong>bending</strong> (concavity). Near 0: \[f_2(x)=f(0)+f'(0)\,x+\tfrac12f''(0)\,x^2\] For \(e^x\): \(1+x+\frac{x^2}2\).</li></ul>
<p>Near 0 we call them <strong>Maclaurin</strong> polynomials; near any other point \(a\) they are <strong>Taylor</strong> polynomials, and every \(x\) becomes \((x-a)\): \[\begin{aligned}f_2(x)=f(a)&+f'(a)(x-a)\\&+\tfrac12f''(a)(x-a)^2\end{aligned}\]</p>
<p><strong>Where does the ½ come from?</strong> If \(f_2=ax^2+bx+c\), then \(f_2''=2a\). To copy the bending we need \(2a=f''(0)\), so \(a=\frac12f''(0)\).</p>
<p>Example: \(\sqrt{4.1}\) with \(a=4\). \(f(4)=2\), \(f'(4)=\frac14\), \(f''(4)=-\frac1{32}\).<br>Degree 1: \(2+\frac14\cdot0.1=2.025\).<br>Degree 2: \(2.025-\frac1{64}\cdot0.01=2.02484375\). The real value is 2.02484567. Very close!</p>
<p>The closer \(x\) is to \(a\), the better; degree 2 stays good for longer. Try it in the picture.</p>`,
        body: T`<p>The tangent line at \((a,f(a))\) gives a first degree polynomial \(f_1\) that approximates \(f\) near \(a\): a <strong>local linear approximation</strong>. For \(f(x)=e^x\) near 0: \(f_1(x)=1+x\). Better approximations near 0 use a parabola \(f_2\), then \(f_3\), \(f_4\), …: the <strong>Maclaurin polynomials</strong> of \(f\).</p>
<p><strong>Degree 1</strong>: \[f_1(x)=f(0)+f'(0)\,x,\] the best approximation near 0 by a polynomial of degree 1 (or lower).</p>
<p><strong>Degree 2</strong>: write \(f_2(x)=ax^2+bx+c\) and require \(f_2(0)=f(0)\) (same value), \(f_2'(0)=f'(0)\) (same slope), \(f_2''(0)=f''(0)\) (same concavity). Then \(c=f(0)\); \(f_2'(x)=2ax+b\Rightarrow b=f'(0)\); \(f_2''(x)=2a\Rightarrow a=\frac12f''(0)\). So \[f_2(x)=f(0)+f'(0)x+\tfrac12f''(0)x^2.\]</p>
<p><strong>Taylor polynomials at \(a\)</strong> (centre the terms at \(a\): \(f_2=b(x-a)^2+c(x-a)+d\)): \[\begin{aligned}f_1(x)&=f(a)+f'(a)(x-a)\\ f_2(x)&=f(a)+f'(a)(x-a)+\tfrac12f''(a)(x-a)^2\end{aligned}\] the best approximations near \(a\) of degree 1 and 2.</p>
<p>Example \(f(x)=\sqrt x\), \(f'(x)=\frac1{2\sqrt x}\), \(f''(x)=\frac{-1}{4\sqrt{x^3}}\), at 4: \[f_1(x)=2+\tfrac14(x-4),\quad\sqrt{4.1}\approx2.025\] \[f_2(x)=2+\tfrac14(x-4)-\tfrac1{64}(x-4)^2,\quad\sqrt{4.1}\approx2.02484375\] exact \(2.02484567\ldots\)</p>` },
      { h: 'Three quick approximations in economics',
        simple: T`<p>The degree-1 Maclaurin polynomial turns three awkward formulas into simple sums. They only work when the rates are <strong>small</strong>.</p>
<ol><li><strong>Compound ≈ simple interest.</strong> \((1+r)^k\approx1+kr\). 0.1% per month for 12 months: exactly \(1.001^{12}=1.012066\), approximately \(1+12\cdot0.001=1.012\).</li>
<li><strong>Growth rate of \(b\cdot e^{kt}\).</strong> The growth factor is \(e^k\approx1+k\), so the growth percentage is about \(k\cdot100\%\). \(1000\,e^{-0.01t}\): about \(-1\%\) per period (exactly \(-0.995\%\)).</li>
<li><strong>Interest and inflation.</strong> Nominal rate ≈ real rate + inflation: \(R\approx r+i\). Bank pays 3%, inflation 2%: your real interest is about \(3\%-2\%=1\%\) (exactly 0.98%).</li></ol>
<p>Each time the trick is the same: replace a curve by its tangent line at 0.</p>`,
        body: T`<p><strong>1. Compound vs simple interest.</strong> After \(k\) periods at rate \(r\): \(f(r)=(1+r)^k\). \(f(0)=1\), \(f'(r)=k(1+r)^{k-1}\), \(f'(0)=k\), so \(f_1(r)=1+kr\): for small \(r\), \((1+r)^k\approx1+kr\). Example: \(1.001^{12}=1.012066\ldots\approx1.012\).</p>
<p><strong>2. Growth rate.</strong> \(y=b\cdot g^t=b\cdot e^{kt}\) with \(g=e^k\). Maclaurin of \(e^k\): \(1+k\), so for small \(k\) the growth percentage is about \(k\cdot100\%\). Example \(y=1000e^{-0.01t}\): exact \(g=e^{-0.01}=0.99005\), \(p=-0.995\%\); approximation \(-1\%\).</p>
<p><strong>3. Interest and inflation.</strong> \(1+R=(1+r)(1+i)\Rightarrow\ln(1+R)=\ln(1+r)+\ln(1+i)\). Maclaurin of \(\ln(1+x)\): \(f(0)=0\), \(f'(0)=1\), so \(\ln(1+x)\approx x\) and \(R\approx r+i\) when all are small. Example \(R=3\%\), \(i=2\%\): exact \(1+r=\frac{1.03}{1.02}\Rightarrow r=0.98\%\); approximation \(r\approx R-i=1\%\).</p>` },
      { h: 'Log-returns: why ln is everywhere in finance',
        simple: T`<p>The degree-1 Taylor polynomial of \(\ln x\) at \(x_0\) gives a very useful fact:</p>
<p style="text-align:center">\(\ln x-\ln x_0\approx\dfrac{x-x_0}{x_0}\)</p>
<p>In words: the <strong>difference of the logs ≈ the percentage change</strong> (for small changes). Amazon’s share went from 146.98 to 147.85: the percentage change is 0.5919%, the log-return \(\ln147.85-\ln146.98\) is 0.5902%. Almost the same.</p>
<p>Why bother? Log-returns simply <strong>add up</strong> over time (\(\ln\frac{Y_3}{Y_0}=\ln\frac{Y_1}{Y_0}+\ln\frac{Y_2}{Y_1}+\ln\frac{Y_3}{Y_2}\)), while percentages have to be multiplied. Remember: <strong>“ln turns relative changes into absolute changes.”</strong> For big changes the approximation gets worse.</p>`,
        body: T`<p>Recap: absolute change \(\Delta y\), relative \(\frac{\Delta y}{y_1}\), percentage \(\frac{\Delta y}{y_1}\cdot100\%\). Logarithmic change: \(\ln y_2-\ln y_1\).</p>
<p>Degree-1 Taylor polynomial of \(\ln x\) at \(x_0\): \(\ln x\approx\ln x_0+\frac{x-x_0}{x_0}\). So for \(x\) close to \(x_0\): \(\ln x-\ln x_0\approx\frac{x-x_0}{x_0}\): log-returns approximate percentage returns. Amazon: \(\frac{147.85-146.98}{146.98}=0.5919\%\); \(\ln147.85-\ln146.98=0.5902\%\).</p>
<p>A relative change of \(x\) by \(m\cdot100\%\) (\(x=x_0+mx_0\)) gives \(\ln x\approx\ln x_0+m\): an absolute change of \(\ln x\) by \(m\).</p>` },
      { h: 'Models with logarithms: lin-log, log-lin, log-log',
        simple: T`<p>A straight line \(y=a+bx\) says: one unit more \(x\) gives \(b\) units more \(y\). Taking ln of one or both variables changes “units” into “percentages” on that side:</p>
<div class="table-wrap"><table class="mini"><thead><tr><th>Model</th><th>If \(x\) goes up…</th><th>…then \(y\) goes up about</th></tr></thead><tbody>
<tr><td>\(y=a+b\ln x\) (lin-log)</td><td>1%</td><td>\(0.01\,b\) units</td></tr>
<tr><td>\(\ln y=a+bx\) (log-lin)</td><td>1 unit</td><td>\(100b\) %</td></tr>
<tr><td>\(\ln y=a+b\ln x\) (log-log)</td><td>1%</td><td>\(b\) %</td></tr></tbody></table></div>
<p>Trick to remember: wherever there is an ln, think “percent”.</p>
<p>The log-log model is the same as a <strong>power law</strong> \(y=a\,x^b\) (take ln of both sides), and \(b\) is then exactly the <strong>elasticity</strong> (constant!). Chicken: \(\ln q=3.717-1.121\ln p\): price +1% gives demand about −1.121%.</p>
<p>On paper with log scales on both axes a power law is a straight line, and its slope is the elasticity.</p>`,
        body: T`<p>Linear-log \(y=a+b\ln x\): if \(x\) increases by a small percentage \(m\cdot100\%\), \(y\) increases by about \(b\cdot m\) units. Log-linear \(\ln y=a+bx\): if \(x\) increases by \(m\) units, \(y\) increases by about \(b\cdot m\cdot100\%\). Log-log \(\ln y=a+b\ln x\): if \(x\) increases by \(m\cdot100\%\), \(y\) increases by about \(b\cdot m\cdot100\%\); \(b\) is the (constant) \(x\)-elasticity of \(y\).</p>
<p>Implicit differentiation: \(\frac1y\frac{dy}{dx}=\frac bx\Rightarrow\eta=\frac xy\frac{dy}{dx}=b\). Power law \(y=ax^b\iff\ln y=\ln a+b\ln x\); direct: \(\frac{dy}{dx}=abx^{b-1}\), \(\eta=\frac{x}{ax^b}abx^{b-1}=b\). Also with \(\log_{10}\).</p>
<p>With log scales on both axes (\(X=\log x\), \(Y=\log y\)): \(\frac{dY}{dX}=\frac xy\frac{dy}{dx}\), the point elasticity. A power law gives a straight line with slope \(b\); for other functions the slope (elasticity) varies.</p>` }
    ],
    pitfalls: [
      'A Taylor approximation is only good close to the centre a.',
      T`Degree 2 uses \(\frac{f''(a)}{2}\), not \(f''(a)\): do not forget the \(2!\).`,
      'Log-returns ≈ percentage changes only for small changes; over many years they differ a lot.',
      'In a log-lin model a 1 unit change in x gives a percentage change in y; in a lin-log model it is the other way round.'
    ],
    examples: [
      { t: 'Maclaurin polynomial', p: T`Find the degree-2 Maclaurin polynomial of \(e^x\).`, s: [T`\(f=f'=f''=e^x\), all equal to 1 at 0.`, T`\(f_2(x)=1+x+\frac{x^2}{2}\).`, T`Check: \(f_2(0)=1\), \(f_2'(0)=1\), \(f_2''(0)=1\) ✓`] },
      { t: 'Square root of 4.1', p: T`Use the first and second degree Taylor polynomials of \(\sqrt x\) at 4 to approximate \(\sqrt{4.1}\).`, s: [
        T`<em>Power rule</em>: \(f'(x)=\frac{1}{2\sqrt x}\), \(f''(x)=-\frac{1}{4\sqrt{x^3}}\). At 4: \(f(4)=2\), \(f'(4)=\frac14\), \(f''(4)=-\frac1{32}\).`,
        T`Degree 1: \(f_1(x)=2+\frac14(x-4)\Rightarrow f_1(4.1)=2.025\).`, T`Degree 2: \(f_2(x)=2+\frac14(x-4)-\frac1{64}(x-4)^2\Rightarrow f_2(4.1)=2.02484375\).`, T`Exact: \(2.02484567\ldots\) Degree 2 is much closer.`] },
      { t: 'Real interest rate', p: 'The nominal interest rate is 3%, inflation is 2%. What is the real interest rate?', s: [
        T`Exact: \(1.03=(1+r)\cdot1.02\Rightarrow1+r=\frac{1.03}{1.02}=1.0098\), so \(r=0.98\%\).`, T`Approximation (\(\ln(1+x)\approx x\)): \(R\approx r+i\Rightarrow r\approx3\%-2\%=1\%\).`] },
      { t: 'Compound vs simple interest', p: T`0.1% interest per month, compounded over 12 months.`, s: [T`Maclaurin of \(f(r)=(1+r)^{12}\): \(f(0)=1\), \(f'(0)=12\), so \((1+r)^{12}\approx1+12r\).`, T`Exact \(1.001^{12}=1.012066\); approximation \(1.012\).`] },
      { t: 'A cube root by hand', p: T`Approximate \(\sqrt[3]{1001}\) with Taylor polynomials at 1000.`, s: [
        T`\(f=x^{1/3}\): \(f(1000)=10\). <em>Power rule</em>: \(f'=\frac13x^{-2/3}\Rightarrow f'(1000)=\frac1{300}\).`, T`Degree 1: \(10+\frac{1}{300}\approx10.003333\).`,
        T`\(f''=-\frac29x^{-5/3}\Rightarrow f''(1000)=-\frac{2}{900\,000}\). Degree 2 adds \(\frac{f''}{2}\cdot1^2\approx-0.0000011\): \(10.0033322\) (exact 10.0033322).`] },
      { t: 'Log-log demand', p: T`\(\ln q=3.717-1.121\ln p\). Interpret 1.121.`, s: [T`Log-log model: the coefficient of \(\ln p\) is the price elasticity, \(\eta=-1.121\).`, 'If the price increases by 1%, demand decreases by about 1.121%.'] },
      { t: 'Rule of 69.3', p: T`Why is the doubling time at \(p\%\) about \(\frac{69.3}{p}\)?`, s: [T`Exact: \(T=\frac{\ln2}{\ln(1+p/100)}\).`, T`Degree 1 Taylor of \(\ln(1+x)\) at 0: \(\ln(1+x)\approx x\).`, T`So \(T\approx\frac{0.693}{p/100}=\frac{69.3}{p}\).`] }
    ],
    practice: [
      { name: 'Taylor estimate, degree 1', gen: function (R) {
        var a = R.int(1, 9), fa = R.int(-5, 20), d1 = R.pick([-2, -0.5, 0.5, 1.5, 3]), h = R.pick([0.2, 0.5, -0.3, 0.8]);
        return { q: T`\(f(${a})=${fa}\), \(f'(${a})=${d1}\). Use the degree-1 Taylor polynomial to estimate \(f(${fmt(a + h)})\).`, type: 'num', ans: fa + d1 * h, prompt: T`f(${fmt(a + h)})\approx`,
          sol: [T`\(f_1(x)=${fa}${H.signed(d1)}(x-${a})\).`, T`\(f_1(${fmt(a + h)})=${fa}${H.signed(d1)}\cdot${fmt(h)}=${fmt(fa + d1 * h)}\).`] };
      } },
      { name: 'Taylor estimate, degree 2', gen: function (R) {
        var a = R.int(0, 5), fa = R.int(-3, 10), d1 = R.pick([-1, 0.5, 2]), d2 = R.pick([-0.5, -0.25, 0.4, 1]), h = R.pick([0.5, 0.8, -0.4, 1]);
        var v = fa + d1 * h + d2 / 2 * h * h;
        return { q: T`\(f(${a})=${fa}\), \(f'(${a})=${d1}\), \(f''(${a})=${d2}\). Estimate \(f(${fmt(a + h)})\) with the degree-2 Taylor polynomial.`, type: 'num', ans: v, prompt: '\\approx',
          hint: T`Do not forget to divide \(f''\) by \(2!=2\).`,
          sol: [T`\(f_2(x)=${fa}${H.signed(d1)}(x-${a})+\frac{${d2}}{2}(x-${a})^2\).`, T`\(${fa}${H.signed(d1 * h)}${H.signed(d2 / 2 * h * h)}=${fmt(v)}\).`] };
      } },
      { name: 'Maclaurin coefficient', gen: function (R) {
        var it = R.pick([
          [T`e^{${2}x}`, 2, T`f''(0)=4,\ \frac{4}{2}=2`], [T`e^{-x}`, 0.5, T`f''(0)=1,\ \frac12`], [T`\ln(1+x)`, -0.5, T`f''(x)=-\frac1{(1+x)^2},\ f''(0)=-1,\ -\frac12`],
          [T`\frac{1}{1-x}`, 1, T`f''(x)=\frac{2}{(1-x)^3},\ f''(0)=2,\ \frac22=1`], [T`\sqrt{1+x}`, -0.125, T`f''(x)=-\frac14(1+x)^{-3/2},\ -\frac14\cdot\frac12=-\frac18`], [T`e^{3x}`, 4.5, T`f''(0)=9,\ \frac92`]]);
        return { q: T`What is the coefficient of \(x^2\) in the degree-2 Maclaurin polynomial of \(f(x)=${it[0]}\)?`, type: 'num', ans: it[1], prompt: 'c_2=',
          sol: [T`The coefficient is \(\frac{f''(0)}{2!}\).`, T`\(${it[2]}\).`] };
      } },
      { name: 'Log-return vs percentage', gen: function (R) {
        var p1 = R.pick([50, 120, 146.98, 200]), ch = R.pick([0.006, -0.012, 0.025, 0.1, -0.08]), p2 = +(p1 * (1 + ch)).toFixed(2), askLog = R.chance();
        var pct = (p2 - p1) / p1 * 100, lr = (ln(p2) - ln(p1)) * 100;
        return { q: T`A share goes from ${p1} to ${p2}. Find the ${askLog ? 'log-return' : 'percentage return'} in %.`, type: 'num', ans: askLog ? lr : pct, prompt: askLog ? T`\ln\frac{p_2}{p_1}\cdot100=` : T`\%=`, unit: '%',
          sol: [T`Percentage: \(\frac{${p2}-${p1}}{${p1}}\cdot100=${fmt(pct, 4)}\%\).`, T`Log-return: \((\ln${p2}-\ln${p1})\cdot100=${fmt(lr, 4)}\%\).`, Math.abs(ch) > 0.05 ? 'A bigger change: the two differ noticeably.' : 'A small change: they are almost equal.'] };
      } },
      { name: 'Interpret a log model', gen: function (R) {
        var b = R.pick([0.4, 1.5, -0.8, 2, -1.121]), kind = R.pick(['linlog', 'loglin', 'loglog']), m = R.pick([1, 2, 0.5]);
        var map = { linlog: [T`y=a${H.signed(b)}\ln x`, T`If \(x\) increases by ${m}%, by about how many <strong>units</strong> does \(y\) change?`, b * m / 100, 'Lin-log: x up m·100% ⇒ y up b·m units.'],
          loglin: [T`\ln y=a${H.signed(b)}x`, T`If \(x\) increases by ${m} unit${m === 1 ? '' : 's'}... no: by 0.01·${m} units, by about what <strong>percentage</strong> does \(y\) change?`, b * m, ''],
          loglog: [T`\ln y=a${H.signed(b)}\ln x`, T`If \(x\) increases by ${m}%, by about what <strong>percentage</strong> does \(y\) change?`, b * m, 'Log-log: b is the elasticity: y changes by about b·m %.'] };
        if (kind === 'loglin') { var dx = R.pick([0.01, 0.02, 0.05]); map.loglin = [T`\ln y=a${H.signed(b)}x`, T`If \(x\) increases by ${dx} units, by about what <strong>percentage</strong> does \(y\) change?`, b * dx * 100, 'Log-lin: x up m units ⇒ y up about b·m·100%.']; }
        var it = map[kind];
        return { q: T`Model \(${it[0]}\). ${it[1]}`, type: 'num', ans: it[2], prompt: kind === 'linlog' ? T`\Delta y\approx` : T`\%\Delta y\approx`, unit: kind === 'linlog' ? 'units' : '%',
          sol: [it[3], T`Answer \(\approx${fmt(it[2])}\).`] };
      } },
      { name: 'Power law and elasticity', gen: function (R) {
        var a = R.pick([2, 5, 320, 10]), b = R.pick([0.25, 1 / 3, -1.5, 0.7, -0.5]), m = R.pick([1, 2, 3]);
        return { q: T`\(y=${a}x^{${fmt(b)}}\). By about what percentage does \(y\) change if \(x\) increases by ${m}%?`, type: 'num', ans: b * m, prompt: T`\%\Delta y\approx`, unit: '%',
          sol: [T`A power law: \(\ln y=\ln${a}+${fmt(b)}\ln x\), a log-log model; the elasticity is \(${fmt(b)}\).`, T`\(${fmt(b)}\cdot${m}=${fmt(b * m)}\%\).`] };
      } },
      { name: 'Compound ≈ simple interest', gen: function (R) {
        var r = R.pick([0.1, 0.2, 0.25, 0.5]), k = R.pick([6, 12, 24, 36]), exact = R.chance();
        var v = exact ? Math.pow(1 + r / 100, k) : 1 + k * r / 100;
        return { q: T`${r}% interest per month, compounded over ${k} months. Give the ${exact ? '<strong>exact</strong> growth factor' : 'growth factor using the approximation <strong>(1+r)<sup>k</sup> ≈ 1 + kr</strong>'}. (4 decimals)`, type: 'num', ans: v, prompt: 'g=',
          sol: [T`Maclaurin of \(f(r)=(1+r)^{${k}}\): \(f(0)=1\), \(f'(0)=${k}\), so \((1+r)^{${k}}\approx1+${k}r\).`, T`Exact: \(${fmt(1 + r / 100, 4)}^{${k}}=${fmt(Math.pow(1 + r / 100, k), 6)}\). Approximation: \(1+${k}\cdot${fmt(r / 100, 4)}=${fmt(1 + k * r / 100, 6)}\).`] };
      } },
      { name: 'Growth rate of b·e^(kt)', gen: function (R) {
        var k = R.pick([0.01, -0.01, 0.02, -0.03, 0.05, 0.004]), b = R.pick([500, 1000, 2500]), exact = R.chance();
        var v = exact ? (Math.exp(k) - 1) * 100 : k * 100;
        return { q: T`\(y=${b}\cdot e^{${k}t}\). Give the growth percentage per period, ${exact ? '<strong>exactly</strong> (via the growth factor)' : 'using the approximation \\(e^k\\approx1+k\\)'}. (3 decimals)`, type: 'num', ans: v, prompt: 'p=', unit: '%',
          sol: [T`Growth factor \(g=e^{${k}}=${fmt(Math.exp(k), 6)}\), so exactly \(p=(g-1)\cdot100=${fmt((Math.exp(k) - 1) * 100, 4)}\%\).`, T`Maclaurin \(e^k\approx1+k\): \(p\approx${fmt(k * 100)}\%\).`] };
      } },
      { name: 'Real interest rate', gen: function (R) {
        var Rn = R.pick([3, 4, 5, 2.5, 6]), i = R.pick([1, 2, 1.5, 3]); if (i >= Rn) i = Rn - 1;
        var exact = R.chance(), v = exact ? ((1 + Rn / 100) / (1 + i / 100) - 1) * 100 : Rn - i;
        return { q: T`Nominal interest rate ${Rn}%, inflation ${i}%. Give the real interest rate ${exact ? '<strong>exactly</strong>' : 'using \\(R\\approx r+i\\)'}. (3 decimals)`, type: 'num', ans: v, prompt: 'r=', unit: '%',
          sol: [T`Exact: \(1+r=\frac{${fmt(1 + Rn / 100)}}{${fmt(1 + i / 100)}}=${fmt((1 + Rn / 100) / (1 + i / 100), 6)}\Rightarrow r=${fmt(((1 + Rn / 100) / (1 + i / 100) - 1) * 100, 4)}\%\).`, T`Approximation (\(\ln(1+x)\approx x\)): \(r\approx R-i=${fmt(Rn - i)}\%\).`] };
      } }
    ],
    course: [
      { q: T`Use the first and second degree Taylor polynomial of \(\sqrt x\) at 4 to approximate \(\sqrt{4.1}\). Compare with the exact value.`, a: T`\(2.025\) and \(2.02484375\); exact \(2.02484567\ldots\)` },
      { q: 'Nominal interest 3%, inflation 2%: real interest rate, exactly and approximately.', a: T`Exact \(0.98\%\); approximately \(1\%\).` },
      { q: T`\(y=1000e^{-0.01t}\): growth percentage, exactly and approximately.`, a: T`Exact \(-0.995\%\); approximately \(-1\%\).` },
      { q: T`\(\ln y=a+b\ln x\): show by implicit differentiation that the elasticity is \(b\).`, a: T`\(\frac1y\frac{dy}{dx}=\frac bx\Rightarrow\frac xy\frac{dy}{dx}=b\).` },
      { q: T`\(y=ax^b\): show directly that \(b\) is the \(x\)-elasticity of \(y\).`, a: T`\(\frac{dy}{dx}=abx^{b-1}\), \(\eta=\frac{x}{ax^b}\cdot abx^{b-1}=b\).` }
    ]
  };

  MS.addTopic({ id: 't4', code: 'Topic 4', title: 'Applications of derivatives', lessons: [sketch, opt, approx] });
})();
