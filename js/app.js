/* How the site works. You do not need to change this file to add content: use data.js. */
{
const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* Saved on this device only */
const KEY = 'plh1';
let S = { lv: {}, run: {}, done: {}, basics: {}, teach: {}, checked: false };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* Cards */
const pic = p => p[0] === '@'
  ? `<svg class="pic" viewBox="0 0 540 262" fill="none" stroke="#5ce1e6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[p.slice(1)]}</svg>`
  : `<img class="pic" src="img/${p}.jpg" alt="" loading="lazy">`;
const stars = n => `<span class="stars" role="img" aria-label="${n} star${n > 1 ? 's' : ''}">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
const card = ([p, t, l, s, u], n) => `<a class="card" href="${u.replace(/&/g, '&amp;')}">${pic(p)}<span class="txt">${n ? stars(n) : ''}<strong>${t}</strong><p>${l}</p><span class="src">${s}</span></span></a>`;
all('[data-cards]').forEach(e => e.innerHTML = CARDS[e.dataset.cards].map(c => card(c)).join(''));
$('doors').innerHTML = DOORS.map(d => `<a href="${d[4]}">${d[0] ? `<video src="media/${d[0]}.mp4" poster="img/hero-${d[1]}.jpg" muted loop playsinline aria-label="${d[5]}"></video>` : `<canvas id="mini" role="img" aria-label="${d[5]}"></canvas>`}<strong>${d[2]}</strong><span>${d[3]}</span></a>`).join('');

/* Videos play only while they are on screen */
const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !calm.matches) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .1 });
all('video').forEach(v => { v.muted = true; eye.observe(v); });

/* One multiple-choice question. done(right) runs after the first answer. */
function ask(box, opts, why, done) {
  const long = opts.some(o => o.t.length > 26);
  box.innerHTML = `<div class="opts${long ? ' long' : opts.every(o => /^DOK/.test(o.t)) ? ' four' : ''}">${opts.map(o => `<button type="button">${o.t}</button>`).join('')}</div><div class="fb" role="status"></div>`;
  const bs = all('button', box), fb = box.querySelector('.fb');
  bs.forEach((b, i) => b.onclick = () => {
    bs.forEach((x, j) => { x.disabled = true; if (opts[j].ok) x.classList.add('ok'); });
    if (!opts[i].ok) b.classList.add('no');
    fb.className = 'fb' + (opts[i].ok ? '' : ' bad');
    fb.innerHTML = `<b>${opts[i].ok ? 'Correct.' : 'Not quite.'}</b> ${why}`;
    if (done) done(!!opts[i].ok);
  });
}

/* Learn: starting check, then adaptive practice */
const T = Object.keys(TOPICS);
let topic = T[0], check = null, cur;
const level = t => S.lv[t] ?? 0;
function topics() {
  $('again').hidden = !S.checked;
  $('topics').innerHTML = T.map(t => `<button type="button" data-t="${t}" aria-pressed="${!check && S.checked && t === topic}"><span>${TOPICS[t].name}</span><b>${S.lv[t] == null ? 'Not started' : LV[level(t)]}</b></button>`).join('');
  all('#topics button').forEach(b => b.onclick = () => { check = null; S.checked = true; topic = b.dataset.t; S.lv[topic] ??= 0; save(); practise(); $('stage').scrollIntoView({ block: 'nearest' }); });
}
function intro() {
  topics();
  $('stage').innerHTML = `<h2>Starting check</h2><p>Answer one question on each of the six topics. You will need a calculator. It is not a test, and nobody sees your score.</p><p>If you want to skip the check, choose a topic.</p><div class="row"><button class="btn" type="button" id="go">Start the check</button></div>`;
  $('go').onclick = startCheck;
}
function startCheck() { check = { i: 0, right: {} }; checkQ(); }
function checkQ() {
  topics();
  const t = T[check.i], q = makeQ(t, 1);
  $('stage').innerHTML = `<p class="meta"><span>Starting check</span><span>Question ${check.i + 1} of ${T.length}</span><span>${TOPICS[t].name}</span></p><p class="q">${q.q}</p><div id="ans"></div><div class="row" id="next"></div>`;
  ask($('ans'), q.o, q.sol + '.', ok => {
    check.right[t] = ok;
    $('next').innerHTML = `<button class="btn" type="button">${check.i < T.length - 1 ? 'Next question' : 'See my starting points'}</button>`;
    $('next').firstChild.onclick = () => { check.i++; check.i < T.length ? checkQ() : endCheck(); };
    $('next').firstChild.focus();
  });
}
function endCheck() {
  T.forEach(t => { S.lv[t] = check.right[t] ? 1 : 0; S.run[t] = 0; });
  topic = T.find(t => !check.right[t]) || T[0];
  const n = T.filter(t => check.right[t]).length; check = null; S.checked = true; save(); topics();
  $('stage').innerHTML = `<h2>Your starting points</h2><p>You answered ${n} of ${T.length} correctly. You start at Gold in those topics, and at Silver in the others.</p><p>Begin with <b>${TOPICS[topic].name}</b>, or choose another topic.</p><div class="row"><button class="btn" type="button" id="go">Practise ${TOPICS[topic].name}</button></div>`;
  $('go').onclick = practise; $('go').focus();
}
function practise() {
  topics();
  const lv = level(topic); cur = makeQ(topic, lv); let tries = 0;
  $('stage').innerHTML = `<div class="levels" role="img" aria-label="Your level is ${LV[lv]}">${LV.map((l, i) => `<span class="${i === lv ? 'on' : ''}">${l}</span>`).join('')}</div>
    <p class="meta"><span>${TOPICS[topic].name}</span><span>${S.done[topic] || 0} answered correctly</span></p><p class="q">${cur.q}</p>
    <div class="opts">${cur.o.map(o => `<button type="button">${o.t}</button>`).join('')}</div><div class="fb" id="fb" role="status"></div>
    <div class="row" id="next"><button class="btn line" type="button" id="hint">Show a hint</button></div>`;
  const bs = all('#stage .opts button'), fb = $('fb'); let helped = false;
  $('hint').onclick = () => { helped = true; fb.className = 'fb'; fb.innerHTML = `<b>Hint.</b> ${cur.hint}`; };
  const finish = msg => {
    bs.forEach((b, i) => { b.disabled = true; if (cur.o[i].ok) b.classList.add('ok'); });
    save(); topics(); fb.innerHTML = msg;
    $('next').innerHTML = `<button class="btn" type="button">Next question</button><a class="btn line" href="${TOPICS[topic].help[1].replace(/&/g, '&amp;')}">${TOPICS[topic].help[0]}</a>`;
    $('next').firstChild.onclick = practise; $('next').firstChild.focus();
  };
  bs.forEach((b, i) => b.onclick = () => {
    const o = cur.o[i];
    if (o.ok) {
      S.done[topic] = (S.done[topic] || 0) + 1;
      let m = `<b>Correct.</b> ${cur.sol}.`;
      if (!tries && !helped) S.run[topic] = (S.run[topic] || 0) + 1;
      if (S.run[topic] >= 2) { S.run[topic] = 0; if (lv < 2) { S.lv[topic] = lv + 1; m += ` <b>You move up to ${LV[lv + 1]}.</b>`; } else m += ' <b>Two in a row at Platinum. Try another topic too.</b>'; }
      fb.className = 'fb'; finish(m);
    } else if (!tries++) {
      S.run[topic] = 0; b.classList.add('no'); b.disabled = true; $('hint')?.remove(); save();
      fb.className = 'fb bad'; fb.innerHTML = `<b>Not yet.</b> ${o.why}<br>Hint: ${cur.hint} Try again.`;
    } else {
      b.classList.add('no'); let m = `<b>Not this time.</b> ${o.why}<br>${cur.sol}.`;
      if (lv > 0) { S.lv[topic] = lv - 1; m += ` The next question is at ${LV[lv - 1]}.`; }
      fb.className = 'fb bad'; finish(m);
    }
  });
}
$('again').onclick = startCheck;

/* Dialog */
const dlg = $('dlg');
function open(html) { $('dlgin').innerHTML = html + '<div class="row"><button class="btn line" type="button" id="close">Close</button></div>'; $('close').onclick = () => dlg.close(); if (!dlg.open) dlg.showModal(); }
$('summary').onclick = () => open(`<h2>My physics progress</h2><p>${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p><table><tr><th>Topic</th><th>Level now</th><th>Answered correctly</th></tr>${T.map(t => `<tr><td>${TOPICS[t].name}</td><td>${S.lv[t] == null ? 'Not started' : LV[level(t)]}</td><td>${S.done[t] || 0}</td></tr>`).join('')}</table><p>Lessons ticked in Basics: ${tickCount()} of ${BN}</p><p class="small">Show this screen to your teacher, or take a screenshot.</p>`);

/* Build */
const BI = BASICS.flatMap(g => g[2]), BN = BI.length, tickCount = () => BI.filter(b => S.basics[b[0]]).length;
function basics() {
  $('count').textContent = `${tickCount()} of ${BN} ticked`;
  $('basics').innerHTML = BASICS.map(g => `<div class="group"><h3>${g[0]}</h3><p>${g[1]}</p><div class="grid g4">${g[2].map(b => `<div class="card${S.basics[b[0]] ? ' done' : ''}">${pic(b[1])}<div class="txt"><strong>${b[2]}</strong><p>${b[3]}</p><span class="src">${b[4]}${S.basics[b[0]] ? ' <span class="tick">✓ Done</span>' : ''}</span><div class="acts"><a class="btn" href="${b[5].replace(/&/g, '&amp;')}" aria-label="Open lesson: ${b[2]}">Open lesson</a><button class="btn line" type="button" data-b="${b[0]}" aria-label="Quick check: ${b[2]}">Quick check</button></div></div></div>`).join('')}</div></div>`).join('');
  all('[data-b]').forEach(x => x.onclick = () => quick(x.dataset.b));
}
function quick(id) {
  const b = BI.find(x => x[0] === id), q = b[6];
  open(`<h2>${b[2]}</h2><p class="q">${q[0]}</p><div id="qa"></div><div class="row" id="qr"></div>`);
  ask($('qa'), mix([{ t: q[1], ok: true }, { t: q[2] }, { t: q[3] }]), q[4], ok => {
    if (ok) { S.basics[id] = 1; save(); basics(); }
    else { $('qr').innerHTML = '<button class="btn" type="button">Try again</button>'; $('qr').firstChild.onclick = () => quick(id); }
  });
}
dlg.addEventListener('close', () => $('dlgin').innerHTML = '');
let show = 0;
$('keys').innerHTML = LEVELS.map((l, i) => `<div>${stars(i + 1)}<strong>${l[0]}</strong><p>${l[1]}</p></div>`).join('');
function projects() {
  $('filters').innerHTML = ['All projects', ...LEVELS.map((l, i) => '★'.repeat(i + 1) + ' ' + l[0])].map((l, i) => `<button type="button" aria-pressed="${i === show}">${l}</button>`).join('');
  all('#filters button').forEach((b, i) => b.onclick = () => { show = i; projects(); all('#filters button')[i].focus(); });
  $('projects').innerHTML = PROJECTS.map(g => [g, g[2].filter(p => !show || p[5] === show)]).filter(x => x[1].length).map(([g, ps]) => `<div class="group"><h3>${g[0]}</h3><p>${g[1]}</p><div class="grid g4">${ps.map(p => card(p, p[5])).join('')}</div></div>`).join('');
}
basics(); projects();

/* Teach */
const STEPS = ['learn', 'try', 'teach', 'share'], tdone = c => STEPS.filter(s => (S.teach[c.id] || {})[s]).length;
function tcards() {
  $('tcourses').innerHTML = TCOURSES.map(c => card([c.pic, c.title, c.line, tdone(c) === 4 ? '✓ Ready for sign-off' : tdone(c) ? `${tdone(c)} of 4 steps done` : 'Four steps', '#course-' + c.id])).join('');
}
$('foldernote').textContent = SITE.teacherFolder ? 'Lesson files and answer keys open with your school Microsoft account.' : 'Lesson files and answer keys will open here with your school Microsoft account. The folder is not linked yet.';
if (SITE.teacherFolder) { const a = document.createElement('a'); a.className = 'btn'; a.href = SITE.teacherFolder; a.textContent = 'Open with Microsoft'; $('folder').append(a); }
function course(id) {
  const c = TCOURSES.find(x => x.id === id), s = S.teach[id] ||= {};
  const tick = (k, l) => `<label class="tickbox"><input type="checkbox" id="t-${k}"${s[k] ? ' checked' : ''}><span>${l}</span></label>`;
  $('course').innerHTML = `<a class="back" href="#teach">All teacher courses</a><h1>${c.title}</h1><p>${c.line}</p>
    <h2>Learn</h2><ul>${c.learn.map(x => `<li>${x}</li>`).join('')}</ul>${tick('learn', 'I have read this lesson.')}
    <h2>Try</h2><p>${id === 'dok' ? 'Choose the DOK level of each question.' : 'Choose the best answer.'}</p>${c.links ? `<div class="row">${c.links.map(l => `<a class="btn line" href="${l[1]}">${l[0]}</a>`).join('')}</div>` : ''}
    <div class="row" style="display:block">${c.try.map((q, i) => `<div class="item"><p>${i + 1}. ${q[0]}</p><div id="try${i}"></div></div>`).join('')}</div><p id="score" role="status"></p>
    <h2>Teach</h2><p>${c.teach}</p>${tick('teach', 'I have used this with my students.')}
    <h2>Share</h2><p>Bring this to the team meeting: ${c.share[0].toLowerCase() + c.share.slice(1)}</p>${tick('share', 'I have shared my evidence with the team.')}
    <h2>Certificate</h2><p id="cert" role="status"></p><div class="row"><a class="btn" href="${SITE.certificateForm}">Request my certificate</a></div><p>The form opens with your school Microsoft account.</p>`;
  let got = 0, right = 0;
  const cert = () => $('cert').innerHTML = tdone(c) === 4 ? '<b class="tick">All four steps are done.</b> Fill in the form and upload your evidence. The Physics Coordinator checks it and signs your certificate.' : 'Your ticks are saved on this device. Finish all four steps, then fill in the form and upload your evidence. The Physics Coordinator checks it before signing a certificate.';
  c.try.forEach((q, i) => ask($('try' + i), q[1].map((t, j) => ({ t, ok: j === q[2] })), q[3], ok => {
    got++; if (ok) right++;
    if (got === c.try.length) { s.try = 1; save(); $('score').innerHTML = `<b>You matched ${right} of ${got}.</b> ${right === got ? 'Well done.' : 'Read the notes under the ones you missed.'}`; cert(); }
  }));
  ['learn', 'teach', 'share'].forEach(k => $('t-' + k).onchange = e => { s[k] = e.target.checked ? 1 : 0; save(); cert(); });
  cert();
}

/* Research: OO Dra. One clock moves the stars and the dot on the curve.
   Lengths are in units of the distance between the stars (Lee et al. 2017). */
const RH = .3287, RC = .1896, MC = .19 / 2.22, ORBIT = 11000;
const cover = d => { if (d >= RH + RC) return 0; if (d <= RH - RC) return Math.PI * RC * RC; const a = Math.acos((d * d + RH * RH - RC * RC) / (2 * d * RH)), b = Math.acos((d * d + RC * RC - RH * RH) / (2 * d * RC)); return RH * RH * (a - Math.sin(2 * a) / 2) + RC * RC * (b - Math.sin(2 * b) / 2); };
function sky(p, tilt) {                       // p runs from 0 to 1 in one orbit; the deep dip is at 0.25
  const t = 2 * Math.PI * (p - .25), i = tilt * Math.PI / 180, x = Math.sin(t), y = Math.cos(t) * Math.cos(i), front = Math.cos(t) > 0, c = cover(Math.hypot(x, y));
  return { x, y, front, c };
}
function fit(cv) { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * k), h = Math.round(r.height * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, r.width, r.height); return [g, r.width, r.height]; }
function star(g, x, y, r, cols, glow) {
  let c = g.createRadialGradient(x, y, r * .9, x, y, r * 1.75); c.addColorStop(0, glow + ',.5)'); c.addColorStop(.45, glow + ',.16)'); c.addColorStop(1, glow + ',0)');
  g.fillStyle = c; g.beginPath(); g.arc(x, y, r * 1.75, 0, 7); g.fill();
  c = g.createRadialGradient(x, y, 0, x, y, r); cols.forEach((k, i) => c.addColorStop([0, .5, .82, 1][i], k)); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
function drawPair(g, cx, cy, a, s) {
  const hot = () => star(g, cx - s.x * a * MC, cy - s.y * a * MC, RH * a, ['#fff', '#f2f4ff', '#b4bdff', '#6f7dff'], 'rgba(105,120,255'),
    cool = () => star(g, cx + s.x * a * (1 - MC), cy + s.y * a * (1 - MC), RC * a, ['#fffbe0', '#fff2a0', '#ffe04a', '#e8b200'], 'rgba(255,225,90');
  s.front ? (hot(), cool()) : (cool(), hot());
}
/* TESS as a small 3D model. We look over its shoulder: z points away from us, to the stars. */
const EYE = 48 * Math.PI / 180;
function tess(g, cx, cy, u, yaw, glow) {
  const P = ([x, y, z]) => { const X = x * Math.cos(yaw) + z * Math.sin(yaw), Z = z * Math.cos(yaw) - x * Math.sin(yaw), d = Z * Math.cos(EYE) - y * Math.sin(EYE), k = 7 / (7 + d); return [cx + X * u * k, cy - (Z * Math.sin(EYE) + y * Math.cos(EYE)) * u * k, d]; };
  const faces = [], add = (pts, col, edge, both) => { const q = pts.map(P), area = q.reduce((t, a, n) => { const b = q[(n + 1) % q.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0); if (both || area < 0) faces.push({ q, col, edge, d: q.reduce((t, a) => t + a[2], 0) / q.length }); };
  const tint = (c, l) => `rgb(${c.map(v => Math.round(Math.min(255, v * l))).join()})`;
  const tube = (r0, z0, r1, z1, n, c, edge) => { for (let k = 0; k < n; k++) { const a = (k + .5) / n * 2 * Math.PI, A = q => 2 * Math.PI * q / n + Math.PI / n * 0, l = .55 + .5 * Math.max(0, Math.sin(a) * .75 - Math.cos(a) * .4 + .3), c0 = Math.cos(A(k)), s0 = Math.sin(A(k)), c1 = Math.cos(A(k + 1)), s1 = Math.sin(A(k + 1)); add([[r0 * c0, r0 * s0, z0], [r1 * c0, r1 * s0, z1], [r1 * c1, r1 * s1, z1], [r0 * c1, r0 * s1, z0]], tint(c, l), edge); } };
  const rim = P([0, 0, 1.05]), big = u * (.7 + 1.2 * glow), halo = g.createRadialGradient(rim[0], rim[1], 0, rim[0], rim[1], big);     // light falling on the cameras
  halo.addColorStop(0, `rgba(255,252,235,${.12 + .88 * glow})`); halo.addColorStop(.45, `rgba(235,232,215,${.04 + .42 * glow})`); halo.addColorStop(1, 'rgba(220,220,230,0)'); g.fillStyle = halo; g.beginPath(); g.arc(rim[0], rim[1], big, 0, 7); g.fill();
  for (const m of [-1, 1]) {
    add([[m * .4, 0, -.06], [m * .75, 0, -.06], [m * .75, 0, .06], [m * .4, 0, .06]], '#c9ced6', '#eee', true);
    for (let k = 0; k < 3; k++) for (const [z0, z1] of [[-.42, 0], [0, .42]]) { const x0 = m * (.75 + k * .5), x1 = m * (.75 + (k + 1) * .5); add([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], k % 2 ? '#1f57aa' : '#1b4c98', '#a9c8f5', true); }
  }
  tube(.44, -.55, .44, .2, 8, [236, 196, 96], '#fff0bd');
  tube(.4, .2, .62, 1.05, 20, [225, 230, 238], '');
  add(Array.from({ length: 8 }, (_, k) => [.44 * Math.cos(k * Math.PI / 4), .44 * Math.sin(k * Math.PI / 4), -.55]).reverse(), '#a9822f', '#fff0bd', true);
  faces.sort((a, b) => b.d - a.d).forEach(f => { g.beginPath(); f.q.forEach((q, n) => g[n ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); g.fillStyle = f.col; g.fill(); g.strokeStyle = f.edge || f.col; g.lineWidth = f.edge ? 1 : .8; g.lineJoin = 'round'; g.stroke(); });
  g.strokeStyle = `rgba(255,255,255,${.25 + .75 * glow})`; g.lineWidth = 2.5; g.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI, q = P([.62 * Math.cos(a), .62 * Math.sin(a), 1.05]); g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); } g.stroke();
}
/* Two beams reach TESS: white from the hotter star and yellow from the cooler one.
   A beam gets narrower and fainter as its star is covered (made stronger than in reality, so that it is easy to see). */
function light(g, cx, cy, a, s, tx, ty, u) {
  const hot = 1 - (s.front ? s.c / (Math.PI * RH * RH) : 0), cool = 1 - (s.front ? 0 : s.c / (Math.PI * RC * RC));
  const beam = (x, y, r, amount, end, rgb, top) => {
    if (amount < .02) return;
    const c = g.createLinearGradient(x, y, tx, ty); c.addColorStop(0, `rgba(${rgb},${top * amount})`); c.addColorStop(1, `rgba(${rgb},${top * 1.5 * amount})`); g.fillStyle = c;
    for (let k = 1; k <= 24; k++) { const q = k / 24 * (.3 + .7 * amount); g.beginPath(); g.moveTo(x - r * q, y); g.lineTo(x + r * q, y); g.lineTo(tx + end * q, ty); g.lineTo(tx - end * q, ty); g.closePath(); g.fill(); }   // layers give soft edges
  };
  g.save(); g.globalCompositeOperation = 'lighter';
  beam(cx - s.x * a * MC, cy - s.y * a * MC, RH * a * .92, Math.max(0, (hot - .4) / .6), .62 * u, '214,222,255', .034);
  beam(cx + s.x * a * (1 - MC), cy + s.y * a * (1 - MC), RC * a * .92, cool, .36 * u, '255,208,50', .017);
  g.restore();
}
/* The curve is always the real one (js/oodra.js). TILT only sets how the stars are drawn. */
const TILT = 86, LOW = .675, TOP = 1.03;
const mean = p => { const q = p * 400, k = Math.min(399, Math.floor(q)); return (OODRA.mean[k] + (OODRA.mean[k + 1] - OODRA.mean[k]) * (q - k)) / 10000; };
function drawCurve(g, x, y, w, h, p, words) {
  const Y = f => y + (TOP - f) / (TOP - LOW) * h, X = q => x + q * w;
  if (words) {
    g.font = '15px Figtree, sans-serif'; g.fillStyle = '#d0d0d0'; g.strokeStyle = '#3c4a52'; g.lineWidth = 1;
    for (const f of [.7, .8, .9, 1]) { g.beginPath(); g.moveTo(x, Y(f)); g.lineTo(x + w, Y(f)); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(f.toFixed(1), x - 8, Y(f)); }
    g.textBaseline = 'top'; for (const q of [0, .2, .4, .6, .8, 1]) { g.textAlign = q ? q === 1 ? 'right' : 'center' : 'left'; g.fillText(q ? q.toFixed(1) : '0', X(q), y + h + 7); }
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('Orbital phase (one orbit)', x + w / 2, y + h + 27);
    g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText('Brightness (relative flux)', x, y - 6);
    g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText('Primary eclipse', X(.3), Y(.725)); g.textAlign = 'center'; g.fillText('Secondary eclipse', X(.75), Y(.815));
    g.fillStyle = '#3f9fe0';
    for (let k = 0; k < OODRA.dots.length; k += 2) { g.globalAlpha = OODRA.dots[k] / 1329 <= p ? .9 : .28; g.fillRect(X(OODRA.dots[k] / 1329) - .8, Y(OODRA.dots[k + 1] / 2000) - .8, 1.6, 1.6); }
    g.globalAlpha = 1;
  }
  g.strokeStyle = '#ff5148'; g.lineWidth = words ? 3 : 2; g.lineJoin = 'round';
  const line = (a, b, soft) => { g.globalAlpha = soft; g.beginPath(); g.moveTo(X(a), Y(mean(a))); for (let k = Math.ceil(a * 400); k <= b * 400; k++) g.lineTo(X(k / 400), Y(mean(k / 400))); g.lineTo(X(b), Y(mean(b))); g.stroke(); g.globalAlpha = 1; };
  line(0, 1, words ? .35 : 1); if (words) line(0, p, 1);
  if (words) { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X(p), y); g.lineTo(X(p), y + h); g.stroke(); }
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.arc(X(p), Y(mean(p)), words ? 8 : 4.5, 0, 7); g.fill(); g.stroke();
}
let phase = .12, playing = !calm.matches, last = 0, run = false, said = '';
const PAD = { l: 42, r: 14, t: 30, b: 50 };
function paint() {
  const s = sky(phase, TILT);
  if (view === 'research') {
    let [g, w, h] = fit($('stars')); const a = Math.min(w * .36, h * .36), cx = w / 2, cy = h * .2, u = Math.min(w * .15, h * .155), ty = h * .82, glow = Math.max(0, Math.min(1, (mean(phase) - .68) / .33));
    const yaw = .14 * Math.sin(2 * Math.PI * phase); light(g, cx, cy, a, s, cx + .95 * u * Math.sin(yaw), ty - u * .8, u); drawPair(g, cx, cy, a, s); tess(g, cx, ty, u, yaw, glow);
    g.font = '700 16px Figtree, sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText('TESS', cx, ty + .9 * u);
    [g, w, h] = fit($('curve')); drawCurve(g, PAD.l, PAD.t, w - PAD.l - PAD.r, h - PAD.t - PAD.b, phase, true);
    const now = !s.c ? 'We see light from both stars.' : s.front ? 'Primary eclipse: the cooler star blocks light from the hotter star.' : 'Secondary eclipse: the cooler star goes behind the hotter star.';
    if (now !== said) $('skynow').textContent = said = now;
  } else if (view === 'home') {
    const [g, w, h] = fit($('mini')), a = Math.min(w * .46, h * .48), cx = w / 2, cy = h * .23, u = Math.min(w * .15, h * .15), ty = h * .78, yaw = .14 * Math.sin(2 * Math.PI * phase), glow = Math.max(0, Math.min(1, (mean(phase) - .68) / .33));
    light(g, cx, cy, a, s, cx + .95 * u * Math.sin(yaw), ty - u * .8, u); drawPair(g, cx, cy, a, s); tess(g, cx, ty, u, yaw, glow);
    g.font = '600 15px Figtree, sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('TESS', cx + 2.5 * u, ty);
  }
}
function tick(t) {
  if (view !== 'research' && view !== 'home') { run = false; return; }
  if (playing) { if (last) phase = (phase + Math.min(t - last, 100) / ORBIT) % 1; last = t; } else last = 0;
  paint();
  if (playing) requestAnimationFrame(tick); else run = false;
}
function wake() { if (!run) { run = true; last = 0; requestAnimationFrame(tick); } }
const playText = () => $('play').textContent = playing ? 'Pause' : 'Play'; playText();
$('play').onclick = () => { playing = !playing; playText(); wake(); };
{ const cv = $('curve'), move = e => { const r = cv.getBoundingClientRect(); phase = Math.min(.9999, Math.max(0, (e.clientX - r.left - PAD.l) / (r.width - PAD.l - PAD.r))); playing = false; playText(); wake(); };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); move(e); }; cv.onpointermove = e => { if (cv.hasPointerCapture(e.pointerId)) move(e); }; }
addEventListener('resize', wake);

/* Pages */
let view = '';
function route(first) {
  const h = location.hash.slice(1); if (h === 'main') return;
  const id = h.startsWith('course-') && TCOURSES.some(c => c.id === h.slice(7)) ? h.slice(7) : '';
  const was = view; view = id ? 'course' : document.querySelector(`[data-view="${CSS.escape(h)}"]`) && h !== 'course' ? h : 'home';
  all('[data-view]').forEach(s => s.hidden = s.dataset.view !== view);
  all('nav a').forEach(a => a.getAttribute('href') === '#' + (id ? 'teach' : ['vestra', 'damper', 'traffic'].includes(view) ? 'achievements' : view) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false');
  if (id) course(id);
  if (view === 'teach') tcards();
  if (view === 'vestra') showVestra();
  if (view === 'damper') showDamper();
  if (view === 'traffic') showTraffic();
  if (view === 'learn' && was !== 'learn' && !check) S.checked ? practise() : intro();
  if (view === 'home') { playing = !calm.matches; playText(); }
  if (view === 'research' || view === 'home') wake();
  if (first !== true) { scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
route(true);
}
