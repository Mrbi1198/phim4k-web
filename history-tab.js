(()=>{
  const KEY = "phim4k_active";
  const w = document.getElementById("watchHistorySection");
  const nav = document.querySelector("nav");
  if (!w || !nav) return;

  const panel = document.createElement("div");
  panel.id = "historyPage";
  panel.className = "hidden fixed inset-0 overflow-y-auto px-4 pt-4 pb-24";
  panel.innerHTML = '<div class="flex items-center justify-between mb-4 pb-3 border-b border-yellow-400/20"><button id="histBack" type="button" class="text-xs font-bold text-black px-3 py-1.5 rounded-lg bg-yellow-400">← Quay lại</button><span class="text-sm font-bold text-yellow-300">🕒 Đã xem gần đây</span><span class="w-16"></span></div><div id="histSlot"></div>';
  document.body.appendChild(panel);
  panel.querySelector("#histSlot").appendChild(w);
  w.classList.remove("hidden");

  nav.classList.add("xmas-nav-5");
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "navHistoryBtn";
  btn.className = "flex flex-col items-center justify-center gap-0.5 text-[10px] text-neutral-400 py-1.5 w-full";
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>Lịch sử</span>';
  nav.appendChild(btn);

  const modal = () => document.getElementById("playerVideo")?.closest(".fixed");
  const isOpen = el => el && !el.classList.contains("hidden");
  const cleanHash = () => { if (location.hash) history.replaceState(null, "", location.pathname + location.search); };
  let skipPop = false;

  const closeHist = () => {
    panel.classList.add("hidden");
    btn.classList.remove("text-yellow-400", "font-bold");
    btn.classList.add("text-neutral-400");
  };
  btn.addEventListener("click", e => {
    e.preventDefault(); e.stopPropagation();
    if (typeof renderWatchHistory === "function") renderWatchHistory();
    w.classList.remove("hidden"); panel.classList.remove("hidden");
    btn.classList.replace("text-neutral-400", "text-yellow-400"); btn.classList.add("font-bold");
    if (location.hash !== "#lich-su") history.pushState({ view: "history" }, "", "#lich-su");
  }, true);
  panel.querySelector("#histBack").addEventListener("click", () => { closeHist(); if (location.hash === "#lich-su") cleanHash(); });
  nav.querySelectorAll("button, a").forEach(el => { if (el !== btn) el.addEventListener("click", closeHist); });
  w.addEventListener("click", e => { if (e.target.closest("[onclick*='openMovie']")) closeHist(); });

  if (typeof window.openMovie === "function") {
    const _om = window.openMovie;
    window.openMovie = function(slug, ...rest) {
      if (slug) sessionStorage.setItem(KEY, slug);
      if (location.hash !== "#xem-phim") history.pushState({ view: "player" }, "", "#xem-phim");
      return _om.call(this, slug, ...rest);
    };
  }
  if (typeof window.closeModal === "function") {
    const _cm = window.closeModal;
    window.closeModal = function(...args) {
      sessionStorage.removeItem(KEY);
      const r = _cm.apply(this, args);
      if (!skipPop && location.hash === "#xem-phim") cleanHash();
      return r;
    };
  }
  window.addEventListener("popstate", () => {
    const m = modal();
    if (isOpen(m)) {
      skipPop = true;
      sessionStorage.removeItem(KEY);
      if (typeof window.closeModal === "function") window.closeModal(); else m.classList.add("hidden");
      skipPop = false;
      return;
    }
    if (isOpen(panel)) closeHist();
  });

  const saved = sessionStorage.getItem(KEY);
  if (saved && location.hash === "#xem-phim" && typeof window.openMovie === "function") {
    setTimeout(() => window.openMovie(saved), 250);
  } else if (!isOpen(modal())) {
    cleanHash();
  }
})();
