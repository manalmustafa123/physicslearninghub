/* Practice questions. Each one makes new numbers every time.
   A question gives: q (text), u (unit), r (right value), w ([wrong value, why] three times), hint, sol. */
const pick = a => a[Math.floor(Math.random() * a.length)];
const rng = (a, b, s = 1) => +(a + s * Math.floor(Math.random() * (Math.round((b - a) / s) + 1))).toFixed(4);
const sf = x => { const a = Math.abs(x); return a >= 100 ? x.toFixed(0) : a >= 10 ? x.toFixed(1) : a >= 1 ? x.toFixed(2) : String(+x.toPrecision(2)); };
const G = 9.8, sin = d => Math.sin(d * Math.PI / 180), cos = d => Math.cos(d * Math.PI / 180), rt = Math.sqrt;

const TOPICS = {
  motion: { name: 'Motion', help: ['Try the Virtual Ramp Lab', 'https://ramp.physicslearninghub.com'], q: [
    () => { const u = rng(2, 9), a = rng(1.5, 4, .5), t = rng(3, 8); return { q: `A cart moves at ${u} m/s. It speeds up at ${a} m/s² for ${t} s. How fast is it going at the end?`, u: 'm/s', r: u + a * t,
      w: [[a * t, `That is only the change in velocity. The cart was already moving at ${u} m/s.`], [(u + a) * t, 'You added before multiplying. Multiply the acceleration by the time first.'], [u + a, 'You used the acceleration for only one second.']], hint: 'Use vf = vi + at.', sol: `vf = ${u} + ${a} × ${t} = ${sf(u + a * t)} m/s` }; },
    () => { const h = rng(8, 60), t = rt(2 * h / G); return { q: `A ball is dropped from a height of ${h} m. How long does it take to reach the ground? Ignore air resistance.`, u: 's', r: t,
      w: [[2 * h / G, 'That is t². Take the square root.'], [rt(h / G), 'Check the ½ in Δy = vi t − ½gt².'], [h / G, 'Distance divided by g is not a time. Start from Δy = vi t − ½gt².']], hint: 'The ball starts from rest, so vi = 0 and Δy = −½gt².', sol: `−${h} = −½(9.8)t², so t = √(2 × ${h} ÷ 9.8) = ${sf(t)} s` }; },
    () => { const v = rng(6, 18), h = rng(10, 45), r = rt(v * v + 2 * G * h); return { q: `A ball is thrown straight up at ${v} m/s from the edge of a roof ${h} m high. How fast is it moving just before it hits the ground? Ignore air resistance.`, u: 'm/s', r,
      w: [[rt(2 * G * h), 'That is the speed of a ball that was dropped. This one had a starting velocity.'], [v + rt(2 * G * h), 'Speeds do not add like this. Use vf² = vi² − 2gΔy.'], [rt(Math.abs(2 * G * h - v * v)), `Check the signs. The ball ends ${h} m below its start, so Δy = −${h} m.`]], hint: `Use vf² = vi² − 2gΔy with Δy = −${h} m.`, sol: `vf² = ${v}² − 2(9.8)(−${h}), so the speed is ${sf(r)} m/s` }; }] },
  forces: { name: 'Forces', help: ['See forces on a ramp', 'https://ramp.physicslearninghub.com'], q: [
    () => { const m = rng(2, 8), f = rng(3, 9), F = f + m * rng(1.5, 4, .5), r = (F - f) / m; return { q: `You pull a ${m} kg box along a level floor with a horizontal force of ${F} N. Friction is ${f} N. What is the acceleration?`, u: 'm/s²', r,
      w: [[F / m, 'You left out friction. Find the net force first.'], [(F + f) / m, 'Friction acts against the motion, so subtract it.'], [(F - f) * m, 'You multiplied by the mass. Rearrange F = ma.']], hint: 'Find the net force, then use a = F ÷ m.', sol: `a = (${F} − ${f}) ÷ ${m} = ${sf(r)} m/s²` }; },
    () => { const d = pick([20, 25, 30, 35, 40]), m = rng(2, 9), r = G * sin(d); return { q: `A ${m} kg block slides down a frictionless ramp at ${d}° to the horizontal. What is its acceleration?`, u: 'm/s²', r,
      w: [[G * cos(d), 'The cosine gives the part of gravity that presses into the ramp.'], [G, 'That is free fall. The ramp holds up part of the weight.'], [m * G * sin(d), 'That is the force along the ramp in newtons. Divide by the mass.']], hint: 'Which part of the weight points along the ramp?', sol: `a = g sin θ = 9.8 × sin ${d}° = ${sf(r)} m/s²` }; },
    () => { const d = pick([30, 35, 40, 45]), k = pick([.1, .15, .2, .25]), r = G * (sin(d) - k * cos(d)); return { q: `A block slides down a ramp at ${d}°. The coefficient of kinetic friction is ${k}. What is its acceleration?`, u: 'm/s²', r,
      w: [[G * sin(d), 'That is the answer without friction.'], [G * (sin(d) + k * cos(d)), 'The block moves down, so friction acts up the ramp.'], [G * (sin(d) - k), 'The normal force on a ramp is mg cos θ, not mg.']], hint: 'Friction is μ × normal force, and the normal force is mg cos θ.', sol: `a = 9.8(sin ${d}° − ${k} cos ${d}°) = ${sf(r)} m/s²` }; }] },
  energy: { name: 'Energy', help: ['Explore energy in PhET', 'https://phet.colorado.edu/en/simulations/filter?subjects=physics&type=html'], q: [
    () => { const m = rng(2, 12), v = rng(3, 9), r = .5 * m * v * v; return { q: `What is the kinetic energy of a ${m} kg object moving at ${v} m/s?`, u: 'J', r,
      w: [[m * v * v, 'You left out the ½.'], [.5 * m * v, 'Square the speed.'], [m * v, 'That is momentum, not energy.']], hint: 'Use K = ½mv². Square the speed first.', sol: `K = ½ × ${m} × ${v}² = ${sf(r)} J` }; },
    () => { const h = rng(3, 30), r = rt(2 * G * h); return { q: `A roller coaster car starts from rest at a height of ${h} m. How fast is it moving at ground level? Ignore friction.`, u: 'm/s', r,
      w: [[2 * G * h, 'That is v². Take the square root.'], [rt(G * h), 'Check the ½ in ½mv².'], [G * h, 'That is the energy per kilogram, not the speed.']], hint: 'All the potential energy becomes kinetic energy: mgh = ½mv².', sol: `v = √(2 × 9.8 × ${h}) = ${sf(r)} m/s. The mass cancels` }; },
    () => { const m = rng(2, 6), h = rng(4, 12), W = Math.round(m * G * h * pick([.2, .3, .4])), r = rt(2 * (G * h - W / m)); return { q: `A ${m} kg block slides from rest down a rough slope, from a height of ${h} m. Friction removes ${W} J. What is its speed at the bottom?`, u: 'm/s', r,
      w: [[rt(2 * G * h), 'That is the speed without friction.'], [rt(2 * (G * h + W / m)), 'Friction removes energy, so subtract it.'], [rt(G * h - W / m), 'Check the ½ in ½mv².']], hint: 'Kinetic energy at the bottom = mgh − energy removed by friction.', sol: `½ × ${m}v² = ${m} × 9.8 × ${h} − ${W}, so v = ${sf(r)} m/s` }; }] },
  momentum: { name: 'Momentum', help: ['Watch collisions in oPhysics', 'https://ophysics.com/index.html'], q: [
    () => { const F = rng(20, 60, 5), t = pick([.2, .4, .5]), m = pick([2, 3, 4]), r = F * t / m; return { q: `A net force of ${F} N pushes a ${m} kg cart for ${t} s. By how much does its velocity change?`, u: 'm/s', r,
      w: [[F * t, 'That is the impulse in N·s. Divide by the mass.'], [F / m, 'That is the acceleration. The push lasts for a set time.'], [F * t * m, 'You multiplied by the mass. Use Δv = FΔt ÷ m.']], hint: 'Impulse equals change in momentum: FΔt = mΔv.', sol: `Δv = ${F} × ${t} ÷ ${m} = ${sf(r)} m/s` }; },
    () => { const a = rng(2, 6), b = a + rng(1, 4), v = rng(3, 9), r = a * v / (a + b); return { q: `A ${a} kg cart moving at ${v} m/s hits a ${b} kg cart at rest. They stick together. What is their speed after the collision?`, u: 'm/s', r,
      w: [[a * v / b, 'Both carts move, so use their total mass.'], [v / 2, 'The speed halves only when the masses are equal.'], [rt(a / (a + b)) * v, 'You used kinetic energy. It is not conserved when objects stick together.']], hint: 'The total momentum is the same before and after.', sol: `${a} × ${v} = (${a} + ${b})v, so v = ${sf(r)} m/s` }; },
    () => { const m = pick([.15, .2, .25, .4]), v1 = rng(12, 24), v2 = v1 - rng(3, 8), t = pick([.01, .02, .05]), r = m * (v1 + v2) / t; return { q: `A ${m} kg ball hits a wall at ${v1} m/s and bounces straight back at ${v2} m/s. The contact lasts ${t} s. What is the size of the average force on the ball?`, u: 'N', r,
      w: [[m * (v1 - v2) / t, 'Velocity has a direction. The ball reverses, so the change is the sum of the two speeds.'], [m * v1 / t, 'That is the force to stop the ball. It also bounces back.'], [m * (v1 + v2), 'That is the impulse. Divide by the contact time.']], hint: `Choose one direction as positive. The velocity goes from +${v1} to −${v2} m/s.`, sol: `F = ${m} × (${v1} + ${v2}) ÷ ${t} = ${sf(r)} N` }; }] },
  circuits: { name: 'Circuits', help: ['Watch the Ohm’s law lesson', 'https://youtu.be/HsLLq6Rm5tU'], q: [
    () => { const V = pick([6, 9, 12]), R = pick([15, 20, 24, 30, 40]), r = V / R; return { q: `A ${V} V battery is connected to a ${R} Ω resistor. What is the current?`, u: 'A', r,
      w: [[V * R, 'You multiplied. Ohm’s law for current is I = V ÷ R.'], [R / V, 'You divided the wrong way round.'], [V / (2 * R), 'You halved the voltage. All of it is across the one resistor.']], hint: 'Use I = V ÷ R.', sol: `I = ${V} ÷ ${R} = ${sf(r)} A` }; },
    () => { const V = pick([5, 9, 12]), d = pick([1.8, 2, 2.2]), R = pick([220, 330, 470]), r = 1000 * (V - d) / R; return { q: `An LED drops ${d} V. It is in series with a ${R} Ω resistor on a ${V} V supply. What is the current?`, u: 'mA', r,
      w: [[1000 * V / R, `You used the full ${V} V. The LED takes ${d} V first.`], [1000 * d / R, 'You used the voltage across the LED, not across the resistor.'], [1000 * (V + d) / R, 'The LED uses some of the supply voltage, so subtract.']], hint: 'How much voltage is left for the resistor?', sol: `I = (${V} − ${d}) ÷ ${R} = ${sf(r)} mA` }; },
    () => { const V = pick([9, 12, 18, 24]), a = pick([2, 4, 5, 8]), b = pick([6, 12, 20]), c = pick([10, 15, 30]), p = b * c / (b + c), r = V / (a + p); return { q: `A ${a} Ω resistor is in series with a pair of parallel resistors, ${b} Ω and ${c} Ω. The battery is ${V} V. What current does it supply?`, u: 'A', r,
      w: [[V / (a + b + c), 'You added all three. Two of them are in parallel.'], [V / p, `You left out the ${a} Ω resistor.`], [V * (1 / a + 1 / b + 1 / c), `The ${a} Ω resistor is in series, not in parallel.`]], hint: 'Combine the parallel pair first. Then add the series resistor.', sol: `Parallel pair: ${sf(p)} Ω. Total: ${sf(a + p)} Ω. I = ${V} ÷ ${sf(a + p)} = ${sf(r)} A` }; }] },
  waves: { name: 'Waves', help: ['See waves move in oPhysics', 'https://ophysics.com/index.html'], q: [
    () => { const f = rng(4, 25), l = pick([.2, .3, .4, .6, .8, 1.5]), r = f * l; return { q: `A wave has a frequency of ${f} Hz and a wavelength of ${l} m. How fast does it travel?`, u: 'm/s', r,
      w: [[f / l, 'You divided. Multiply the frequency by the wavelength.'], [l / f, 'You divided the wavelength by the frequency. Use v = fλ.'], [f + l, 'Frequency and wavelength multiply. They do not add.']], hint: 'Use v = fλ.', sol: `v = ${f} × ${l} = ${sf(r)} m/s` }; },
    () => { const L = pick([.5, .6, .65, .8, 1.2]), v = rng(80, 240, 20), r = v / (2 * L); return { q: `A string ${L} m long is fixed at both ends. Waves travel along it at ${v} m/s. What is its lowest resonant frequency?`, u: 'Hz', r,
      w: [[v / L, 'You used one full wavelength on the string. The lowest frequency fits half a wavelength.'], [v / (4 * L), 'That is for a pipe closed at one end.'], [v * L, 'Frequency is speed divided by wavelength.']], hint: 'In the lowest mode, the string is half a wavelength long.', sol: `λ = 2 × ${L} m, so f = ${v} ÷ ${sf(2 * L)} = ${sf(r)} Hz` }; },
    () => { const L = pick([.3, .4, .5, .75, .85]), v = 340, r = 3 * v / (4 * L); return { q: `A pipe ${L} m long is closed at one end. The speed of sound is 340 m/s. What is the next resonant frequency above the lowest one?`, u: 'Hz', r,
      w: [[2 * v / (4 * L), 'A pipe closed at one end has only odd harmonics.'], [v / (4 * L), 'That is the lowest frequency. The question asks for the next one.'], [3 * v / (2 * L), 'You used the formula for an open pipe.']], hint: 'A pipe closed at one end resonates at 1, 3, 5 … times v ÷ 4L.', sol: `f = 3 × 340 ÷ (4 × ${L}) = ${sf(r)} Hz` }; }] }
};
const LV = ['Silver', 'Gold', 'Platinum'];

function makeQ(topic, level) {
  for (let n = 0; n < 300; n++) {
    const x = TOPICS[topic].q[level](), vals = [x.r, ...x.w.map(w => w[0])];
    let ok = vals.every(v => v > 0 && isFinite(v));
    for (let i = 0; i < 4 && ok; i++) for (let j = i + 1; j < 4; j++) if (Math.abs(vals[i] - vals[j]) / Math.max(vals[i], vals[j]) < .04) ok = false;
    if (!ok) continue;
    const o = [{ t: sf(x.r) + ' ' + x.u, ok: true }].concat(x.w.map(w => ({ t: sf(w[0]) + ' ' + x.u, why: w[1] })));
    return { topic, level, q: x.q, o: mix(o), hint: x.hint, sol: x.sol };
  }
}
function mix(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
if (typeof module !== 'undefined') module.exports = { TOPICS, makeQ };
