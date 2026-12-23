/* Blog helpers shared by blog.html, post.html and write.html */
const SHOW_DRAFTS = new URLSearchParams(location.search).has("drafts");
const LOAD_HINT = location.protocol === "file:" ? T("Open the site through a local server (python3 -m http.server) — browsers block reading files directly.", "로컬 서버(python3 -m http.server)로 열어야 글을 불러올 수 있습니다.") : T("Check that posts/index.json exists and is valid.", "글 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
let ALL_POSTS = [], POSTS = [];
/* the post list lives in posts/index.json (write.html keeps it up to date); no-cache so a new post shows right away */
async function loadPosts(){
  const r = await fetch("posts/index.json", {cache:"no-cache"});
  if (!r.ok) throw new Error(r.status);
  ALL_POSTS = (await r.json()).sort((a,b) => b.d.localeCompare(a.d));
  POSTS = ALL_POSTS.filter(p => !p.draft || SHOW_DRAFTS);
}
/* Markdown → sanitized HTML in `el`. Relative images and links resolve against `base` (the post's .md file). */
function renderMarkdown(md, el, base){
  el.innerHTML = DOMPurify.sanitize(marked.parse(md, {gfm:true}));
  const fix = (node, attr) => {
    const v = node.getAttribute(attr);
    if (!v || /^([a-z]+:|\/|#)/i.test(v)) return;
    node.setAttribute(attr, /^(assets|posts)\//.test(v) ? v : new URL(v, base).href);
  };
  $$("img", el).forEach(im => { fix(im, "src"); im.loading = "lazy"; });
  $$("a[href]", el).forEach(a => { fix(a, "href"); if (a.host && a.host !== location.host){ a.target = "_blank"; a.rel = "noopener"; } });
  $$("table", el).forEach(t => { const w = document.createElement("div"); w.className = "tbl"; t.replaceWith(w); w.appendChild(t); });
}
const CAT_STYLE = {
  "Lab Life": {bg:"linear-gradient(150deg,#d16a9c,#e59cbf 55%,#f6c9a8)", badge:"background:#fdeef5;color:#c2477f"},
  "Research": {bg:"linear-gradient(150deg,#2625cd,#3671ef 55%,#70b7f7)", badge:""},
};
const catStyle = c => CAT_STYLE[c] || {bg:"linear-gradient(150deg,#212a35,#39507e 55%,#4c79d6)", badge:"background:var(--bg-2);color:var(--sub)"};
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString(T("en-US", "ko-KR"), {year:"numeric", month:T("short", "long"), day:"numeric"});
const validId = id => /^[a-z0-9][a-z0-9-]*$/i.test(id || "");

/* author → avatar: director / member photo or initials; anything else gets the lab logo */
function authorAvatar(name, size=32){
  const box = `width:${size}px;height:${size}px;font-size:${Math.round(size/2.8)}px`;
  const key = (name || "").trim().toLowerCase();
  const dir = LAB.director;
  if (key && dir.name.toLowerCase().startsWith(key))
    return `<span class="avatar" style="${box};background:linear-gradient(135deg,var(--blue-deep),var(--blue) 50%,var(--cyan))">${avatarInner(dir.name, dir.photo, dir.crop)}</span>`;
  const i = LAB.members.findIndex(m => m.name.toLowerCase() === key);
  if (i >= 0) return `<span class="avatar" style="${box};background:${avatarBg(i)}">${avatarInner(LAB.members[i].name, LAB.members[i].photo, LAB.members[i].crop)}</span>`;
  return `<span class="avatar" style="${box};background:var(--bg-2)"><img src="assets/logo-mark.svg" alt="" style="opacity:1;inset:18%;width:64%;height:64%"></span>`;
}
const authorName = n => { const m = [{...LAB.director, name:directorName}, ...LAB.members, ...LAB.alumni].find(m => m.name === n); return m ? tr(m, "name") : n; };
const byline = (p, size) => `<span class="byline">${authorAvatar(p.author, size)}<span><b>${esc(authorName(p.author || "IMM Lab"))}</b><span>${fmtDate(p.d)}</span></span></span>`;
const catBadge = c => `<span class="badge" style="${catStyle(c).badge}">${esc(term(c))}</span>`;
