(()=>{
  const w = document.getElementById("watchHistorySection");
  const nav = document.querySelector("nav");
  if (!w || !nav) return;

  const panel = document.createElement("div");
  panel.id = "historyPage";
  panel.className = "hidden fixed inset-0 z-40 overflow-y-auto px-4 pt-4 pb-24";
  panel.innerHTML = '<div class="flex items-center justify-between mb-4"><button id="histBack" class="text-sm font-semibold text-yellow-400 px-3 py-1.5 rounded-lg bg-neutral-900 border border-yellow-400/30">← Quay lại</button><span class="text-sm font-bold text-white">🕒 Đã xem gần đây</span><span class="w-16"></span></div><div id="histSlot"></div>';
  document.body.appendChild(panel);
  panel.querySelector("#histSlot").appendChild(w);
  w.classList.remove("hidden");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "navHistoryBtn";
  btn.className = "flex flex-col items-center justify-center gap-0.5 text-[10px] text-neutral-400 hover:text-yellow-400 px-2 py-1";
  btn.innerHTML = '<span style="font-size:15px;line-height:1">🕒</span><span>Lịch sử</span>';
  const wrap = nav.querySelector(".grid, .flex") || nav;
  wrap.appendChild(btn);

  const close = () => panel.classList.add("hidden");
  const open = () => {
    if (typeof renderWatchHistory === "function") renderWatchHistory();
    w.classList.remove("hidden");
    panel.classList.remove("hidden");
  };
  btn.onclick = open;
  panel.querySelector("#histBack").onclick = close;
  nav.querySelectorAll("button, a").forEach(el => { if (el !== btn) el.addEventListener("click", close); });
  w.addEventListener("click", e => { if (e.target.closest("[onclick*='openMovie']")) close(); });
})();
