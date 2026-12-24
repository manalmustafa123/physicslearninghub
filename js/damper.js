/* Tuned mass damper: two towers sway by the acceleration that Grade 11 students measured on their models.
   Sway = acceleration turned round, as in simple harmonic motion. The swing of the lock is drawn, not measured. */
{
const el = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion:reduce)'), DT = .04, END = 15;
const at = (a, t) => { const q = Math.min(a.length - 1.001, Math.max(0, t / DT)), k = Math.floor(q); return (a[k] + (a[k + 1] - a[k]) * (q - k)) / 100; };
const smooth = a => a.map((_, k) => { let s = 0, w = 0; for (let j = -4; j <= 4; j++) if (a[k + j] != null) { const c = 5 - Math.abs(j); s += a[k + j] * c; w += c; } return s / w; });
const SWAY = { without: smooth(DAMPER.without), with: smooth(DAMPER.with) }, LOCK = [];
{ let x = 0, v = 0; const w = 2 * Math.PI / .87; for (let k = 0; k < DAMPER.with.length; k++) { for (let j = 0; j < 4; j++) { v += (-w * w * x - 1.1 * v - 3.2 * SWAY.with[k] / 100) * DT / 4; x += v * DT / 4; } LOCK.push(x * 100); } }
let time = 0, last = 0, going = false;
function size(cv) { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return [g, r.width, r.height]; }
function tower(cv, key) {
  const [g, w, h] = size(cv), H = h * .74, base = h * .9, W = Math.min(w * .32, h * .3), cx = w / 2, lean = -at(SWAY[key], time) * Math.min(w * .1, 34), X = (x, q) => cx + x + lean * q * q * (3 - q) / 2, Y = q => base - H * q;
  g.lineCap = 'round'; g.fillStyle = '#7a532c'; g.fillRect(cx - W * .95, base - 4, W * 1.9, h * .07); g.fillStyle = '#a87842'; g.fillRect(cx - W * .95, base - 4, W * 1.9, 5);
  const stick = (x, col, wide) => { g.strokeStyle = col; g.lineWidth = wide; g.beginPath(); for (let k = 0; k <= 16; k++) g[k ? 'lineTo' : 'moveTo'](X(x, k / 16), Y(k / 16)); g.stroke(); };
  const bar = q => { g.strokeStyle = '#b98a4e'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(-W / 2, q), Y(q)); g.lineTo(X(W / 2, q), Y(q)); g.stroke(); };
  stick(-W * .38, '#8a6235', 5); stick(W * .62, '#8a6235', 5); bar(.42); bar(.5); 
  if (key === 'with') {
    const top = [X(0, 1), Y(1)], L = H * .2, a = Math.max(-.7, Math.min(.7, at(LOCK, time) * 1.5)), px = top[0] + L * Math.sin(a), py = top[1] + L * Math.cos(a), s = W * .26;
    for (const m of [-1, 1]) { const ex = X(m * W / 2, .76), ey = Y(.76), n = 7; g.strokeStyle = '#ffd84a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(px + m * s * .5, py + s * .45); for (let k = 1; k < n; k++) { const f = k / n; g.lineTo(px + m * s * .5 + (ex - px - m * s * .5) * f, py + s * .45 + (ey - py - s * .45) * f + (k % 2 ? 4 : -4)); } g.lineTo(ex, ey); g.stroke(); }
    g.strokeStyle = '#c9ced6'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(top[0], top[1]); g.lineTo(px, py - s * .55); g.stroke();
    g.lineWidth = s * .16; g.beginPath(); g.arc(px, py - s * .05, s * .32, Math.PI, 0); g.lineTo(px + s * .32, py + s * .2); g.moveTo(px - s * .32, py - s * .05); g.lineTo(px - s * .32, py + s * .2); g.stroke();
    g.fillStyle = '#b9a06a'; g.fillRect(px - s * .52, py + s * .12, s * 1.04, s * .82); g.fillStyle = '#e2cd98'; g.fillRect(px - s * .52, py + s * .12, s * 1.04, s * .14);
  }
  stick(-W * .5, '#d9ab6b', 7); stick(W * .5, '#d9ab6b', 7);
  g.fillStyle = '#1f93b8'; g.fillRect(X(-W * .68, 1), Y(1) - 9, W * 1.42, 9); g.fillStyle = '#5ce1e6'; g.fillRect(X(-W * .68, 1), Y(1) - 11, W * 1.42, 4);
}
function trace(cv, key, col) {
  const [g, w, h] = size(cv), L = 30, R = 8, T = 26, B = 44, W = w - L - R, H = h - T - B, X = t => L + t / END * W, Y = v => T + (2.4 - v) / 4.8 * H, few = w < 260;
  g.font = '14px Figtree, sans-serif'; g.strokeStyle = '#3c4a52'; g.lineWidth = 1; g.fillStyle = '#d0d0d0';
  for (const v of [-2, 0, 2]) { g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(L + W, Y(v)); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(String(v).replace('-', '−'), L - 6, Y(v)); }
  g.textBaseline = 'top'; for (const t of few ? [0, 5, 10, 15] : [0, 2.5, 5, 7.5, 10, 12.5, 15]) { g.textAlign = t === 15 ? 'right' : t ? 'center' : 'left'; g.fillText(String(t), X(t), T + H + 6); }
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('Time (s)', L + W / 2, T + H + 24); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText('Acceleration (m/s²)', 0, T - 6);
  const run = (to, soft) => { g.globalAlpha = soft; g.strokeStyle = col; g.lineWidth = 1.8; g.lineJoin = 'round'; g.beginPath(); DAMPER[key].forEach((v, k) => { if (k * DT <= to) g[k ? 'lineTo' : 'moveTo'](X(k * DT), Y(v / 100)); }); g.stroke(); g.globalAlpha = 1; };
  run(END, .3); run(time, 1);
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.arc(X(time), Y(at(DAMPER[key], time)), 5.5, 0, 7); g.fill(); g.stroke();
}
function draw() { tower(el('t0'), 'without'); tower(el('t1'), 'with'); trace(el('a0'), 'without', '#ff7a72'); trace(el('a1'), 'with', '#5ce1e6'); el('ttime').textContent = time.toFixed(1) + ' s'; }
function step(t) {
  if (!el('t0').offsetParent) { going = false; return; }
  if (last) time = Math.min(END, time + (t - last) / 1000); last = t; draw();
  if (time >= END) { going = false; el('shake').textContent = 'Shake again'; } else requestAnimationFrame(step);
}
function shake() { time = 0; last = 0; el('shake').textContent = 'Start again'; if (!going) { going = true; requestAnimationFrame(step); } }
el('shake').onclick = shake;
for (const i of ['a0', 'a1']) { const cv = el(i), move = e => { const r = cv.getBoundingClientRect(); going = false; time = Math.min(END, Math.max(0, (e.clientX - r.left - 30) / (r.width - 38) * END)); draw(); }; cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); move(e); }; cv.onpointermove = e => { if (cv.hasPointerCapture(e.pointerId)) move(e); }; }
addEventListener('resize', () => { if (el('t0').offsetParent) draw(); });
window.showDamper = () => { time = 0; draw(); if (!still.matches) shake(); };
}
