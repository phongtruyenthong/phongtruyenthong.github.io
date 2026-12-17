(function () {
  "use strict";
  const D = window.PTT;
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* "Đang cập nhật thông tin về ..." cho mọi chỗ chưa có dữ liệu */
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const capNhat = (ve, them = "") =>
    `<div class="updating"><span class="upd-ico">⏳</span><div><strong>Đang cập nhật thông tin về ${esc(ve)}</strong>${them ? `<div class="muted">${esc(them)}</div>` : ""}</div></div>`;
  const CN = '<span class="tag-cn">Đang cập nhật</span>';
  const orCN = (v) => (v === "" || v == null ? '<span class="cn-soft">đang cập nhật</span>' : esc(v));

  /* Ảnh: bấm để phóng to. src rỗng thì hiện khung chờ */
  function photo(src, label, ico = "🖼️", big = "") {
    if (!src) return `<div class="ph"><span class="ph-label"><span class="ph-ico">${ico}</span>${esc(label)}<br><small>Đang cập nhật ảnh</small></span></div>`;
    return `<div class="ph has-img" data-zoom="${esc(big || src.replace("/nho/", "/"))}" data-cap="${esc(label)}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy"><span class="zoom-hint">🔍 Phóng to</span></div>`;
  }
  const thumb = (f) => "anh/pano/nho/" + f + ".jpg";
  const full = (f) => "anh/pano/" + f + ".jpg";
  const term = (p) => `${p.tu || "?"} – ${p.den ?? "nay"}`;

  /* ---------------- Modal ---------------- */
  const modal = $("#modal");
  function openModal(html, wide = false) {
    $("#modalBody").innerHTML = html;
    $(".modal-box", modal).classList.toggle("wide", wide);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    $("#modalBody").innerHTML = "";
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.closest(".modal-content a[href^='#/']")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* Xem ảnh lớn: bấm vào ảnh để phóng to / thu nhỏ, kéo để di chuyển */
  function openViewer(src, cap) {
    openModal(`<div class="viewer" id="viewer"><img src="${esc(src)}" alt="${esc(cap)}"></div>
      <div class="viewer-bar"><span>${esc(cap)}</span>
        <span><button class="chip" data-zm="-1">－</button> <button class="chip" data-zm="1">＋</button>
        <a class="chip" href="${esc(src)}" target="_blank" rel="noopener">Mở ảnh gốc ↗</a></span></div>`, true);
    const v = $("#viewer"), img = $("img", v);
    let z = 1;
    const set = (nz) => { z = Math.max(1, Math.min(4, nz)); img.style.width = z * 100 + "%"; v.classList.toggle("zoomed", z > 1); };
    img.onclick = (e) => {
      const r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      set(z > 1 ? 1 : 2.5);
      v.scrollLeft = fx * img.offsetWidth - v.clientWidth / 2;
      v.scrollTop = fy * img.offsetHeight - v.clientHeight / 2;
    };
    $$("[data-zm]", modal).forEach((b) => (b.onclick = () => set(z + +b.dataset.zm * 0.75)));
    let drag = null;
    v.onpointerdown = (e) => { if (z > 1) drag = { x: e.clientX, y: e.clientY, l: v.scrollLeft, t: v.scrollTop, moved: false }; };
    v.onpointermove = (e) => { if (!drag) return; v.scrollLeft = drag.l - (e.clientX - drag.x); v.scrollTop = drag.t - (e.clientY - drag.y); };
    window.addEventListener("pointerup", () => (drag = null), { once: true });
  }
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z && !e.target.closest("#viewer")) { e.preventDefault(); e.stopPropagation(); openViewer(z.dataset.zoom, z.dataset.cap); }
  }, true);

  /* ---------------- Khung chung cho mỗi gian ---------------- */
  const gianOf = (id) => D.gian.find((g) => g.id === id);
  function gianHead(id, extra = "") {
    const g = gianOf(id);
    return `<section class="gian-head gian-${esc(id)}"><div class="wrap">
      <div class="eyebrow">Gian ${g.so} · ${esc(g.ten)}</div>
      <h1>${esc(g.tieuDe)}</h1>
      <p class="lead">${esc(g.moTa)}</p>
      ${g.thuyetMinh ? `<details class="narr"><summary>🎧 Lời thuyết minh</summary><p>${esc(g.thuyetMinh)}</p></details>` : ""}
      ${extra}
    </div></section>`;
  }
  const subNav = (items, cur) => `<nav class="subnav">${items.map(([id, t]) => `<a href="#${esc(id)}" class="${id === cur ? "on" : ""}" data-jump>${esc(t)}</a>`).join("")}</nav>`;
  function bindJumps() {
    $$("[data-jump]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: "smooth" }); }));
  }
  const panoFigure = (f, cap, note = "") => `<figure class="pano">${photo(thumb(f), cap, "🖼️", full(f))}<figcaption>${esc(cap)}${note ? ` · <span class="muted">${esc(note)}</span>` : ""}</figcaption></figure>`;

  /* ================= SẢNH ĐÓN + CON ĐƯỜNG (trang chủ) ================= */
  function showStop(i) {
    const c = D.chang[i];
    openModal(`${photo(c.anh ? thumb(c.anh) : "", "Ảnh tư liệu chặng " + (i + 1), "🖼️", c.anh ? full(c.anh) : "")}
      <div class="modal-content">
        <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}</div>
        <h2>${esc(c.ten)}</h2>
        <p>${esc(c.tomTat)}</p>
        ${c.chiTiet ? `<p class="muted">${esc(c.chiTiet)}</p>` : capNhat("chi tiết chặng " + c.nam)}
        <div class="links">${(c.lienKet || []).map((k) => `<a class="btn btn-red" href="#/${k}">${esc(gianOf(k.split("/")[0])?.ten || k)} →</a>`).join("")}</div>
        <div class="links">
          ${i > 0 ? `<button class="chip" data-stop="${i - 1}">← Chặng trước</button>` : ""}
          ${i < D.chang.length - 1 ? `<button class="chip" data-stop="${i + 1}">Chặng tiếp →</button>` : ""}
        </div>
      </div>`);
    $$("[data-stop]", modal).forEach((b) => (b.onclick = () => showStop(+b.dataset.stop)));
  }

  function pageHome(scrollRoad) {
    const t = D.truong;
    app.innerHTML = `
      <section class="hero" style="--bg:url('${esc(new URL(full(t.anhNen), document.baseURI).href)}')">
        <div class="eyebrow">Sảnh đón · Phòng truyền thống số</div>
        <h1>${esc(t.ten)}</h1>
        <div class="slogan">“${esc(t.khauHieu)}”</div>
        <p class="lead">${esc(t.gioiThieu)}</p>
        <div class="hero-actions">
          <button class="btn btn-gold" id="startTour">▶ Tham quan có hướng dẫn</button>
          <a class="btn btn-ghost" href="#gian" data-jump>Tự khám phá ↓</a>
        </div>
        <svg class="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" fill="#f8f3e6"/></svg>
      </section>
      <div class="stats">${t.soLieu.map((s) => `<div class="stat"><b data-count="${esc(s.so)}">${esc(s.so)}</b><span>${esc(s.nhan)}</span></div>`).join("")}</div>

      <section class="section" id="gian"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Sơ đồ phòng truyền thống</div><h2>7 gian trưng bày</h2>
          <p>Đi lần lượt từ gian 1 đến gian 7 để nghe trọn câu chuyện, hoặc chọn thẳng gian muốn xem.</p></div>
        <div class="tiles">${D.gian.map((g) => `
          <a class="tile" href="#/${esc(g.id)}"><div class="tile-num">${g.so}</div><div class="ico">${g.icon}</div><h3>${esc(g.ten)}</h3><p>${esc(g.ngan)}</p></a>`).join("")}
          <a class="tile tile-search" href="#/tra-cuu"><div class="ico">🔍</div><h3>Tra cứu</h3><p>Tìm nhanh người, sự kiện, danh hiệu, năm.</p></a>
        </div>
      </div></section>

      <div class="road-intro" id="road">
        <div class="eyebrow">Gian 2 · Hành trình</div>
        <h2>Con đường ${new Date().getFullYear() - t.namThanhLap} năm xây dựng và trưởng thành</h2>
        <p>Cuộn xuống để đi tiếp. Bấm vào từng chặng để xem chi tiết và đi tới gian liên quan.</p>
      </div>
      <div class="road" id="roadEl">
        <svg class="road-svg" id="roadSvg"></svg>
        ${D.chang.map((c, i) => `
          <div class="stop ${i % 2 === 0 ? "left" : "right"}" data-i="${i}">
            <div class="stop-pin">${esc(c.nam)}</div>
            <article class="stop-card" data-open="${i}">
              ${c.anh ? `<div class="ph has-img"><img src="${esc(thumb(c.anh))}" alt="${esc(c.ten)}" loading="lazy"></div>` : photo("", "Ảnh tư liệu")}
              <div class="stop-body">
                <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}</div>
                <h3>${esc(c.ten)}</h3>
                <p>${esc(c.tomTat)}</p>
                <span class="more">Xem chi tiết →</span>
              </div>
            </article>
          </div>`).join("")}
        <div class="road-end"><div class="flag">🚩</div><h3>Và con đường vẫn tiếp tục…</h3></div>
      </div>`;
    $$("[data-open]").forEach((el) => (el.onclick = () => showStop(+el.dataset.open)));
    $("#startTour").onclick = () => tourStart();
    bindJumps();
    drawRoad();
    countUp();
    if (scrollRoad) setTimeout(() => $("#road").scrollIntoView(), 60);
  }

  function countUp() {
    const els = $$("[data-count]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, target = parseInt(el.dataset.count, 10);
      if (!target || target >= 1000 || String(target) !== el.dataset.count.replace(/^0+(?=\d)/, "")) return;
      const t0 = performance.now(), dur = 1200;
      const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    els.forEach((e) => io.observe(e));
  }

  /* Vẽ con đường uốn khúc nối các chặng, tô dần màu vàng khi cuộn */
  let roadCleanup = null;
  function drawRoad() {
    const road = $("#roadEl"), svg = $("#roadSvg");
    const stops = $$(".stop", road);
    const mobile = () => window.innerWidth <= 760;
    function layout() {
      if (!road.isConnected) return;
      const W = road.clientWidth, H = road.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const pts = stops.map((s, i) => {
        const x = mobile() ? 58 : (i % 2 === 0 ? W * 0.74 : W * 0.26);
        const y = s.offsetTop + s.offsetHeight / 2;
        $(".stop-pin", s).style.setProperty("--x", mobile() ? "58px" : x + "px");
        return [x, y];
      });
      const startX = mobile() ? 58 : W / 2, endY = H - 110;
      let d = `M ${startX} 30`, prev = [startX, 30];
      [...pts, [startX, endY]].forEach((p) => {
        const my = (prev[1] + p[1]) / 2;
        d += ` C ${prev[0]} ${my}, ${p[0]} ${my}, ${p[0]} ${p[1]}`;
        prev = p;
      });
      svg.innerHTML = `<path class="road-edge" d="${d}"/><path class="road-bed" d="${d}"/><path class="road-dash" d="${d}"/><path class="road-progress" id="roadProg" d="${d}"/>`;
      const prog = $("#roadProg"), len = prog.getTotalLength();
      prog.style.strokeDasharray = len;
      prog.dataset.len = len;
      onScroll();
    }
    function onScroll() {
      const prog = $("#roadProg");
      if (!prog) return;
      const r = road.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      prog.style.strokeDashoffset = prog.dataset.len * (1 - p);
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.25 });
    stops.forEach((s) => io.observe(s));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    requestAnimationFrame(layout);
    if (document.fonts) document.fonts.ready.then(layout);
    $$("img", road).forEach((img) => img.addEventListener("load", layout));
    roadCleanup = () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", layout); io.disconnect(); };
  }

  /* ================= GIAN 1: NGUỒN CỘI ================= */
  function pageNguonCoi(anchor) {
    const h = D.hoangVanThu, ls = D.lichSu, cc = D.coCau;
    app.innerHTML = gianHead("nguon-coi", subNav([["hvt", "Đồng chí Hoàng Văn Thụ"], ["lich-su", "Tóm tắt lịch sử"], ["xua-nay", "Trường xưa và nay"], ["co-cau", "Cơ cấu tổ chức"], ["co-so", "Cơ sở vật chất, đội ngũ"]])) + `
      <section class="hero-hvt" id="hvt"><div class="wrap hvt-grid">
        <div class="hvt-portrait">${photo(h.anh ? thumb(h.anh) : "", "Chân dung đồng chí Hoàng Văn Thụ", "⭐", h.anh ? full(h.anh) : "")}</div>
        <div>
          <div class="eyebrow">Người mà trường vinh dự mang tên</div>
          <h2 class="hvt-name">Hoàng Văn Thụ</h2>
          <div class="years">${esc(h.namSinhMat)}</div>
          <p style="font-size:18px;color:#f6e7c6">${esc(h.tomTat)}</p>
          <div class="quote">“${esc(h.cauNoi)}”</div>
          <div class="quote-src">— ${esc(h.cauNoiNguon)}</div>
        </div>
      </div></section>
      <section class="section"><div class="wrap">
        <div class="two-col">
          <div>
            <h2>Những mốc son cuộc đời</h2>
            <div class="vtimeline">${h.moc.map((m) => `<div class="vt-item"><div class="vt-time">${esc(m.thoiGian)}</div><div>${esc(m.noiDung)}</div></div>`).join("")}</div>
            <div class="sources"><strong>Nguồn tham khảo:</strong> ${h.nguon.map((n) => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.ten)}</a>`).join(" · ")}.</div>
          </div>
          <div class="stack">
            ${h.panos.map((p) => panoFigure(p.anh, p.chuThich)).join("")}
          </div>
        </div>
      </div></section>

      <section class="section alt" id="lich-su"><div class="wrap">
        <div class="two-col">
          <div>
            <div class="eyebrow">Tóm tắt lịch sử nhà trường</div>
            <h2>${esc(ls.tieuDe)}</h2>
            ${ls.doan.map((p) => `<p>${esc(p)}</p>`).join("")}
            ${ls.ghiChu ? `<p class="muted"><em>${esc(ls.ghiChu)}</em></p>` : ""}
          </div>
          <div class="stack">${panoFigure(ls.pano, "Pano “Tóm tắt lịch sử nhà trường” trong phòng truyền thống")}</div>
        </div>
      </div></section>

      <section class="section" id="xua-nay"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Trường xưa và nay</div><h2>Bốn khung hình, một chặng đường</h2>
          <p>Những bức ảnh ngôi trường qua các thời kỳ, xếp theo thứ tự thời gian. Bấm vào ảnh để xem lớn.</p></div>
        <div class="then-now">${ls.anhXuaNay.map((a, i) => `<figure>${photo(thumb(a.anh), a.chuThich, "🏫", full(a.anh))}<figcaption><b>${i + 1}</b> ${esc(a.chuThich)}</figcaption></figure>`).join("")}</div>
      </div></section>

      <section class="section alt" id="co-cau"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Cơ cấu tổ chức nhà trường</div><h2>Bộ máy nhà trường</h2>
          <p>Bấm vào từng khối để xem thông tin.</p></div>
        <div class="org">
          <div class="org-row"><button class="org-box org-top" data-org="dang">${esc(cc.dang.ten)}</button></div>
          <div class="org-row">${cc.dang.chiBo.map((c) => `<span class="org-chip">${esc(c)}</span>`).join("")}</div>
          <div class="org-line"></div>
          <div class="org-row"><button class="org-box org-mid" data-org="bgh">${esc(cc.bgh.ten)}</button></div>
          <div class="org-line"></div>
          <div class="org-split">
            <div><h4>Các tổ chuyên môn</h4><div class="org-grid">${cc.toChuyenMon.map((t, i) => `<button class="org-box" data-org="to-${i}">${esc(t)}</button>`).join("")}</div></div>
            <div><h4>Các tổ chức đoàn thể</h4><div class="org-grid">${cc.doanThe.map((t, i) => `<button class="org-box" data-org="dt-${i}">${esc(t)}</button>`).join("")}</div></div>
          </div>
          ${cc.ghiChu ? `<p class="muted center"><em>${esc(cc.ghiChu)}</em></p>` : ""}
        </div>
      </div></section>

      <section class="section" id="co-so"><div class="wrap">
        <div class="two-col">
          <div><div class="eyebrow">Cơ sở vật chất và đội ngũ</div><h2>Ngôi trường hôm nay</h2>
            ${D.coSoVatChat.doan.length ? D.coSoVatChat.doan.map((p) => `<p>${esc(p)}</p>`).join("") : ""}
            ${capNhat("số liệu cơ sở vật chất và đội ngũ năm học hiện tại", "Số phòng học, phòng thí nghiệm, số giáo viên theo trình độ.")}
          </div>
          <div class="stack">${D.coSoVatChat.panos.map((p) => panoFigure(p.anh, p.chuThich)).join("")}</div>
        </div>
      </div></section>`;
    $$("[data-org]").forEach((b) => (b.onclick = () => {
      const k = b.dataset.org;
      const title = b.textContent;
      const info = (cc.chiTiet && cc.chiTiet[k]) || "";
      openModal(`<div class="modal-content"><div class="stop-num">Cơ cấu tổ chức</div><h2>${esc(title)}</h2>
        ${info ? `<p>${esc(info)}</p>` : ""}${capNhat("thành viên, lãnh đạo qua các thời kỳ và thành tích của " + title)}</div>`);
    }));
    bindJumps();
    if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView(), 60);
  }

  /* ================= GIAN 3: TRI ÂN ================= */
  function pageTriAn() {
    const t = D.lietSi;
    app.innerHTML = `<div class="tri-an">` + gianHead("tri-an") + `
      <section class="section"><div class="wrap">
        <div class="candle-row">🕯️ 🕯️ 🕯️</div>
        <h2 class="center">${esc(t.tieuDe)}</h2>
        <p class="center lead-dark">${esc(t.loiTuong)}</p>
        <div class="memorial">${panoFigure(t.pano, "Bảng “Những liệt sĩ là cựu học sinh trường Hoàng Văn Thụ đã hy sinh trong các cuộc chiến đấu bảo vệ Tổ quốc”", "Bấm để phóng to từng gương mặt")}</div>
        ${t.chanDung && t.chanDung.length ? `<h3 class="center">Những gương mặt</h3><div class="wall">${t.chanDung.map((a, i) => `<div class="wall-face" data-zoom="${esc("anh/liet-si/" + a + ".jpg")}" data-cap="Liệt sĩ – cựu học sinh (đang cập nhật họ tên)"><img src="anh/liet-si/${esc(a)}.jpg" alt="Liệt sĩ ${i + 1}" loading="lazy"></div>`).join("")}</div>` : ""}
        <h3 class="center" style="margin-top:40px">Danh sách liệt sĩ là cựu học sinh của trường</h3>
        ${t.danhSach.length ? `<div class="filters"><input class="chip" id="lsQ" type="search" placeholder="Tìm tên, quê quán, năm…" style="min-width:260px"></div><div class="table-wrap"><table class="tbl"><thead><tr><th>STT</th><th>Họ và tên</th><th>Năm sinh</th><th>Quê quán</th><th>Năm nhập ngũ</th><th>Năm hy sinh</th></tr></thead>
          <tbody id="lsBody"></tbody></table></div><p class="muted center"><em>${esc(t.ghiChu)}</em></p>`
          : capNhat("họ tên, năm sinh, quê quán, đơn vị và nơi hy sinh của từng liệt sĩ", "Danh sách đang được nhập lại từ bảng in trong phòng truyền thống.")}
      </div></section></div>`;
    const body = $("#lsBody");
    if (!body) return;
    const draw = () => {
      const q = norm($("#lsQ").value.trim());
      const rows = t.danhSach.map((r, i) => [i, r]).filter(([, r]) => !q || norm(Object.values(r).join(" ")).includes(q));
      body.innerHTML = rows.map(([i, r]) => `<tr><td>${i + 1}</td><td><strong>${esc(r.ten)}</strong></td><td>${orCN(r.namSinh)}</td><td>${orCN(r.queQuan)}</td><td>${orCN(r.nhapNgu)}</td><td>${orCN(r.hySinh)}</td></tr>`).join("") || `<tr><td colspan="6" class="center muted">Không tìm thấy</td></tr>`;
    };
    $("#lsQ").addEventListener("input", draw);
    draw();
  }

  /* ================= GIAN 4: VINH QUANG ================= */
  function pageVinhQuang() {
    const v = D.vinhQuang;
    let cap = v.danhHieuTheoCap[0].cap;
    app.innerHTML = gianHead("vinh-quang", subNav([["phan-thuong", "Phần thưởng cao quý"], ["danh-hieu", "Danh hiệu theo cấp"], ["co-thi-dua", "Cờ thi đua, tổ chuyên môn"], ["ca-nhan", "Danh hiệu cá nhân"], ["hoc-sinh-gioi", "Học sinh giỏi"]])) + `
      <section class="section" id="phan-thuong"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Những phần thưởng cao quý</div><h2>Từ Huân chương Lao động đến Anh hùng Lao động</h2></div>
        <div class="medal-line">${v.phanThuong.map((p) => `
          <div class="medal-step ${p.noiBat ? "top" : ""}"><div class="medal-ico">${p.noiBat ? "🌟" : "🎖️"}</div><div class="medal-year">${esc(p.nam)}</div><div class="medal-name">${esc(p.ten)}</div></div>`).join("")}</div>
        <div class="grid-2">${v.panos.map((p) => panoFigure(p.anh, p.chuThich)).join("")}</div>
      </div></section>

      <section class="section alt" id="danh-hieu"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Thành tích vẻ vang</div><h2>Các danh hiệu của nhà trường</h2>
          <p>Chọn cấp để xem danh hiệu theo từng năm.</p></div>
        <div class="filters" id="capF">${v.danhHieuTheoCap.map((c) => `<button class="chip ${c.cap === cap ? "on" : ""}" data-c="${esc(c.cap)}">${esc(c.cap)} (${c.ds.length})</button>`).join("")}</div>
        <div id="dhList"></div>
        <p class="muted center"><em>${esc(v.ghiChuDanhHieu)}</em></p>
      </div></section>

      <section class="section" id="co-thi-dua"><div class="wrap">
        <div class="two-col">
          <div><div class="eyebrow">Cờ thi đua các dịp kỷ niệm</div><h2>“Dạy tốt – Học tốt”</h2>
            <ul class="flags">${v.coThiDua.map((c) => `<li>🚩 ${esc(c)}</li>`).join("")}</ul>
            <h3 style="margin-top:28px">Tổ chuyên môn được khen thưởng</h3>
            <ul class="flags">${v.toChuyenMon.map((c) => `<li>🎖️ ${esc(c)}</li>`).join("")}</ul>
          </div>
          <div class="stack">${v.panosCo.map((p) => panoFigure(p.anh, p.chuThich)).join("")}</div>
        </div>
      </div></section>

      <section class="section alt" id="ca-nhan"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Danh hiệu cá nhân</div><h2>Thầy cô và cán bộ được tôn vinh</h2></div>
        <div class="count-grid">${v.caNhan.map((c) => `<div class="count-card"><b data-count="${esc(c.so)}">${esc(c.so)}</b><span>${esc(c.ten)}</span></div>`).join("")}</div>
        <p class="center"><a class="btn btn-red" href="#/con-nguoi/thay-co">Xem gương mặt thầy cô ở Gian 5 →</a></p>
      </div></section>

      <section class="section" id="hoc-sinh-gioi"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Học sinh giỏi</div><h2>Những mùa giải đáng nhớ</h2></div>
        ${D.giaiThuong.length ? "" : capNhat("danh sách học sinh đạt giải quốc tế, quốc gia, cấp tỉnh qua các năm", "Mỗi giải sẽ có: năm, họ tên, lớp, môn, cấp, giải. Có biểu đồ số giải theo năm và bộ lọc theo môn, cấp.")}
        <div class="grid-2">${v.panosHSG.map((p) => panoFigure(p.anh, p.chuThich)).join("")}</div>
      </div></section>`;
    function render() {
      const c = v.danhHieuTheoCap.find((x) => x.cap === cap);
      $("#dhList").innerHTML = c.ds.length ? `<div class="honors">${c.ds.map((h) => `<div class="honor"><div class="medal">${c.icon}</div><div class="honor-year">${esc(h.nam)}</div><h3>${esc(h.ten)}</h3></div>`).join("")}</div>` : capNhat("danh hiệu " + c.cap.toLowerCase());
    }
    $$("#capF .chip").forEach((b) => (b.onclick = () => { cap = b.dataset.c; $$("#capF .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
    bindJumps();
    countUp();
  }

  /* ================= GIAN 5: CON NGƯỜI ================= */
  const CN_TABS = [["lanh-dao", "Lãnh đạo qua các thời kỳ"], ["thay-co", "Thầy cô"], ["cuu-hoc-sinh", "Cựu học sinh tiêu biểu"], ["the-he", "Các thế hệ học sinh"]];
  function pageConNguoi(sub) {
    sub = CN_TABS.some((t) => t[0] === sub) ? sub : "lanh-dao";
    app.innerHTML = gianHead("con-nguoi", `<nav class="subnav">${CN_TABS.map(([id, t]) => `<a href="#/con-nguoi/${id}" class="${id === sub ? "on" : ""}">${esc(t)}</a>`).join("")}</nav>`) + `<div id="cnBody"></div>`;
    ({ "lanh-dao": cnLanhDao, "thay-co": cnThayCo, "cuu-hoc-sinh": cnCuuHS, "the-he": cnTheHe })[sub]($("#cnBody"));
  }

  function cnLanhDao(box) {
    const L = D.lanhDao;
    const roles = ["Hiệu trưởng", "Phó Hiệu trưởng", "Bí thư Đảng ủy / Chi bộ", "Bí thư Đoàn trường", "Chủ tịch Công đoàn"];
    box.innerHTML = `<section class="section"><div class="wrap">
      <div class="page-head" style="padding-top:0"><h2>Lãnh đạo nhà trường qua các thời kỳ</h2>
        <p>Biểu đồ nhiệm kỳ cho biết ai giữ chức vụ nào trong từng giai đoạn. Bấm vào thanh hoặc ảnh để xem tiểu sử.</p></div>
      ${L.length ? `<div class="gantt" id="gantt"></div><div class="people" id="people"></div>` :
        `<div class="role-grid">${roles.map((r) => `<div class="role-card"><div class="ico">🏛️</div><h3>${esc(r)}</h3><p class="muted">Danh sách theo nhiệm kỳ: họ tên, ảnh, từ năm – đến năm.</p>${CN}</div>`).join("")}</div>
         ${capNhat("danh sách Hiệu trưởng, Phó Hiệu trưởng, Bí thư, Bí thư Đoàn, Chủ tịch Công đoàn qua các nhiệm kỳ")}`}
    </div></section>`;
    if (!L.length) return;
    const nowY = new Date().getFullYear(), dated = L.filter((p) => p.tu);
    if (dated.length) {
      const minY = Math.min(...dated.map((p) => p.tu)), span = nowY - minY;
      $("#gantt").innerHTML = [...dated].sort((a, b) => a.tu - b.tu).map((p) => {
        const l = ((p.tu - minY) / span) * 100, w = (((p.den ?? nowY) - p.tu) / span) * 100;
        return `<div class="gantt-row"><div class="gantt-name">${esc(p.ten)}</div><div class="gantt-track"><div class="gantt-bar" data-p="${L.indexOf(p)}" style="left:${l}%;width:${w}%">${esc(p.chucVu)} · ${term(p)}</div></div></div>`;
      }).join("");
    } else $("#gantt").remove();
    $("#people").innerHTML = L.map((p) => `<div class="person" data-p="${L.indexOf(p)}">${photo(p.anh, "Ảnh chân dung", "👤")}<div class="person-body"><div class="person-role">${esc(p.chucVu)}</div><h3>${esc(p.ten)}</h3><div class="person-term">${p.tu ? term(p) : esc(p.ghiChu || "Nhiệm kỳ: đang cập nhật")}</div></div></div>`).join("");
    box.querySelector(".wrap").insertAdjacentHTML("beforeend", capNhat("lãnh đạo các nhiệm kỳ trước (Hiệu trưởng, Phó Hiệu trưởng, Bí thư Đảng ủy, Bí thư Đoàn, Chủ tịch Công đoàn)", "Hiện mới có Ban giám hiệu ghi trên pano Cơ sở vật chất và đội ngũ."));
    $$("[data-p]").forEach((el) => (el.onclick = () => {
      const p = L[+el.dataset.p];
      openModal(`<div class="modal-person">${photo(p.anh, "Ảnh chân dung", "👤")}<div><div class="person-role">${esc(p.chucVu)}</div><h2>${esc(p.ten)}</h2><p class="muted">${p.tu ? "Nhiệm kỳ: " + term(p) : esc(p.ghiChu || "Nhiệm kỳ: đang cập nhật")}</p>${p.tieuSu ? `<p>${esc(p.tieuSu)}</p>` : capNhat("tiểu sử")}</div></div>`);
    }));
  }

  function cnThayCo(box) {
    const T = D.thayCo;
    box.innerHTML = `<section class="section"><div class="wrap">
      <div class="page-head" style="padding-top:0"><h2>Những gương mặt xuất sắc</h2>
        <p>Nhà giáo Nhân dân, Nhà giáo Ưu tú và giáo viên dạy giỏi cấp tỉnh của nhà trường.</p></div>
      <div class="count-grid">${D.vinhQuang.caNhan.filter((c) => c.thayCo).map((c) => `<div class="count-card"><b>${esc(c.so)}</b><span>${esc(c.ten)}</span></div>`).join("")}</div>
      ${panoFigure("p08-guong-mat-xuat-sac", "Pano “Những gương mặt xuất sắc”: hàng trên là những danh hiệu cao quý, phía dưới là giáo viên giỏi cấp tỉnh", "Bấm để phóng to")}
      ${T.length ? `<div class="people">${T.map((t) => `<div class="person">${photo(t.anh, "Ảnh chân dung", "👤")}<div class="person-body"><div class="person-role">${esc(t.mon || "")}</div><h3>${esc(t.ten)}</h3>${t.danhHieu ? `<span class="badge">${esc(t.danhHieu)}</span>` : ""}</div></div>`).join("")}</div>`
        : capNhat("họ tên, bộ môn, năm công tác và danh hiệu của từng thầy cô", "Trang sẽ nhóm thầy cô theo giai đoạn và tổ bộ môn, bấm vào ảnh để xem thông tin.")}
    </div></section>`;
  }

  function cnCuuHS(box) {
    const C = D.cuuHocSinh;
    box.innerHTML = `<section class="section"><div class="wrap">
      <div class="page-head" style="padding-top:0"><h2>Gương mặt cựu học sinh tiêu biểu qua các thời kỳ</h2>
        <p>Những người con của mái trường Hoàng Văn Thụ đã và đang đóng góp cho quê hương, đất nước.</p></div>
      ${panoFigure("p15-cuu-hs-trai-nghiem", "Pano “Gương mặt cựu học sinh tiêu biểu qua các thời kỳ” (phần trên)", "Bấm để phóng to")}
      ${C.length ? "" : capNhat("họ tên, khóa học, công việc và thành tựu của từng cựu học sinh tiêu biểu", "Mỗi người sẽ có một thẻ chân dung kèm vài dòng giới thiệu và lời nhắn gửi đàn em.")}
    </div></section>`;
  }

  function cnTheHe(box) {
    box.innerHTML = `<section class="section"><div class="wrap">
      <div class="page-head" style="padding-top:0"><h2>Các thế hệ học sinh</h2><p>Ảnh tập thể, danh sách lớp theo từng khóa.</p></div>
      ${D.theHe.length ? "" : capNhat("danh sách các khóa học sinh, ảnh tập thể và gương mặt tiêu biểu từng khóa")}
      <div class="grid-2">${panoFigure("p09-co-cau-to-chuc", "Ảnh tập thể thầy và trò trước tòa nhà chính (pano Cơ cấu tổ chức)")}${panoFigure("p16-hien-vat-anh-tap-the", "Ảnh tập thể thầy và trò treo trong phòng truyền thống")}</div>
      <p class="center"><a class="btn btn-red" href="#/ky-uc">Xem album “Thầy và trò qua các năm” ở Gian 7 →</a></p>
    </div></section>`;
  }

  /* ================= GIAN 6: ĐỜI SỐNG & GIAN 7: KÝ ỨC ================= */
  function albumCards(list) {
    return `<div class="albums">${list.map((a) => `
      <a class="album" href="#/${esc(a.gian)}/${esc(a.id)}">
        <div class="album-cover"><img src="${esc(thumb(a.anh[0]))}" alt="${esc(a.ten)}" loading="lazy"><span class="album-count">${a.anh.length} ảnh</span></div>
        <div class="album-body"><h3>${esc(a.ten)}</h3><p>${esc(a.moTa)}</p></div></a>`).join("")}</div>`;
  }
  function albumPage(gianId, a) {
    app.innerHTML = gianHead(gianId) + `
      <section class="section"><div class="wrap">
        <a class="back" href="#/${esc(gianId)}">← Về ${esc(gianOf(gianId).ten)}</a>
        <h2>${esc(a.ten)}</h2><p class="lead-ink">${esc(a.moTa)}</p>
        ${a.bang ? `<div class="table-wrap"><h3>${esc(a.bang.tieuDe)}</h3><table class="tbl"><thead><tr>${a.bang.cot.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${a.bang.dong.map((r) => `<tr>${r.map((c) => `<td>${orCN(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${a.bang.ghiChu ? `<p class="muted"><em>${esc(a.bang.ghiChu)}</em></p>` : ""}</div>` : ""}
        <div class="stack">${a.anh.map((f, i) => panoFigure(f, `${a.ten}${a.anh.length > 1 ? " – pano " + (i + 1) : ""}`, "Bấm để phóng to, bấm tiếp để xem kỹ từng ảnh nhỏ")).join("")}</div>
        ${capNhat("chú thích từng bức ảnh (năm, dịp, người trong ảnh)", "Các ảnh nhỏ trên pano sẽ được chụp, tách riêng và ghi chú thích.")}
      </div></section>`;
  }
  function pageDoiSong(sub) {
    const list = D.albums.filter((a) => a.gian === "doi-song");
    const a = list.find((x) => x.id === sub);
    if (a) return albumPage("doi-song", a);
    app.innerHTML = gianHead("doi-song") + `<section class="section"><div class="wrap">${albumCards(list)}</div></section>`;
  }
  function pageKyUc(sub) {
    const list = D.albums.filter((a) => a.gian === "ky-uc");
    const a = list.find((x) => x.id === sub);
    if (a) return albumPage("ky-uc", a);
    app.innerHTML = gianHead("ky-uc", subNav([["album", "Album thầy trò"], ["hien-vat", "Hiện vật"], ["luu-but", "Sổ lưu bút"]])) + `
      <section class="section" id="album"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Album</div><h2>Những hình ảnh thầy và trò qua các năm</h2></div>
        ${albumCards(list)}
      </div></section>
      <section class="section alt" id="hien-vat"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Hiện vật</div><h2>Hiện vật trong phòng truyền thống</h2>
          <p>Bấm vào từng hiện vật để xem ảnh lớn.</p></div>
        <div class="artifacts">${D.hienVat.map((h) => `<figure class="artifact">${photo(thumb(h.anh), h.ten, "🏺", full(h.anh))}<figcaption><strong>${esc(h.ten)}</strong><span class="muted">${h.moTa ? esc(h.moTa) : "Nguồn gốc, năm, người trao tặng: đang cập nhật"}</span></figcaption></figure>`).join("")}</div>
      </div></section>
      <section class="section" id="luu-but"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Sổ lưu bút</div><h2>Lời nhắn gửi mái trường</h2></div>
        ${capNhat("sổ lưu bút trực tuyến", "Khách tham quan và cựu học sinh sẽ có thể để lại lời nhắn, gửi ảnh, nhận diện người trong ảnh; nhà trường duyệt trước khi hiển thị.")}
      </div></section>`;
    bindJumps();
  }

  /* ================= TRA CỨU ================= */
  function pageSearch() {
    const v = D.vinhQuang;
    const idx = [
      ...D.gian.map((g) => ({ kind: "Gian " + g.so, title: g.ten, sub: g.moTa, go: "#/" + g.id })),
      ...D.chang.map((c, i) => ({ kind: "Hành trình", title: c.ten, sub: `Chặng ${i + 1} · ${c.nam} · ${c.tomTat}`, fn: () => { location.hash = "#/hanh-trinh"; setTimeout(() => showStop(i), 120); } })),
      ...D.hoangVanThu.moc.map((m) => ({ kind: "Hoàng Văn Thụ", title: m.thoiGian, sub: m.noiDung, go: "#/nguon-coi" })),
      ...v.phanThuong.map((p) => ({ kind: "Phần thưởng", title: p.ten, sub: "Năm " + p.nam, go: "#/vinh-quang" })),
      ...v.danhHieuTheoCap.flatMap((c) => c.ds.map((h) => ({ kind: "Danh hiệu " + c.cap.toLowerCase(), title: h.ten, sub: "Năm " + h.nam, go: "#/vinh-quang" }))),
      ...v.coThiDua.map((c) => ({ kind: "Cờ thi đua", title: c, sub: "", go: "#/vinh-quang" })),
      ...D.coCau.toChuyenMon.map((t) => ({ kind: "Tổ chuyên môn", title: t, sub: "Cơ cấu tổ chức", go: "#/nguon-coi/co-cau" })),
      ...D.coCau.doanThe.map((t) => ({ kind: "Đoàn thể", title: t, sub: "Cơ cấu tổ chức", go: "#/nguon-coi/co-cau" })),
      ...D.lanhDao.map((p) => ({ kind: "Lãnh đạo", title: p.ten, sub: `${p.chucVu} · ${term(p)}`, go: "#/con-nguoi/lanh-dao" })),
      ...D.thayCo.map((t) => ({ kind: "Thầy cô", title: t.ten, sub: t.mon || "", go: "#/con-nguoi/thay-co" })),
      ...D.lietSi.danhSach.map((r) => ({ kind: "Liệt sĩ", title: r.ten, sub: [r.namSinh && "Sinh " + r.namSinh, r.queQuan, r.hySinh && "Hy sinh " + r.hySinh].filter(Boolean).join(" · "), go: "#/tri-an" })),
      ...D.albums.map((a) => ({ kind: "Album", title: a.ten, sub: a.moTa, go: `#/${a.gian}/${a.id}` })),
      ...D.albums.filter((a) => a.bang).flatMap((a) => a.bang.dong.map((r) => ({ kind: a.ten, title: String(r[1] || ""), sub: r.slice(2).join(" · "), go: `#/${a.gian}/${a.id}` }))),
      ...D.hienVat.map((h) => ({ kind: "Hiện vật", title: h.ten, sub: h.moTa || "", go: "#/ky-uc" }))
    ];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Tra cứu</div><h1>Tìm trong phòng truyền thống</h1>
        <p>Gõ tên người, danh hiệu, năm hay sự kiện. Không cần gõ dấu.</p></div>
      <div class="wrap">
        <div class="search-box"><input id="q" type="search" placeholder="Ví dụ: Huân chương, 1997, Anh hùng, đối ngoại…" autofocus></div>
        <div class="results" id="res"></div>
      </div>`;
    const hl = (text, q) => {
      if (!q) return esc(text);
      const n = norm(text), i = n.indexOf(q);
      if (i < 0) return esc(text);
      return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
    };
    function render() {
      const q = norm($("#q").value.trim());
      const hits = q ? idx.filter((r) => norm(r.title + " " + r.sub + " " + r.kind).includes(q)) : idx.slice(0, 12);
      $("#res").innerHTML = (q ? `<p class="muted">${hits.length} kết quả</p>` : `<p class="muted">Một vài mục gợi ý:</p>`) +
        hits.map((r, i) => `<div class="result" data-h="${i}"><span class="kind">${esc(r.kind)}</span><div><strong>${hl(r.title, q)}</strong><div class="muted" style="font-size:14px">${hl(r.sub, q)}</div></div></div>`).join("");
      $$("[data-h]").forEach((el) => (el.onclick = () => { const h = hits[+el.dataset.h]; h.fn ? h.fn() : (location.hash = h.go); }));
    }
    $("#q").addEventListener("input", render);
    render();
  }

  /* ================= THAM QUAN CÓ HƯỚNG DẪN ================= */
  const TOUR = () => D.gian.map((g) => g.id);
  const tourOn = () => sessionStorage.getItem("tour") === "1";
  function tourStart() { sessionStorage.setItem("tour", "1"); location.hash = "#/" + TOUR()[0]; route(); }
  function tourStop() { sessionStorage.removeItem("tour"); $("#tourBar").hidden = true; }
  function tourBar(r) {
    const bar = $("#tourBar");
    const id = r.split("/")[0];
    const i = TOUR().indexOf(id);
    if (!tourOn() || i < 0 || r.includes("/") && id !== "con-nguoi") { bar.hidden = true; return; }
    const g = D.gian[i];
    bar.hidden = false;
    bar.innerHTML = `<div class="tour-prog">${D.gian.map((x, k) => `<span class="${k <= i ? "on" : ""}"></span>`).join("")}</div>
      <div class="tour-main"><div><div class="tour-step">Tham quan có hướng dẫn · Gian ${g.so}/${D.gian.length}</div><strong>${esc(g.ten)}</strong> <span class="tour-text">${esc(g.thuyetMinh || g.moTa)}</span></div>
      <div class="tour-btns">${i > 0 ? `<a class="chip" href="#/${TOUR()[i - 1]}">← Trước</a>` : ""}
        ${i < TOUR().length - 1 ? `<a class="btn btn-gold" href="#/${TOUR()[i + 1]}">Gian tiếp: ${esc(D.gian[i + 1].ten)} →</a>` : `<button class="btn btn-gold" id="tourEnd">Kết thúc tham quan ✓</button>`}
        <button class="chip" id="tourX" title="Thoát">✕</button></div></div>`;
    $("#tourX").onclick = tourStop;
    const end = $("#tourEnd");
    if (end) end.onclick = () => { tourStop(); location.hash = "#/"; };
  }

  /* ================= ĐIỀU HƯỚNG ================= */
  const ALIAS = { "hoang-van-thu": "nguon-coi/hvt", "lanh-dao": "con-nguoi/lanh-dao", "thay-co": "con-nguoi/thay-co", "the-he": "con-nguoi/the-he", "thanh-tich": "vinh-quang" };
  function route() {
    const h = location.hash;
    if (h && !h.startsWith("#/")) return; // neo trong trang
    let r = h.replace(/^#\/?/, "");
    if (ALIAS[r]) { location.replace("#/" + ALIAS[r]); return; }
    const [base, sub] = r.split("/");
    if (roadCleanup) { roadCleanup(); roadCleanup = null; }
    closeModal();
    window.scrollTo(0, 0);
    switch (base) {
      case "": pageHome(false); break;
      case "hanh-trinh": pageHome(true); break;
      case "nguon-coi": pageNguonCoi(sub); break;
      case "tri-an": pageTriAn(); break;
      case "vinh-quang": pageVinhQuang(); break;
      case "con-nguoi": pageConNguoi(sub); break;
      case "doi-song": pageDoiSong(sub); break;
      case "ky-uc": pageKyUc(sub); break;
      case "tra-cuu": pageSearch(); break;
      default: pageHome(false);
    }
    const navKey = base === "hanh-trinh" ? "" : base;
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.r === navKey));
    $("#nav").classList.remove("open");
    tourBar(r);
  }
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  window.addEventListener("hashchange", route);
  route();
})();
