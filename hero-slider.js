(async()=>{
  const findHero = () => {
    const b = [...document.querySelectorAll("span,div")].find(e => e.children.length === 0 && e.textContent.trim() === "NỔI BẬT");
    return b ? (b.closest("[class*='rounded-']")?.parentElement?.closest("[class*='rounded-']") || b.closest("[class*='rounded-xl'],[class*='rounded-2xl']")) : null;
  };
  let hero = findHero();
  for (let i = 0; !hero && i < 15; i++) { await new Promise(r => setTimeout(r, 250)); hero = findHero(); }
  if (!hero) return;

  const isAnime = /anime/i.test(document.title + location.hostname);
  const url = isAnime ? "https://phimapi.com/v1/api/danh-sach/hoat-hinh?page=1&limit=8" : "https://phimapi.com/danh-sach/phim-moi-cap-nhat?page=1";
  let items = [];
  try {
    const j = await (await fetch(url)).json();
    items = (j.items || j.data?.items || []).slice(0, 8);
  } catch (e) { return; }
  if (!items.length) return;

  const fixImg = u => !u ? "" : (u.startsWith("http") ? u : "https://phimimg.com/" + u.replace(/^\/+/, ""));
  hero.innerHTML = "";
  hero.style.cssText = "position:relative;overflow:hidden;border-radius:16px;min-height:220px;";

  const track = document.createElement("div");
  track.style.cssText = "display:flex;transition:transform .55s cubic-bezier(.22,.61,.36,1);width:100%;height:100%;";
  items.forEach((m, i) => {
    const s = document.createElement("div");
    s.style.cssText = "min-width:100%;position:relative;height:225px;background:#0f172a;cursor:pointer;";
    const bg = fixImg(m.thumb_url || m.poster_url);
    s.innerHTML = `<img src="${bg}" loading="${i<2?'eager':'lazy'}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" onerror="this.style.opacity=0">
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,9,13,.9) 0%,rgba(7,9,13,.5) 55%,rgba(7,9,13,.15) 100%),linear-gradient(0deg,rgba(7,9,13,.88) 0%,transparent 55%);"></div>
      <div style="position:absolute;left:16px;right:16px;bottom:16px;z-index:2;">
        <span style="display:inline-block;font-size:10px;font-weight:700;padding:3px 8px;border-radius:6px;background:rgba(250,204,21,.92);color:#0b0f14;margin-bottom:6px;">🔥 HOT #${i+1}</span>
        <div style="font-size:19px;font-weight:800;color:#fff;line-height:1.2;text-shadow:0 2px 8px rgba(0,0,0,.6);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.name}</div>
        <div style="font-size:12px;color:#cbd5e1;margin:3px 0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.origin_name || ""}${m.year ? " • " + m.year : ""}</div>
        <button type="button" style="background:#facc15;color:#0b0f14;font-weight:700;font-size:12px;padding:7px 14px;border-radius:999px;border:none;cursor:pointer;">▶ Xem ngay</button>
      </div>`;
    s.onclick = () => { if (typeof window.openMovie === "function") window.openMovie(m.slug); };
    track.appendChild(s);
  });

  const dots = document.createElement("div");
  dots.style.cssText = "position:absolute;right:12px;bottom:12px;z-index:3;display:flex;gap:5px;";
  let idx = 0, timer, startX = 0;
  const go = n => {
    idx = (n + items.length) % items.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    [...dots.children].forEach((d, k) => d.style.cssText = `width:${k===idx?16:6}px;height:6px;border-radius:99px;background:${k===idx?'#facc15':'rgba(255,255,255,.45)'};transition:all .3s;cursor:pointer;`);
  };
  items.forEach((_, k) => {
    const d = document.createElement("span");
    d.onclick = e => { e.stopPropagation(); go(k); reset(); };
    dots.appendChild(d);
  });
  const reset = () => { clearInterval(timer); timer = setInterval(() => go(idx + 1), 4500); };
  hero.ontouchstart = e => { startX = e.touches[0].clientX; };
  hero.ontouchend = e => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); reset(); } };

  hero.appendChild(track); hero.appendChild(dots);
  go(0); reset();
})();
