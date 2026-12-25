// Two small demos on simulated numbers: a multi-server queue and an intervention effect.
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const linePath = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
const frame = (box) => ({ W: box.clientWidth, H: box.clientHeight, l: 34, r: 8, t: 22, b: 26 });

// Queue: exponential arrivals and sessions, first come first served, doors open for 10 hours
const OPEN = 600;
function simulateDay(perHour, service, booths, rand) {
  const free = Array(booths).fill(0), exp = (mean) => -Math.log(1 - rand()) * mean;
  const events = [];
  let t = exp(60 / perHour), wait = 0, n = 0;
  while (t < OPEN) {
    const b = free.indexOf(Math.min(...free)), start = Math.max(t, free[b]);
    free[b] = start + exp(service);
    wait += start - t; n++;
    events.push([t, 1], [start, -1]);
    t += exp(60 / perHour);
  }
  events.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  return { events, wait, n };
}
let queueSeed = 7;
function drawQueue() {
  const arr = +$("q-arr").value, ser = +$("q-ser").value, c = +$("q-c").value;
  $("q-arr-o").textContent = arr; $("q-ser-o").textContent = ser; $("q-c-o").textContent = c;
  const day = simulateDay(arr, ser, c, rng(queueSeed));
  let wait = 0, n = 0;
  for (let i = 0; i < 300; i++) { const d = simulateDay(arr, ser, c, rng(1000 + i)); wait += d.wait; n += d.n; }
  const avg = wait / n, load = (arr * ser) / 60 / c;

  const steps = [[0, 0]];
  let q = 0, peak = 0;
  day.events.forEach(([t, d]) => { if (t > OPEN) return; steps.push([t, q]); q += d; steps.push([t, q]); peak = Math.max(peak, q); });
  steps.push([OPEN, q]);
  const { W, H, l, r, t, b } = frame($("q-chart")), top = Math.max(4, peak);
  const X = (m) => l + (m / OPEN) * (W - l - r), Y = (v) => H - b - (v / top) * (H - t - b);
  const d = linePath(steps.map(([m, v]) => [X(m), Y(v)]));
  $("q-chart").innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="People waiting during one simulated day, at most ${peak}">
    <text x="0" y="11">People waiting on one simulated day</text>
    <path d="M${l} ${Y(0)}H${W - r}M${l} ${Y(top)}H${W - r}" stroke="var(--line)"/>
    <text x="${l - 8}" y="${Y(0) + 4}" text-anchor="end">0</text><text x="${l - 8}" y="${Y(top) + 4}" text-anchor="end">${top}</text>
    <path d="${d}L${X(OPEN)} ${Y(0)}L${X(0)} ${Y(0)}z" fill="var(--data)" opacity=".2"/><path d="${d}" fill="none" stroke="var(--data)" stroke-width="2"/>
    <text x="${l}" y="${H - 6}">Opening</text><text x="${X(300)}" y="${H - 6}" text-anchor="middle">5 hours in</text><text x="${W - r}" y="${H - 6}" text-anchor="end">Closing</text></svg>`;
  const mins = avg < 1 ? "less than a minute" : `${Math.round(avg)} minute${Math.round(avg) === 1 ? "" : "s"}`;
  $("q-result").replaceChildren("Average wait: ", el("strong", { textContent: mins }), " across 300 simulated days. ",
    load >= 1 ? `Customers arrive faster than ${plural(c, "booth")} can serve them, so the line keeps growing.`
      : `Demand fills ${Math.round(load * 100)}% of booth time.`);
}

// Shock: price = usual path x (1 - drop x carry^months since the shock)
const N = 60, HIT = 24;
let shareSeed = 21;
function drawShock() {
  const drop = +$("s-drop").value / 100, keep = +$("s-keep").value / 100;
  $("s-drop-o").textContent = `${$("s-drop").value}%`; $("s-keep-o").textContent = `${$("s-keep").value}%`;
  const rand = rng(shareSeed), usual = [];
  let noise = 0;
  for (let i = 0; i < N; i++) {
    noise = 0.75 * noise + (rand() + rand() + rand() - 1.5) * 0.045;
    usual.push(100 * Math.exp(0.003 * i + noise));
  }
  const effect = (k) => (k < 0 ? 0 : drop * keep ** k);
  const seen = usual.map((v, i) => v * (1 - effect(i - HIT)));
  const lo = Math.min(...seen, ...usual) * 0.96, hi = Math.max(...usual) * 1.02;
  const { W, H, l, r, t, b } = frame($("s-chart"));
  const X = (i) => l + (i / (N - 1)) * (W - l - r), Y = (v) => H - b - ((v - lo) / (hi - lo)) * (H - t - b - 18);
  const pts = (a, from = 0) => a.slice(from).map((v, i) => [X(i + from), Y(v)]);
  const gap = linePath([...pts(usual, HIT - 1), ...pts(seen, HIT - 1).reverse()]);
  $("s-chart").innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Simulated share price with a ${Math.round(drop * 100)}% drop in month ${HIT + 1}, compared with the path without the shock">
    <path d="M${l} ${H - b}H${W - r}" stroke="var(--line)"/>
    <path d="M${X(HIT)} ${t + 4}V${H - b}" stroke="var(--soft)" stroke-width="1.500" stroke-dasharray="2 5"/>
    <text x="${X(HIT)}" y="${H - 6}" text-anchor="middle">Shock</text><text x="${l}" y="${H - 6}">Month 1</text><text x="${W - r}" y="${H - 6}" text-anchor="end">Month ${N}</text>
    <path d="${gap}z" fill="var(--outreach)" opacity=".16"/>
    <path d="${linePath(pts(usual, HIT - 1))}" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="${linePath(pts(seen))}" fill="none" stroke="var(--outreach)" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M0 7h20" stroke="var(--outreach)" stroke-width="2.500"/><text x="26" y="11">Share price</text>
    <path d="M112 7h20" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 5"/><text x="138" y="11">Without the shock</text></svg>`;
  const left = effect(12) * 100;
  $("s-result").replaceChildren("A year later the price is ",
    el("strong", { textContent: left < 0.5 ? "back on its usual path" : `${left < 10 ? left.toFixed(1) : Math.round(left)}% lower` }),
    left < 0.5 ? ". " : " than it would have been. ",
    keep === 1 ? "The effect never fades: a permanent level shift."
      : keep === 0 ? "The drop lasts a single month."
      : `Each month keeps ${Math.round(keep * 100)}% of the previous month's effect.`);
}
["q-arr", "q-ser", "q-c"].forEach((id) => { $(id).oninput = drawQueue; });
["s-drop", "s-keep"].forEach((id) => { $(id).oninput = drawShock; });
$("q-new").onclick = () => { queueSeed++; drawQueue(); };
$("s-new").onclick = () => { shareSeed++; drawShock(); };
let labWidth = 0;
new ResizeObserver(() => {
  if ($("q-chart").clientWidth === labWidth) return;
  labWidth = $("q-chart").clientWidth;
  drawQueue(); drawShock();
}).observe($("q-chart"));
