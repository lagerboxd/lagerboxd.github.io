(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app"), sheet = $("#sheet"), BARS = window.BARS, AREAS = window.AREAS;
BARS.forEach(b => { if (b.photos) b.photo = b.photos[0]; });
const byId = Object.fromEntries(BARS.map(b => [b.id, b]));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const web = u => /^https?:\/\//.test(u || "") ? esc(u) : "";

/* ---------- saved data (this browser only) ---------- */
const KEY = "lagerboxd";
const blank = () => ({ name: "You", entries: [], ratings: {}, been: [], liked: [], saved: [], favs: [] });
let S = blank();
try {
  const raw = JSON.parse(localStorage.getItem(KEY));
  if (raw && typeof raw === "object") S = { ...S, ...raw };
} catch { /* unreadable storage: start fresh */ }
for (const k of ["been", "liked", "saved", "favs"]) S[k] = S[k].filter(id => byId[id]);
S.entries = S.entries.filter(e => byId[e.bar]);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast("Couldn't save. This browser is blocking storage."); return false; } };
const has = (k, id) => S[k].includes(id);
const add = (k, id) => { if (!has(k, id)) S[k].push(id); };
const drop = (k, id) => { S[k] = S[k].filter(x => x !== id); };

/* ---------- icons ---------- */
const I = {
  star: "M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z",
  heart: "M12 21S2.5 15.2 2.5 8.6A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 9.500 2.600C21.500 15.200 12 21 12 21z",
  pint: "M5.500 3h13l-1.700 18H7.200z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.200 10.700L8 15.800l-1-1.700 4-2.400V6h2.200z",
  grid: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  search: "M10 2a8 8 0 1 0 4.900 14.300l5.400 5.400 1.400-1.400-5.400-5.400A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z",
  plus: "M10.500 4h3v6.500H20v3h-6.500V20h-3v-6.500H4v-3h6.500z",
  diary: "M5 2h14v20H5zM8 6v2h8V6zm0 5v2h8v-2z",
  person: "M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2.500 22c0-5 4-8 9.500-8s9.500 3 9.500 8z",
  back: "M15.500 3.500L7 12l8.500 8.500 1.800-1.800L10.600 12l6.700-6.700z"
};
const icon = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const halfStar = `<svg viewBox="0 0 12 24" style="width:6.500px" fill="currentColor" aria-hidden="true"><path d="${I.star}"/></svg>`;
const stars = (n, dim) => n ? `<span class="stars${dim ? " dim" : ""}" role="img" aria-label="${n} out of 5 stars">${icon("star").repeat(Math.floor(n))}${n % 1 ? halfStar : ""}</span>` : "";

/* ---------- posters ---------- */
const INK = [["#c8452f","#f6e3b8","#2a1512"],["#e8b23a","#2b2118","#fff4d6"],["#1f6f5c","#f3d9a0","#0c2a24"],["#26407a","#f2b8a0","#0f1a36"],["#7b2d43","#f4c9b5","#2c0e18"],["#d9d2bd","#23303a","#b5442c"],["#e07a3f","#1f2a3d","#ffe6c2"],["#3d3a5c","#f0c75e","#191730"]];
const MOTIF = {
  pint: (a, b) => `<path d="M58 62h84l-12 128H70z" fill="${a}"/><path d="M52 62a16 16 0 0 1 18-22 20 20 0 0 1 34-8 22 22 0 0 1 34 10 14 14 0 0 1 10 20z" fill="${b}"/>`,
  coupe: (a, b) => `<path d="M34 56h132c0 38-28 62-66 62S34 94 34 56z" fill="${a}"/><path d="M96 116h8v66h28v8H68v-8h28z" fill="${a}"/><circle cx="142" cy="50" r="17" fill="${b}"/>`,
  wine: (a, b) => `<path d="M62 34h76c10 52-8 84-38 84S52 86 62 34z" fill="${a}"/><path d="M58 68h84c-2 30-18 46-42 46S60 98 58 68z" fill="${b}"/><path d="M96 116h8v66h30v8H66v-8h30z" fill="${a}"/>`,
  tiki: (a, b) => `<path d="M60 40h80l-6 150H66z" fill="${a}"/><path d="M70 70h24l-4 20H74zM106 70h24l-4 20h-16zM76 128h48v32H76z" fill="${b}"/><path d="M96 90h8v26h-8z" fill="${b}"/><path d="M120 40l26-32 8 6-22 26z" fill="${b}"/>`,
  mic: (a, b) => `<rect x="72" y="24" width="56" height="92" rx="28" fill="${a}"/><path d="M72 52h56v8H72zM72 72h56v8H72z" fill="${b}"/><path d="M54 84h10c0 26 14 40 36 40s36-14 36-40h10c0 30-16 46-41 49v41h31v10H64v-10h31v-41c-25-3-41-19-41-49z" fill="${a}"/>`,
  record: (a, b) => `<circle cx="100" cy="106" r="80" fill="${a}"/><circle cx="100" cy="106" r="60" fill="none" stroke="${b}" stroke-width="1.500"/><circle cx="100" cy="106" r="47" fill="none" stroke="${b}" stroke-width="1.500"/><circle cx="100" cy="106" r="27" fill="${b}"/><circle cx="100" cy="106" r="5" fill="${a}"/>`,
  disco: (a, b) => `<path d="M98 0h4v36h-4z" fill="${a}"/><circle cx="100" cy="108" r="74" fill="${a}"/><g fill="none" stroke="${b}" stroke-width="4"><ellipse cx="100" cy="108" rx="26" ry="74"/><ellipse cx="100" cy="108" rx="54" ry="74"/><path d="M26 108h148M36 72h128M36 144h128M100 34v148"/></g>`,
  arcade: (a, b) => `<path d="M40 90h28V62h24V34h16v28h24v28h28v56h-24v28h-24v-28H88v28H64v-28H40z" fill="${a}"/><path d="M70 94h20v22H70zM110 94h20v22h-20z" fill="${b}"/>`,
  eight: (a, b) => `<circle cx="100" cy="106" r="78" fill="${b}"/><circle cx="100" cy="90" r="36" fill="${a}"/><circle cx="100" cy="79" r="8" fill="none" stroke="${b}" stroke-width="6"/><circle cx="100" cy="99" r="11" fill="none" stroke="${b}" stroke-width="6"/>`,
  whiskey: (a, b) => `<path d="M46 60h108l-10 126H56z" fill="${a}"/><path d="M52 122h96l-4 54H57z" fill="${b}"/><path d="M78 92l34-8 10 34-34 8z" fill="${b}" opacity=".550"/>`
};
const FACE = { mic: ["Bungee", .74], disco: ["Bungee", .74], arcade: ["Bungee", .74], eight: ["Bungee", .74], coupe: ["Limelight", .64], wine: ["Limelight", .64], record: ["Limelight", .64] };
function drawn(b) {
  let h = 0; for (const c of b.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const [bg, fg, alt] = INK[h % INK.length], [face, adv] = FACE[b.motif] || ["Alfa Slab One", .68];
  const lines = [];
  for (const w of b.name.split(" ")) {
    const last = lines.length - 1;
    if (last >= 0 && (lines[last] + " " + w).length <= 10) lines[last] += " " + w; else lines.push(w);
  }
  const size = Math.min(34, 176 / (Math.max(...lines.map(l => l.length)) * adv), 84 / lines.length);
  const text = lines.map((l, i) => `<tspan x="12" y="${288 - (lines.length - 1 - i) * size * 1.02}">${esc(l)}</tspan>`).join("");
  return `<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${bg}" d="M0 0h200v300H0z"/>${MOTIF[b.motif](fg, alt)}<text fill="${fg}" font-family="'${face}',serif" font-size="${size.toFixed(1)}">${text}</text></svg>`;
}
// Ask image hosts that can resize for a poster-sized copy.
const small = u => u.replace(/format=\d+w/, "format=500w").replace(/([?&])w=1200&/, "$1w=640&").replace("&h=600", "&h=960").replace("w_1200,h_800", "w_500,h_750");
const art = b => b.photo ? `<img src="${esc(small(b.photo.src))}" alt="" loading="lazy" data-fallback="${b.id}"><span class="shade"></span><span class="cap">${esc(b.name)}</span>` : drawn(b);
const poster = (b, link = true) => link ? `<a class="poster" href="#/bar/${b.id}" aria-label="${esc(b.name)}">${art(b)}</a>` : `<span class="poster">${art(b)}</span>`;
// If a photo can't load, fall back to the drawn poster.
document.addEventListener("error", e => {
  const t = e.target;
  if (t.tagName !== "IMG") return;
  if (t.dataset.fallback) t.parentElement.innerHTML = drawn(byId[t.dataset.fallback]);
  else if (t.closest(".shots")) t.closest("figure").remove();
  else if (t.closest(".drop")) t.remove();
}, true);

/* ---------- shared pieces ---------- */
const mine = id => S.entries.filter(e => e.bar === id).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
const quotes = id => window.REVIEWS.filter(r => byId[r.bar] && (!id || r.bar === id));
const scores = id => [...quotes(id).filter(r => !r.sample && r.rating).map(r => r.rating), ...(S.ratings[id] ? [S.ratings[id]] : [])];
const head = (t, right = "") => `<div class="head"><h2>${t}</h2>${right}</div>`;
const histogram = (list, unit) => {
  const n = Array(10).fill(0); list.forEach(r => n[Math.round(r * 2) - 1]++);
  const max = Math.max(1, ...n), avg = list.length ? (list.reduce((a, b) => a + b, 0) / list.length).toFixed(1) : "–";
  return `<div class="histo"><div class="bars" role="img" aria-label="${n.map((c, i) => c ? `${(i + 1) / 2} stars: ${c}` : "").filter(Boolean).join(", ") || "No ratings yet"}">${n.map(c => `<i style="height:${c / max * 100}%"></i>`).join("")}</div><div class="avg">${avg}<small>${list.length ? plural(list.length, unit) : "No ratings yet"}</small></div></div>`;
};
const day = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
function review(r, withBar) {
  const b = byId[r.bar], own = r.id != null, who = own ? S.name : r.author;
  return `<article class="rev${withBar ? " with" : ""}">${withBar ? poster(b) : `<span class="ava" aria-hidden="true">${esc([...(who || "?")][0].toUpperCase())}</span>`}<div>
    ${withBar ? `<h3><a href="#/bar/${b.id}">${esc(b.name)}</a></h3>` : ""}
    <div class="by"><span>${own ? "Logged" : "Review"} by <b>${esc(who)}</b></span>${stars(r.rating)}${r.like ? icon("heart", "heart") : ""}${r.sample ? `<span class="badge">Sample</span>` : ""}${r.estimated ? `<span class="badge">Rating estimated from comment</span>` : ""}</div>
    ${r.text ? `<p class="text">${esc(r.text)}</p>` : ""}
    <div class="more">${own ? `<span>${day(r.date)}</span><button data-act="edit" data-id="${r.id}">Edit</button>` : web(r.url) ? `<a href="${web(r.url)}" target="_blank" rel="noopener">Read it on ${esc(r.source || "the original site")}</a>` : ""}</div></div></article>`;
}
const credit = p => p.own ? `Photo from <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>` : `${esc(p.cap)}. Photo by <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>, ${esc(p.lic)}`;

/* ---------- map ---------- */
const MAP = window.MAP;
const STAR = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 4.6 : 11, a = Math.PI * (i / 5 - .5); return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(" ");
function cityMap(b) {
  if (!MAP || !b.lat || !b.lon) return "";
  const x = MAP.pad + (b.lon - MAP.lon) * MAP.kx, y = MAP.pad + (MAP.lat - b.lat) * MAP.ky;
  // Keep the name inside the frame, and above the star when the star is near the bottom.
  const half = b.name.length * 6.6 + 8, tx = Math.min(Math.max(x, half), MAP.w - half), ty = y > MAP.h - 50 ? y - 25 : y + 38;
  return `<svg class="map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="Map of Cambridge with a star at ${esc(b.name)}">
    <clipPath id="city"><path d="${MAP.land}"/></clipPath><path class="land" d="${MAP.land}"/>
    <g clip-path="url(#city)"><path class="street" d="${MAP.streets}"/><path class="main" d="${MAP.main}"/><path class="water" d="${MAP.water}"/></g>
    <polygon class="star" points="${STAR}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.6)"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}">${esc(b.name)}</text></svg>`;
}

/* ---------- lists ---------- */
const LISTS = [
  ["music", "Somewhere with a stage", "Folk basements, jazz rooms and loud back rooms."],
  ["pub", "Proper pubs", "Pints, regulars, no reservations."],
  ["cocktails", "Someone's stirring", "When the drink is the point."],
  ["late", "Still open", "Places listed as serving until 1 or 2 AM."],
  ["dive", "Dives and dive-adjacent", "Low light, low stakes."],
  ["beer", "Straight from the tank", "Taprooms, beer gardens and long draft lists."],
  ["wine", "By the glass", "Wine bars, and restaurants that act like them."],
  ["club", "Dance floors", "For after the bar."],
  ["patio", "Sit outside", "Patios, roofs and gardens for the good months."],
  ["games", "Something to do with your hands", "Pool, pinball and arcade cabinets."]
];
const tagged = t => BARS.filter(b => b.tags.includes(t));

/* ---------- pages ---------- */
const homeTop = cur => `<header class="top"><img src="icon.svg" alt=""><span class="word">Lagerboxd</span></header><nav class="seg" aria-label="Browse">${[["", "Bars"], ["reviews", "Reviews"], ["lists", "Lists"]].map(([h, t]) => `<a href="#/${h}"${h === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
const row = bars => `<div class="row">${bars.map(b => poster(b)).join("")}</div>`;
const pages = {
  home() {
    const photo = BARS.filter(b => b.photo), start = photo.filter((b, i) => i % 3 === 0).slice(0, 12);
    return homeTop("") + head("Start here") + row(start)
      + LISTS.slice(0, 3).map(([t, n]) => head(n, `<a href="#/list/${t}">See all</a>`) + row(tagged(t).filter(b => !start.includes(b)).sort((a, b) => !!b.photo - !!a.photo).slice(0, 12))).join("")
      + head("By neighborhood") + `<div class="chips">${Object.keys(AREAS).map(a => `<a class="chip" href="#/search/${encodeURIComponent(a)}">${a}</a>`).join("")}</div>`
      + head("Every bar", `<span>${BARS.length}</span>`) + `<div class="grid">${[...BARS].sort(az).map(b => poster(b)).join("")}</div>`
      + `<p class="fine">Bar locations and most hours come from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. Hours change, so check with the bar before you go.</p>`;
  },
  reviews() {
    const all = [...S.entries.filter(e => e.text).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id), ...quotes()];
    return homeTop("reviews") + (all.map(r => review(r, true)).join("") || empty("No reviews yet", "Log a bar and write a line about it.", "Log a bar"));
  },
  lists: () => homeTop("lists") + LISTS.map(([t, n, d]) => `<a class="list" href="#/list/${t}"><span class="stack">${tagged(t).slice(0, 4).map(b => poster(b, false)).join("")}</span><span><h3>${n}</h3>${plural(tagged(t).length, "bar")}</span></a>`).join(""),
  list(t) {
    const l = LISTS.find(x => x[0] === t); if (!l) return pages.missing();
    return `<h1 class="page-title">${l[1]}</h1><p class="pad">${l[2]}</p><p class="count">${plural(tagged(t).length, "bar")}</p><div class="grid">${tagged(t).map(b => poster(b)).join("")}</div>`;
  },
  search(area) {
    if (area && AREAS[area]) F.area = area;
    return `<h1 class="page-title">Search</h1><div class="find"><input class="field" id="q" type="search" placeholder="Name, street or type of bar" aria-label="Search bars" value="${esc(F.q)}" autocomplete="off"></div>
      <div class="chips scroll" id="areas"></div><div id="hits"></div>`;
  },
  bar(id) {
    const b = byId[id]; if (!b) return pages.missing();
    const p = b.photo || AREAS[b.area], where = encodeURIComponent(`${b.name} ${b.address || ""} Cambridge MA`), near = encodeURIComponent(`"${b.name}" Cambridge`);
    const got = [...mine(id), ...quotes(id)], act = (k, on, off, ic) => `<button data-act="toggle" data-k="${k}" data-id="${id}" aria-pressed="${has(k, id)}">${icon(ic)}${has(k, id) ? on : off}</button>`;
    const link = (u, t, s) => `<li><a href="${u}" target="_blank" rel="noopener">${t}<span>${s}</span></a></li>`;
    return `<div class="drop"><button class="back" data-act="back" aria-label="Back">${icon("back")}</button><img src="${esc(p.src)}" alt="${esc(p.cap)}"></div>
      <div class="intro"><div><h1>${esc(b.name)}</h1><p>${esc(b.kind)}<br>${esc(b.area)}${b.area === "East Cambridge" || b.area === "Alewife" ? "" : " Square"}</p></div>${b.photo ? `<span class="poster">${drawn(b)}</span>` : poster(b, false)}</div>
      <p class="blurb">${esc(b.blurb)}</p>${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}
      <div class="panel"><div class="acts">${act("been", "Been", "Been", "pint")}${act("liked", "Liked", "Like", "heart")}${act("saved", "On barlist", "Barlist", "clock")}</div>
        <div class="ratebox"><p>${S.ratings[id] ? "Your rating" : "Rate"}</p>${rater(S.ratings[id] || 0, `data-bar="${id}"`)}<button class="clear" data-act="unrate" data-id="${id}"${S.ratings[id] ? "" : " hidden"}>Clear</button></div>
        <button class="btn" data-act="log" data-id="${id}">Review or log</button></div>
      ${b.photos?.length > 1 ? head("Photos", `<span>${b.photos.length}</span>`) + `<div class="shots" tabindex="0" role="group" aria-label="Photos of ${esc(b.name)}">${b.photos.map((x, i) => `<figure><img src="${esc(x.src)}" alt="${esc(b.name)}, photo ${i + 1}" loading="lazy"${x.pos ? ` style="object-position:${esc(x.pos)}"` : ""}><figcaption>${x.own ? `From <a href="${esc(x.page)}" target="_blank" rel="noopener">${esc(new URL(x.page).hostname.replace(/^www\./, ""))}</a>` : credit(x)}</figcaption></figure>`).join("")}</div>` : ""}
      ${head("Ratings")}${histogram(scores(id), "rating")}
      ${head("Where to find it")}${cityMap(b)}<ul class="panel links" style="margin-top:0">
        ${b.address ? `<li><div>Address<span>${esc(b.address)}</span></div></li>` : ""}${b.hours ? `<li><div>Hours<span>${esc(b.hours)}</span></div></li>` : ""}
        ${web(b.site) ? link(web(b.site), "Website", esc(new URL(b.site).hostname.replace(/^www\./, ""))) : ""}
        ${web(b.menu) ? link(web(b.menu), "Menu", esc(new URL(b.menu).hostname.replace(/^www\./, ""))) : ""}
        ${link(`https://www.google.com/maps/search/?api=1&query=${where}`, "Google Maps", "Directions and reviews")}
        ${link(`https://www.reddit.com/search/?q=${near}`, "Reddit", "What people say")}</ul>
      ${head("Good for")}<div class="chips">${b.tags.map(t => LISTS.find(l => l[0] === t)).filter(Boolean).map(l => `<a class="chip" href="#/list/${l[0]}">${l[1]}</a>`).join("")}<a class="chip" href="#/search/${encodeURIComponent(b.area)}">More in ${esc(b.area)}</a></div>
      ${head("Reviews", got.length ? `<span>${got.length}</span>` : "")}${got.map(r => review(r)).join("") || empty("No reviews yet", `Been to ${esc(b.name)}? Say something about it.`)}
      <p class="fine">${credit(p)}. Map from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>.</p>`;
  },
  diary() {
    const es = [...S.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id); let last = "", out = "";
    for (const e of es) {
      const m = new Date(e.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });
      if (m !== last) out += `<h2 class="month">${last = m}</h2>`;
      out += `<button class="day" data-act="edit" data-id="${e.id}"><span class="n">${+e.date.slice(8)}</span>${poster(byId[e.bar], false)}<span><h3>${esc(byId[e.bar].name)}</h3><span class="by">${stars(e.rating)}${e.like ? icon("heart", "heart") : ""}${e.text ? "<span>Reviewed</span>" : ""}</span></span></button>`;
    }
    return `<h1 class="page-title">Diary</h1>` + (out || empty("Nothing logged yet", "Every bar you log shows up here by date.", "Log a bar"));
  },
  profile() {
    const st = (n, t, h) => `<a href="#/${h}"><b>${n}</b>${t}</a>`, recent = [...S.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 4);
    return `<header class="me"><span class="ava" aria-hidden="true">${esc([...S.name][0].toUpperCase())}</span><div><h1>${esc(S.name)}</h1><button data-act="rename">Change name</button></div></header>
      <div class="stats">${st(S.been.length, "Bars", "been")}${st(S.entries.length, "Diary", "diary")}${st(S.saved.length, "Barlist", "barlist")}${st(S.liked.length, "Likes", "likes")}</div>
      ${head("Favorite bars")}<div class="four">${[0, 1, 2, 3].map(i => S.favs[i] ? `<div>${poster(byId[S.favs[i]])}<button class="clear" data-act="unfav" data-id="${S.favs[i]}" aria-label="Remove ${esc(byId[S.favs[i]].name)} from favorites">Remove</button></div>` : `<button class="slot" data-act="fav" aria-label="Add a favorite bar">+</button>`).join("")}</div>
      ${recent.length ? head("Recent activity", `<a href="#/diary">Diary</a>`) + `<div class="four">${recent.map(e => `<div>${poster(byId[e.bar])}<div class="under">${stars(e.rating, true)}</div></div>`).join("")}</div>` : ""}
      ${head("Your ratings")}${histogram(Object.values(S.ratings), "rating")}
      <p class="fine">Your diary, ratings and lists are saved in this browser only. Clearing your browser data erases them.</p>`;
  },
  been: () => shelf("Bars you've been to", S.been, "Mark a bar as Been and it lands here."),
  barlist: () => shelf("Barlist", S.saved, "Save the bars you want to try next."),
  likes: () => shelf("Likes", S.liked, "Tap the heart on a bar you like."),
  missing: () => empty("That page doesn't exist", "The bar may have been removed from the list.", "", `<a class="btn" href="#/">See all bars</a>`)
};
const empty = (t, d, log, extra = "") => `<div class="empty"><b>${t}</b>${d}${log ? `<br><button class="btn" data-act="new">${log}</button>` : ""}${extra ? `<br>${extra}` : ""}</div>`;
const shelf = (t, ids, hint) => `<h1 class="page-title">${t}</h1>` + (ids.length ? `<div class="grid">${[...ids].reverse().map(id => `<div>${poster(byId[id])}<div class="under">${stars(S.ratings[id], true)}</div></div>`).join("")}</div>` : empty("Nothing here yet", hint, "", `<a class="btn" href="#/search">Find a bar</a>`));
const az = (a, b) => a.name.replace(/^The /, "").localeCompare(b.name.replace(/^The /, ""));

/* ---------- search ---------- */
const F = { q: "", area: "" };
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");
const match = q => { const words = norm(q).split(/\s+/).filter(Boolean); return BARS.filter(b => { const h = norm([b.name, b.kind, b.area, b.address, ...b.tags].join(" ")); return words.every(w => h.includes(w)); }).sort(az); };
function hits() {
  $("#areas").innerHTML = ["", ...Object.keys(AREAS)].map(a => `<button class="chip" data-act="area" data-id="${a}" aria-pressed="${F.area === a}">${a || "All"}</button>`).join("");
  const r = match(F.q).filter(b => !F.area || b.area === F.area);
  $("#hits").innerHTML = r.length ? `<p class="count" role="status">${plural(r.length, "bar")}</p><div class="grid">${r.map(b => poster(b)).join("")}</div>` : empty("No bars match", "Try a shorter name or a different neighborhood.");
}

/* ---------- star input ---------- */
const rater = (v, attrs = "") => `<div class="rate" role="slider" tabindex="0" aria-label="Rating" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${v}" aria-valuetext="${v ? v + " stars" : "Not rated"}" ${attrs}>${icon("star").repeat(5)}<span class="on" style="width:${v * 20}%">${icon("star").repeat(5)}</span></div>`;
function paint(el, v) { el.setAttribute("aria-valuenow", v); el.setAttribute("aria-valuetext", v ? v + " stars" : "Not rated"); $(".on", el).style.width = v * 20 + "%"; }
function commit(el) {
  const v = +el.getAttribute("aria-valuenow"), id = el.dataset.bar;
  if (!id) { const c = $(".form .clear"); if (c) c.hidden = !v; return; }
  if (v) { S.ratings[id] = v; add("been", id); } else delete S.ratings[id];
  save(); render(true); $(".rate")?.focus({ preventScroll: true });
}
let drag = null;
const at = (el, x) => { const r = el.getBoundingClientRect(); return Math.min(5, Math.max(.5, Math.ceil((x - r.left) / r.width * 10) / 2)); };
document.addEventListener("pointerdown", e => { const el = e.target.closest(".rate"); if (el && e.button === 0) { drag = { el, was: +el.getAttribute("aria-valuenow") }; paint(el, at(el, e.clientX)); } });
document.addEventListener("pointermove", e => { if (drag) paint(drag.el, at(drag.el, e.clientX)); });
document.addEventListener("pointerup", () => { if (drag) { const { el } = drag; drag = null; commit(el); } });
document.addEventListener("pointercancel", () => { if (drag) { paint(drag.el, drag.was); drag = null; } });
document.addEventListener("keydown", e => {
  const el = e.target.closest?.(".rate"); if (!el) return;
  const v = +el.getAttribute("aria-valuenow"), n = { ArrowRight: v + .5, ArrowUp: v + .5, ArrowLeft: v - .5, ArrowDown: v - .5, Home: 0, End: 5 }[e.key];
  if (n === undefined) return;
  e.preventDefault(); paint(el, Math.min(5, Math.max(0, n))); commit(el);
});

/* ---------- sheets ---------- */
const open = html => { sheet.innerHTML = html; if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; };
const localToday = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
function logSheet(id, entry) {
  const b = byId[id], v = entry ? entry.rating : S.ratings[id] || 0, like = entry ? entry.like : has("liked", id);
  open(`<form id="logform" data-bar="${id}" data-entry="${entry ? entry.id : ""}"><div class="bar"><button type="button" data-act="close">Cancel</button><h2>${entry ? "Edit entry" : "I went to…"}</h2><button class="go">Save</button></div>
    <div class="form"><div class="what">${poster(b, false)}<div><h3>${esc(b.name)}</h3>${esc(b.kind)}</div></div>
    <label>Date<input type="date" name="date" required max="${localToday()}" value="${entry ? entry.date : localToday()}"></label>
    <div class="rl"><div>${rater(v)}<button type="button" class="clear" data-act="zero"${v ? "" : " hidden"}>Clear</button></div><button type="button" class="like" data-act="flip" aria-pressed="${!!like}" aria-label="Like">${icon("heart")}</button></div>
    <textarea name="text" maxlength="5000" placeholder="Add a review…" aria-label="Review">${esc(entry?.text)}</textarea>
    ${entry ? `<button type="button" class="danger" data-act="ask-delete" data-id="${entry.id}">Delete this entry</button>` : ""}</div></form>`);
}
function pickSheet(title, mode) {
  open(`<div class="bar"><button data-act="close">Cancel</button><h2>${title}</h2><span style="min-width:52px"></span></div><div class="form" style="padding-bottom:12px"><input class="field" id="pickq" type="search" style="background:#14181c" placeholder="Name of bar" aria-label="Find a bar" autocomplete="off"></div><div class="pick" data-mode="${mode}"></div>`);
  picks("");
}
const picks = q => { const r = match(q); $(".pick").innerHTML = r.map(b => `<button data-act="pick" data-id="${b.id}">${poster(b, false)}<span><b>${esc(b.name)}</b>${esc(b.kind)}, ${esc(b.area)}</span></button>`).join("") || empty("No bars match", "Try a shorter name."); };

let timer;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(timer); timer = setTimeout(() => el.classList.remove("show"), 2200); }

/* ---------- events ---------- */
const acts = {
  back() { if (depth > 0) history.back(); else location.hash = "#/"; },
  toggle(id, el) { const k = el.dataset.k; has(k, id) ? drop(k, id) : add(k, id); save(); render(true); $(`[data-k=${k}]`)?.focus({ preventScroll: true }); },
  unrate(id) { delete S.ratings[id]; save(); render(true); },
  log: id => logSheet(id),
  new: () => pickSheet("Log a bar", "log"),
  fav: () => pickSheet("Pick a favorite", "fav"),
  unfav(id) { drop("favs", id); save(); render(true); },
  pick(id) {
    if ($(".pick").dataset.mode === "log") return logSheet(id);
    if (S.favs.length < 4) add("favs", id);
    save(); sheet.close(); render(true);
  },
  edit(id) { const e = S.entries.find(x => x.id === +id); if (e) logSheet(e.bar, e); },
  "ask-delete"(id, el) { el.dataset.act = "delete"; el.textContent = "Tap again to delete for good"; },
  delete(id) { S.entries = S.entries.filter(e => e.id !== +id); save(); sheet.close(); render(true); toast("Entry deleted"); },
  flip(_, el) { el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") !== "true"); },
  zero(_, el) { paint($(".form .rate"), 0); el.hidden = true; },
  close: () => sheet.close(),
  area(id) { F.area = id; history.replaceState(history.state, "", "#/search"); hits(); $(`#areas [data-id="${id}"]`)?.focus(); },
  rename() { open(`<form id="nameform"><div class="bar"><button type="button" data-act="close">Cancel</button><h2>Your name</h2><button class="go">Save</button></div><div class="form"><input class="field" style="background:#14181c" name="name" maxlength="30" required aria-label="Your name" value="${esc(S.name === "You" ? "" : S.name)}"></div></form>`); }
};
document.addEventListener("click", e => {
  if (e.target === sheet) return sheet.close();
  const el = e.target.closest("[data-act]"); if (el) acts[el.dataset.act](el.dataset.id, el);
});
document.addEventListener("input", e => { if (e.target.id === "q") { F.q = e.target.value; hits(); } if (e.target.id === "pickq") picks(e.target.value); });
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target;
  if (f.id === "nameform") { const n = f.name.value.trim() || f.elements.name.value.trim(); if (!n) return; S.name = n; save(); sheet.close(); return render(true); }
  if (f.id !== "logform") return;
  const bar = f.dataset.bar, old = S.entries.find(x => x.id === +f.dataset.entry);
  const data = { bar, date: f.elements.date.value, rating: +$(".rate", f).getAttribute("aria-valuenow"), like: $(".like", f).getAttribute("aria-pressed") === "true", text: f.elements.text.value.trim() };
  if (old) Object.assign(old, data); else S.entries.push({ id: Date.now(), ...data });
  add("been", bar);
  // The newest visit decides your current rating and like for the bar.
  const newest = mine(bar)[0];
  if (newest.rating) S.ratings[bar] = newest.rating; else if (old) delete S.ratings[bar];
  newest.like ? add("liked", bar) : drop("liked", bar);
  const ok = save(); sheet.close(); render(true); if (ok) toast(old ? "Entry saved" : `${byId[bar].name} logged`);
});

/* ---------- router ---------- */
const TABS = [["", "Bars", "grid"], ["search", "Search", "search"], ["+"], ["diary", "Diary", "diary"], ["profile", "Profile", "person"]];
let depth = 0;
if (history.state?.d) depth = history.state.d;
function render(stay) {
  const y = scrollY, [page = "", ...rest] = location.hash.replace(/^#\/?/, "").split("/");
  let arg = rest.join("/"); try { arg = decodeURIComponent(arg); } catch { /* keep raw */ }
  const key = page || "home", fn = Object.hasOwn(pages, key) ? pages[key] : pages.missing;
  app.innerHTML = fn(arg);
  if (key === "search") hits();
  document.title = (key === "bar" && byId[arg] ? byId[arg].name + " on " : "") + "Lagerboxd";
  const on = ["reviews", "lists", "list", "bar", "home"].includes(key) ? "" : ["been", "barlist", "likes"].includes(key) ? "profile" : key;
  $("#tabs").innerHTML = TABS.map(([h, t, i]) => h === "+" ? `<button data-act="new" aria-label="Log a bar"><span class="plus">${icon("plus")}</span></button>` : `<a href="#/${h}"${on === h ? ' aria-current="page"' : ""}>${icon(i)}${t}</a>`).join("");
  scrollTo(0, stay ? y : history.state?.y || 0);
}
history.scrollRestoration = "manual";
let sy; addEventListener("scroll", () => { clearTimeout(sy); const h = location.hash; sy = setTimeout(() => { if (h === location.hash) history.replaceState({ d: depth, y: scrollY }, ""); }, 120); }, { passive: true });
addEventListener("hashchange", () => {
  clearTimeout(sy); if (sheet.open) sheet.close();
  if (history.state) depth = history.state.d || 0; else history.replaceState({ d: ++depth, y: 0 }, "");
  render(); app.focus({ preventScroll: true });
});
if (!history.state) history.replaceState({ d: 0, y: 0 }, "");
render();
})();
