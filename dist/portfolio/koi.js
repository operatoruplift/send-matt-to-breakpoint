/* The koi pond. Every frame each fish is a chain of 20 points, drawn as a grid of coloured cells
   with a glyph in each. They wander, come to the pointer, scatter from a fast flick and eat what you drop. */
const { PI, abs, min, max, round, floor, ceil, sin, cos, atan2, hypot, sqrt, exp, random, imul } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), U = (a, b) => a + (b - a) * random(), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const hash = (a, b, c) => { let h = imul(a, 0x165667b1) ^ imul(b, 0x27d4eb2f) ^ imul(c, 0x55fdc781); h ^= h >>> 13; h = imul(h, 0x4bf19f61); h ^= h >>> 16; return h >>> 0; };
const rnd = (a, b, c) => hash(a, b, c) / 4294967296;
const noise = (x, y, s) => { const i = floor(x), j = floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j), a = rnd(i, j, s), b = rnd(i + 1, j, s), c = rnd(i, j + 1, s), d = rnd(i + 1, j + 1, s); return a + (b - a) * u + (c - a + (a - b - c + d) * u) * v; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const INK = { bg: [237, 230, 247], skin: [108, 52, 162], spot: [32, 13, 58], fin: [150, 112, 196], eye: [24, 10, 44], water: [96, 52, 150], shade: [70, 40, 120], shadeA: .2, pellet: [198, 84, 44], alpha: .96, floor: .72, lo: 1, hi: .84, ink: .45,
  patch: [[128, 28, 18], [168, 40, 24], [210, 70, 46], [228, 102, 64], [238, 138, 98], [244, 172, 136]] };
const RAMP = ["'", '~', 'v', 'w', 'n', 'm', 'W'], JOINTS = 20, STEP = 1 / 60;
const css = new Map(), rgb = c => { const k = (c[0] >> 1) << 14 | (c[1] >> 1) << 7 | c[2] >> 1; let s = css.get(k); if (!s) css.set(k, s = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`); return s; };
const ramp = t => { const q = clamp(t) * 5, i = min(4, q | 0); return mix(INK.patch[i], INK.patch[i + 1], q - i); };
const girth = u => u < .12 ? .11 * sin(u / .12 * PI / 2) ** .55 : u < .3 ? .11 + .025 * smooth(.12, .3, u) : .033 + .102 * (1 - smooth(.3, .74, u));
const slash = a => { const t = ((a % PI) + PI) % PI; return t < PI / 8 || t > 7 * PI / 8 ? '-' : t < 3 * PI / 8 ? '\\' : t < 5 * PI / 8 ? '|' : '/'; };

export default function pond(host, { still, held = () => false } = {}) {
  const canvas = host.querySelector('canvas'), g = canvas.getContext('2d'), count = host.querySelector('.pond-count'), out = { koi: host.querySelector('[data-koi]'), food: host.querySelector('[data-food]') };
  let W = 0, H = 0, cw = 12, ch = 14, cols = 0, rows = 0, now = 0, seeded = false, frame = 0, rects = [], dim, wake, next, busy, shade;
  let fish = [], pellets = [], ripples = [], bites = [], lastFeed = -9, raf = 0, last = 0, acc = 0, seen = false; const mouse = { x: 0, y: 0, t: 0, speed: 0, on: false }, told = { koi: -1, food: -1 };

  /* ---- fish ---- */
  const open = edge => { let x = 0, y = 0; for (let i = 0; i < 40; i++) { x = U(edge, 1 - edge) * W; y = U(edge, 1 - edge) * H; if (!rects.some(r => x > r.l - 40 && x < r.r + 40 && y > r.t - 40 && y < r.b + 40)) break; } return [x, y]; }; // a spot clear of the words
  const spawn = (id, base, small) => {
    const L = base * (small ? U(.32, .45) : U(.6, 1)), a = U(-PI, PI), [sx, sy] = open(.1), x = [sx], y = [sy], top = small ? .72 : 1; for (let i = 1; i < JOINTS; i++) { x.push(x[0] - cos(a) * i * L / 19); y.push(y[0] - sin(a) * i * L / 19); }
    const kind = ['kohaku', 'kohaku', 'kohaku', 'sanke', 'sanke', 'tancho'][floor(random() * 6)], patch = [], spot = [];
    if (kind === 'tancho') patch.push([.11, 0, .05, .055]); else { if (random() < .75) patch.push([.1, 0, .055 + .03 * random(), .11]); const n = 2 + floor(random() * 2); for (let i = 0; i < n; i++) patch.push([.25 + .42 * (i + U(.2, .8)) / n, U(-.05, .05), U(.055, .1), U(.07, .125)]); }
    if (kind === 'sanke') for (let i = 0, n = 4 + floor(random() * 3); i < n; i++) spot.push([U(.16, .68), U(-.08, .08), .022, .026]);
    return { id, L, a, x, y, top, patch, spot, speed: 20, phase: U(0, 9), fin: U(0, 9), curious: U(.35, 1), depth: U(.5, top), aim: U(.5, top), wander: 0, beat: 0, turn: 0, rush: 0, gulp: 0, startle: 0, fx: 0, fy: 0, food: null, burst: 0, nextDive: U(6, 18), nextSurface: U(3, 14), nextWake: U(0, 2), nextBurst: U(0, 3) };
  };
  const seed = () => { const base = clamp(.5 * min(W, H), 170, 420), n = clamp(round(W * H / 240000), 3, 6); fish = Array.from({ length: n + (W >= 1024 ? 2 : 0) }, (_, i) => spawn(i + 1, base, i >= n)); seeded = true; };
  const ripple = (x, y, s) => { ripples.push({ x, y, s, t: now }); if (ripples.length > 26) ripples.shift(); };
  const feed = (x, y) => { lastFeed = now; ripple(x, y, .35); const n = min(5 + floor(3 * random()), 24 - pellets.length); for (let i = 0; i < n; i++) { const a = U(0, 2 * PI), r = 34 * sqrt(random()), v = U(2, 6), b = U(0, 2 * PI); pellets.push({ x: x + cos(a) * r * 1.3, y: y + sin(a) * r, vx: cos(b) * v, vy: sin(b) * v, t: now, land: now + U(.15, .45), down: false }); } };

  const step = dt => {
    now += dt; mouse.speed *= exp(-8 * dt);
    for (let i = pellets.length - 1; i >= 0; i--) { const p = pellets[i]; if (!p.down && now >= p.land) { p.down = true; ripple(p.x, p.y, .1); for (const f of fish) if (hypot(f.x[0] - p.x, f.y[0] - p.y) < 650) f.rush = 1; } if (p.down) { const k = exp(-.2 * dt); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; if (now - p.land > 14) { p.gone = true; pellets.splice(i, 1); } } }
    for (const f of fish) {
      const { L } = f, hx = f.x[0], hy = f.y[0], ux = cos(f.a), uy = sin(f.a); let dx = ux, dy = uy; f.wander = clamp(f.wander + (random() - .5) * dt * 2.4, -.9, .9); dx += .6 * cos(f.a + f.wander); dy += .6 * sin(f.a + f.wander);
      const reach = max(1.6 * L + 220, f.rush > 0 ? 650 : 0); let food = null, fd = reach; for (const p of pellets) if (p.down) { const d = hypot(p.x - hx, p.y - hy); if (d < fd) { fd = d; food = p; } } if (f.food && !f.food.gone && f.food !== food) { const d = hypot(f.food.x - hx, f.food.y - hy); if (d <= 1.3 * reach && !(food && fd < d / 2)) { food = f.food; fd = d; } } f.food = food;
      const pd = mouse.on ? hypot(mouse.x - hx, mouse.y - hy) : 1e9; if (!food && now - lastFeed >= 2 && mouse.on && mouse.speed > 1100 && pd < .9 * L) { f.startle = 1; f.fx = mouse.x; f.fy = mouse.y; } f.startle = max(0, f.startle - .6 * dt);
      const flee = f.startle > .3 && !food; let near = 0, keen = false;
      if (flee) { const d = hypot(hx - f.fx, hy - f.fy) || 1; dx += 4 * f.startle * (hx - f.fx) / d; dy += 4 * f.startle * (hy - f.fy) / d; }
      else if (food) { const d = fd || 1; dx += 3 * (food.x - hx) / d; dy += 3 * (food.y - hy) / d; near = clamp(1 - fd / (1.2 * L)); }
      else if (pd < 300) { keen = true; const r = f.curious * (1 - pd / 300) * 2.2, s = clamp(pd / (.6 * L)), tx = (mouse.x - hx) / (pd || 1), ty = (mouse.y - hy) / (pd || 1), w = -ty * ux + tx * uy < 0 ? -1 : 1; dx += r * (tx * s - ty * w * (1 - s)); dy += r * (ty * s + tx * w * (1 - s)); }
      for (const o of fish) { if (o === f || abs(o.x[0] - hx) > 2 * L || abs(o.y[0] - hy) > 2 * L) continue; const s = (L + o.L) * (food ? .12 : .28); for (let i = 0; i < 19; i += 3) { const ax = hx - o.x[i], ay = hy - o.y[i], r = hypot(ax, ay); if (r < s && r > 0) { const k = (1 - r / s) * 2.4 / r; dx += ax * k; dy += ay * k; } } if (!food && hypot(o.x[0] - hx, o.y[0] - hy) < 1.6 * L) { dx += .18 * cos(o.a); dy += .18 * sin(o.a); } }
      const a = .4 * L, k = food || keen ? .5 : 1.8; for (const r of rects) { const qx = clamp(hx, r.l, r.r), qy = clamp(hy, r.t, r.b), d = hypot(hx - qx, hy - qy); if (d > 0) { if (d < a) { dx += k * (hx - qx) / d * (1 - d / a); dy += k * (hy - qy) / d * (1 - d / a); } } else { const e = [[hx - r.l, -1, 0, r.l], [r.r - hx, 1, 0, W - r.r], [hy - r.t, 0, -1, r.t], [r.b - hy, 0, 1, H - r.b]].sort((p, q) => (p[3] < .5 * L) - (q[3] < .5 * L) || p[0] - q[0])[0]; dx += k * e[1]; dy += k * e[2]; } }
      const M = max(-hx, hx - W, -hy, hy - H); if (M > -.25 * L) { const d = hypot(W / 2 - hx, H / 2 - hy) || 1, q = 3.5 * clamp((M + .25 * L) / (.5 * L)) / d; dx += q * (W / 2 - hx); dy += q * (H / 2 - hy); }
      const cap = (1 + .6 * f.rush) * min(flee ? 3 : food ? 1.9 + near : keen ? 1.2 : .7, f.speed / L * 4) * dt, da = clamp(wrap(atan2(dy, dx) - f.a), -cap, cap); f.a = wrap(f.a + da); f.turn += (da / dt - f.turn) * min(1, 3 * dt);
      if (now > f.nextBurst && now > f.burst) { f.burst = now + U(.7, 1.6); f.nextBurst = f.burst + U(1.2, 4); } const active = flee || !!food || now < f.burst; f.beat += (active - f.beat) * min(1, 3 * dt);
      const T = 12 + .05 * L, target = (1 + .8 * f.rush) * (flee ? 3.2 * T : food ? T * (1.9 + near) : active ? T * (keen ? 1.6 : 1.35) : .45 * T); f.speed += (target - f.speed) * min(1, dt * (active ? 1.6 + 3 * f.rush : .35)); f.phase += dt * (.6 + f.beat * (2.2 + f.speed / 11)); f.fin += 2.4 * dt; f.gulp += ((food && near > .55 ? 1 : 0) - f.gulp) * min(1, 6 * dt); f.rush = max(0, f.rush - .7 * dt);
      if (now > f.nextDive) { f.aim = U(.5, f.top); f.nextDive = now + U(8, 20); } f.depth += ((food ? 1 : f.aim) - f.depth) * min(1, (food ? .8 : .15) * dt);
      f.x[0] += cos(f.a) * f.speed * dt; f.y[0] += sin(f.a) * f.speed * dt; let prev = f.a + PI; for (let i = 1; i < JOINTS; i++) { const q = prev + clamp(wrap(atan2(f.y[i] - f.y[i - 1], f.x[i] - f.x[i - 1]) - prev), -.16, .16); f.x[i] = f.x[i - 1] + cos(q) * L / 19; f.y[i] = f.y[i - 1] + sin(q) * L / 19; prev = q; }
      let ate = false; for (let i = pellets.length - 1; i >= 0; i--) { const p = pellets[i]; if (p.down && hypot(p.x - f.x[0], p.y - f.y[0]) < .08 * L + 6) { p.gone = ate = true; pellets.splice(i, 1); ripple(f.x[0], f.y[0], .6); bites.push({ x: f.x[0], y: f.y[0], t: now }); } } if (ate) f.nextSurface = now + U(6, 16); else if (now > f.nextSurface) { ripple(f.x[0], f.y[0], .3); f.nextSurface = now + U(8, 20); }
      if (f.beat > .6 && f.depth > .65 && now > f.nextWake) { ripple(f.x[17], f.y[17], .25 + .2 * f.depth); f.nextWake = now + U(.8, 1.6) / f.beat; }
    }
    ripples = ripples.filter(r => now - r.t < 2.2 + 1.6 * r.s); bites = bites.filter(b => now - b.t < .45);
  };

  /* ---- where the words are: fish steer around them and fade beneath them ---- */
  const measure = () => {
    const c = canvas.getBoundingClientRect(); rects = [...host.querySelectorAll('[data-koi-avoid]')].map(e => { const r = e.getBoundingClientRect(), tail = e.tagName === 'H2' ? r.height * .16 : 0; return { l: r.left - c.left, r: r.right - c.left, t: r.top - c.top, b: r.bottom - c.top + tail }; }).filter(r => r.r > r.l && r.b > r.t).sort((a, b) => a.t - b.t);
    const groups = []; for (const r of rects) { const q = groups.find(o => r.t - o.b < 160 && r.l - o.r < 160 && o.l - r.r < 160); if (q && q.r - q.l < W * .6 && r.r - r.l < W * .6) { q.l = min(q.l, r.l); q.r = max(q.r, r.r); q.b = max(q.b, r.b); } else groups.push({ ...r }); }
    dim.fill(1); const R = 4 * cw; for (const r of groups) for (let j = max(0, floor((r.t - R) / ch)); j < min(rows, ceil((r.b + R) / ch)); j++) for (let i = max(0, floor((r.l - R) / cw)); i < min(cols, ceil((r.r + R) / cw)); i++) { const x = (i + .5) * cw, y = (j + .5) * ch, d = hypot(x - clamp(x, r.l, r.r), y - clamp(y, r.t, r.b)); dim[j * cols + i] = min(dim[j * cols + i], .15 + .85 * smooth(0, R, d)); }
  };

  /* ---- drawing ---- */
  const cells = [], glyph = (c, i, j) => g.fillText(c, i * cw + cw / 2, j * ch + ch / 2 + 1);
  const body = f => { // the resting chain, bent by the swimming wave, then read cell by cell
    const { L } = f, k = .2 + 1.1 * f.beat, X = [], Y = [], TX = [], TY = []; for (let i = 0; i < JOINTS; i++) { const p = max(0, i - 1), q = min(19, i + 1), tx = f.x[p] - f.x[q], ty = f.y[p] - f.y[q], n = hypot(tx, ty) || 1, a = i / 19, s = .04 * L * (.05 + .95 * a ** 2.2) * k * sin(f.phase - 4.6 * a); X.push(f.x[i] - ty / n * s); Y.push(f.y[i] + tx / n * s); }
    for (let i = 0; i < JOINTS; i++) { const p = max(0, i - 1), q = min(19, i + 1), tx = X[p] - X[q], ty = Y[p] - Y[q], n = hypot(tx, ty) || 1; TX.push(tx / n); TY.push(ty / n); }
    const base = 1 - .25 * f.beat, flap = .18 * (1 - f.beat) * sin(f.fin), bank = clamp(.6 * f.turn, -.35, .35), flare = { '-1': base + flap - bank, 1: base - flap + bank }, fins = [];
    for (const s of [-1, 1]) for (const [u, ra, rb, an] of [[.19, .066 * flare[s], .04, .85 + .5 * (flare[s] - 1)], [.47, .036, .018, .75]]) { const q = u * 19, i = q | 0, t = q - i, x = X[i] + (X[i + 1] - X[i]) * t, y = Y[i] + (Y[i + 1] - Y[i]) * t, tx = TX[i], ty = TY[i], nx = -ty * s, ny = tx * s, w = (.85 * girth(u) + .4 * ra) * L, ax = -tx * cos(an) + nx * sin(an), ay = -ty * cos(an) + ny * sin(an); fins.push([x + nx * w, y + ny * w, ax, ay, ra * L * 1.35, rb * L * 1.2]); }
    const hit = { r: 0, u: 0, v: 0, d: 0, tx: 0, ty: 0, b: 0, edge: 0 };
    const FAR = (.26 * L) ** 2, probe = (px, py, near = -1) => { // 0 water, 1 body, 2 eye, 3 fin, 4 barbel
      let b = 0, bd = 1e9; const lo = near < 0 ? 0 : max(0, near - 1), hi = near < 0 ? 19 : min(19, near + 1); for (let i = lo; i <= hi; i++) { const ex = X[i] - px, ey = Y[i] - py, d = ex * ex + ey * ey; if (d < bd) { bd = d; b = i; } } hit.r = 0; hit.b = b; if (bd > FAR) { hit.d = 1e9; return 0; }
      let d2 = 1e9, u = 0, sx = 0, sy = 0; for (let i = max(0, b - 1); i <= min(18, b); i++) { const ex = X[i + 1] - X[i], ey = Y[i + 1] - Y[i], e = ex * ex + ey * ey || 1; let t = ((px - X[i]) * ex + (py - Y[i]) * ey) / e; if (i) t = max(0, t); if (i < 18) t = min(1, t); const c = clamp(t), qx = px - X[i] - ex * c, qy = py - Y[i] - ey * c, d = qx * qx + qy * qy; if (d < d2) { d2 = d; u = (i + t) / 19; sx = qx; sy = qy; } }
      const tx = TX[b], ty = TY[b], v = (-ty * sx + tx * sy) / L, av = abs(v); hit.u = u; hit.v = v; hit.d = sqrt(d2); hit.tx = tx; hit.ty = ty;
      if (u < 0) { const ahead = -u; if (ahead < .05 && abs(av - (.045 + .7 * ahead)) < .016) hit.r = 4; return hit.r; }
      const F = girth(u); if (u <= .74 && av <= F) { const ac = av / F; return hit.r = u > .055 && u < .1 && ac > .5 && ac < .85 ? 2 : 1; }
      if (u > .68 && u <= 1) { const w = (.03 + .15 * smooth(.7, 1, u) ** .8) * base; if (av <= w && u <= .86 + av / w * .14) return hit.r = 3; }
      let e = u <= .74 ? hit.d - F * L : 1e9; if (u > .64) e = 0; for (const [fx, fy, ax, ay, ra, rb] of fins) { const qx = px - fx, qy = py - fy; if (((qx * ax + qy * ay) / ra) ** 2 + ((qx * ay - qy * ax) / rb) ** 2 < 1) return hit.r = 3; e = min(e, hypot(qx, qy) - ra); } hit.edge = e; return 0; // edge: how far this water is from the fish
    };
    const I = INK.alpha * (INK.floor + (1 - INK.floor) * f.depth), pad = .2 * L, x0 = max(0, floor((min(...X) - pad) / cw)), x1 = min(cols - 1, ceil((max(...X) + pad) / cw)), y0 = max(0, floor((min(...Y) - pad) / ch)), y1 = min(rows - 1, ceil((max(...Y) + pad) / ch)), diag = hypot(cw, ch), si = round(.07 * L * f.depth / cw) + 1, sj = round(.05 * L * f.depth / ch) + 1, moment = floor(now * 2.5);
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const px = (i + .5) * cw, py = (j + .5) * ch; hit.edge = 0; let r = probe(px, py), cover = 1; if (!r && (hit.d === 1e9 || hit.edge > .72 * diag)) continue; const near = hit.b; let { u, v, tx, ty } = hit; if (!(r === 1 && girth(u) * L - hit.d > .35 * diag && u > .04 && u < .72)) { let n = r ? 1 : 0; for (const [a, b] of [[.25, .25], [.75, .25], [.25, .75], [.75, .75]]) { const q = probe((i + a) * cw, (j + b) * ch, near); if (q) { n++; if (!r) { r = q; ({ u, v, tx, ty } = hit); } } } cover = n / 5; } if (!r) continue;
      const at = j * cols + i, D = dim[at], h0 = hash(i, j, f.id); let tile = null, ta = 0, c = '', gc = null, ga = 1;
      if (r === 4) { c = slash(atan2(ty, tx) + (v > 0 ? -.6 : .6)); gc = INK.fin; ga = I * .9; }
      else if (r === 3) { tile = mix(INK.bg, INK.fin, .55); ta = .62 * I * cover; if (h0 & 1) { c = '.'; gc = INK.skin; ga = I * cover * .8; } }
      else if (r === 2) { tile = INK.eye; ta = I; c = 'o'; gc = [244, 240, 250]; }
      else {
        const ac = clamp(abs(v) / (girth(u) || 1)), h = clamp(.22 + .5 * sqrt(1 - ac * ac) + .18 * (v > 0 ? 1 : -1) * (.6 * ty - .8 * tx) * ac), grain = (noise(14 * u + f.id, 30 * v, f.id + 3) - .5) * .6, on = ([s, v0, rs, rv]) => ((u - s) / rs) ** 2 + ((v - v0) / rv) ** 2 < 1 + grain, plain = u > .74 || ac > .9; let skin = false;
        if (!plain && f.spot.some(on)) tile = mix(INK.bg, INK.spot, INK.lo + (INK.hi - INK.lo) * h); else if (!plain && f.patch.some(on)) tile = ramp(.15 + .8 * h + (rnd(f.id, 7, 1) - .5) * .12 + (noise(9 * u, 22 * v, f.id) - .5) * .16 + max(0, sin(11 * u - 1.8 * now + f.id) - .7) / .3 * .35); else { skin = true; tile = mix(INK.bg, INK.skin, INK.lo + (INK.hi - INK.lo) * h); }
        if (cover >= .8) { ta = I; c = RAMP[clamp(round((1 - h) * 4) + (h0 >> 4) % 3, 0, 6)]; gc = [tile[0] * INK.ink, tile[1] * INK.ink, tile[2] * INK.ink]; ga = skin ? .6 : 1; if (u < .04 && f.gulp > .5) { c = 'o'; gc = INK.eye; ga = 1; } if (rnd(i, j, moment + f.id) < .03) tile = mix(tile, INK.bg, .3); const s = (j + sj) * cols + i + si; if (i + si < cols && j + sj < rows) shade[s] = 1; }
        else { ta = I * cover * .55; if ((h0 & 7) === 0) { c = '.'; gc = [tile[0] * INK.ink, tile[1] * INK.ink, tile[2] * INK.ink]; ga = .8; } }
      }
      busy[at] = 1; cells.push(i, j, tile, ta * D, c, gc, ga * D);
    }
  };
  const draw = dt => {
    g.clearRect(0, 0, W, H); cells.length = 0; busy.fill(0); shade.fill(0); for (const f of [...fish].sort((a, b) => a.depth - b.depth)) body(f);
    g.fillStyle = rgb(INK.shade); for (let k = 0; k < shade.length; k++) if (shade[k] && !busy[k]) { g.globalAlpha = INK.shadeA * 1.6 * dim[k]; glyph(':', k % cols, k / cols | 0); }
    for (const f of fish) for (let i = 16; i < 20; i++) { const c = f.x[i] / cw | 0, r = f.y[i] / ch | 0; if (c >= 0 && r >= 0 && c < cols && r < rows) wake[r * cols + c] = min(1.5, wake[r * cols + c] + .035 + .0012 * f.speed); } if (mouse.on) { const c = mouse.x / cw | 0, r = mouse.y / ch | 0; if (c >= 0 && r >= 0 && c < cols && r < rows) wake[r * cols + c] = min(1.5, wake[r * cols + c] + .12); }
    const fade = .125 * exp(-1.1 * dt); for (let r = 0, k = 0; r < rows; r++) for (let c = 0; c < cols; c++, k++) next[k] = (4 * wake[k] + (c ? wake[k - 1] : 0) + (c < cols - 1 ? wake[k + 1] : 0) + (r ? wake[k - cols] : 0) + (r < rows - 1 ? wake[k + cols] : 0)) * fade; [wake, next] = [next, wake];
    g.fillStyle = rgb(INK.water); for (let k = 0; k < wake.length; k++) { const e = wake[k]; if (e >= .22 && !busy[k]) { g.globalAlpha = .35 * min(1, (e - .22) * 1.4) * dim[k]; glyph(e > .5 ? '-' : '.', k % cols, k / cols | 0); } }
    for (const q of ripples) { const age = now - q.t, life = 2.2 + 1.6 * q.s; for (let k = 0; k < 2; k++) { const R = 52 * max(0, age - .45 * k) * (.7 + .5 * q.s), amp = (1 - age / life) ** 1.5 * q.s * (k ? .3 : .55); if (R < 4 || amp < .01) continue; const c0 = max(0, floor((q.x - R) / cw) - 1), c1 = min(cols - 1, ceil((q.x + R) / cw)), r0 = max(0, floor((q.y - R) / ch) - 1), r1 = min(rows - 1, ceil((q.y + R) / ch)); for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) { const at = r * cols + c; if (busy[at]) continue; const x = (c + .5) * cw - q.x, y = (r + .5) * ch - q.y; if (abs(hypot(x, y) - R) > .6 * cw) continue; g.globalAlpha = min(1, amp * 1.7) * dim[at]; glyph(k ? '.' : slash(atan2(y, x) + PI / 2), c, r); } } }
    g.fillStyle = rgb(INK.pellet); for (const p of pellets) { const i = p.x / cw | 0, j = p.y / ch | 0; if (!p.down) { const q = clamp((now - p.t) / (p.land - p.t)); g.globalAlpha = INK.alpha * (.5 + .4 * q); g.fillText(q < .5 ? "'" : '.', p.x, p.y - 1.5 * ch * (1 - q)); continue; } const age = now - p.land, off = smooth(9, 14, age); g.globalAlpha = INK.alpha * (.8 + .2 * sin(3 * age + p.x)) * (1 - .85 * off); glyph(off > .55 ? '.' : 'o', i, j); }
    for (let k = 0; k < cells.length; k += 7) { const i = cells[k], j = cells[k + 1], tile = cells[k + 2], c = cells[k + 4]; if (tile) { g.globalAlpha = cells[k + 3]; g.fillStyle = rgb(tile); g.fillRect(i * cw + 1, j * ch + 1, cw - 1, ch - 1); } if (c) { g.globalAlpha = cells[k + 6]; g.fillStyle = rgb(cells[k + 5]); glyph(c, i, j); } }
    g.fillStyle = rgb(INK.pellet); for (const b of bites) { const q = (now - b.t) / .45; g.globalAlpha = min(1, 1.6 * INK.alpha) * (1 - q * q); glyph(q < .33 ? '*' : q < .66 ? '+' : '.', b.x / cw | 0, b.y / ch | 0); } g.globalAlpha = 1;
  };
  const tell = () => { if (fish.length !== told.koi) { told.koi = fish.length; out.koi.textContent = String(told.koi).padStart(2, '0'); count.hidden = false; } if (pellets.length !== told.food) { told.food = pellets.length; out.food.textContent = String(told.food).padStart(2, '0'); out.food.classList.remove('flash'); void out.food.offsetWidth; out.food.classList.add('flash'); } };

  /* ---- running it ---- */
  let cost = 0, odd = false; // a slow device draws every other frame; the swimming itself never slows
  const loop = t => { raf = 0; const dt = last ? min(.1, (t - last) / 1000) : 0; last = t; acc += dt; let n = 0; while (acc >= STEP && n < 4) { step(STEP); acc -= STEP; n++; } if (n === 4) acc = 0; odd = !odd; if (cost < 9 || odd) { const a = performance.now(); if (frame++ % 30 === 0) measure(); draw(dt); cost += (performance.now() - a - cost) * .08; } tell(); go(); };
  const go = () => { if (!raf && seen && !still.matches && !held() && !document.hidden) raf = requestAnimationFrame(loop); }, halt = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  const photo = () => { for (let i = 0; i < 240; i++) step(STEP); measure(); pellets = []; draw(0); tell(); };
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; const dpr = min(2, devicePixelRatio || 1); canvas.width = round(W * dpr); canvas.height = round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); cw = clamp(round(W / 125), 8, 12); ch = cw + 2; cols = ceil(W / cw); rows = ceil(H / ch); const n = cols * rows; dim = new Float32Array(n).fill(1); wake = new Float32Array(n); next = new Float32Array(n); busy = new Uint8Array(n); shade = new Uint8Array(n);
    g.font = `600 ${round(.72 * ch)}px ui-monospace, SFMono-Regular, Menlo, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; const first = !seeded; measure(); if (first) { seed(); tell(); measure(); } if (still.matches) { if (first) photo(); else draw(0); } else if (!raf) draw(0);
  };
  new ResizeObserver(size).observe(host); size(); tell();
  new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen) go(); else halt(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (document.hidden) halt(); else go(); }); document.addEventListener('hold', e => { if (e.detail) halt(); else go(); }); still.addEventListener('change', () => { halt(); if (still.matches) photo(); else go(); });

  addEventListener('pointermove', e => { const c = canvas.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top, t = e.timeStamp, v = hypot(x - mouse.x, y - mouse.y) / max(1, t - mouse.t) * 1000; mouse.on = e.pointerType !== 'touch' && x >= 0 && y >= 0 && x <= W && y <= H; if (mouse.on) mouse.speed += (min(v, 5000) - mouse.speed) * .5; mouse.x = x; mouse.y = y; mouse.t = t; }, { passive: true });
  const leave = () => { mouse.on = false; mouse.speed = 0; }; document.documentElement.addEventListener('pointerleave', leave); addEventListener('blur', leave);
  host.addEventListener('click', e => { if (still.matches || held() || e.target.closest('a,button,input,textarea,select,label,[role=button],[data-koi-ignore]') || String(getSelection())) return; const c = canvas.getBoundingClientRect(); feed(e.clientX - c.left, e.clientY - c.top); tell(); });
  const button = host.querySelector('.feed'); if (button) button.addEventListener('click', () => { if (still.matches || held()) return; feed(...open(.14)); tell(); });
}
