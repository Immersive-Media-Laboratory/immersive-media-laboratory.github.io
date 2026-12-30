/* Shared chrome (nav, footer, toast) and helpers for every page. */

/* A typo in one data file must not take the whole site down: use an empty value for whatever it should
   have set, and name the file in the console (and on the page when previewing locally). */
(() => {
  window.LAB = window.LAB || {};
  const expected = {
    "lab.js":          {email:"", repo:"", branch:"main", areas:[]},
    "director.js":     {director:{name:"", title:"", department:"", office:"", tel:"", email:""}, education:[], experience:[]},
    "members.js":      {members:[], alumni:[]},
    "publications.js": {publications:[], boldVenues:[]},
    "projects.js":     {projects:[], agencies:{}, labSince:0},
    "gallery.js":      {gallery:[]},
  };
  const broken = Object.keys(expected).filter(f => Object.keys(expected[f]).some(k => LAB[k] === undefined));
  broken.forEach(f => { window.LAB = {...expected[f], ...LAB}; });
  if (!broken.length) return;
  const msg = `Couldn't read data/${broken[0]}. Look for a missing comma, quote or bracket (details in the browser console, F12).`;
  console.error(msg);
  if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname))
    document.body.insertAdjacentHTML("beforeend", `<div style="position:fixed;inset:auto 16px 16px;z-index:999;padding:14px 18px;border-radius:14px;background:#c8352b;color:#fff;font-weight:600">${msg}</div>`);
})();

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- language ----------
   lang.js sets <html lang>. Text in HTML: data-ko="..." replaces the element's content, data-ko-<attribute>="..." an attribute.
   Text in scripts: T("English", "한국어"). Data: tr(item, "title") reads titleKo and falls back to title. */
const KO = document.documentElement.lang === "ko";
const T = (en, ko) => KO ? ko : en;
const tr = (o, key) => (KO && o[key + "Ko"]) || o[key];
/* fixed values used in the data files */
const TERMS = {
  "Ph.D. Student":"박사과정", "Master Student":"석사과정", "Undergraduate Researcher":"학부연구생",
  "Lab Life":"연구실 일상", "Research":"연구", "Conference":"학회", "Lab":"연구실",
};
const term = s => (KO && TERMS[s]) || s;
/* "Jun 30 – Jul 3, 2026" → "2026. 6. 30 – 7. 3" */
function dateText(s){
  const m = KO && /^(.*),\s*(\d{4})$/.exec(s); if (!m) return s;
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${m[2]}. ` + m[1].replace(/([A-Z][a-z]{2})[a-z]*\.?\s+(\d+)/g, (all, mon, day) => MONTHS.includes(mon) ? `${MONTHS.indexOf(mon) + 1}. ${day}` : all);
}
if (KO){
  document.querySelectorAll("[data-ko]").forEach(el => { if (el.tagName === "META") el.content = el.dataset.ko; else el.innerHTML = el.dataset.ko; });
  ["placeholder","aria-label","alt","data-cap"].forEach(a => document.querySelectorAll(`[data-ko-${a}]`).forEach(el => el.setAttribute(a, el.getAttribute(`data-ko-${a}`))));
}
document.documentElement.classList.remove("lang-wait");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mailOf = s => s.split("|").join("@");
const initials = n => n.replace(/,.*$/,"").split(/\s+/).map(w => w[0]).join("").slice(0,2).toUpperCase();
const HUES = [["#2625cd","#3671ef"],["#3671ef","#70b7f7"],["#1b6fd8","#84ece6"],["#4c79d6","#e59cbf"],["#39507e","#70b7f7"],["#2625cd","#84ece6"],["#d16a9c","#70b7f7"]];
const avatarBg = i => `linear-gradient(135deg,${HUES[i%HUES.length][0]},${HUES[i%HUES.length][1]})`;
/* avatar contents: initials, covered by the profile photo when `photo` is set (initials show if the image fails).
   crop = {x, y, s}: centre of the circle as a fraction of image width/height, and its diameter as a
   fraction of the image's shorter side. Make one with photo-crop.html. */
const avatarInner = (name, photo, crop) => esc(initials(name)) +
  (photo ? `<img src="${esc(photo)}" alt="" data-crop="${esc(JSON.stringify(crop || {}))}" onload="fitCrop(this)" onerror="this.remove()">` : "");
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
function fitCrop(img){
  const w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) return;
  let c = {}; try { c = JSON.parse(img.dataset.crop || "{}"); } catch {}
  const side = Math.min(w, h) * clamp(c.s ?? 1, .05, 1);
  const W = w / side * 100, H = h / side * 100;
  const x = clamp(c.x ?? .5, side/2/w, 1 - side/2/w), y = clamp(c.y ?? .5, side/2/h, 1 - side/2/h);
  Object.assign(img.style, {width:W+"%", height:H+"%", left:(50 - x*W)+"%", top:(50 - y*H)+"%", opacity:1});
}
const COPY_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>`;

const PAGES = [
  ["research",     T("Research", "연구 분야"),         "research.html"],
  ["director",     T("Director", "지도교수"),     "director.html"],
  ["projects",     T("Projects", "연구과제"),     "projects.html"],
  ["publications", T("Publications", "논문"),     "publications.html"],
  ["members",      T("Members", "구성원"),        "members.html"],
  ["gallery",      T("Gallery", "갤러리"),        "gallery.html"],
  //["blog",         T("Blog", "블로그"),           "blog.html"],
];

/* ---------- chrome ---------- */
(() => {
  const page = document.body.dataset.page;
  const link = ([id, label, href]) => `<a href="${href}"${id===page?' class="active" aria-current="page"':""}>${label}</a>`;
  document.body.insertAdjacentHTML("afterbegin", `
    <div id="progress"></div>
    <header class="nav" id="nav"><div class="wrap nav-in">
      <a href="index.html" class="brand"><img src="assets/logo-mark.svg" alt="">IMM Lab <small>${T("Sejong Univ.", "세종대학교")}</small></a>
      <nav class="menu">${PAGES.map(link).join("")}<a href="join.html" class="btn btn-primary btn-sm">${T("Join us", "모집 안내")}</a></nav>${window.setLang ? `<button class="lang" id="lang" lang="${T("ko", "en")}" aria-label="${T("한국어로 보기", "View in English")}">${T("한국어", "EN")}</button>` : ""}
      <button class="burger" id="burger" aria-label="${T("Open menu", "메뉴 열기")}"><span></span></button>
    </div></header>
    <div class="sheet" id="sheet"><div class="sheet-panel"><div class="sheet-grab"></div>
      ${link(["home",T("Home", "홈"),"index.html"])}${PAGES.map(link).join("")}${link(["join",T("Join us", "모집 안내"),"join.html"])}
    </div></div>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <div><img src="assets/logo.svg" alt="IMMLAB — Immersive Media Lab">
        ${T("Immersive Media Laboratory · Sejong University<br>#104, Ujeong-dang, 209 Neungdong-ro, Gwangjin-gu, Seoul, South Korea", "세종대학교 Immersive Media Laboratory<br>서울특별시 광진구 능동로 209 세종대학교 우정당 104호")}<br>
        <button class="copy" data-copy="${LAB.email}"><span class="mail-text" data-mail="${LAB.email}"></span>${COPY_ICON}</button></div>
      <nav>${PAGES.map(([,l,h]) => `<a href="${h}">${l}</a>`).join("")}<a href="join.html">${T("Join us", "모집 안내")}</a></nav>
    </div></footer>
    <div class="toast" id="toast"><span class="ok">✓</span><span id="toastMsg"></span></div>`);

  // shared "Join us" banner: <section data-cta></section>
  $$("[data-cta]").forEach(el => { el.className = "section"; el.innerHTML = `<div class="wrap">
    <div class="dark-card reveal"><div class="glow"></div>
      <span class="eyebrow">${T("Join Our Lab", "모집 안내")}</span>
      <h2 class="h2">${T("Build the next way<br>people see the world.", "함께 연구할<br>학생을 모집합니다")}</h2>
      <p class="lead">${T("We're looking for Ph.D./M.S. students and undergraduate researchers who love computer graphics and computer vision.", "컴퓨터 그래픽스와 컴퓨터 비전에 관심 있는 석·박사과정 및 학부연구생의 지원을 기다립니다.")}</p>
      <div class="btn-row"><a href="join.html" class="btn btn-primary">${T("See open positions", "자세히 보기")}</a><button class="btn btn-ghost" data-copy="${LAB.email}">${T("Copy lab email", "이메일 주소 복사")}</button></div>
    </div></div>`; });

  if ($("#lang")) $("#lang").onclick = () => setLang(T("ko", "en"));
  const sheet = $("#sheet");
  $("#burger").onclick = () => sheet.classList.add("open");
  sheet.addEventListener("click", e => { if (e.target === sheet || e.target.tagName === "A") sheet.classList.remove("open"); });

  const nav = $("#nav"), prog = $("#progress");
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h>0 ? y/h : 0})`;
    nav.classList.toggle("scrolled", y > 10);
    nav.classList.toggle("hide", y > lastY && y > 400 && !sheet.classList.contains("open"));
    lastY = y;
  };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();
})();

/* ---------- toast + copy ---------- */
function toast(msg){
  const t = $("#toast"); $("#toastMsg").textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}
async function copyText(txt){
  try { await navigator.clipboard.writeText(txt); return true; }
  catch {
    const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {}
    ta.remove(); return ok;
  }
}
function bindMail(root=document){
  $$("[data-mail]", root).forEach(el => { (el.querySelector(".mail-text") || el).textContent = mailOf(el.dataset.mail); });
  $$("[data-copy]", root).forEach(b => { if (b._bound) return; b._bound = true; b.addEventListener("click", async () => {
    const m = mailOf(b.dataset.copy); toast(await copyText(m) ? T("Email address copied", "이메일 주소를 복사했습니다") : m);
  }); });
  $$("[data-mailto]", root).forEach(a => a.href = "mailto:" + mailOf(a.dataset.mailto));
}

/* ---------- reveal + counters ---------- */
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("in"); revealIO.unobserve(e.target); }
}), {threshold:.12});
const observeReveal = (root=document) => $$(".reveal:not(.in)", root).forEach(el => revealIO.observe(el));

const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = reduceMotion ? 1 : 1400;
  const step = now => { const k = Math.min(1,(now-t0)/dur); el.textContent = Math.round(to*(1-Math.pow(1-k,4))); if (k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.6});
const observeCounts = (root=document) => $$("[data-count]", root).forEach(el => countIO.observe(el));

/* ---------- segmented control ---------- */
function seg(el, onChange){
  const thumb = $(".thumb", el), bs = $$("button", el);
  const place = b => { thumb.style.width = b.offsetWidth + "px"; thumb.style.transform = `translateX(${b.offsetLeft}px)`; };
  bs.forEach(b => b.addEventListener("click", () => { bs.forEach(x => x.classList.toggle("on", x===b)); place(b); onChange(b); }));
  const init = () => place($("button.on", el) || bs[0]);
  init(); new ResizeObserver(init).observe(el);
  if (document.fonts) document.fonts.ready.then(init);
}

/* ---------- chips (single select) ---------- */
function chips(el, items, onChange, allLabel=T("All", "전체")){
  el.innerHTML = `<button class="on" data-v="">${allLabel}</button>` + items.map(([v,l]) => `<button data-v="${esc(v)}">${esc(l ?? v)}</button>`).join("");
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", el).forEach(x => x.classList.toggle("on", x===b)); onChange(b.dataset.v || null);
  });
}

/* ---------- shared data helpers ---------- */
const directorName = LAB.director.name.replace(/,.*$/, "");   // without ", Ph.D."; always English, like the names in the author lists
const THIS_YEAR = new Date().getFullYear();
const yearRange = p => p.start === p.end ? `${p.start}` : `${p.start} – ${p.end}`;
const isTopPaper = p => /Pattern Analysis|Transactions on Graphics/.test(p.venue);
/* links: [{label, url}] */
const linkButtons = links => (links || []).map(l => `<a class="btn btn-ghost btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");

/* ---------- publications row ---------- */
/* the director, members and alumni are highlighted in author lists */
const labNames = [directorName, ...LAB.members.map(m => m.name), ...LAB.alumni.map(a => a.name)].filter(Boolean);
const labNameRe = new RegExp("(" + labNames.map(n => n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s/g,"\\s")).join("|") + ")", "gi");
const boldAuthors = html => labNames.length ? html.replace(labNameRe, "<b>$1</b>") : html;
const isBoldVenue = v => LAB.boldVenues.some(n => n && v.toLowerCase().includes(n.toLowerCase()));
function hilite(text, q){
  let s = esc(text);
  if (q) s = s.replace(new RegExp("(" + esc(q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + ")","gi"), "<mark>$1</mark>");
  return s;
}
/* Clicking a row opens the paper itself when it has a doi, otherwise its detail drawer. */
const doiUrl = d => /^https?:\/\//i.test(d) ? d : "https://doi.org/" + d.replace(/^doi:\s*/i, "");
const venueHtml = (p, q="") => (p.badges||[]).map(b => `<span class="badge ${b.startsWith("Top")?"gold":""}">${esc(b)}</span>`).join("") + (isBoldVenue(p.venue) ? `<b>${hilite(p.venue,q)}</b>` : hilite(p.venue,q));
const typeLabel = p => p.type === "journal" ? T("Journal", "학술지") : T("Conference", "학술대회");
const kindLabel = p => `${p.scope === "international" ? T("Intl.", "국제") : T("Domestic", "국내")} ${typeLabel(p)}`;
const kindBadge = p => `<span class="kind ${p.type==="journal"?"j":"c"}">${kindLabel(p)}</span>`;
function pubRow(p, q="", i=0){
  const doi = (p.doi || "").trim(), tag = doi ? "a" : "article";
  const open = doi ? `href="${esc(doiUrl(doi))}" target="_blank" rel="noopener" aria-label="${esc(tr(p,"title"))} — ${T("open paper in a new tab", "새 탭에서 논문 열기")}"`
    : `data-pub="${LAB.publications.indexOf(p)}" tabindex="0" role="button" aria-label="${esc(tr(p,"title"))} — ${T("details", "자세히 보기")}"`;
  return `<${tag} class="pub" ${open} style="animation:fade .5s ${Math.min(i,8)*35}ms var(--ease) both">
    <div class="fig">${p.figure ? `<img src="${esc(p.figure)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</div>
    <div>
      <h4>${hilite(tr(p,"title"),q)}</h4>
      <div class="au">${boldAuthors(hilite(p.authors,q))}</div>
      <div class="ve">${venueHtml(p,q)}</div>
    </div>
    ${kindBadge(p)}
  </${tag}>`;
}
function openPub(p){
  openDrawer(`<div class="p-detail">
    ${p.figure ? `<figure class="p-fig"><img src="${esc(p.figure)}" alt="${esc(tr(p,"title"))}" onerror="this.parentNode.remove()"></figure>` : ""}
    <div>${kindBadge(p)}<span class="p-yr">${p.year}</span></div>
    <div class="p-head"><h3>${esc(tr(p,"title"))}</h3>
      <div class="p-au">${boldAuthors(esc(p.authors))}</div>
      <div class="p-ve">${venueHtml(p)}</div></div>
    ${p.abstract ? `<div><div class="d-sec">${T("Abstract", "초록")}</div><p class="p-abs">${esc(tr(p,"abstract"))}</p></div>` : ""}
    ${p.links && p.links.length ? `<div class="p-links">${linkButtons(p.links)}</div>` : ""}
  </div>`);
}
document.addEventListener("click", e => { const r = e.target.closest(".pub[data-pub]"); if (r) openPub(LAB.publications[+r.dataset.pub]); });
document.addEventListener("keydown", e => { const r = e.target.closest?.(".pub[data-pub]"); if (r && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); openPub(LAB.publications[+r.dataset.pub]); } });

/* ---------- member card + tilt ---------- */
function memberCard(m, i){
  return `<button class="member reveal" data-d="${i%4}" data-i="${i}" data-r="${esc(m.position)}" aria-label="${esc(tr(m,"name"))} — ${T("details", "자세히 보기")}">
    <div class="avatar" style="background:${avatarBg(i)}">${avatarInner(m.name, m.photo, m.crop)}</div>
    <h4>${esc(tr(m,"name"))}</h4><div class="role">${esc(term(m.position))}</div>
    <div class="tags">${(m.interests||[]).map(k => `<span class="tag">${esc(k)}</span>`).join("")}</div>
  </button>`;
}
function tilt(cards){
  if (reduceMotion || !matchMedia("(hover:hover)").matches) return;
  cards.forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width - .5, y = (e.clientY-r.top)/r.height - .5;
      card.style.transform = `rotateY(${x*14}deg) rotateX(${-y*14}deg)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
}

/* detail drawer: openDrawer(html) */
let _drawer;
function openDrawer(html){
  if (!_drawer){
    document.body.insertAdjacentHTML("beforeend", `<div class="drawer" id="drawer" aria-hidden="true"><div class="d-panel" role="dialog" aria-modal="true"><button class="d-close" aria-label="${T("Close", "닫기")}">×</button><div id="dBody"></div></div></div>`);
    _drawer = $("#drawer");
    $(".d-close", _drawer).onclick = closeDrawer;
    _drawer.addEventListener("click", e => { if (e.target === _drawer) closeDrawer(); });
    addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
  }
  $("#dBody").innerHTML = html;
  _drawer.classList.add("open"); _drawer.setAttribute("aria-hidden","false");
  $(".d-panel", _drawer).scrollTop = 0;
  $(".d-close", _drawer).focus({preventScroll:true});
  bindMail(_drawer);
  return _drawer;
}
function closeDrawer(){ if (_drawer){ _drawer.classList.remove("open"); _drawer.setAttribute("aria-hidden","true"); } }

/* glow that follows the pointer on dark cards */
function glowFollow(card){
  card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(); card.style.setProperty("--gx",(e.clientX-r.left)+"px"); card.style.setProperty("--gy",(e.clientY-r.top)+"px"); });
}

/* run after the page script has rendered its content */
addEventListener("DOMContentLoaded", () => { bindMail(); observeReveal(); observeCounts(); $$(".dark-card").forEach(glowFollow); });
