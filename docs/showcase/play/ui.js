// The showcase's own marks on the app's page, and the line from the app to AD mode's worker. A plain script ahead of the
// app's: it answers /api/ad/ from the worker, and draws four things the app doesn't have: the small "Showcase · Get S2S"
// in the top bar, AD mode's card on the front page, "Play the game" after a Send, and what the week did.
(() => {
  const CFG = window.__S2S_PLAY, here = new URL('.', document.currentScript.src);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let worker = null, n = 0, st = null, busy = false, show = null, confirm = false; const wait = new Map();
  const lost = (why) => { for (const ok of wait.values()) ok({ status: 500, text: JSON.stringify({ error: why }) }); wait.clear(); };
  function ask(m) {
    if (!worker) {
      worker = new Worker(new URL(`worker.js?v=${CFG.v}`, here), { type: 'module' });
      worker.onmessage = (e) => { wait.get(e.data.n)?.(e.data); wait.delete(e.data.n); };
      worker.onerror = () => { lost('AD mode couldn’t start in this browser. Try the latest Chrome, Safari or Edge.'); worker = null; };
    }
    return new Promise((ok) => { wait.set(++n, ok); worker.postMessage({ ...m, n }); });
  }
  const call = async (method, path) => { const r = await ask({ method, path }); const j = JSON.parse(r.text); if (r.status !== 200) throw new Error(j.error); return j; };
  const real = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const u = new URL(typeof input === 'string' ? input : input.url ?? input, location.href);
    if (u.origin !== location.origin || u.pathname !== `/api/ad/${CFG.id}`) return real(input, init);
    const r = await ask({ method: init.method ?? 'GET', path: u.pathname, query: Object.fromEntries(u.searchParams), body: init.body ? JSON.parse(init.body) : undefined });
    if (r.status === 200) { const v = JSON.parse(r.text); if (v.started) { st = { ...(st ?? {}), week: v.week, sent: !!v.send?.sent, over: v.week >= CFG.last, team: v.team }; setTimeout(draw, 0); } }
    return new Response(r.text, { status: r.status, headers: { 'content-type': 'application/json' } });
  };

  const css = document.createElement('style');
  css.textContent = `.up-pill,.masthead .sect-go{display:none!important}
.sc-tag{display:inline-flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:1px;min-height:44px;font:600 10.5px/1.2 Inter,system-ui,sans-serif;color:#b8bcc4;text-decoration:none;white-space:nowrap}
.sc-tag b{font-weight:700;color:#fff;text-decoration:underline;text-underline-offset:2px}
.sc-card{display:grid;gap:10px;margin:0 0 14px;padding:16px;border-radius:16px;border:1px solid rgba(253,187,48,.55);background:linear-gradient(155deg,#2a2110,#141416 70%);color:#f1f2f4;font:500 14px/1.45 Inter,system-ui,sans-serif;text-align:left}
.sc-card h3{margin:0;font:800 25px/1.05 'Barlow Condensed',Inter,sans-serif;letter-spacing:.01em;color:#fff}.sc-card p{margin:0;color:#c9ccd3}
.sc-k{font:700 11.5px/1.2 Inter,system-ui,sans-serif;color:#f2c14e}
.sc-card .sc-go{min-height:48px;border:0;border-radius:12px;background:#f2c14e;color:#17130a;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;padding:0 16px;display:grid;place-items:center;text-decoration:none}.sc-card .sc-go[disabled]{opacity:.6}
.sc-card .sc-alt{min-height:44px;border:1px solid #3a3d44;border-radius:12px;background:none;color:#e6e8ec;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;padding:0 14px}
.sc-go:focus-visible,.sc-alt:focus-visible,.sc-tag:focus-visible{outline:2px solid #fff;outline-offset:2px}
.sc-sc{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font:800 30px/1.1 'Barlow Condensed',Inter,sans-serif;color:#fff;font-variant-numeric:tabular-nums}.sc-sc span:last-child{white-space:nowrap}.sc-sc .w{color:#4fd07b}.sc-sc .l{color:#ff8a8d}
.sc-card ul{margin:0;padding:0;list-style:none;display:grid}.sc-card li{padding:8px 0;border-top:1px solid #33353b;display:flex;justify-content:space-between;gap:12px}.sc-card li b{text-align:right;color:#fff}
.sc-card li.h{display:block}.sc-row{display:grid;grid-template-columns:1fr auto;gap:8px}
.sc-foot{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;margin:14px 0 0;font:500 13px/1.4 Inter,system-ui,sans-serif;color:#b8bcc4}.sc-foot button{min-height:44px;padding:0;border:0;background:none;color:#e6e8ec;font:600 13px Inter,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.sc-wrap{max-width:720px;margin-left:auto;margin-right:auto}`;
  document.head.appendChild(css);

  const tag = () => `<a class="sc-tag" href="${esc(CFG.site)}"><span>Showcase</span><b>Get S2S</b></a>`;
  const onAd = () => /^#(ad|office)\b/.test(location.hash), home = () => /^#?\/?$/.test(location.hash);
  const GR = { academic: 'Academic', brand: 'Brand', campus: 'Campus', conference: 'Conference', tradition: 'Tradition', atmosphere: 'Atmosphere' };
  const rk = (r) => (r && r <= 25 ? `No. ${r}` : 'Unranked');
  const after = (r) => `<span class="sc-k">Week ${r.week}, played</span>${r.bye ? '<h3>You had the week off</h3>' : `<div class="sc-sc"><span>${esc(st.team)} ${r.home ? 'vs' : 'at'} ${esc(r.opp)}</span><span class="${r.us > r.them ? 'w' : 'l'}">${r.us > r.them ? 'W' : 'L'} ${r.us}-${r.them}</span></div>`}
    <ul><li><span>Record</span><b>${esc(r.record)}</b></li><li><span>Poll</span><b>${r.rank[0] === r.rank[1] || (r.rank[0] > 25 && r.rank[1] > 25) ? rk(r.rank[1]) : `${rk(r.rank[0])} to ${rk(r.rank[1])}`}</b></li>${r.raised[1] ? `<li><span>Raised this year</span><b>${r.raised[0] === r.raised[1] ? esc(r.raised[1]) : `${esc(r.raised[0])} to ${esc(r.raised[1])}`}</b></li>` : ''}${r.grades.filter((g) => GR[g.k]).map((g) => `<li><span>${GR[g.k]} grade</span><b>${esc(g.from)} to ${esc(g.to)}</b></li>`).join('')}${r.next ? `<li><span>Next</span><b>${r.next.home ? 'vs' : 'at'} ${r.next.rank <= 25 ? `No. ${r.next.rank} ` : ''}${esc(r.next.opp)}</b></li>` : ''}</ul>
    ${r.seeds.length ? `<span class="sc-k">What the paper picks up from your week</span><ul>${r.seeds.map((h) => `<li class="h">${esc(h)}</li>`).join('')}</ul>` : ''}
    <p>In the live app you play this game yourself. Your grades and program points go into your save, and the paper writes your week into its stories.</p>`;
  const over = () => `<h3>That’s the season</h3><p>Raising locks at the conference title game. In the live app the year goes on: your bowl, the Winter Meetings, then next year’s budget.</p><a class="sc-go" href="${esc(CFG.site)}">Get S2S for your own league</a>`;
  const foot = () => (!st || (st.week === CFG.first && !st.sent) ? '' : confirm ? '<span>Start over? Your weeks here are cleared.</span><button data-sc="reset">Start over</button><button data-sc="keep">Keep playing</button>' : `<button data-sc="ask">Start over from week ${CFG.first}</button>`);
  function adCard() {
    if (!st) return '';
    if (st.over) return `${show ? after(show) : ''}${over()}`;
    if (st.sent) return `<span class="sc-k">Week ${st.week} is sent</span><h3>Play the game and advance</h3><p>In the live app you’d play it in College Football. Here it’s played for you, and the next week opens.</p><button class="sc-go" data-sc="advance"${busy ? ' disabled' : ''}>${busy ? 'Playing the week…' : 'Play the game'}</button>`;
    if (show) return `${after(show)}<button class="sc-go" data-sc="close">Work week ${st.week}</button>`;
    if (st.week === CFG.first) return `<span class="sc-k">Yours to play</span><h3>You’re the athletic director</h3><p>Sell sponsorships, set game day, answer the press, then Send. Everything works, and it’s kept in this browser.</p>`;
    return '';
  }
  const homeCard = () => `<span class="sc-k">AD mode · playable here</span><h3>Run the athletic department</h3><p>Work the sponsors, set game day, send your week, then see how it plays out.</p><button class="sc-go" data-sc="open">Play a week</button>`;

  function put(id, where, html) { // drawn once per state: the app redraws its page whole, so it's put back when it's gone
    let el = document.getElementById(id);
    if (!html || !where) { el?.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = id; el.className = id === 'sc-foot' ? 'sc-foot sc-wrap' : 'sc-card sc-wrap'; }
    if (el.__h !== html) { el.innerHTML = html; el.__h = html; }
    if (id === 'sc-foot') { if (el.parentNode !== where || el.nextSibling) where.appendChild(el); } // (the foot goes last in `where`; the rest go ahead of it)
    else if (el.nextSibling !== where || el.parentNode !== where.parentNode) where.parentNode.insertBefore(el, where);
  }
  function draw() {
    for (const p of document.querySelectorAll('.up-pill')) if (!p.nextElementSibling?.classList.contains('sc-tag')) p.insertAdjacentHTML('afterend', tag());
    const title = onAd() ? document.querySelector('.ad-title') : null, week = title && /your office/i.test(title.textContent);
    put('sc-ad', week ? title.nextElementSibling ?? title : null, week ? adCard() : '');
    put('sc-foot', week ? title.parentNode : null, week ? foot() : '');
    words();
    const m = home() && !onAd() ? document.querySelector('#root main') : null, first = [...(m?.children ?? [])].find((c) => c.id !== 'sc-home');
    put('sc-home', first ?? null, first ? homeCard() : '');
  }
  // Lines in the app about the PC it runs on, which a visitor doesn't have: what is left out says so.
  const OUT = 'Not in this showcase. It’s in the live app.';
  const SAYS = [[/^MyDynasty was not found on this PC\..*/, OUT], [/^Nothing to show until MyDynasty has draft stock.*/, ''], [/^\s*Sending writes to your save\. Close the game first\./, 'In the live app, Send writes to your save.'], [/couldn’t find your stadium kit on this PC.*/, OUT]];
  function words() {
    const t = document.createTreeWalker(document.getElementById('root') ?? document.body, NodeFilter.SHOW_TEXT);
    for (let x; (x = t.nextNode());) if (/MyDynasty|your save\. Close|on this PC/.test(x.data)) for (const [a, b] of SAYS) if (a.test(x.data)) { x.data = x.data.replace(a, b); break; }
  }
  let due = 0; const soon = () => { if (!due) due = requestAnimationFrame(() => { due = 0; draw(); }); };
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('hashchange', soon);
  const top = () => setTimeout(() => window.scrollTo(0, 0), 60);
  const refresh = () => { location.hash = `#ad/${Date.now().toString(36)}`; top(); }; // a new address: the app asks for the week again
  document.addEventListener('click', async (e) => {
    const b = e.target.closest?.('[data-sc]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.dataset.sc;
    if (k === 'open') { location.hash = '#ad'; top(); return; }
    if (k === 'ask') confirm = true; if (k === 'keep') confirm = false; if (k === 'close') show = null;
    if (k === 'advance' || k === 'reset') {
      if (busy) return; busy = true; draw();
      try { const r = await call('POST', `/play/${k}`); st = r; show = r.result ?? null; confirm = false; refresh(); }
      catch (err) { b.closest('.sc-card')?.insertAdjacentHTML('beforeend', `<p role="alert">${esc(err.message)}</p>`); }
      busy = false;
    }
    draw();
  }, true);
})();
