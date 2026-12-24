/* VESTRA: rebuilt from a simulation made by Grade 11 students.
   Their model: F = m x change in velocity / time. Without the vest the impact lasts 0.05 s.
   With the vest it lasts 0.05 + 0.15 / (1 + v / 10) s, where v is the closing speed in m/s. */
{
const el = i => document.getElementById(i), MASS = 80, T0 = .05, still = matchMedia('(prefers-reduced-motion:reduce)');
const model = () => { const c = +el('vcar').value, b = +el('vbike').value, v = (c + b) / 3.6, t = T0 + .15 / (1 + v / 10); return { c, b, v, t, p: MASS * v, f0: MASS * v / T0, f1: MASS * v / t }; };
let state = 'ready', start = 0, now = 0, going = false;                // ready, drive, crash, done
const kN = f => (f / 1000).toFixed(1) + ' kN';

function size(cv) { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return [g, r.width, r.height]; }
const wheel = (g, x, y, r, a) => { g.fillStyle = '#0c0f12'; g.strokeStyle = '#9aa5b1'; g.lineWidth = r * .16; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.lineWidth = r * .1; g.beginPath(); for (let k = 0; k < 5; k++) { g.moveTo(x, y); g.lineTo(x + r * .7 * Math.cos(a + k * 1.257), y + r * .7 * Math.sin(a + k * 1.257)); } g.stroke(); };
function car(g, x, y, s, a) {                                          // x is the front bumper, facing right
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = '#2f7fd6'; g.beginPath(); g.moveTo(0, -.3); g.quadraticCurveTo(-.02, -.62, -.3, -.66); g.lineTo(-.95, -.74); g.quadraticCurveTo(-1.3, -1.2, -1.75, -1.22); g.lineTo(-2.5, -1.2); g.quadraticCurveTo(-3, -1.1, -3.2, -.72); g.quadraticCurveTo(-3.42, -.66, -3.4, -.3); g.closePath(); g.fill();
  g.fillStyle = '#0e2036'; g.beginPath(); g.moveTo(-1.08, -.74); g.quadraticCurveTo(-1.38, -1.1, -1.74, -1.11); g.lineTo(-1.98, -1.11); g.lineTo(-1.98, -.74); g.closePath(); g.moveTo(-2.1, -.74); g.lineTo(-2.1, -1.11); g.lineTo(-2.48, -1.09); g.quadraticCurveTo(-2.85, -1, -2.98, -.74); g.closePath(); g.fill();
  g.fillStyle = '#fff2b0'; g.beginPath(); g.ellipse(-.1, -.5, .1, .07, 0, 0, 7); g.fill(); g.fillStyle = '#ff5148'; g.fillRect(-3.4, -.58, .1, .14);
  wheel(g, -.68, -.27, .27, a); wheel(g, -2.68, -.27, .27, a); g.restore();
}
function bike(g, x, y, s, a, air) {                                    // x is the front wheel, facing left; air = how full the vest is
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = g.lineCap = 'round';
  const line = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach((q, k) => g[k ? 'lineTo' : 'moveTo'](q[0], q[1])); g.stroke(); };
  wheel(g, .3, -.3, .3, -a); wheel(g, 1.75, -.3, .3, -a);
  line('#c3cbd4', .07, [.3, -.3], [.56, -.98]); line('#c3cbd4', .06, [.5, -1.02], [.72, -1.04]);
  g.fillStyle = '#d9562b'; g.beginPath(); g.moveTo(.52, -.88); g.quadraticCurveTo(.85, -1, 1.12, -.82); g.lineTo(1.72, -.86); g.lineTo(1.84, -.74); g.lineTo(1.3, -.62); g.lineTo(1.2, -.32); g.lineTo(.8, -.32); g.closePath(); g.fill();
  line('#c3cbd4', .06, [1.2, -.4], [1.75, -.3]);
  line('#39424d', .19, [1.42, -.92], [.96, -.7], [1.1, -.3]);                          // leg
  line('#39424d', .3, [1.38, -1], [1.16, -1.44]);                                      // body
  const p = .34 + .26 * air; line('#5ce1e6', p, [1.36, -1.08], [1.17, -1.42]);         // vest
  if (air > .05) { line('#dffcfd', .035, [1.36 - p * .3, -1.13], [1.17 - p * .3, -1.4]); g.fillStyle = '#5ce1e6'; g.beginPath(); g.ellipse(1.13, -1.5, .16 + .13 * air, .07 + .07 * air, -.3, 0, 7); g.fill(); }
  line('#39424d', .13, [1.14, -1.38], [.92, -1.12], [.66, -1.06]);                     // arm
  g.fillStyle = '#f3f5f7'; g.beginPath(); g.arc(1.02, -1.72, .2, 0, 7); g.fill(); g.fillStyle = '#0e2036'; g.beginPath(); g.moveTo(.84, -1.78); g.lineTo(1.0, -1.8); g.lineTo(1.0, -1.66); g.lineTo(.84, -1.66); g.closePath(); g.fill();
  g.restore();
}
function scene(m) {
  const [g, w, h] = size(el('vroad')), s = Math.min(w / 9.5, h / 2.9), y = h * .82;
  g.fillStyle = '#0e1a22'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b3138'; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#ffd84a'; for (let k = 0; k < w; k += 46) g.fillRect(k, h * .91, 24, 3);
  const a0 = 3.45 * s, b0 = w - 2.1 * s, gap = b0 - a0, share = m.c + m.b ? m.c / (m.c + m.b) : .5, u = state === 'ready' ? 0 : state === 'drive' ? now : 1, hit = u >= 1;
  const air = state === 'done' ? 1 : state === 'crash' ? Math.min(1, now * 4) : 0;
  car(g, a0 + gap * share * u, y, s, u * gap * share / (s * .27)); bike(g, b0 - gap * (1 - share) * u, y, s, u * gap * (1 - share) / (s * .3), air);
  g.font = '600 15px Figtree, sans-serif'; g.fillStyle = '#fff'; g.textBaseline = 'top'; g.textAlign = 'left'; g.fillText(`Car ${m.c} km/h →`, 14, 12); g.textAlign = 'right'; g.fillText(`← Motorbike ${m.b} km/h`, w - 14, 12);
  if (hit) { g.textAlign = 'center'; g.fillStyle = '#5ce1e6'; g.font = '700 18px Figtree, sans-serif'; g.fillText('The vest inflates', w / 2, 36); }
}
function graph(m) {
  const [g, w, h] = size(el('vgraph')), L = 50, R = 12, T = 38, B = 50, W = w - L - R, H = h - T - B, top = Math.max(10, Math.ceil(m.f0 / 1000 * 1.12 / 10) * 10), X = t => L + t / .2 * W, Y = f => T + H - f / 1000 / top * H;
  g.clearRect(0, 0, w, h); g.font = '15px Figtree, sans-serif'; g.strokeStyle = '#3c4a52'; g.lineWidth = 1; g.fillStyle = '#d0d0d0';
  for (let k = 0; k <= 2; k++) { const f = top * k / 2; g.beginPath(); g.moveTo(L, Y(f * 1000)); g.lineTo(L + W, Y(f * 1000)); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(String(f), L - 8, Y(f * 1000)); }
  g.textBaseline = 'top'; for (const t of [0, .05, .1, .15, .2]) { g.textAlign = t === .2 ? 'right' : t ? 'center' : 'left'; g.fillText(t ? t.toFixed(2) : '0', X(t), T + H + 7); }
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('Impact time (s)', L + W / 2, T + H + 27); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText('Average force (kN)', L - 44, T - 14);
  const u = state === 'done' ? 1 : state === 'crash' ? now : 0, t = u * m.t, box = (f, len, fill, edge) => { const x = Math.min(t, len); g.globalAlpha = .16; g.fillStyle = fill; g.fillRect(X(0), Y(f), X(len) - X(0), T + H - Y(f)); g.globalAlpha = .6; if (x) g.fillRect(X(0), Y(f), X(x) - X(0), T + H - Y(f)); g.globalAlpha = 1; g.strokeStyle = edge; g.lineWidth = 2.5; g.strokeRect(X(0), Y(f), X(len) - X(0), T + H - Y(f)); };
  box(m.f0, T0, '#ff5148', '#ff7a72'); box(m.f1, m.t, '#5ce1e6', '#5ce1e6');
  g.font = '600 15px Figtree, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = '#ff9a94'; g.fillText('Without vest', X(T0) + 8, Y(m.f0)); g.fillStyle = '#5ce1e6'; g.fillText('With VESTRA', X(T0) + 8, Math.max(Y(m.f1) - 22, Y(m.f0) + 20));
}
function show() {
  const m = model(), cut = Math.round((1 - m.f1 / m.f0) * 100);
  el('vcaro').textContent = m.c + ' km/h'; el('vbikeo').textContent = m.b + ' km/h';
  el('vf0').textContent = kN(m.f0); el('vf1').textContent = kN(m.f1); el('vt1').textContent = m.t.toFixed(3) + ' s';
  el('vsay').innerHTML = `<b>${cut}% less average force</b> with the vest. The impulse is the same in both cases: ${Math.round(m.p).toLocaleString('en-GB')} N·s.`;
  scene(m); graph(m);
}
function step(t) {
  if (!start) start = t;
  const m = model(), len = state === 'drive' ? 2600 / Math.max(.7, m.v / 14) : 2200; now = Math.min(1, (t - start) / len);
  if (now >= 1) { if (state === 'drive') { state = 'crash'; now = 0; start = t; } else { state = 'done'; going = false; el('vgo').textContent = 'Test again'; } }
  if (el('vroad').offsetParent) { scene(m); graph(m); } else { state = 'ready'; going = false; }
  if (going) requestAnimationFrame(step);
}
el('vgo').onclick = () => { if (still.matches) { state = 'done'; show(); return; } state = 'drive'; now = 0; start = 0; if (!going) { going = true; requestAnimationFrame(step); } };
for (const i of ['vcar', 'vbike']) el(i).oninput = () => { state = 'ready'; now = 0; going = false; el('vgo').textContent = 'Test the vest'; show(); };
addEventListener('resize', () => { if (el('vroad').offsetParent) show(); });
window.showVestra = show;
}
