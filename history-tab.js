(()=>{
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

  const wrap = nav;
  wrap.classList.add("xmas-nav-5");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "navHistoryBtn";
  btn.className = "flex flex-col items-center justify-center gap-0.5 text-[10px] text-neutral-400 py-1.5 w-full";
  btn.innerHTML = '<span style="font-size:15px;line-height:1">🕒</span><span>Lịch sử</span>';
  wrap.appendChild(btn);

  const close = () => {
    panel.classList.add("hidden");
    btn.classList.remove("text-yellow-400", "font-bold");
    btn.classList.add("text-neutral-400");
  };
  const open = (e) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (typeof renderWatchHistory === "function") renderWatchHistory();
    w.classList.remove("hidden");
    panel.classList.remove("hidden");
    btn.classList.remove("text-neutral-400");
    btn.classList.add("text-yellow-400", "font-bold");
  };

  btn.addEventListener("click", open, true);
  panel.querySelector("#histBack").addEventListener("click", close);
  wrap.querySelectorAll("button, a").forEach(el => {
    if (el !== btn) el.addEventListener("click", close);
  });
  w.addEventListener("click", e => {
    if (e.target.closest("[onclick*='openMovie']")) close();
  });
})();

(()=>{
  const modal = () => document.getElementById("playerVideo")?.closest(".fixed");
  const isOpen = el => el && !el.classList.contains("hidden");
  const cleanHash = () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  };
  let skipPop = false;

  if (typeof window.openMovie === "function") {
    const _om = window.openMovie;
    window.openMovie = function(...args) {
      if (location.hash !== "#xem-phim") history.pushState({ view: "player" }, "", "#xem-phim");
      return _om.apply(this, args);
    };
  }
  if (typeof window.closeModal === "function") {
    const _cm = window.closeModal;
    window.closeModal = function(...args) {
      const r = _cm.apply(this, args);
      if (!skipPop && location.hash === "#xem-phim") cleanHash();
      return r;
    };
  }

  const hBtn = document.getElementById("navHistoryBtn");
  const hPage = document.getElementById("historyPage");
  if (hBtn) hBtn.addEventListener("click", () => {
    if (location.hash !== "#lich-su") history.pushState({ view: "history" }, "", "#lich-su");
  });
  document.getElementById("histBack")?.addEventListener("click", () => {
    if (location.hash === "#lich-su") cleanHash();
  });

  window.addEventListener("popstate", () => {
    const m = modal();
    if (isOpen(m)) {
      skipPop = true;
      if (typeof window.closeModal === "function") window.closeModal();
      else m.classList.add("hidden");
      skipPop = false;
      return;
    }
    if (isOpen(hPage)) {
      hPage.classList.add("hidden");
      hBtn?.classList.remove("text-yellow-400", "font-bold");
      hBtn?.classList.add("text-neutral-400");
    }
  });
  cleanHash();
})();
