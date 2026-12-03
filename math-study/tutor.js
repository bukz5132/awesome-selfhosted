/* "Ask Claude" side panel: a tutor that knows which lesson, problem or exercise part is on screen.
 * Uses the artifact `sample` capability (the viewer's own Claude account). Hidden where unavailable. */
(function () {
  'use strict';
  var sample = null, open = false, busy = null, chats = {}, focus = null;
  var MAX_TURNS = 14;

  /* ----- context: what is on screen right now ----- */
  MS.ctx = { key: 'home', label: 'Home', text: 'The student is on the home page of the study app.' };
  MS.setCtx = function (c) { MS.ctx = c; focus = null; MS.ctxProblem = null; updateHeader(); };
  MS.setProblemCtx = function (p) { MS.ctxProblem = p; updateHeader(); };
  MS.askAbout = function (f) { focus = f; openPanel(); updateHeader(); var ta = document.getElementById('tutor-input'); if (ta) ta.focus(); };

  function plain(html) {
    return String(html || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|div|h\d|tr)>/gi, '\n').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  }
  MS.plain = plain;
  function ctxKey() { return MS.ctx.key + (focus ? '#' + focus.key : MS.ctxProblem ? '#p' + MS.ctxProblem.key : ''); }
  function ctxLabel() { return focus ? focus.label : MS.ctxProblem ? MS.ctx.label + ' · current problem' : MS.ctx.label; }
  function ctxText() {
    var t = 'PAGE: ' + MS.ctx.label + '\n' + plain(MS.ctx.text).slice(0, 6000);
    if (MS.ctxProblem) t += '\n\nCURRENT PRACTICE PROBLEM:\n' + plain(MS.ctxProblem.q) + '\nWORKED SOLUTION (for you, the tutor):\n' + plain(MS.ctxProblem.sol) + '\nCORRECT ANSWER: ' + plain(MS.ctxProblem.answer) + (MS.ctxProblem.typed ? '\nSTUDENT TYPED: ' + MS.ctxProblem.typed : '');
    if (focus) t += '\n\nTHE STUDENT IS ASKING ABOUT THIS PART:\n' + plain(focus.text).slice(0, 4000);
    return t;
  }
  function rules() {
    return 'You are a patient, friendly maths tutor inside a study app for the KU Leuven course "Mathematics for Business A" (first-year business students). ' +
      'The student is looking at the page described below and may ask about it.\n\n' +
      'How to answer:\n- Explain step by step in plain, simple language first; then give the formal version only if useful.\n' +
      '- At every step, name the formula or rule you use (e.g. "power rule", "chain rule", "first-derivative test", "log rule: ln(a·b) = ln a + ln b").\n' +
      '- Write maths in LaTeX between \\( and \\), e.g. \\(f\'(x)=3x^2\\). Do not use $ signs. Use short paragraphs, **bold** for key words and "- " for lists.\n' +
      '- Keep it short (under about 200 words) unless the student asks for more detail.\n' +
      '- The worked solution below is for your reference. If the student asks for a hint or seems to be attempting the exercise, guide them with a hint or the next step instead of giving the final answer straight away; give the full solution when they ask for it.\n' +
      '- If they paste their own working, check it carefully and say exactly where it goes wrong.\n' +
      '- Use the course notation: European intervals like ]a,b[, η for elasticity, f\'\' for the second derivative.\n' +
      '- If a question is not about maths or this course, answer briefly and steer back to the material.\n\n' + ctxText();
  }

  /* ----- markdown-lite rendering (text is escaped first; TeX is left for MathJax) ----- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(text) {
    var lines = esc(text).split('\n'), out = '', list = null;
    function close() { if (list) { out += '</' + list + '>'; list = null; } }
    lines.forEach(function (ln) {
      var m;
      if ((m = ln.match(/^\s*[-*•]\s+(.*)$/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += '<li>' + inline(m[1]) + '</li>'; return; }
      if ((m = ln.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += '<li>' + inline(m[1]) + '</li>'; return; }
      close();
      if ((m = ln.match(/^\s*#{1,4}\s+(.*)$/))) { out += '<p><strong>' + inline(m[1]) + '</strong></p>'; return; }
      if (ln.trim()) out += '<p>' + inline(ln) + '</p>';
    });
    close();
    return out;
  }
  function inline(s) { return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\$\$(.+?)\$\$/g, '\\[$1\\]').replace(/\$([^$]+?)\$/g, '\\($1\\)'); }

  /* ----- UI ----- */
  var fab, panel, list, input, sendBtn, stopBtn, hdr;
  function build() {
    fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'tutor-fab'; fab.hidden = true;
    fab.innerHTML = '<span class="tf-dot" aria-hidden="true">?</span><span>Ask Claude</span>';
    fab.addEventListener('click', function () { open ? closePanel() : openPanel(); });
    panel = document.createElement('aside');
    panel.className = 'tutor'; panel.hidden = true; panel.setAttribute('aria-label', 'Ask Claude about this page');
    panel.innerHTML = '<header class="tutor-head"><div><strong>Ask Claude</strong><span class="tutor-ctx"></span></div>' +
      '<div class="tutor-head-btns"><button type="button" class="btn ghost sm" data-t="new">New chat</button><button type="button" class="btn ghost sm" data-t="close" aria-label="Close">✕</button></div></header>' +
      '<div class="tutor-list" aria-live="polite"></div>' +
      '<div class="tutor-sugg"></div>' +
      '<form class="tutor-form"><label class="sr" for="tutor-input">Your question</label><textarea id="tutor-input" rows="2" placeholder="Ask about this exercise… (Enter to send)"></textarea>' +
      '<div class="tutor-btns"><button type="submit" class="btn primary sm">Send</button><button type="button" class="btn sm" data-t="stop" hidden>Stop</button></div></form>' +
      '<p class="tutor-note">Answers use your own Claude account. Claude can make mistakes: check against the worked solutions.</p>';
    document.body.appendChild(panel); document.body.appendChild(fab);
    list = panel.querySelector('.tutor-list'); input = panel.querySelector('textarea'); hdr = panel.querySelector('.tutor-ctx');
    sendBtn = panel.querySelector('[type="submit"]'); stopBtn = panel.querySelector('[data-t="stop"]');
    panel.querySelector('[data-t="close"]').addEventListener('click', closePanel);
    panel.querySelector('[data-t="new"]').addEventListener('click', function () { chats[ctxKey()] = []; render(); });
    stopBtn.addEventListener('click', function () { if (busy) busy.abort(); });
    panel.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); } });
    panel.querySelector('.tutor-sugg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send(b.textContent); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) closePanel(); });
  }
  function updateHeader() { if (hdr) { hdr.textContent = ctxLabel(); if (open) render(); } }
  function openPanel() { if (!panel) return; open = true; panel.hidden = false; document.body.classList.add('tutor-open'); updateHeader(); render(); }
  function closePanel() { open = false; panel.hidden = true; document.body.classList.remove('tutor-open'); }
  function suggestions() {
    if (focus || MS.ctxProblem) return ['Give me a hint for the next step', 'Explain the first step', 'Which formula or rule is used here?', 'Explain it more simply'];
    return ['Explain this topic in simple words', 'What are the key formulas here?', 'What mistakes do students often make?', 'Give me an example'];
  }
  function render() {
    var turns = chats[ctxKey()] || [];
    MS.clearMath(list);
    list.innerHTML = turns.length ? '' : '<p class="tutor-empty">Ask anything about <strong></strong>. Claude sees this page, including the worked solution, and will guide you step by step.</p>';
    if (!turns.length) list.querySelector('strong').textContent = ctxLabel();
    turns.forEach(function (t) { list.appendChild(bubble(t.role, t.content)); });
    var sg = panel.querySelector('.tutor-sugg'); sg.innerHTML = '';
    if (!busy) suggestions().forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.className = 'skill'; b.textContent = s; sg.appendChild(b); });
    MS.typeset(list);
    list.scrollTop = list.scrollHeight;
  }
  function bubble(role, content) {
    var d = document.createElement('div'); d.className = 'tb ' + (role === 'user' ? 'tb-user' : 'tb-ai');
    if (role === 'user') d.textContent = content; else d.innerHTML = md(content);
    return d;
  }
  var ERR = {
    rate_limited: 'Too many questions in a short time, or your Claude usage limit was reached. Try again in a little while.',
    session_expired: 'Your Claude session expired. Sign in again and retry.',
    refused: 'Claude could not answer that. Try rephrasing the question.',
    empty_completion: 'No answer came back. Try asking in a different way.',
    prompt_too_large: 'This conversation got too long. Start a new chat.',
    upstream_error: 'The connection was interrupted. Try again.'
  };
  function disable(msg) {
    sample = null; fab.hidden = true;
    var n = document.createElement('p'); n.className = 'tutor-empty'; n.textContent = msg; list.appendChild(n);
  }
  function send(text) {
    text = String(text || '').trim();
    if (!text || busy || !sample) return;
    var key = ctxKey(), turns = chats[key] || (chats[key] = []);
    turns.push({ role: 'user', content: text });
    input.value = '';
    render();
    var live = bubble('assistant', ''); live.classList.add('thinking'); live.textContent = 'Thinking…'; list.appendChild(live); list.scrollTop = list.scrollHeight;
    var ctl = new AbortController(); busy = ctl;
    sendBtn.disabled = true; stopBtn.hidden = false; panel.querySelector('.tutor-sugg').innerHTML = '';
    var history = turns.filter(function (t) { return !t.err; }).slice(-MAX_TURNS).map(function (t) { return { role: t.role, content: t.content }; });
    while (history.length && history[0].role !== 'user') history.shift();
    sample([{ role: 'user', content: rules() }].concat(history), {
      cache: false, signal: ctl.signal,
      onText: function (u) { live.classList.remove('thinking'); live.innerHTML = md(u.text); list.scrollTop = list.scrollHeight; }
    }).then(function (res) {
      turns.push({ role: 'assistant', content: res.text + (res.truncated ? '\n\n(The answer was cut short. Ask for the rest.)' : '') });
    }).catch(function (e) {
      var code = e && e.code;
      if (e && e.text && code !== 'refused') turns.push({ role: 'assistant', content: e.text + (code === 'cancelled' ? '\n\n(Stopped.)' : '\n\n(Interrupted.)') });
      if (code === 'not_granted' || code === 'sampling_disabled' || code === 'not_declared' || code === 'capability_disabled' || code === 'capability_removed') {
        busy = null; render(); disable('The tutor is not available here: Claude was not allowed for this page. You can allow it from the artifact’s Permissions menu.'); return;
      }
      if (code !== 'cancelled') turns.push({ role: 'assistant', content: ERR[code] || ERR.upstream_error, err: true });
      else if (turns[turns.length - 1].role === 'user') { turns.pop(); input.value = text; }
    }).then(function () {
      if (busy === ctl) busy = null;
      sendBtn.disabled = false; stopBtn.hidden = true;
      if (chats[key] === turns && open && ctxKey() === key) render();
    });
  }

  function start() {
    build();
    if (!window.claude || typeof window.claude.use !== 'function') return;
    window.claude.use('sample').then(function (s) {
      if (!s) return;
      sample = s; fab.hidden = false; document.body.classList.add('tutor-ready');
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
