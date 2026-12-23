/* Picks the page language before anything is drawn: ?lang=ko|en in the address, then the visitor's last choice, then English.
   The Korean text itself is applied by common.js. */
(() => {
  const root = document.documentElement, url = new URL(location.href), asked = url.searchParams.get("lang");
  let lang = null;
  try {
    if (asked === "ko" || asked === "en") localStorage.setItem("immlab-lang", asked);
    lang = localStorage.getItem("immlab-lang");
  } catch {}
  if (asked === "ko" || asked === "en") lang = asked;
  if (lang === "ko"){
    root.lang = "ko";
    root.classList.add("lang-wait");                                  // hidden until translated, so English doesn't flash
    setTimeout(() => root.classList.remove("lang-wait"), 2000);       // never stay hidden if a script fails
  }
  window.setLang = next => {
    let saved = true;
    try { localStorage.setItem("immlab-lang", next); } catch { saved = false; }
    if (saved) url.searchParams.delete("lang"); else url.searchParams.set("lang", next);
    url.hash = location.hash;
    if (url.href === location.href) location.reload();
    else { history.replaceState(null, "", url); location.reload(); }
  };
})();
