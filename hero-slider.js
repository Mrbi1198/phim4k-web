(async()=>{
const q=()=>[...document.querySelectorAll("span,div")].find(e=>!e.children.length&&/NỔI BẬT/i.test(e.textContent));
let b=q();for(let i=0;!b&&i<20;i++){await new Promise(r=>setTimeout(r,200));b=q()}
const hero=b&&(b.closest("[class*='overflow-hidden']")||b.closest("section"));
if(!hero)return;
hero.style.cssText='position:relative;overflow:hidden;border-radius:16px;height:220px;min-height:220px;background:#0f172a;';hero.innerHTML='';
const url=/anime/i.test(document.title+location.hostname)?"https://phimapi.com/v1/api/danh-sach/hoat-hinh?page=1&limit=8":"https://phimapi.com/danh-sach/phim-moi-cap-nhat?page=1";
const j=await(await fetch(url)).json();
const list=(j.items||j.data?.items||[]).slice(0,8);if(!list.length)return;
const img=u=>!u?"":u.startsWith("http")?u:"https://phimimg.com/"+u.replace(/^\/+/,"");
hero.innerHTML="";hero.style.cssText="position:relative;overflow:hidden;border-radius:16px;height:220px;";
const tr=document.createElement("div");tr.style.cssText="display:flex;height:100%;transition:transform .4s ease;";
const dots=document.createElement("div");dots.style.cssText="position:absolute;right:12px;bottom:12px;z-index:5;display:flex;gap:5px;";
let idx=0,t,sx=0;
const go=n=>{idx=(n+list.length)%list.length;tr.style.transform=`translateX(-${idx*100}%)`;[...dots.children].forEach((d,k)=>d.style.cssText=`width:${k===idx?16:6}px;height:6px;border-radius:9px;background:${k===idx?"#facc15":"#ffffff66"}`)};
list.forEach((m,i)=>{
const s=document.createElement("div");s.style.cssText="min-width:100%;height:100%;position:relative;cursor:pointer;";
s.innerHTML=`<img src="${img(m.thumb_url||m.poster_url)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%" onerror="this.style.opacity=0"><div style="position:absolute;inset:0;background:linear-gradient(0deg,#07090de6,transparent 65%),linear-gradient(90deg,#07090dcc,transparent 60%)"></div><div style="position:absolute;left:16px;right:16px;bottom:16px"><span style="font-size:10px;font-weight:700;background:#facc15;color:#000;padding:2px 7px;border-radius:5px">🔥 HOT #${i+1}</span><div style="color:#fff;font-weight:800;font-size:18px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name}</div><div style="color:#cbd5e1;font-size:12px;margin:2px 0 8px">${m.year||""}</div><button style="background:#facc15;color:#000;font-weight:700;font-size:12px;padding:6px 14px;border-radius:99px;border:0">▶ Xem ngay</button></div>`;
s.onclick=()=>window.openMovie&&window.openMovie(m.slug);tr.appendChild(s);
const d=document.createElement("span");d.onclick=e=>{e.stopPropagation();go(i);reset()};dots.appendChild(d);
});
const reset=()=>{clearInterval(t);t=setInterval(()=>go(idx+1),2600)};
hero.ontouchstart=e=>sx=e.touches[0].clientX;
hero.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(idx+(dx<0?1:-1));reset()}};
hero.append(tr,dots);go(0);reset();
})();
