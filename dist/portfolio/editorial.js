/* RVAClassic portfolio: the opening, the pinned scenes, previews and small controls.
   The page is complete without this file, and with reduced motion the scenes stay plain grids. */
(() => {
  'use strict';
  const D = document, H = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), outCubic = t => 1 - (1 - t) ** 3, inOut = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
  const still = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)'), stacked = matchMedia('(max-width: 1099.98px), (max-aspect-ratio: 23/20)');
  let motion = H.classList.contains('motion'), held = false; H.setAttribute('data-ready', '');

  /* ---- one loop for everything that moves; it sleeps when nothing does ---- */
  const jobs = new Set(); let raf = 0, last = 0;
  const wake = () => { if (!raf && motion) { last = 0; raf = requestAnimationFrame(tick); } };
  function tick(now) { const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; let busy = false; for (const j of jobs) if (j(now, dt)) busy = true; raf = busy ? requestAnimationFrame(tick) : 0; }

  /* ---- bar and menu ---- */
  const nav = $('#nav'), menu = $('.menu'); let lastY = scrollY;
  const bar = () => { const y = scrollY, down = y > lastY; if (Math.abs(y - lastY) < 6 && y > 40) return; nav.classList.toggle('solid', y > 40); nav.classList.toggle('away', down && y > innerHeight * .5 && !menu.open); lastY = y; };
  addEventListener('scroll', bar, { passive: true }); bar();
  menu.addEventListener('click', e => { if (e.target.closest('nav a')) menu.open = false; });
  D.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });

  /* ---- the opening: cards on a curve, passing behind the bust ---- */
  const hero = $('.hero'), cards = $$('.card'), bust = $('.bust');
  const PT = [[1760, 258], [1560, 328], [1365, 388], [1207, 419], [1033, 436], [846, 433], [660, 408], [440, 396], [225, 387], [65, 366], [-130, 330], [-330, 280]];
  const [curve, LEN] = (() => { // Catmull-Rom through the points, then 601 even samples
    const raw = []; for (let i = 0; i < PT.length - 1; i++) { const p0 = PT[Math.max(i - 1, 0)], p1 = PT[i], p2 = PT[i + 1], p3 = PT[Math.min(i + 2, PT.length - 1)]; for (let k = 0; k < 60; k++) { const u = k / 60, v = 1 - u, b = j => v ** 3 * p1[j] + 3 * v * v * u * (p1[j] + (p2[j] - p0[j]) / 6) + 3 * v * u * u * (p2[j] - (p3[j] - p1[j]) / 6) + u ** 3 * p2[j]; raw.push([b(0), b(1)]); } } raw.push(PT[PT.length - 1]);
    const len = [0]; for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1])); const L = len[len.length - 1], out = []; for (let i = 0, j = 1; i <= 600; i++) { const s = L * i / 600; while (j < len.length - 1 && len[j] < s) j++; const t = (s - len[j - 1]) / (len[j] - len[j - 1] || 1); out.push([raw[j - 1][0] + (raw[j][0] - raw[j - 1][0]) * t, raw[j - 1][1] + (raw[j][1] - raw[j - 1][1]) * t]); } return [out, L];
  })();
  const at = s => { const q = ((s % LEN) + LEN) % LEN / LEN * 600, i = Math.min(599, q | 0), t = q - i; return [curve[i][0] + (curve[i + 1][0] - curve[i][0]) * t, curve[i][1] + (curve[i + 1][1] - curve[i][1]) * t]; };
  const GAP = LEN / cards.length; let travel = 0, heroOn = true, popAt = 0, k = 1; const pop = cards.map(() => 0);
  const measure = () => { k = cards[0].offsetWidth / 160; };
  const place = now => cards.forEach((c, i) => {
    const s = i * GAP + travel, [x, y] = at(s), m = ((s % LEN) + LEN) % LEN, [x2, y2] = m + 6 < LEN ? at(s + 6) : [x - 6, y]; let z = '';
    if (popAt) { const t = outCubic(clamp((now - popAt - pop[i]) / 300)); c.style.opacity = t; z = ` scale(${.82 + .18 * t})`; }
    c.style.transform = `translate(${((x - 80) * k).toFixed(2)}px,${((y - 100) * k).toFixed(2)}px) rotate(${Math.atan2(y - y2, x - x2).toFixed(4)}rad)${z}`;
  });
  jobs.add((now, dt) => { if (popAt && now > popAt + 1600) { popAt = 0; cards.forEach(c => { c.style.opacity = ''; }); } if (!heroOn) return false; if (!held) travel += 130 * dt; if (!held || popAt) place(now); return !held || popAt > 0; });

  const enter = () => {
    const now = performance.now(); popAt = now + 260; cards.map((c, i) => [at(i * GAP + travel)[0], i]).sort((a, b) => b[0] - a[0]).forEach(([, i], n) => { pop[i] = n * 80; }); place(now);
    const go = (el, from, o) => el && el.animate([from, { transform: 'none', opacity: 1 }], { easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards', ...o });
    $$('.ln > span').forEach((l, i) => go(l, { transform: 'translateY(108%)', opacity: 1 }, { duration: 1000, delay: 260 + i * 90 })); $$('.aside p').forEach((q, i) => go(q, { transform: 'translateY(14px)', opacity: 0 }, { duration: 900, delay: 420 + i * 90 })); go($('.aside .pill'), { transform: 'translateY(14px)', opacity: 0 }, { duration: 900, delay: 600 });
  };
  const curtain = $('.curtain');
  if (H.classList.contains('wait')) {
    try { sessionStorage.setItem('seen', '1'); } catch (e) { /* private mode */ }
    const ready = Promise.all([D.fonts ? D.fonts.ready : 0, bust.decode ? bust.decode().catch(() => 0) : 0]);
    Promise.race([ready, new Promise(r => setTimeout(r, 2500))]).then(() => {
      const path = $('path', curtain), t0 = performance.now(); curtain.classList.add('lift'); H.classList.remove('wait'); measure(); enter(); wake();
      (function lift(now) { const t = clamp((now - t0) / 420), e = inOut(t), side = 100 * (1 - e), mid = Math.min(100, side + 22 * Math.sin(Math.PI * e)); path.setAttribute('d', `M0,0H100V${side}Q50,${2 * mid - side} 0,${side}Z`); if (t < 1) requestAnimationFrame(lift); else curtain.remove(); })(t0);
    });
  }

  /* ---- pinned scenes: each reads how far its section has been scrolled, eased a little ---- */
  const scenes = [];
  const scene = (el, read, draw) => { if (!el) return; const s = { el, on: false, p: null, to: 0 }; s.read = () => { s.to = read(el.getBoundingClientRect(), innerHeight); }; s.draw = draw;
    jobs.add((now, dt) => { if (!s.on || !motion) return false; if (s.p === null) s.p = s.to; const d = s.to - s.p; if (Math.abs(d) < 2e-4) { if (s.p !== s.to || s.fresh) { s.p = s.to; draw(s.p); s.fresh = false; } return false; } s.p += d * (1 - Math.exp(-dt * 9)); draw(s.p); return true; }); scenes.push(s); };
  const pinned = (r, vh) => clamp(-r.top / (r.height - vh));

  const box = $('.box'), run = $('.run'); let runW = 0;
  scene($('.stats'), pinned, p => { const vw = innerWidth; box.style.transform = `translateZ(calc(var(--w) / -2)) rotateY(${(-270 * p).toFixed(3)}deg)`; run.style.transform = `translate(${(-runW * .5 + p * (runW * .5 - .02 * vw) - .02 * vw).toFixed(1)}px,-50%)`; });

  const space = $('.space'), glass = $('.glass'), flies = $$('.fly').map(el => { const [x, y, z] = el.dataset.p.split(',').map(Number); return { el, x, y, z }; });
  scene($('.flight'), pinned, p => {
    const tall = innerWidth / innerHeight < .72, sx = tall ? .56 : 1, sy = tall ? 1.5 : 1, cam = p * 3500; for (const f of flies) { const z = f.z + cam, o = z > 520 ? 0 : z > 300 ? 1 - (z - 300) / 220 : clamp((z + 2400) / 500); f.el.style.opacity = o.toFixed(3); f.el.style.visibility = o ? 'visible' : 'hidden'; f.el.style.pointerEvents = o > .6 ? '' : 'none'; f.el.style.transform = `translate3d(${f.x * sx}px,${f.y * sy}px,${Math.min(z, 860).toFixed(1)}px) scale(.5)`; }
    const e = outCubic(clamp((p - .7) / .22)); glass.style.opacity = e.toFixed(3); glass.style.transform = `translate(-50%,-50%) scale(${(.6 + .4 * e).toFixed(4)})`;
  });

  const path = $('#path'), line = $('.l1'), ribbon = $('.ribbon'), steps = $$('.step'), list = $('.steps'), STOP = [.13, .27, .63, .86]; const PL = line.getTotalLength(); line.style.strokeDasharray = PL;
  scene(path, (r, vh) => { if (!stacked.matches) return clamp((.62 * vh - r.top) / (r.height - .38 * vh)); const l = list.getBoundingClientRect(); return clamp((.62 * vh - l.top) / l.height); }, p => {
    if (stacked.matches) { list.style.setProperty('--fill', p.toFixed(4)); const h = list.offsetHeight; steps.forEach(s => s.classList.toggle('on', (s.offsetTop + 10) / h <= p)); ribbon.style.transform = ''; return; }
    line.style.strokeDashoffset = PL * (1 - p); steps.forEach((s, i) => s.classList.toggle('on', p >= STOP[i] - .02)); ribbon.style.transform = `translate3d(0,${((p - .3) * -140).toFixed(1)}px,0) rotate(${((p - .3) * 10).toFixed(2)}deg)`;
  });
  if (motion) path.classList.add('live');

  const size = () => { measure(); if (!motion) { place(0); return; } runW = run.offsetWidth; space.style.setProperty('--sc', innerWidth / innerHeight < .72 ? clamp(innerWidth / 420, .8, 1.5) : Math.max(Math.min(innerWidth / 1440, innerHeight / 900) * 1.25, .62)); scenes.forEach(s => { s.read(); s.fresh = true; }); place(performance.now()); wake(); };
  const onScroll = () => { let any = false; for (const s of scenes) if (s.on) { s.read(); any = true; } if (any) wake(); };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', size); size(); if (D.fonts) D.fonts.ready.then(size);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { heroOn = es[es.length - 1].isIntersecting; if (heroOn) wake(); }).observe(hero);
    const so = new IntersectionObserver(es => es.forEach(e => { const s = scenes.find(q => q.el === e.target); s.on = e.isIntersecting; if (s.on) { s.read(); s.fresh = true; wake(); } }), { rootMargin: '20% 0px' }); scenes.forEach(s => so.observe(s.el));
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 }); $$('.rv').forEach(el => ro.observe(el));
  } else { H.classList.remove('motion'); motion = false; }

  /* ---- pause everything that moves by itself ---- */
  const holds = $$('.hold,.calm'); if (motion) holds.forEach(b => { b.hidden = false; b.addEventListener('click', () => { held = !held; H.classList.toggle('held', held); holds.forEach(o => { o.setAttribute('aria-pressed', held); o.setAttribute('aria-label', held ? 'Play motion' : 'Pause motion'); }); D.dispatchEvent(new CustomEvent('hold', { detail: held })); wake(); }); });
  still.addEventListener('change', () => { motion = !still.matches; H.classList.toggle('motion', motion); path.classList.toggle('live', motion); holds.forEach(b => { b.hidden = !motion; }); if (!motion) { [box, run, glass, ribbon, ...flies.map(f => f.el)].forEach(el => el.removeAttribute('style')); line.style.strokeDashoffset = 0; steps.forEach(s => s.classList.add('on')); $$('.rv').forEach(el => el.classList.add('in')); } size(); });

  /* ---- silent previews: on hover, or with the button ---- */
  $$('[data-preview]').forEach(m => {
    const v = $('video', m), b = $('.pv', m), name = m.dataset.name; let want = false, kept = false, turn = 0;
    const show = on => { m.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', `${on ? 'Pause' : 'Play'} ${name} preview`); };
    const stop = () => { want = kept = false; turn++; v.pause(); show(false); };
    const play = async () => { want = true; const t = ++turn; if (!v.src) v.src = v.dataset.src; try { await v.play(); if (t !== turn || !want) { if (!want) v.pause(); return; } show(true); } catch (e) { if (t === turn && e.name !== 'AbortError') { stop(); if (e.name !== 'NotAllowedError') b.hidden = true; } } };
    b.hidden = false; b.addEventListener('click', () => { if (m.classList.contains('on')) stop(); else { kept = true; if (!want) play(); } });
    m.addEventListener('pointerenter', () => { if (fine.matches && !still.matches && !(navigator.connection && navigator.connection.saveData)) play(); }); m.addEventListener('pointerleave', () => { if (!kept) stop(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (!es[0].isIntersecting && want) stop(); }).observe(m); D.addEventListener('visibilitychange', () => { if (D.hidden && want) stop(); });
  });

  /* ---- referral codes copy on press ---- */
  $$('.code[data-copy]').forEach(b => { const t = $('span', b); let id; b.addEventListener('click', async () => { const c = b.dataset.copy; try { await navigator.clipboard.writeText(c); } catch (e) { const a = D.createElement('textarea'); a.value = c; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;opacity:0'; D.body.append(a); a.select(); try { D.execCommand('copy'); } catch (_) { /* nothing else to try */ } a.remove(); } b.classList.add('ok'); t.textContent = 'Copied'; clearTimeout(id); id = setTimeout(() => { b.classList.remove('ok'); t.textContent = c; }, 1600); }); });

  /* ---- links on the page: glide to what is near, jump with a short fade to what is far ---- */
  D.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'), el = a && a.hash.length > 1 && D.getElementById(a.hash.slice(1)); if (!el || !motion) return; const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 2; H.style.scrollBehavior = far ? 'auto' : 'smooth'; if (far) $('main').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' }); setTimeout(() => { H.style.scrollBehavior = ''; }, 900); });

  /* ---- an event that has passed says so ---- */
  $$('[data-until]').forEach(el => { if (Date.now() > Date.parse(el.dataset.until)) $$('[data-then]', el).forEach(t => { t.textContent = t.dataset.then; }); });

  /* ---- a link into a closed fold opens it ---- */
  const open = () => { const el = location.hash.length > 1 && D.getElementById(decodeURIComponent(location.hash.slice(1))); if (el && el.matches('details')) el.open = true; }; addEventListener('hashchange', open); open();

  /* ---- the koi load when the pond is near ---- */
  const pond = $('.pond'); if (pond && pond.dataset.src && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); const koi = n => import(pond.dataset.src + (n ? `&again=${n}` : '')).then(m => m.default(pond, { still, held: () => held }), () => { if (n < 3) setTimeout(koi, 32000, n + 1); }); koi(0); }, { rootMargin: '700px 0px' }); io.observe(pond); }
})();
