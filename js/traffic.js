/* Traffic waves. The two roads are an illustration: every driver follows the car in front (intelligent driver model),
   and the smart light turns red only when it sees a gap. The numbers in TRAFFIC come from the Grade 11 students' slides. */
const TRAFFIC = [[20, -3], [35, -7], [50, -12], [65, -17], [80, -21], [95, -24], [110, -26], [125, -27], [140, -28]];
{
const el = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion:reduce)');
const V = 14, LEN = 4.6, START = -230;
function size(cv) { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return [g, r.width, r.height]; }
/* Same cars reach both roads: groups of six, then a gap */
const due = n => Math.floor(n / 6) * 21 + (n % 6) * 2.1;
const road = smart => ({ smart, cars: [], n: 0, t: 0, green: true, since: 0 });
let roads = [], going = false, playing = true, last = 0;
function tick(r, dt) {
  r.t += dt; r.since += dt;
  if (r.smart) {
    const near = r.cars.some(c => c.x < 0 && c.x > -34), many = r.cars.filter(c => c.x < 0 && c.v < 2).length;
    if (r.green ? r.since > 6 && (!near || r.since > 24) : r.since > 9 || r.since > 6 && many > 2) { r.green = !r.green; r.since = 0; }
  } else if (r.since > (r.green ? 11 : 14)) { r.green = !r.green; r.since = 0; }
  const back = r.cars[r.cars.length - 1];
  if (r.t >= due(r.n) && (!back || back.x > START + 14)) { r.cars.push({ x: START, v: back ? Math.min(V, back.v + 3) : V }); r.n++; }
  r.cars.forEach((c, k) => {
    const f = r.cars[k - 1]; let gap = 1e3, dv = 0;
    if (f) { gap = f.x - LEN - c.x; dv = c.v - f.v; }
    if (!r.green && c.x < 0 && -c.x > c.v * c.v / 9 && -c.x < gap) { gap = -c.x + .5; dv = c.v; }
    const want = 2 + Math.max(0, c.v * 1.2 + c.v * dv / (2 * Math.sqrt(1.8 * 2.6)));
    c.a = Math.max(-7, 1.8 * (1 - (c.v / V) ** 4 - (want / Math.max(.3, gap)) ** 2));
  });
  for (const c of r.cars) { c.v = Math.max(0, c.v + c.a * dt); c.x += c.v * dt; }
  while (r.cars.length && r.cars[0].x > 60) r.cars.shift();
}
function reset() { roads = [road(false), road(true)]; for (const r of roads) for (let k = 0; k < 560; k++) tick(r, .05); }
function paint(cv, r) {
  const [g, w, h] = size(cv), span = Math.max(64, Math.min(150, w / 7.4)), s = w / span, stop = w * .84, y = h * .6, wide = Math.min(46, h * .3), X = x => stop + x * s;
  g.fillStyle = '#20303a'; g.fillRect(0, y - wide / 2, w, wide);
  g.strokeStyle = '#5b6b74'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y - wide / 2); g.lineTo(w, y - wide / 2); g.moveTo(0, y + wide / 2); g.lineTo(w, y + wide / 2); g.stroke();
  g.fillStyle = '#20303a'; g.fillRect(stop + 12, 0, Math.max(26, w * .06), h);
  g.fillStyle = '#fff'; g.fillRect(stop + 4, y - wide / 2 + 2, 4, wide - 4);
  const L = LEN * s, W = Math.min(wide * .56, L * .5);
  for (const c of r.cars) {
    const x = X(c.x); if (x < 0 || x - L > w) continue;
    g.fillStyle = c.v < 2 ? '#ff5148' : c.a < -.6 || c.v < 8 ? '#ffb43a' : '#5ce1e6'; g.beginPath(); g.roundRect(x - L, y - W / 2, L, W, W * .28); g.fill();
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x - L * .42, y - W * .36, L * .16, W * .72); g.fillRect(x - L * .86, y - W * .34, L * .1, W * .68);
  }
  const lx = stop - 4, ly = y - wide / 2 - 48; g.fillStyle = '#000'; g.strokeStyle = '#d0d0d0'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(lx - 11, ly, 22, 42, 6); g.fill(); g.stroke();
  for (const [k, on, col] of [[0, !r.green, '#ff5148'], [1, r.green, '#3ddc75']]) { g.fillStyle = on ? col : '#2c343a'; g.beginPath(); g.arc(lx, ly + 12 + k * 18, 7, 0, 7); g.fill(); }
  const q = r.cars.filter(c => c.x < 1 && c.v < 2 && c.x > -span); 
  if (q.length > 1) {
    const a = Math.max(6, X(q[q.length - 1].x) - L), b = X(q[0].x), ya = y - wide / 2 - 14;
    g.strokeStyle = g.fillStyle = '#ff8a82'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(Math.min(b, lx - 16), ya); g.lineTo(a + 8, ya); g.stroke(); g.beginPath(); g.moveTo(a, ya); g.lineTo(a + 11, ya - 6); g.lineTo(a + 11, ya + 6); g.fill();
    g.font = '15px Figtree, sans-serif'; g.textBaseline = 'bottom'; g.textAlign = 'right'; g.fillText('The jam grows backwards', Math.max(172, Math.min(b, lx - 16)), ya - 8);
  }
}
function draw() { paint(el('r0'), roads[0]); paint(el('r1'), roads[1]); }
function step(t) {
  if (!playing || !el('r0').offsetParent) { going = false; return; }
  let d = last ? Math.min(.1, (t - last) / 1000) * 1.5 : 0; last = t; for (; d > 0; d -= .05) for (const r of roads) tick(r, Math.min(d, .05));
  draw(); requestAnimationFrame(step);
}
function go() { el('tgo').textContent = playing ? 'Pause' : 'Play'; last = 0; if (playing && !going) { going = true; requestAnimationFrame(step); } }
el('tgo').onclick = () => { playing = !playing; go(); };
/* Density and wave speed */
const speed = k => { let i = 0; while (i < TRAFFIC.length - 2 && TRAFFIC[i + 1][0] < k) i++; const [a, b] = [TRAFFIC[i], TRAFFIC[i + 1]]; return a[1] + (b[1] - a[1]) * (k - a[0]) / (b[0] - a[0]); };
function graph() {
  const k = +el('dens').value, v = speed(k), [g, w, h] = size(el('dgraph')), L = 40, R = 14, T = 30, B = 48, W = w - L - R, H = h - T - B, X = q => L + (q - 20) / 120 * W, Y = q => T - q / 30 * H;
  g.font = '15px Figtree, sans-serif'; g.strokeStyle = '#3c4a52'; g.fillStyle = '#d0d0d0'; g.lineWidth = 1;
  for (const q of [0, -10, -20, -30]) { g.beginPath(); g.moveTo(L, Y(q)); g.lineTo(L + W, Y(q)); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(String(q).replace('-', '−'), L - 7, Y(q)); }
  g.textBaseline = 'top'; for (const q of [20, 60, 100, 140]) { g.textAlign = q === 140 ? 'right' : q === 20 ? 'left' : 'center'; g.fillText(q, X(q), T + H + 7); }
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('Density (vehicles per km)', L + W / 2, T + H + 27); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText('Wave speed (km/h)', 0, T - 8);
  g.strokeStyle = g.fillStyle = '#ffb43a'; g.lineWidth = 2.5; g.beginPath(); TRAFFIC.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](X(a), Y(b))); g.stroke(); for (const [a, b] of TRAFFIC) { g.beginPath(); g.arc(X(a), Y(b), 4, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.arc(X(k), Y(v), 8, 0, 7); g.fill(); g.stroke();
  el('dsay').innerHTML = `At <b>${k} vehicles per km</b>, the jam moves backwards at about <b>${Math.round(-v)} km/h</b>.`;
}
el('dens').oninput = graph;
addEventListener('resize', () => { if (el('r0').offsetParent) { draw(); graph(); } });
window.showTraffic = () => { reset(); draw(); graph(); playing = !still.matches; go(); };
}
