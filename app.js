const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const month = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + m - 1; };
const NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (m) => `${NAMES[m % 12]} ${Math.floor(m / 12)}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

const today = new Date();
const nowMonth = today.getFullYear() * 12 + today.getMonth();
const endOf = (r) => Math.max(month(r.start), r.end ? month(r.end) : nowMonth);
const months = (r) => endOf(r) - month(r.start) + 1;
const dates = (r) => `${label(month(r.start))} to ${r.end ? label(month(r.end)) : "present"}`;

// Header, contact and theme
$("name").textContent = PROFILE.name;
$("headline").textContent = PROFILE.headline;
$("now").textContent = PROFILE.now;
$("mail-top").href = `mailto:${PROFILE.email}`;
const links = () => [
  el("a", { className: "btn main", href: `mailto:${PROFILE.email}`, textContent: PROFILE.email }),
  ...(PROFILE.resume ? [el("a", { className: "btn", href: PROFILE.resume, textContent: "Resume" })] : []),
  el("a", { className: "btn", href: PROFILE.linkedin, textContent: "LinkedIn" }),
  el("a", { className: "btn", href: PROFILE.github, textContent: "GitHub" }),
];
$("contact").append(...links());
$("contact-end").append(...links());

const root = document.documentElement;
const isDark = () => (root.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) === "dark";
const SUN = '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/>';
const MOON = '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>';
const paintTheme = () => {
  $("theme").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isDark() ? SUN : MOON}</svg>`;
};
$("theme").onclick = () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* storage unavailable */ }
  paintTheme();
};
paintTheme();

const navLinks = [...document.querySelectorAll(".bar nav a")];
const markNav = () => {
  let current = null;
  navLinks.forEach((a) => { if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a; });
  navLinks.forEach((a) => (a === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
};
addEventListener("scroll", markNav, { passive: true });
markNav();

// Tooltip
const tip = $("tip");
const addTip = (node, text) => {
  node.addEventListener("pointermove", (e) => {
    tip.textContent = text;
    tip.hidden = false;
    tip.style.left = `${Math.max(8, Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8))}px`;
    tip.style.top = `${Math.max(8, e.clientY - tip.offsetHeight - 12)}px`;
  });
  node.addEventListener("pointerleave", () => { tip.hidden = true; });
};

// Garden: one flower per role. Height = months in the role, shape and color = type of work.
const BLOOM = { data: "#c9b3f5", admin: "#f7b87c", events: "#9edbc3", outreach: "#f3a0b9" };
const ring = (n, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i})">${shape}</g>`).join("");
const HEADS = {
  data: (c) => `<g fill="${c}">${ring(10, '<ellipse cy="-11" rx="3.300" ry="7.500"/>')}</g><circle r="5" fill="#ffe3a8"/>`,
  admin: (c) => `<path fill="${c}" d="M-12-10Q-7-6-5-3Q-3-11 0-15Q3-11 5-3Q7-6 12-10Q15 11 0 12Q-15 11-12-10z"/><path d="M-5-3Q-5 4-2 8M5-3Q5 4 2 8" fill="none" stroke="#3a1b3c" stroke-opacity=".35" stroke-width="1.500"/>`,
  events: (c) => `<g fill="${c}">${ring(5, '<circle cy="-8.500" r="7"/>')}</g><circle r="4.500" fill="#fff4dc"/>`,
  outreach: (c) => `<g fill="${c}">${ring(6, '<path d="M0 0Q-8-9 0-18Q8-9 0 0z"/>')}</g><circle r="3.500" fill="#fff4dc"/>`,
};

function drawGarden(box) {
  const W = box.clientWidth, H = box.clientHeight;
  if (!W || !H) return;
  const roles = [...ROLES].sort((a, b) => month(a.start) - month(b.start));
  const ground = H - 42, pad = 38, size = Math.max(0.85, Math.min(1.25, W / 440));
  const tallest = Math.max(...roles.map(months));
  const step = (W - pad * 2) / (roles.length - 1);
  const flowers = roles.map((r, i) => {
    const x = pad + step * i;
    const h = 34 + (months(r) / tallest) * (ground - 34 - 34);
    const lean = ((i * 37) % 11 - 5) * 1.6;
    const tx = Math.max(24, Math.min(W - 24, x + lean)), ty = ground - h;
    const ly = ground - h * 0.42, dir = i % 2 ? 1 : -1, lx = x + lean * 0.3;
    const leaf = h > 90 ? `<path transform="translate(${lx} ${ly + 14}) scale(${dir} 1)" d="M0 0q5-15 17-17q-1 13-17 17z" fill="#5f9c86"/>` : "";
    return [h, `<g class="fl" data-i="${ROLES.indexOf(r)}"><path class="stem" pathLength="1" d="M${x} ${ground}Q${x} ${ground - h * 0.5} ${tx} ${ty}" fill="none" stroke="#5f9c86" stroke-width="2.200"/>${leaf}<g transform="translate(${tx} ${ty}) scale(${size})"><g class="head">${HEADS[r.cat](BLOOM[r.cat])}</g><circle class="hit" r="18"/></g></g>`];
  }).sort((a, b) => b[0] - a[0]).map((f) => f[1]).join(""); // tall flowers at the back
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Garden with one flower for each of ${ROLES.length} roles. Taller flowers are longer roles.">${flowers}<path d="M14 ${ground}H${W - 14}" stroke="#8a6690" stroke-width="1.500"/><text x="16" y="${ground + 24}">Started ${label(month(roles[0].start))}</text><text x="${W - 16}" y="${ground + 24}" text-anchor="end">Started ${label(month(roles.at(-1).start))}</text></svg>`;
  box.querySelectorAll(".fl").forEach((g) => {
    const r = ROLES[g.dataset.i];
    addTip(g, `${r.role}, ${r.org}. ${plural(months(r), "month")}${r.end ? "" : " so far"}.`);
    g.addEventListener("click", () => openOrg(r.org));
  });
}
$("legend").append(
  "Every flower is a role I have held. The longer the role, the taller it grew.",
  el("ul", {}, ...Object.entries(CATEGORIES).map(([k, text]) =>
    el("li", { innerHTML: `<svg viewBox="-20 -20 40 40" aria-hidden="true">${HEADS[k](BLOOM[k])}</svg>${text}` }))));
if (PROFILE.photo) {
  // With a photo, the portrait takes the panel and the garden moves below it, full width.
  const strip = el("figure", { className: "panel strip" }, ...$("panel").childNodes);
  $("panel").classList.add("portrait");
  $("panel").innerHTML = `<svg class="backdrop" viewBox="-20 -20 40 40" aria-hidden="true">${ring(10, '<ellipse cy="-11" rx="3.300" ry="7.500"/>')}</svg>`;
  $("panel").append(el("img", { className: "photo", src: PROFILE.photo, alt: `Portrait of ${PROFILE.name}` }));
  document.querySelector(".hero").append(el("div", { className: "wrap" }, strip));
}
let gardenWidth = 0;
new ResizeObserver(() => {
  if ($("garden").clientWidth === gardenWidth) return;
  gardenWidth = $("garden").clientWidth;
  drawGarden($("garden"));
}).observe($("garden"));

$("facts").append(...FACTS.map((f) =>
  el("div", {}, el("dt", { textContent: f.label }), el("dd", { textContent: f.value }))));

// Filter buttons
function filters(box, options, onPick) {
  const buttons = options.map(({ key, text, count, cat }) => {
    const b = el("button", { type: "button" });
    if (cat) { b.dataset.cat = cat; b.append(el("i", { className: "key" })); }
    b.append(text, el("span", { textContent: count }));
    b.setAttribute("aria-pressed", String(key === null));
    b.onclick = () => {
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      onPick(key);
    };
    return b;
  });
  box.append(...buttons);
}

// Projects
const dots = (list, cls) => list.map(([x, y, r = 4]) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`).join("");
const grain = (x, y, a) => `<ellipse class="f" cx="${x}" cy="${y}" rx="4" ry="8.500" transform="rotate(${a} ${x} ${y})"/>`;
const person = (x, cls) => `<circle class="${cls}" cx="${x}" cy="80" r="8"/><path class="${cls}" d="M${x - 11} 114v-10a11 11 0 0 1 22 0v10z"/>`;
const ART = {
  paddy: `<path class="l" d="M92 134C94 92 104 56 144 40M126 134C126 104 120 84 104 70M92 134C88 112 76 98 60 94"/>${[[112, 66, 20], [120, 53, 35], [131, 44, 50], [144, 38, 70], [122, 70, 80], [133, 60, 95], [146, 51, 110], [158, 43, 105]].map((g) => grain(...g)).join("")}<path class="p" d="M126 134c2-26 14-42 40-48-4 26-16 40-40 48z"/>`,
  heart: `<path class="p" d="M110 124C70 98 58 78 62 58c4-20 34-24 48-2 14-22 44-18 48 2 4 20-8 40-48 66z"/><path class="l" d="M26 82h48l10-18 14 38 14-54 12 46 8-12h62"/>`,
  basket: `<path class="p" d="M58 72h104l-12 54H70z"/><path class="l" d="M50 72h120M78 72l20-34M142 72l-20-34M88 86l4 28M110 86v28M132 86l-4 28"/>${dots([[186, 44, 9]], "f")}<path class="l thin dash" d="M150 58l26-10"/>`,
  coupon: `<g transform="rotate(-8 110 80)"><path class="p" d="M48 48h124v20a12 12 0 0 0 0 24v20H48V92a12 12 0 0 0 0-24z"/><path class="l dash" d="M136 56v50"/><path class="l" d="M74 98l36-36"/><circle class="l" cx="78" cy="66" r="7"/><circle class="l" cx="106" cy="94" r="7"/></g>`,
  clusters: `<ellipse class="p" cx="70" cy="98" rx="36" ry="26"/><ellipse class="p" cx="150" cy="56" rx="40" ry="28"/>${dots([[52, 96], [64, 86], [70, 106], [82, 94], [90, 104], [60, 110], [74, 92]], "f")}<g class="l thin">${[[128, 56], [140, 44], [150, 62], [162, 48], [172, 60], [146, 74], [160, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500"/>`).join("")}</g><path class="l dash" d="M86 34l56 92"/>`,
  shock: `<path class="l thin dash" d="M96 24v112"/><path class="l thin dash" d="M96 58l28-6 28-2 40-14"/><path class="l" d="M24 78l14-8 12 6 16-12 14 2 16-8 8 46 12 8 14-12 14 4 14-14 14-2 20-14"/>${dots([[96, 58, 5]], "f")}`,
  forecast: `<path class="p" d="M122 74L196 32v72z"/><path class="l" d="M24 104l14-10 12 6 14-20 14 8 14-22 14 14 16-6"/><path class="l dash" d="M122 74l74-8"/>${dots([[122, 74, 5]], "f")}`,
  queue: `${person(40, "p")}${person(72, "p")}${person(104, "f")}<rect class="p" x="136" y="60" width="62" height="44" rx="8"/><path class="f" d="M154 60l5-9h16l5 9z"/><circle class="w" cx="167" cy="82" r="14"/><circle class="l" cx="167" cy="82" r="14"/><path class="l" d="M167 104v26M167 112l-14 18M167 112l14 18"/>`,
};
const TOPIC_COLOR = ["events", "outreach", "data", "admin"];
const topics = [...new Set(PROJECTS.map((p) => p.topic))];
function drawProjects(topic) {
  $("project-list").replaceChildren(...PROJECTS.filter((p) => !topic || p.topic === topic).map((p) => {
    const card = el("article", { className: "project" },
      p.image ? el("img", { className: `shot${p.image === "studio.webp" ? " photo-fill" : ""}`, src: p.image, alt: p.alt || p.title }) :
      el("div", { className: "art", innerHTML: `<svg viewBox="0 0 220 160" aria-hidden="true">${ART[p.art] || ART.clusters}</svg>` }),
      el("p", { className: "topic", textContent: p.team ? `${p.topic}, group project` : p.topic }),
      el("h3", { innerHTML: p.title.replace(/\S+-\d+/, "<span class=\"nb\">$&</span>") }),
      el("p", { className: "sum", textContent: p.summary }),
      ...(p.result ? [el("p", { className: "res", textContent: p.result })] : []),
      el("p", { className: "meta", textContent: `${p.methods.join(", ")}. Built with ${p.tools.join(" and ")}.` }));
    card.id = p.id;
    if (p.image) card.classList.add("wide");
    if (p.links.length) card.append(el("div", { className: "go" }, ...p.links.map((l, i) =>
      el("a", { className: i ? "btn" : "btn main", href: l.url, target: "_blank", rel: "noopener", textContent: l.text }))));
    card.dataset.cat = TOPIC_COLOR[topics.indexOf(p.topic) % 4];
    return card;
  }));
}
filters($("project-filters"), [
  { key: null, text: "All projects", count: PROJECTS.length },
  ...topics.map((t, i) => ({ key: t, text: t, cat: TOPIC_COLOR[i % 4], count: PROJECTS.filter((p) => p.topic === t).length })),
], drawProjects);
drawProjects(null);

// Direct links such as #paddy open that project, once its picture has a size
const goToHash = () => {
  if (!PROJECTS.some((p) => `#${p.id}` === location.hash)) return;
  if (!$(location.hash.slice(1))) $("project-filters").firstChild.click();
  document.querySelectorAll(".project.here").forEach((n) => n.classList.remove("here"));
  const card = $(location.hash.slice(1));
  card.classList.add("here");
  card.scrollIntoView();
};
addEventListener("load", goToHash);
addEventListener("hashchange", goToHash);

if (PHOTOS.length) {
  $("photos").hidden = false;
  $("photo-list").append(...PHOTOS.map((p) => el("figure", {},
    el("img", { src: p.file, alt: p.caption, loading: "lazy" }), el("figcaption", { textContent: p.caption }))));
}

// Timeline, one row per organization
const first = Math.min(...EDUCATION.map((e) => month(e.start)), ...ROLES.map((r) => month(r.start)));
const span = Math.max(nowMonth, ...ROLES.map(endOf)) + 2 - first;
const pct = (m) => ((m - first) / span) * 100;
const orgs = [...new Set(ROLES.map((r) => r.org))].map((org) => {
  const roles = ROLES.filter((r) => r.org === org).sort((a, b) => endOf(b) - endOf(a) || month(b.start) - month(a.start));
  return { org, roles, latest: Math.max(...roles.map(endOf)), start: Math.max(...roles.map((r) => month(r.start))) };
}).sort((a, b) => b.latest - a.latest || b.start - a.start);
$("role-summary").textContent =
  `${ROLES.length} roles at ${orgs.length} organizations since ${label(Math.min(...ROLES.map((r) => month(r.start))))}, ` +
  `${ROLES.filter((r) => !r.end).length} of them ongoing.`;

function lanes(roles, cat) {
  const rows = [];
  [...roles].sort((a, b) => month(a.start) - month(b.start)).forEach((r) => {
    let row = rows.find((l) => endOf(l.at(-1)) < month(r.start));
    if (!row) rows.push(row = []);
    row.push(r);
  });
  return rows.map((row) => el("span", { className: "lane" }, ...row.map((r) => {
    const bar = el("i", { className: cat && r.cat !== cat ? "off" : "" });
    bar.dataset.cat = r.cat;
    bar.style.left = `${pct(month(r.start))}%`;
    bar.style.width = `calc(${pct(endOf(r) + 1) - pct(month(r.start))}% - 2px)`;
    addTip(bar, `${r.role}. ${dates(r)}.`);
    return bar;
  })));
}
const open = new Set();
function drawTimeline(cat) {
  const box = $("timeline");
  const ticks = [];
  for (let m = first; m < first + span; m++) if (m % 6 === 0) ticks.push(m);
  box.style.setProperty("--today", `${pct(nowMonth + today.getDate() / 31)}%`);
  box.style.setProperty("--grid", ticks.map((m) =>
    `linear-gradient(90deg,transparent ${pct(m)}%,var(--line) ${pct(m)}%,var(--line) calc(${pct(m)}% + 1px),transparent calc(${pct(m)}% + 1px))`).join(","));
  const axis = el("div", {}, ...ticks.filter((m) => pct(m) < 90).map((m) => {
    const t = el("span", { textContent: label(m) });
    t.style.left = `${pct(m)}%`;
    return t;
  }));
  const study = EDUCATION.map((e) => {
    const bar = el("i");
    bar.style.left = `${pct(month(e.start))}%`; bar.style.right = "0";
    addTip(bar, e.note);
    return el("div", { className: "org study" },
      el("span", { className: "nm" }, el("strong", { textContent: e.title }), el("small", { textContent: e.note })),
      el("span", { className: "track" }, el("span", { className: "lane" }, bar)));
  });
  const row = (o) => {
    const id = `org-${orgs.indexOf(o)}`;
    const detail = el("div", { className: "detail", id, hidden: !open.has(o.org) }, ...o.roles.map((r) => {
      const key = el("i", { className: "key" }); key.dataset.cat = r.cat;
      const d = el("div", {}, el("h4", {}, key, r.role), el("p", { textContent: `${dates(r)}. ${CATEGORIES[r.cat]}.` }));
      if (r.points.length) d.append(el("ul", {}, ...r.points.map((p) => el("li", { textContent: p }))));
      return d;
    }));
    const btn = el("button", { type: "button" },
      el("span", { className: "nm" }, el("strong", { textContent: o.org }),
        el("small", { textContent: o.roles.length > 1 ? `${o.roles.length} roles, ${o.roles[0].end ? "latest" : "now"}: ${o.roles[0].role}` : o.roles[0].role })),
      el("span", { className: "track" }, ...lanes(o.roles, cat)));
    btn.setAttribute("aria-expanded", String(open.has(o.org)));
    btn.setAttribute("aria-controls", id);
    btn.onclick = () => {
      detail.hidden = !detail.hidden;
      detail.hidden ? open.delete(o.org) : open.add(o.org);
      btn.setAttribute("aria-expanded", String(!detail.hidden));
    };
    const n = el("div", { className: "org" }, btn, detail);
    n.dataset.org = o.org;
    return n;
  };
  const shown = orgs.filter((o) => !cat || o.roles.some((r) => r.cat === cat));
  const group = (title, list) => (list.length ? [el("h3", { className: "group", textContent: title }), ...list.map(row)] : []);
  box.replaceChildren(el("div", { className: "axis" }, axis),
    ...(cat ? [] : [el("h3", { className: "group", textContent: "Study" }), ...study]),
    ...group("Companies and institutions", shown.filter((o) => COMPANIES.includes(o.org))),
    ...group("Campus organizations", shown.filter((o) => !COMPANIES.includes(o.org))));
}
filters($("role-filters"), [
  { key: null, text: "All roles", count: ROLES.length },
  ...Object.entries(CATEGORIES).map(([key, text]) => ({ key, text, cat: key, count: ROLES.filter((r) => r.cat === key).length })),
], drawTimeline);
drawTimeline(null);

// Clicking a flower opens that organization in the timeline
function openOrg(org) {
  open.add(org);
  $("role-filters").firstChild.click();
  const row = [...document.querySelectorAll(".org")].find((n) => n.dataset.org === org);
  row.scrollIntoView({ block: "center" });
  row.querySelector("button").focus({ preventScroll: true });
}

// Awards, tools and background
$("award-list").append(...AWARDS.map((a) =>
  el("li", {}, el("b", { textContent: a.place }), el("span", { textContent: a.title }))));
$("tools").append(...[...new Set(PROJECTS.flatMap((p) => p.tools))].map((t) =>
  el("div", {}, el("dt", { textContent: t }),
    el("dd", { textContent: PROJECTS.filter((p) => p.tools.includes(t)).map((p) => p.title).join(", ") }))));
const list = (items) => el("ul", {}, ...items.map((t) => el("li", { textContent: t })));
$("background").append(
  ...EDUCATION.flatMap((e) => [el("h3", { textContent: e.title }), el("p", { textContent: e.note })]),
  el("h3", { textContent: "Certifications" }), list(CERTIFICATIONS),
  el("h3", { textContent: "Languages" }), list(LANGUAGES));
