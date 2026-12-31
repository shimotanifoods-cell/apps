// シャンデリアときらめき（自作の描画）。学習の邪魔をしないよう、操作部品の後ろに描く。
// 電池に配慮: 毎秒30コマ、見えない時は止める。'still' または「視差効果を減らす」では静止画。
const cv = document.createElement('canvas'); cv.id = 'decor'; cv.setAttribute('aria-hidden', 'true');
const probe = document.createElement('div'); probe.id = 'lamp-size'; // CSSで決めた大きさと、画面上部の切り欠きの高さを測る
const g = cv.getContext('2d'), TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion: reduce)');
let W = 0, H = 0, size = 200, fade = 1, still = false, raf = 0, last = 0, bursts = [], hidden = false, top = 0;
const rnd = (a, b) => a + Math.random() * (b - a);
const motes = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(.8, 2.6), s: rnd(.004, .014), p: rnd(0, TAU), f: rnd(.5, 1.5), big: Math.random() < .25 }));

function sprite(s, fn) { const c = document.createElement('canvas'); c.width = c.height = s; fn(c.getContext('2d'), s); return c; }
const glow = sprite(128, (c, s) => { const r = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.2, 'rgba(255,253,240,.7)'); r.addColorStop(.5, 'rgba(240,251,255,.24)'); r.addColorStop(1, 'rgba(235,250,255,0)'); c.fillStyle = r; c.fillRect(0, 0, s, s); });
const star = sprite(64, (c, s) => { const m = s / 2; c.fillStyle = '#fffdf4'; for (const [a, b] of [[m, 2.4], [2.4, m]]) { c.beginPath(); c.moveTo(m - a, m); c.quadraticCurveTo(m, m, m, m - b); c.quadraticCurveTo(m, m, m + a, m); c.quadraticCurveTo(m, m, m, m + b); c.quadraticCurveTo(m, m, m - a, m); c.fill(); } });
const bead = sprite(32, (c, s) => { const r = c.createRadialGradient(s * .36, s * .32, 1, s / 2, s / 2, s * .48); r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(232,247,253,.95)'); r.addColorStop(.72, 'rgba(104,164,190,.9)'); r.addColorStop(1, 'rgba(226,244,251,.85)'); c.fillStyle = r; c.beginPath(); c.arc(s / 2, s / 2, s * .46, 0, TAU); c.fill(); });

// 形（設計上の大きさは幅340・高さ270、中心が x=0）
const CUPS = [[-150, 150], [-104, 166], [-54, 175], [0, 178], [54, 175], [104, 166], [150, 150], [-88, 88], [-46, 97], [46, 97], [88, 88]];
const curve = (a, b, sag, n) => Array.from({ length: n }, (_, i) => { const t = (i + .5) / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * sag]; });
const swags = [], hang = [];
for (let i = 0; i < 6; i++) swags.push(curve([CUPS[i][0], CUPS[i][1] + 4], [CUPS[i + 1][0], CUPS[i + 1][1] + 4], 20, 9));
swags.push(curve([-88, 92], [-46, 101], 13, 8), curve([-46, 101], [46, 101], 24, 14), curve([46, 101], [88, 92], 13, 8), curve([-14, 34], [-88, 84], 20, 13), curve([14, 34], [88, 84], 20, 13));
CUPS.forEach(([x, y], i) => hang.push({ x, y: y + 8, n: i < 7 ? 3 : 2, d: i < 7 ? 13 : 10, p: i * 1.3 }));
for (let i = 0; i < 6; i++) { const a = CUPS[i], b = CUPS[i + 1]; hang.push({ x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 + 26, n: 1, d: 11, p: i * 2.1 + .7 }); }
hang.push({ x: 0, y: 126, n: 1, d: 11, p: 5 });
const glints = [...swags.flat().filter((_, i) => i % 4 === 1), ...hang.map(q => [q.x, q.y + q.n * 7 + q.d])].map(([x, y]) => ({ x, y, p: rnd(0, TAU), f: rnd(.7, 1.9) }));

function drop(x, y, s) { // しずく形のクリスタル
  const l = g.createLinearGradient(x - s * .5, y, x + s * .5, y + s * 1.7); l.addColorStop(0, 'rgba(255,255,255,.95)'); l.addColorStop(.42, 'rgba(150,212,234,.8)'); l.addColorStop(.6, 'rgba(66,138,170,.85)'); l.addColorStop(1, 'rgba(255,255,255,.95)');
  g.fillStyle = l; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + s * .15, y + s * .6, x + s * .58, y + s * .85, x + s * .5, y + s * 1.25); g.bezierCurveTo(x + s * .42, y + s * 1.75, x - s * .42, y + s * 1.75, x - s * .5, y + s * 1.25); g.bezierCurveTo(x - s * .58, y + s * .85, x - s * .15, y + s * .6, x, y); g.fill();
  g.strokeStyle = 'rgba(62,120,148,.55)'; g.lineWidth = .7; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(x, y + s * .2); g.lineTo(x - s * .16, y + s * 1.2); g.lineTo(x, y + s * 1.6); g.stroke();
}
function chandelier(t) {
  const k = size / 270, sway = Math.sin(t * .75) * .02 + Math.sin(t * .31) * .008;
  g.save(); g.globalAlpha = fade; g.translate(W / 2, top); g.scale(k, k); g.rotate(sway);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * (.26 + Math.sin(t * 1.1) * .05); g.drawImage(glow, -260, -130, 520, 520); g.globalCompositeOperation = 'source-over'; g.globalAlpha = fade;
  const silver = g.createLinearGradient(-150, 0, 150, 60); ['#3f5f70', '#e6f0f5', '#5d7c8d', '#f7fcfe', '#52707f', '#dbe8ee', '#3f5f70'].forEach((c, i) => silver.addColorStop(i / 6, c));
  g.strokeStyle = silver; g.fillStyle = silver; g.lineCap = 'round';
  g.strokeStyle = '#5b7a8b'; g.lineWidth = 1.7; for (let y = -140; y < 18; y += 8) { g.beginPath(); g.ellipse(0, y, 2.4, 4.6, 0, 0, TAU); g.stroke(); } g.strokeStyle = silver;
  for (const [y, w, h] of [[24, 15, 5], [34, 9, 7], [52, 6, 13], [70, 13, 6], [88, 8, 13], [108, 17, 7], [128, 9, 14], [150, 20, 8], [168, 11, 8]]) { g.beginPath(); g.ellipse(0, y, w, h, 0, 0, TAU); g.fill(); }
  CUPS.forEach(([x, y], i) => { // 腕
    const up = i > 6, y0 = up ? 72 : 150; if (!x) return; g.lineWidth = up ? 2.4 : 3.1;
    g.beginPath(); g.moveTo(0, y0); g.bezierCurveTo(x * .32, y0 + (up ? 34 : 48), x * .92, y + (up ? 28 : 36), x, y); g.stroke();
    g.lineWidth = 1.5; g.beginPath(); g.arc(x * .5, y0 + (up ? 15 : 17), up ? 5 : 7, 0, TAU * .7); g.stroke();
  });
  swags.forEach((s, j) => s.forEach(([x, y]) => { const d = Math.sin(t * 1.2 + j) * .8; g.drawImage(bead, x - 2.7 + d, y - 2.7, 5.4, 5.4); }));
  for (const q of hang) { g.save(); g.translate(q.x, q.y); g.rotate(Math.sin(t * 1.55 + q.p) * .1 - sway * 1.6); for (let i = 0; i < q.n; i++) g.drawImage(bead, -2.9, i * 6.4, 5.8, 5.8); drop(0, q.n * 6.4, q.d); g.restore(); }
  g.save(); g.translate(0, 186); g.rotate(Math.sin(t * 1.2) * .07 - sway); for (let i = 0; i < 4; i++) g.drawImage(bead, -4, i * 7, 8, 8); drop(0, 28, 25); g.restore();
  CUPS.forEach(([x, y], i) => { // 受け皿・ろうそく・炎
    g.fillStyle = silver; g.beginPath(); g.ellipse(x, y, 11, 3.6, 0, 0, TAU); g.fill(); g.fillStyle = '#fff6e2'; g.fillRect(x - 3, y - 19, 6, 18);
    const f = 1 + Math.sin(t * 7 + i * 2) * .06 + Math.sin(t * 11.3 + i) * .05, lean = Math.sin(t * 2.3 + i) * 1.3;
    g.fillStyle = '#ffcf6e'; g.beginPath(); g.moveTo(x - 3.2, y - 21); g.quadraticCurveTo(x - 3.6, y - 27 * f, x + lean, y - 21 - 14 * f); g.quadraticCurveTo(x + 3.6, y - 27 * f, x + 3.2, y - 21); g.quadraticCurveTo(x, y - 17.5, x - 3.2, y - 21); g.fill();
    g.fillStyle = '#fffbe8'; g.beginPath(); g.ellipse(x + lean * .2, y - 23.5, 1.6, 3.6 * f, 0, 0, TAU); g.fill();
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * .6 * f; g.drawImage(glow, x - 27 * f, y - 55 * f, 54 * f, 54 * f); g.globalAlpha = fade; g.globalCompositeOperation = 'source-over';
  });
  g.globalCompositeOperation = 'lighter';
  for (const q of glints) { const v = Math.max(0, Math.sin(t * q.f + q.p)) ** 9; if (v < .03) continue; g.globalAlpha = fade * v; const s = 9 + v * 15; g.drawImage(star, q.x - s / 2, q.y - s / 2, s, s); }
  g.restore();
}
// 濡れた床への映り込み: 上下逆の写しを1枚だけ小さく作り、さざ波でずらしながら薄く重ねる
const pool = document.createElement('canvas'), pg = pool.getContext('2d');
function wetFloor(t) {
  const d = cv.width / W, src = size + top, h = Math.min(H * .34, src), n = Math.ceil(h / 4), dh = h / n;
  const w = Math.round(W), ph = Math.round(h); if (pool.width !== w || pool.height !== ph) { pool.width = w; pool.height = ph; }
  pg.setTransform(1, 0, 0, -1, 0, ph); pg.clearRect(0, 0, w, ph); pg.drawImage(cv, 0, 0, cv.width, src * d, 0, 0, w, ph);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const k = i / n, wave = Math.sin(t * 1.3 + k * 24) * (.6 + k * 3.4) + Math.sin(t * .8 + k * 9) * 1.6;
    g.globalAlpha = fade * .42 * (1 - k * .55);
    g.drawImage(pool, 0, i * dh, w, dh, wave, H - h + i * dh, W, dh);
  }
  g.restore();
}
function frame(t) {
  g.clearRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const m of motes) { // ゆっくり舞う光
    const y = ((m.y + t * m.s) % 1.1 - .05) * H, x = m.x * W + Math.sin(t * .4 + m.p) * 16, v = .5 + .5 * Math.sin(t * m.f + m.p);
    g.globalAlpha = (m.big ? .3 : .75) * v; const s = m.big ? m.r * 15 : m.r * 5; g.drawImage(m.big ? glow : star, x - s / 2, y - s / 2, s, s);
  }
  g.restore();
  if (fade > .02 && size > 40) chandelier(t);
  if (fade > .02 && size > 40) wetFloor(t);
  bursts = bursts.filter(b => t - b.t < 1.8);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const b of bursts) { const a = (t - b.t) / 1.8; g.globalAlpha = 1 - a; const s = b.s * (1 - a * .5); g.drawImage(star, b.x + b.vx * a - s / 2, b.y + b.vy * a + 170 * a * a - s / 2, s, s); }
  g.restore();
}
const now = () => performance.now() / 1000;
const quiet = () => still || calm.matches;
function loop(ms) { raf = 0; if (hidden || quiet()) return; if (ms - last >= 32) { last = ms; frame(ms / 1000); } raf = requestAnimationFrame(loop); }
function kick() { if (quiet()) { cancelAnimationFrame(raf); raf = 0; bursts = []; frame(2.2); } else if (!raf && !hidden) raf = requestAnimationFrame(loop); }
function resize() {
  const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  const q = getComputedStyle(probe); size = Math.min(parseFloat(q.width) || 0, W / 340 * 270 * .96); top = parseFloat(q.height) || 0; if (quiet()) frame(2.2);
}
export function setStill(v) { still = !!v; kick(); }
export function celebrate() { if (quiet()) return; const t = now(); for (let i = 0; i < 60; i++) { const a = rnd(0, TAU), v = rnd(60, 260); bursts.push({ t: t + rnd(0, .2) - .2, x: W / 2, y: H * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: rnd(10, 34) }); } }
export const relayout = () => { fade = 1; resize(); };
document.body.prepend(cv, probe);
// スクロールしたらシャンデリアは静かに消え、文字に重ならない
addEventListener('scroll', e => { const y = e.target === document ? scrollY : e.target.scrollTop || 0; const f = Math.max(0, 1 - y / 110); if (f !== fade) { fade = f; if (quiet()) frame(2.2); } }, { capture: true, passive: true });
addEventListener('resize', resize); calm.addEventListener?.('change', kick);
document.addEventListener('visibilitychange', () => { hidden = document.hidden; kick(); });
resize(); kick();
