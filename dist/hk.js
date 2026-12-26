/* Consensus Hong Kong sponsor page: the slides, the planner, the cards that open, and the brief.
   Progressive: without this file the page is one slide, the cards link to the package details below them,
   and every booking button is an ordinary email link. prefers-reduced-motion keeps everything still. */
(() => {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const canAnimate = 'animate' in Element.prototype;
  const still = () => reduce.matches || !canAnimate;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const icon = id => '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  const make = html => { const t = doc.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
  if (new URLSearchParams(location.search).has('rec')) root.classList.add('rec');

  /* ================= The brief: one state shared by the planner, the cards and the detail pages ================= */
  const PRICE = { Spotlight: '$300', Feature: '$600', 'Spotlight and Feature': '$900' };
  const DAYS = [2, 3]; // February 2027: the days the show floor is open, and the days Matt films
  const brief = { package: '', place: new Set(), days: new Set(DAYS), shirts: 0, caps: 0, films: new Map() };
  const views = [];
  const changed = () => views.forEach(fn => fn());
  const list = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const count = (n, one, many) => n + ' ' + (n === 1 ? one : many);
  const say = {
    package: () => (brief.package ? brief.package + (PRICE[brief.package] ? ', ' + PRICE[brief.package] : '') : ''),
    place: () => { const t = list([...brief.place]); return t ? t[0].toUpperCase() + t.slice(1) : ''; },
    days: () => {
      const d = [...brief.days].sort();
      return d.length ? list(d.map(String)) + ' Feb 2027' : '';
    },
    merch: () => [brief.shirts && count(brief.shirts, 'shirt or hoodie', 'shirts or hoodies'), brief.caps && count(brief.caps, 'cap', 'caps')].filter(Boolean).join(', '),
    films: () => [...brief.films.values()].join(', '),
  };
  const toggle = (set, v) => { if (set.has(v)) set.delete(v); else set.add(v); changed(); };
  const bump = (key, by) => { brief[key] = clamp(brief[key] + by, 0, 9); changed(); };

  /* Day buttons and steppers appear in the planner and on every package page. They all read the same brief. */
  function dayButton(d, cls) {
    const b = make('<button type="button" class="' + (cls || '') + '" aria-label="' + d + ' Feb 2027"><i style="font-style:normal">' + d + (cls === undefined ? ' Feb' : '') + '</i></button>');
    b.addEventListener('click', () => toggle(brief.days, d));
    views.push(() => { b.setAttribute('aria-pressed', String(brief.days.has(d))); b.classList.toggle('is-linked', brief.days.has(d) && brief.days.has(d + 1)); });
    return b;
  }
  function wireStep(row) {
    const key = row.dataset.step;
    const out = $('output', row);
    const [less, more] = $$('button', row);
    less.addEventListener('click', () => bump(key, -1));
    more.addEventListener('click', () => bump(key, 1));
    views.push(() => { out.textContent = brief[key]; less.disabled = brief[key] === 0; more.disabled = brief[key] === 9; });
  }

  /* ================= Hero ================= */
  const hero = $('[data-hero]');
  const planner = $('[data-planner]');
  let popOpen = false;
  if (hero) (() => {
    const stack = $('[data-slides]', hero);
    const slides = $$('[data-slide]', hero);
    const mist = $('.mist', hero);
    const rail = $('[data-rail]', hero);
    const thumbs = $$('.thumb', rail);
    const rings = $$('.ring', rail);
    const wire = $('.wire', rail);
    const says = $('.says', rail);
    const texts = $$('.says-text', rail);
    const hold = $('[data-hold]', rail);
    const bank = $('.clouds-bank', hero);
    const over = $('.clouds-top', hero);
    const pans = s => $$('.pan', s);
    let live = 0;
    let moving = false;
    let queued = null;
    let held = false;
    let onScreen = true;
    let resting = false;
    let timer = 0;

    // Slides two and three load after the first one is up, or when somebody asks for them.
    const ready = new Map();
    const load = s => {
      if (!ready.has(s)) {
        $$('[data-srcset]', s).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); });
        $$('[data-src]', s).forEach(e => { e.src = e.dataset.src; e.removeAttribute('data-src'); });
        const all = Promise.all($$('img', s).map(i => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())));
        ready.set(s, Promise.race([all, new Promise(r => setTimeout(r, 3500))]));
      }
      return ready.get(s);
    };

    /* The rail is measured, not guessed: it starts under any title that reaches it and ends above the planner. */
    function place(instant) {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const phone = W <= 640;
      // Layout positions, not painted ones: the bar may still be rising when this first runs.
      const barTop = planner.offsetTop;
      const barLeft = planner.offsetLeft - planner.offsetWidth / 2;
      const barRight = barLeft + planner.offsetWidth;
      const x = W * (phone ? 0.855 : 0.875);
      let act = clamp(W * 0.105, phone ? 66 : 96, Math.min(190, H * 0.2));
      let off = clamp(W * 0.052, phone ? 34 : 46, 92);
      let gap = Math.max(8, W * 0.009);
      // Every word of every title, so the rail only makes way for the rows that really reach it.
      const words = slides.map(s => { const t = $('.title', s); return $$('.word', t).map(w => ({ right: t.offsetLeft + w.offsetLeft + w.offsetWidth, bottom: t.offsetTop + w.offsetTop + w.offsetHeight * 0.92 })); });
      const below = (set, left) => set.reduce((m, w) => (w.right > left ? Math.max(m, w.bottom) : m), 0);
      let top = Math.max((phone ? 64 : 74) + H * 0.02, below(words.flat(), x - act / 2 - (phone ? 3 : 12)) + H * 0.014);
      const under = barRight > x - act / 2 - 12;
      const end = under ? barTop - 12 : H * 0.84;
      const holdH = phone ? 0 : 34 + 12;
      let total = act + 2 * off + 2 * gap + holdH;
      const room = end - top;
      if (total > room) { const k = Math.max(0.42, (room - holdH) / (total - holdH)); act = Math.max(40, act * k); off = Math.max(phone ? 25 : 34, off * k); gap = Math.max(6, gap * k); total = act + 2 * off + 2 * gap + holdH; }
      top += Math.max(0, Math.min((room - total) * 0.4, H * 0.07));
      if (instant) rail.classList.add('is-still');
      let y = top;
      let cy = top;
      thumbs.forEach((t, i) => {
        const lit = Number(t.dataset.to) === live;
        const s = lit ? act : off;
        t.style.cssText = '--i:' + i + ';left:' + (x - s / 2) + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px';
        if (lit) cy = y + s / 2;
        y += s + gap;
      });
      hold.style.left = (phone ? 22 : x - 17) + 'px';
      hold.style.top = (phone ? barTop - 34 - 14 : y + 6) + 'px';
      [W * 0.05, W * 0.108].forEach((r, i) => {
        const R = act / 2 + r;
        rings[i].style.cssText = 'width:' + 2 * R + 'px;height:' + 2 * R + 'px;transform:translate(' + (x - R) + 'px,' + (cy - R) + 'px)';
      });
      const len = Math.max(40, W * 0.047);
      const wl = x - act / 2 - W * 0.012 - len;
      wire.style.cssText = 'left:' + wl + 'px;top:' + (cy - 1.5) + 'px;width:' + len + 'px';
      const h = says.offsetHeight || 130;
      const lowest = barTop - 24 - h / 2;
      says.style.right = W - wl + 18 + 'px';
      const highest = Math.max(90, below(words[live], wl - 40 - says.offsetWidth)) + 14 + h / 2;
      says.style.top = clamp(cy, Math.min(lowest, highest), lowest) + 'px';
      if (instant) { void rail.offsetWidth; rail.classList.remove('is-still'); }
    }
    const caption = () => texts.forEach((t, i) => t.classList.toggle('is-on', i === live));
    const mark = () => thumbs.forEach((t, i) => {
      const lit = Number(t.dataset.to) === live;
      t.classList.toggle('is-lit', lit);
      if (lit) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });

    const settle = new WeakMap();
    const run = (el, frames, opts) => { const a = el.animate(frames, opts); const old = settle.get(el); settle.set(el, a); if (old) old.cancel(); return a; };
    const breathe = s => { if (!still()) pans(s).forEach(p => run(p, [{ transform: 'scale(1.04)' }, { transform: 'scale(1.082)' }], { duration: 12000, easing: 'linear', fill: 'forwards' })); };

    /* The signature move: a soft, misty wipe from right to left. The incoming slide carries a fixed soft edge and slides
       in while its contents slide the other way, so photo and title stay put and only the edge travels. */
    async function go(n) {
      if (moving) { queued = n; return; }
      if (n === live) return;
      moving = true;
      clearTimeout(timer);
      const from = slides[live];
      const to = slides[n];
      await load(to);
      live = n;
      mark();
      if (still() || doc.hidden) {
        from.classList.remove('is-live');
        to.classList.add('is-live');
        caption();
        place(true);
        done(to);
        return;
      }
      rail.classList.add('is-moving');
      place();
      const vw = window.innerWidth;
      const far = vw * 1.35;
      const opts = { duration: 1250, easing: EASE, fill: 'both' };
      to.classList.add('is-in');
      const inner = $('.slide-in', to);
      const moves = [
        to.animate([{ transform: 'translateX(' + far + 'px)' }, { transform: 'translateX(0)' }], opts),
        inner.animate([{ transform: 'translateX(' + -far + 'px)' }, { transform: 'translateX(0)' }], opts),
        mist.animate([{ transform: 'translateX(' + vw * 1.005 + 'px)' }, { transform: 'translateX(' + vw * -0.345 + 'px)' }], opts),
        mist.animate([{ opacity: 0 }, { opacity: 0.67 }, { opacity: 0.95 }, { opacity: 0.67 }, { opacity: 0 }], { duration: 1250 }),
      ];
      pans(to).forEach(p => run(p, [{ transform: 'translateX(2%) scale(1.12)' }, { transform: 'translateX(0) scale(1.04)' }], opts));
      pans(from).forEach(p => run(p, [{ transform: getComputedStyle(p).transform }, { transform: 'translateX(-2%) scale(1.09)' }], opts));
      setTimeout(() => { caption(); place(); rail.classList.remove('is-moving'); }, 650);
      await moves[0].finished.catch(() => {});
      to.classList.add('is-live');
      to.classList.remove('is-in');
      from.classList.remove('is-live');
      moves.forEach(m => m.cancel());
      pans(from).forEach(p => { const a = settle.get(p); if (a) a.cancel(); });
      done(to);
    }
    function done(to) {
      moving = false;
      breathe(to);
      if (queued !== null && queued !== live) { const q = queued; queued = null; go(q); return; }
      queued = null;
      arm();
    }
    const mayRun = () => !held && onScreen && !resting && !popOpen && !doc.hidden && !root.classList.contains('has-detail') && !root.classList.contains('has-sheet');
    function arm() {
      clearTimeout(timer);
      if (held || still() || saveData) return;
      timer = setTimeout(() => (mayRun() ? go((live + 1) % slides.length) : arm()), 5200);
    }

    thumbs.forEach(t => t.addEventListener('click', () => go(Number(t.dataset.to))));
    rail.addEventListener('pointerover', e => { resting = Boolean(e.target.closest('.thumb')); });
    rail.addEventListener('pointerout', () => { resting = false; });
    hero.addEventListener('focusin', () => { resting = true; });
    hero.addEventListener('focusout', () => { resting = false; });
    const setHeld = on => {
      held = on;
      hold.setAttribute('aria-pressed', String(on));
      hold.setAttribute('aria-label', on ? 'Play the slides' : 'Pause the slides');
      $('use', hold).setAttribute('href', on ? '#i-play' : '#i-pause');
      arm();
    };
    hold.addEventListener('click', () => setHeld(!held));
    if (still() || saveData) hold.hidden = true;

    /* Pointer parallax: the photo leans one way, the title the other, so the towers stand clear of the letters. */
    let tx = 0, ty = 0, mx = 0, my = 0, leaning = 0;
    const lean = () => {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      stack.style.setProperty('--mx', mx.toFixed(4));
      stack.style.setProperty('--my', my.toFixed(4));
      leaning = Math.abs(tx - mx) + Math.abs(ty - my) > 0.002 ? requestAnimationFrame(lean) : 0;
    };
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || still()) return;
      tx = (e.clientX / hero.clientWidth - 0.5) * 2;
      ty = (e.clientY / hero.clientHeight - 0.5) * 2;
      if (!leaning) leaning = requestAnimationFrame(lean);
    });

    /* Scrolling buries the city in cloud. */
    let ticking = false;
    const drift = () => {
      ticking = false;
      const y = window.scrollY;
      const H = hero.clientHeight;
      if (y > H * 1.15 || still()) return;
      stack.style.transform = y ? 'translate3d(0,' + y * 0.42 + 'px,0)' : '';
      bank.style.transform = y ? 'translate3d(0,' + y * -0.38 + 'px,0) scale(' + (1 + (0.35 * y) / H) + ')' : '';
      over.style.opacity = clamp(y / (0.45 * H), 0, 1);
      over.style.transform = 'translate3d(0,' + y * 0.3 + 'px,0)';
      rail.style.transform = y ? 'translate3d(0,' + y * 0.2 + 'px,0)' : '';
      rail.style.opacity = 1 - clamp(y / (0.5 * H), 0, 1);
      rail.style.visibility = y > 0.5 * H ? 'hidden' : '';
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });

    const relayout = () => { if (!moving) place(true); };
    let rz = 0;
    window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(relayout); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(relayout);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; hero.classList.toggle('is-away', !onScreen); }).observe(hero);

    caption();
    place(true);
    rail.classList.add('is-placed');
    drift();
    load(slides[0]).then(() => { setTimeout(() => breathe(slides[live]), 400); arm(); });
    const later = () => { if (!saveData && !still()) { load(slides[1]); load(slides[2]); } };
    if (doc.readyState === 'complete') setTimeout(later, 300); else window.addEventListener('load', () => setTimeout(later, 300));
  })();

  /* ================= Planner ================= */
  const pops = [];
  let closePops = () => {};
  let openPop = () => {};
  if (planner) (() => {
    $$('.field-btn', planner).forEach(btn => pops.push({ btn, pop: doc.getElementById(btn.getAttribute('aria-controls')) }));
    closePops = back => pops.forEach(p => {
      if (p.pop.hidden) return;
      p.pop.hidden = true;
      p.btn.setAttribute('aria-expanded', 'false');
      popOpen = false;
      if (back) p.btn.focus();
    });
    openPop = i => {
      closePops();
      pops[i].pop.hidden = false;
      pops[i].btn.setAttribute('aria-expanded', 'true');
      popOpen = true;
    };
    pops.forEach((p, i) => p.btn.addEventListener('click', () => (p.pop.hidden ? openPop(i) : closePops())));
    doc.addEventListener('pointerdown', e => { if (popOpen && !e.target.closest('.field')) closePops(); });
    planner.addEventListener('keydown', e => { if (e.key === 'Escape' && popOpen) { e.stopPropagation(); closePops(true); } });

    let byPointer = false;
    planner.addEventListener('pointerdown', () => { byPointer = true; });
    planner.addEventListener('keydown', () => { byPointer = false; });
    $$('input[name="package"]', planner).forEach(r => {
      r.addEventListener('change', () => { brief.package = r.value; changed(); if (byPointer) setTimeout(() => { if (popOpen && !pops[0].pop.hidden) openPop(1); }, 260); });
      views.push(() => { r.checked = brief.package === r.value; });
    });
    $$('input[name="place"]', planner).forEach(c => {
      c.addEventListener('change', () => toggle(brief.place, c.value));
      views.push(() => { c.checked = brief.place.has(c.value); });
    });
    // February 2027 starts on a Monday and is exactly four weeks long.
    const cal = $('[data-cal]', planner);
    ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].forEach(d => cal.append(make('<span class="dow" aria-hidden="true">' + d + '</span>')));
    for (let d = 1; d <= 28; d++) cal.append(DAYS.includes(d) ? dayButton(d, 'day') : make('<span class="off" aria-hidden="true">' + d + '</span>'));
    $$('.step', planner).forEach(wireStep);
    const out = key => $('[data-out="' + key + '"]', planner);
    views.push(() => {
      out('package').textContent = say.package().replace('Spotlight and Feature', 'One of each') || 'Choose yours';
      out('place').textContent = say.place() || 'Pick a spot';
      out('days').textContent = say.days() || 'To agree';
      const n = brief.shirts + brief.caps;
      out('merch').textContent = n ? count(n, 'piece on camera', 'pieces on camera') : 'Add on camera';
    });
  })();

  /* ================= Hearts ================= */
  function heart(label, isOn, flip) {
    const b = make('<button class="heart" type="button">' + icon('heart') + '</button>');
    b.setAttribute('aria-label', label);
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); flip(); changed(); });
    views.push(() => b.setAttribute('aria-pressed', String(isOn())));
    return b;
  }
  const PACK = { spotlight: 'Spotlight', feature: 'Feature', set: 'Spotlight and Feature' };
  function heartFor(id, name) {
    if (id === 'merch') return heart('Add merch on camera to your brief', () => brief.shirts + brief.caps > 0, () => { if (brief.shirts + brief.caps) { brief.shirts = 0; brief.caps = 0; } else brief.shirts = 1; });
    if (PACK[id]) return heart('Add ' + name + ' to your brief', () => brief.package === PACK[id], () => { brief.package = brief.package === PACK[id] ? '' : PACK[id]; });
    return heart('Save ' + name + ' to your brief as a style you like', () => brief.films.has(id), () => { if (brief.films.has(id)) brief.films.delete(id); else brief.films.set(id, name); });
  }

  /* ================= Silent previews ================= */
  function clip(box, src, opts) {
    const img = $('img', box);
    const v = doc.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
    v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    if (img) { v.style.objectPosition = getComputedStyle(img).objectPosition; }
    v.style.opacity = '0';
    v.style.transition = 'opacity 0.4s ease';
    let on = false;
    let btn = null;
    const paint = () => { if (btn) { btn.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' the silent preview'); $('use', btn).setAttribute('href', on ? '#i-pause' : '#i-play'); } };
    const api = {
      play() {
        if (!v.isConnected) { if (img) img.after(v); else box.prepend(v); }
        if (!v.src) v.src = src;
        on = true; paint();
        const p = v.play();
        if (p) p.then(() => { if (on) v.style.opacity = '1'; }).catch(() => { on = false; paint(); });
      },
      stop() { on = false; v.pause(); v.style.opacity = '0'; paint(); },
    };
    if (opts && opts.button) {
      btn = make('<button class="clip-toggle" type="button">' + icon('play') + '</button>');
      btn.addEventListener('click', e => { e.preventDefault(); if (on) { on = false; v.pause(); paint(); } else api.play(); });
      box.append(btn);
      paint();
    }
    return api;
  }
  const mayPreview = () => fine.matches && !reduce.matches && !saveData;

  /* Which navigation link is lit: the section on screen, or the one an open page belongs to. */
  const navLinks = $$('.nav-links a');
  let seen = '';
  const here = id => navLinks.forEach(a => { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });

  /* ================= Cards and the pages they open ================= */
  const main = $('#main');
  const nav = $('[data-nav]');
  const holder = $('[data-details]');
  const pages = new Map();
  const films = $$('[data-film]');
  let current = null;
  let lastFocus = null;

  function dress(card) {
    const link = $('.stay-link', card);
    const name = $('.stay-name', card).textContent;
    card.append(heartFor(link.dataset.open, name));
    if (card.dataset.preview) {
      let api = null;
      let wait = 0;
      card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && mayPreview()) wait = setTimeout(() => { api = api || clip(link, card.dataset.preview); api.play(); }, 180); });
      card.addEventListener('pointerleave', () => { clearTimeout(wait); if (api) api.stop(); });
    }
  }
  function filmCards(ids) {
    const grid = make('<div class="grid"></div>');
    ids.forEach(id => {
      const c = $('[data-film="' + id + '"]').cloneNode(true);
      $$('.heart, video', c).forEach(e => e.remove());
      c.classList.remove('stay-wide', 'is-in');
      c.removeAttribute('data-rise');
      c.style.cssText = '';
      dress(c);
      grid.append(c);
    });
    return grid;
  }
  const others = (id, n) => { const all = films.map(f => f.dataset.film); const at = all.indexOf(id); return all.map((_, i) => all[(at + 1 + i) % all.length]).filter(x => x !== id).slice(0, n); };

  const PROOF = '<div class="proof"><span class="proof-logos" aria-hidden="true"><span><img src="/portfolio/assets/okx-logo.svg" alt=""></span><span class="is-full"><img src="/portfolio/assets/toshibet-mark.webp" alt=""></span><span class="is-full"><img src="/assets/matt.jpg" alt=""></span></span><p><b>9,796 followers on X.</b> KOL for Binance, OKX, Toshi.bet, Solflare and KAST.</p></div>';

  function buildPackage(page) {
    const id = page.id;
    const name = page.dataset.name;
    $('.detail-photo', page).append(heartFor(id, name));
    const thumbs = make('<div class="detail-thumbs"></div>');
    (id === 'merch' ? ['film-bangkok', 'film-photon', 'film-hong-kong'] : ['film-hong-kong', 'film-nightshot', 'film-bangkok']).forEach((f, i) => {
      const c = $('[data-film="' + f + '"]');
      const img = $('img', c);
      const a = make('<a href="' + (i === 2 ? '#films' : $('.stay-link', c).getAttribute('href')) + '"><img src="' + img.getAttribute('src') + '" alt="" loading="lazy" decoding="async"></a>');
      if (i === 2) { a.append(make('<span aria-hidden="true">+' + (films.length - 2) + '</span>')); a.setAttribute('aria-label', '+' + (films.length - 2) + ' more: see all ' + films.length + ' films'); a.dataset.close = 'films'; }
      else { a.dataset.open = f; a.setAttribute('aria-label', 'Open ' + $('.stay-name', c).textContent); }
      thumbs.append(a);
    });
    $('.detail-left', page).append(thumbs);
    const box = make('<div class="booking-box"><div class="booking-row"><span>Film on</span><span class="days"></span></div></div>');
    DAYS.forEach(d => $('.days', box).append(dayButton(d)));
    const step = make('<div class="step" data-step="shirts"><span><b>' + (id === 'merch' ? 'Shirts or hoodies' : 'Merch on camera') + '</b><small>' + (id === 'merch' ? 'Pieces to wear' : 'Pieces to wear, priced separately') + '</small></span><button type="button" data-by="-1" aria-label="One piece less">' + icon('minus') + '</button><output>0</output><button type="button" data-by="1" aria-label="One piece more">' + icon('plus') + '</button></div>');
    box.append(step);
    wireStep(step);
    if (id === 'merch') { const caps = make(step.outerHTML.replace('data-step="shirts"', 'data-step="caps"').replace('Shirts or hoodies', 'Caps')); box.append(caps); wireStep(caps); }
    $('.booking-price', page).after(box);
    $('.booking', page).after(make(PROOF));
    const next = make('<div class="detail-next"><h3>Coverage I have already shot</h3></div>');
    next.append(filmCards(['film-hong-kong', 'film-nightshot', 'film-interviews', 'film-solana']));
    $('.detail-wrap', page).append(next);
  }
  function buildFilm(card) {
    const id = card.dataset.film;
    const name = $('.stay-name', card).textContent;
    const img = $('img', card);
    const links = card.dataset.links.split('|').map(l => { const i = l.indexOf(' '); return { href: l.slice(0, i), text: l.slice(i + 1) }; });
    const page = make('<article class="detail" aria-labelledby="' + id + '-name"><div class="detail-wrap"><p class="crumbs"><a href="#top" data-close>Home</a> <span aria-hidden="true">›</span> <a href="#films" data-close>Coverage</a> <span aria-hidden="true">›</span> <span></span></p><div class="detail-cols"><div class="detail-left"><figure class="detail-photo"></figure></div><div class="detail-right"><h2 class="detail-name" id="' + id + '-name" tabindex="-1"></h2><p class="detail-by">Filmed by <img src="/assets/matt.jpg" width="400" height="400" alt=""> <a href="https://x.com/RVAClassic" target="_blank" rel="noopener noreferrer">Matt Sim</a></p><p class="detail-about"></p><div class="detail-links"></div><div class="booking"><p class="booking-price"><b>$300</b> USD for a Spotlight</p><p class="detail-about" style="margin-top:6px">One short video from your booth, stage or side event in Hong Kong, and one X post.</p><a class="btn btn-pink" href="#brief" data-brief="Spotlight">Book Spotlight · $300</a><button class="btn btn-line" type="button">Save this style to my brief</button></div>' + PROOF + '</div></div></div></article>');
    page.id = id;
    page.dataset.name = name;
    $('.crumbs span:last-child', page).textContent = name;
    $('.detail-name', page).textContent = name;
    $('.detail-about', page).textContent = card.dataset.text;
    const photo = $('.detail-photo', page);
    const big = img.cloneNode();
    big.removeAttribute('style');
    big.style.objectPosition = getComputedStyle(img).objectPosition;
    big.loading = 'eager';
    photo.append(big, heartFor(id, name));
    links.forEach(l => { const a = make('<a class="pill" target="_blank" rel="noopener noreferrer"></a>'); a.href = l.href; a.textContent = l.text; $('.detail-links', page).append(a); });
    const save = $('.booking button', page);
    save.addEventListener('click', () => { if (brief.films.has(id)) brief.films.delete(id); else brief.films.set(id, name); changed(); });
    views.push(() => { save.textContent = brief.films.has(id) ? 'Saved to your brief' : 'Save this style to my brief'; });
    if (card.dataset.preview) page.clip = clip(photo, card.dataset.preview, { button: true });
    const next = make('<div class="detail-next"><h3>More coverage</h3></div>');
    next.append(filmCards(others(id, 4)));
    $('.detail-wrap', page).append(next);
    holder.append(page);
    return page;
  }
  function pageFor(id) {
    if (pages.has(id)) return pages.get(id);
    let page = null;
    const card = films.find(f => f.dataset.film === id);
    if (card) page = buildFilm(card);
    else if (holder && PACK[id] !== undefined || id === 'merch') { page = $('#' + id + '[data-detail]'); if (page) buildPackage(page); }
    if (page) { pages.set(id, page); changed(); }
    return page;
  }

  const outside = () => [main, $('[data-bar]')].filter(Boolean);
  function show(id, from) {
    const page = pageFor(id);
    if (!page || page === current) return Boolean(page);
    const before = current;
    if (!before) lastFocus = doc.activeElement;
    closePops();
    current = page;
    page.classList.add('is-open');
    page.scrollTop = 0;
    page.style.zIndex = before ? 51 : '';
    root.classList.add('has-detail');
    outside().forEach(e => { e.inert = true; });
    nav.classList.add('is-solid');
    const photo = $('.detail-photo', page);
    const img = $('img', photo);
    if (img) img.loading = 'eager';
    const hideOld = () => { if (before) { before.classList.remove('is-open'); before.style.zIndex = ''; if (before.clip) before.clip.stop(); } page.style.zIndex = ''; };
    const land = () => { if (page.clip && current === page && !reduce.matches && !saveData) page.clip.play(); };
    if (still()) { hideOld(); land(); } else {
      page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 550, easing: 'ease' }).finished.then(hideOld, hideOld);
      const parts = [$('.crumbs', page), ...$('.detail-right', page).children, $('.detail-thumbs', page), $('.detail-next', page)].filter(Boolean);
      parts.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 850, delay: 250 + i * 70, easing: OUT, fill: 'backwards' }));
      const src = from && $('img', from);
      if (src && src.complete && src.naturalWidth) {
        const a = src.getBoundingClientRect();
        const b = photo.getBoundingClientRect();
        const fly = doc.createElement('img');
        fly.className = 'flight';
        fly.alt = '';
        fly.src = src.currentSrc || src.src;
        const pos = getComputedStyle(src).objectPosition;
        const end = getComputedStyle(img).objectPosition;
        const frame = (r, radius, p) => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: radius, objectPosition: p });
        doc.body.append(fly);
        photo.style.visibility = 'hidden';
        const over = () => { photo.style.visibility = ''; fly.remove(); land(); };
        fly.animate([frame(a, '12px', pos), frame(b, '10px', end)], { duration: 900, easing: EASE, fill: 'both' }).finished.then(over, over);
      } else land();
    }
    here(id.startsWith('film-') ? 'films' : 'packages');
    $('.detail-name', page).focus({ preventScroll: true });
    return true;
  }
  function hide(after) {
    if (!current) { if (after) after(); return; }
    const page = current;
    current = null;
    if (page.clip) page.clip.stop();
    root.classList.remove('has-detail');
    outside().forEach(e => { e.inert = false; });
    solid();
    here(seen);
    const gone = () => { if (current !== page) page.classList.remove('is-open'); };
    if (still()) gone(); else page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: 'ease', fill: 'forwards' }).finished.then(a => { gone(); a.cancel(); }, gone);
    if (lastFocus && lastFocus.isConnected && lastFocus !== doc.body) lastFocus.focus({ preventScroll: true });
    if (after) after();
  }
  const idOf = hash => decodeURIComponent((hash || '').replace(/^#/, ''));
  const scrollTo = id => { const el = id === 'top' || id === 'main' ? null : doc.getElementById(id); if (el) el.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); else window.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); };

  if (holder) {
    holder.setAttribute('role', 'region');
    holder.setAttribute('aria-label', 'Package and coverage details');
    doc.body.append(holder);
    $$('.stay').forEach(dress);
    doc.addEventListener('click', e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const open = e.target.closest('[data-open]');
      if (open) {
        const id = open.dataset.open;
        const card = open.closest('.stay, .detail-thumbs a') || null;
        if (pageFor(id)) { e.preventDefault(); show(id, card); history.pushState({ hk: id }, '', '#' + id); }
        return;
      }
      const shut = e.target.closest('[data-close]');
      if (shut) {
        e.preventDefault();
        const to = shut.dataset.close || idOf(shut.getAttribute('href'));
        hide(() => { history.pushState(null, '', to === 'top' ? location.pathname + location.search : '#' + to); scrollTo(to); });
        return;
      }
      const jump = e.target.closest('.nav a[href^="#"], a[data-home]');
      if (jump && current) { e.preventDefault(); const to = idOf(jump.getAttribute('href')); hide(() => { history.pushState(null, '', jump.getAttribute('href')); scrollTo(to); }); }
    });
    const sync = () => { const id = idOf(location.hash); if (pageFor(id)) show(id); else hide(); };
    window.addEventListener('popstate', sync);
    doc.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !current || root.classList.contains('has-sheet')) return;
      const from = current.id.startsWith('film-') ? '#films' : '#packages';
      if (history.state && history.state.hk) history.back(); else hide(() => history.replaceState(null, '', from));
    });
    if (pageFor(idOf(location.hash))) show(idOf(location.hash));
  }

  /* ================= The brief sheet ================= */
  const sheet = $('#brief');
  if (sheet) (() => {
    const rows = $('[data-brief-list]', sheet);
    const status = $('[data-status]', sheet);
    const mail = $('[data-send="mail"]', sheet);
    const company = $('[name="company"]', sheet);
    const note = $('[name="note"]', sheet);
    let back = null;
    const subject = () => {
      const p = brief.package;
      if (PRICE[p]) return 'Consensus Hong Kong ' + p + ' (' + PRICE[p] + ')';
      if (p) return 'Consensus Hong Kong ' + p.toLowerCase();
      return brief.shirts + brief.caps ? 'Consensus Hong Kong merch add-on' : 'Consensus Hong Kong coverage';
    };
    const text = () => [
      'Hi Matt,', '',
      'We would like coverage at Consensus Hong Kong.', '',
      'Package: ' + (say.package() || 'not sure yet'),
      'Film at: ' + (say.place() || 'to agree'),
      'Days: ' + (say.days() || 'to agree'),
      'Merch on camera: ' + (say.merch() || 'none'),
      say.films() && 'Styles we like: ' + say.films(),
      company.value.trim() && 'Company or project: ' + company.value.trim(),
      note.value.trim() && 'Notes: ' + note.value.trim(),
    ].filter(l => l !== false && l !== '' || l === '').filter(l => typeof l === 'string').join('\n').replace(/\n{3,}/g, '\n\n');
    const render = () => {
      rows.textContent = '';
      [['Package', say.package() || 'Not chosen yet', 0], ['Film at', say.place() || 'To agree', 1], ['Days', say.days() || 'To agree', 2], ['Merch', say.merch() || 'None', 3], ['Styles', say.films() || 'Save a film with its heart', -1]].forEach(([k, v, at]) => {
        const row = make('<div><dt></dt><dd><span></span><button type="button"></button></dd></div>');
        $('dt', row).textContent = k;
        $('dd span', row).textContent = v;
        const b = $('button', row);
        const set = !/^(Not chosen yet|To agree|None|Save a film)/.test(v);
        b.textContent = set ? 'Change' : 'Choose';
        b.setAttribute('aria-label', b.textContent + ' ' + k.toLowerCase());
        b.addEventListener('click', () => { closeSheet(true); hide(() => { if (at < 0) { scrollTo('films'); return; } scrollTo('top'); openPop(at); pops[at].btn.focus({ preventScroll: true }); }); });
        rows.append(row);
      });
      mail.href = 'mailto:matthew.d.sim@gmail.com?subject=' + encodeURIComponent(subject()) + '&body=' + encodeURIComponent(text());
    };
    views.push(() => { if (!sheet.hidden) render(); });
    [company, note].forEach(f => f.addEventListener('input', render));
    const behind = () => [main, nav, holder].filter(Boolean);
    function openSheet() {
      closePops();
      back = doc.activeElement;
      status.textContent = '';
      sheet.hidden = false;
      root.classList.add('has-sheet');
      behind().forEach(e => { e.inert = true; });
      render();
      $('#brief-title').focus({ preventScroll: true });
    }
    function closeSheet(quiet) {
      if (sheet.hidden) return;
      sheet.hidden = true;
      root.classList.remove('has-sheet');
      nav.inert = false;
      holder.inert = false;
      main.inert = Boolean(current);
      if (!quiet && back && back.isConnected) back.focus({ preventScroll: true });
    }
    const copy = async () => {
      try { await navigator.clipboard.writeText(text()); return true; } catch (e) {
        const t = doc.createElement('textarea');
        t.value = text(); t.style.cssText = 'position:fixed;opacity:0';
        sheet.append(t); t.select();
        let ok = false;
        try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
        t.remove();
        return ok;
      }
    };
    doc.addEventListener('click', e => {
      const b = e.target.closest('[data-brief]');
      if (!b || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const want = b.dataset.brief;
      if (want === 'merch') { if (!(brief.shirts + brief.caps)) brief.shirts = 1; } else if (want) brief.package = want;
      changed();
      openSheet();
    });
    sheet.addEventListener('click', async e => {
      if (e.target.closest('[data-sheet-close]')) { closeSheet(); return; }
      const send = e.target.closest('[data-send]');
      if (!send) return;
      if (send.dataset.send === 'mail') { status.textContent = 'Your email app should open now. If it does not, copy the brief instead.'; return; }
      const ok = await copy();
      status.textContent = ok ? (send.dataset.send === 'chat' ? 'Brief copied. Paste it into the chat.' : 'Copied.') : 'Copying is blocked here. Email the brief instead.';
    });
    sheet.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.stopPropagation(); closeSheet(); return; }
      if (e.key !== 'Tab') return;
      const all = $$('a[href], button, input, textarea', sheet).filter(x => x.offsetParent);
      if (e.shiftKey && (doc.activeElement === all[0] || doc.activeElement.id === 'brief-title')) { e.preventDefault(); all[all.length - 1].focus(); }
      else if (!e.shiftKey && doc.activeElement === all[all.length - 1]) { e.preventDefault(); all[0].focus(); }
    });
  })();
  changed();

  /* ================= Navigation, reveals, numbers ================= */
  function solid() { nav.classList.toggle('is-solid', Boolean(current) || window.scrollY > window.innerHeight * 0.3); }
  window.addEventListener('scroll', solid, { passive: true });
  solid();
  const bar = $('[data-bar]');
  const countUp = el => {
    const end = Number(el.dataset.count);
    const places = Number(el.dataset.decimals) || 0;
    const fmt = n => n.toLocaleString('en-US', { minimumFractionDigits: places, maximumFractionDigits: places });
    if (still()) { el.textContent = fmt(end); return; }
    const t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 1500); el.textContent = fmt(end * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const rise = new IntersectionObserver(entries => {
      let i = 0;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty('--d', i++ * 0.09 + 's');
        e.target.classList.add('is-in');
        $$('[data-count]', e.target).forEach(countUp);
        rise.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.05 });
    $$('[data-rise]').forEach(e => rise.observe(e));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) seen = e.target.id; else if (seen === e.target.id) seen = ''; });
      if (!current) here(seen);
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(a => { const s = doc.getElementById(idOf(a.getAttribute('href'))); if (s) spy.observe(s); });
    if (bar && planner) new IntersectionObserver(([e]) => bar.classList.toggle('is-visible', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(planner);
  } else {
    $$('[data-rise]').forEach(e => e.classList.add('is-in'));
    if (bar) bar.classList.add('is-visible');
  }

  /* The harbour photo moves a little slower than the page. */
  const harbour = $('[data-harbour]');
  if (harbour && !still()) {
    const img = $('img', harbour);
    let queuedFrame = false;
    const slide = () => { queuedFrame = false; const b = img.parentElement.parentElement.getBoundingClientRect(); if (b.bottom < -80 || b.top > window.innerHeight + 80) return; img.style.setProperty('--py', (((b.top + b.height / 2) / window.innerHeight - 0.5) * -0.05 * b.height).toFixed(1) + 'px'); };
    window.addEventListener('scroll', () => { if (!queuedFrame) { queuedFrame = true; requestAnimationFrame(slide); } }, { passive: true });
    slide();
  }

  /* ================= Press row and the unboxing clip ================= */
  $$('[data-shots]').forEach(box => {
    const row = $('.shots-row', box);
    const wrap = make('<div class="shots-nav"><button type="button" aria-label="Earlier interviews">' + icon('prev') + '</button><button type="button" aria-label="More interviews">' + icon('next') + '</button></div>');
    const [prev, next] = $$('button', wrap);
    const by = d => row.scrollBy({ left: d * row.clientWidth * 0.7, behavior: still() ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => by(-1));
    next.addEventListener('click', () => by(1));
    const paint = () => { prev.disabled = row.scrollLeft < 8; next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
    row.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    box.append(wrap);
    paint();
  });
  $$('[data-clip]').forEach(box => {
    const api = clip(box, box.dataset.clip, { button: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (!e.isIntersecting) api.stop(); else if (mayPreview() && e.intersectionRatio > 0.6) api.play(); }, { threshold: [0, 0.65] }).observe(box);
  });

  /* ================= The dot ================= */
  if (fine.matches && !window.matchMedia('(forced-colors: active)').matches) {
    const dot = make('<div class="dot" aria-hidden="true"></div>');
    doc.body.append(dot);
    let shown = false;
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      if (!shown) { shown = true; root.classList.add('has-dot'); dot.classList.add('is-on'); }
      dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      const t = e.target;
      if (!t.closest) return;
      dot.classList.toggle('is-over', Boolean(t.closest('a, button, label, summary, input, textarea, .reel-track, .reel-video')));
      dot.classList.toggle('on-dark', Boolean(t.closest('.night, .reel-frame')));
    }, { passive: true });
    window.addEventListener('pointerdown', () => dot.classList.add('is-down'));
    ['pointerup', 'pointercancel', 'dragend'].forEach(n => window.addEventListener(n, () => dot.classList.remove('is-down')));
    doc.addEventListener('mouseleave', () => { shown = false; dot.classList.remove('is-on'); root.classList.remove('has-dot'); });
    window.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && shown) { shown = false; dot.classList.remove('is-on'); root.classList.remove('has-dot'); } }, { passive: true });
  }
})();
