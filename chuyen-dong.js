/* Chuyển động cho cả hai trang. Xóa dòng <script src="chuyen-dong.js"> là tắt hết, nội dung không mất gì.
   Máy bật chế độ "giảm chuyển động" thì tự tắt. */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && Element.prototype.animate) {
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const em = "cubic-bezier(.2,.8,.2,1)";
  const quet = (e, ms = 550, tre = 0) => e.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: ms, delay: tre, easing: em, fill: "backwards" });

  // Chạy một lần khi phần tử vừa vào màn hình
  const viec = new Map();
  const mat = new IntersectionObserver(ds => { for (const d of ds) if (d.isIntersecting) { mat.unobserve(d.target); viec.get(d.target)(d.target); } });
  const khiThay = (e, lam) => { viec.set(e, lam); mat.observe(e); };

  // Mở đầu: ảnh lùi nhẹ, tên trượt vào, nhãn vàng quét ngang
  const anh = document.querySelector(".mo img"), ten = document.querySelector("h1"), nhan = document.querySelector(".nghe");
  if (anh) anh.animate([{ scale: 1.08 }, { scale: 1 }], { duration: 1400, easing: em });
  ten.animate([{ translate: "-40px 0", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 600, easing: em });
  if (nhan) quet(nhan, 500, 250);

  // Tiêu đề trong khối màu: quét từ trái sang
  $$("h2").forEach(h => khiThay(h, quet));

  // Số lớn: đếm lên
  $$(".doi .so, .chin-muoi .so").forEach(e => khiThay(e, () => {
    const chu = e.firstChild, dich = +chu.nodeValue, dau = performance.now(), ms = 900;
    const buoc = t => { const p = Math.min(1, Math.max(0, (t - dau) / ms)); chu.nodeValue = Math.round(dich * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(buoc); };
    requestAnimationFrame(buoc);
  }));

  // Biểu đồ: vẽ dần từ ngày bắt đầu đến Tết
  const ve = document.getElementById("ve");
  if (ve) khiThay(ve, () => ve.animate([{ clipPath: "inset(-20px 100% -20px -30px)" }, { clipPath: "inset(-20px -30px -20px -30px)" }], { duration: 1300, easing: "ease-in-out" }));

  // 8 trạm: số sáng lên lần lượt như qua từng trạm
  const tram = ol => $$("li", ol).forEach((li, i) => li.animate([{ color: "#5a5a5a", scale: .8 }, { color: "#fbd31c", scale: 1 }], { pseudoElement: "::before", duration: 320, delay: i * 110, easing: em, fill: "backwards" }));
  $$(".tram").forEach(ol => { khiThay(ol, tram); });

  // Trang giáo án: đổi hạng hay đổi giáo án thì phần vừa đổi chạy lại
  const ds = document.getElementById("ds-tram"), ga = document.getElementById("ga");
  if (ds) new MutationObserver(() => $$("small", ds).forEach(s => quet(s, 300))).observe(ds, { childList: true });
  if (ga) new MutationObserver(() => {
    $$(".thanh-tuan span", ga).forEach((s, i) => quet(s, 350, i * 140));
    $$(".giaidoan", ga).slice(0, 1).forEach(g => g.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 350, easing: em }));
  }).observe(ga, { childList: true });

  // Vạch tiến độ dưới menu, và dải chữ trượt theo tay cuộn
  const vach = document.querySelector(".dau").appendChild(document.createElement("i"));
  vach.className = "tien-do"; vach.setAttribute("aria-hidden", "true");
  const dai = document.querySelector(".dai-chu"), chuDai = dai && dai.firstElementChild;
  let cho = false;
  const cuon = () => {
    cho = false;
    const het = document.documentElement.scrollHeight - innerHeight;
    vach.style.transform = `scaleX(${het > 0 ? Math.min(1, scrollY / het) : 0})`;
    if (dai) { const r = dai.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) chuDai.style.transform = `translateX(${(r.top - innerHeight) * .55}px)`; }
  };
  const goi = () => { if (!cho) { cho = true; requestAnimationFrame(cuon); } };
  addEventListener("scroll", goi, { passive: true }); addEventListener("resize", goi); goi();
}
