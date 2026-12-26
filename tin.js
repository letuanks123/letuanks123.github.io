/* Hiện tin từ tin.json. Mỗi khung có data-muc="fitness" hoặc "ai". Tin mới nhất nằm trên cùng. */
{
  const MOI_LAN = 9;
  const them = (cha, the, chu, lop) => { const e = cha.appendChild(document.createElement(the)); if (chu) e.textContent = chu; if (lop) e.className = lop; return e; };
  const the = t => {
    const a = document.createElement("article"); a.id = t.id;
    const [y, m, d] = t.ngay.split("-");
    them(a, "p", `${t.loai}, ${+d}/${+m}/${y}`, "tin-loai");
    them(a, "h3", t.tieuDe);
    them(a, "p", t.noiDung);
    if (t.apDung) { const p = them(a, "p", "", "tin-ap"); them(p, "b", "Áp dụng: "); p.append(t.apDung); }
    for (const n of t.nguon || []) if (/^https:\/\//.test(n.link)) { const l = them(a, "a", "Nguồn: " + n.ten); l.href = n.link; }
    return a;
  };
  for (const khung of document.querySelectorAll("[data-muc]")) {
    fetch("tin.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(ds => {
      const loc = ds.filter(t => t.muc === khung.dataset.muc).sort((a, b) => b.ngay.localeCompare(a.ngay));
      if (!loc.length) { khung.textContent = "Tin đầu tiên sắp lên."; return; }
      khung.textContent = "";
      const luoi = them(khung, "div", "", "tin"); let so = 0;
      const nut = them(khung, "button", "Xem tin cũ hơn", "nut nut-den"); nut.type = "button";
      const ve = () => { luoi.append(...loc.slice(so, so += MOI_LAN).map(the)); nut.hidden = so >= loc.length; };
      nut.onclick = ve; ve();
      const dich = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (dich && khung.contains(dich)) dich.scrollIntoView();
    }).catch(() => { khung.textContent = "Chưa tải được tin. Bạn tải lại trang giúp mình nhé."; });
  }
}
