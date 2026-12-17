(function () {
  "use strict";
  const D = window.PTT;
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const upd = (what) => `<div class="updating"><span>⏳</span><div>Đang cập nhật thông tin về ${esc(what)}.</div></div>`;

  /* Ảnh: nếu chưa có đường dẫn thì hiện khung "Ảnh đang cập nhật".
     zoom = true: bấm vào để xem ảnh lớn. */
  function photo(src, label, ico = "🖼️", zoom = true) {
    if (!src) return `<div class="ph"><span class="ph-label"><span class="ph-ico">${ico}</span>Ảnh đang cập nhật</span></div>`;
    return `<div class="ph has-img"${zoom ? ` data-zoom="${esc(src)}" data-cap="${esc(label)}"` : ""}><img src="${esc(src)}" alt="${esc(label)}" loading="lazy"></div>`;
  }
  const term = (p) => (p.tu ? `${p.tu} – ${p.den ?? "nay"}` : "Nhiệm kỳ đang cập nhật");

  /* ---------------- Modal + xem ảnh lớn ---------------- */
  const modal = $("#modal");
  function openModal(html, wide) {
    $("#modalBody").innerHTML = html;
    modal.classList.toggle("wide", !!wide);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    bindZoom(modal);
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.closest(".modal-content a[href^='#/']")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  function showImage(src, cap) {
    openModal(`<figure class="lightbox"><img src="${esc(src)}" alt="${esc(cap)}">
      <figcaption>${esc(cap)} · <a href="${esc(src)}" target="_blank" rel="noopener">Mở ảnh gốc ↗</a></figcaption></figure>`, true);
  }
  function bindZoom(root = document) {
    $$("[data-zoom]", root).forEach((el) => {
      if (el.dataset.bound) return;
      el.dataset.bound = 1;
      el.onclick = (e) => { e.stopPropagation(); showImage(el.dataset.zoom, el.dataset.cap || ""); };
    });
  }

  /* ---------------- Khung chung cho mỗi gian ---------------- */
  const gianById = Object.fromEntries(D.gian.map((g) => [g.id, g]));
  function gianHead(id, intro, theme = "") {
    const g = gianById[id];
    return `<section class="gian-head ${theme}"><div class="wrap">
      <div class="eyebrow">Gian ${g.so} / ${D.gian.length}</div>
      <h1>${g.ico} ${esc(g.ten)}</h1>
      <p>${intro}</p></div></section>`;
  }
  function tourBar(id) {
    const i = D.gian.findIndex((g) => g.id === id);
    const prev = D.gian[i - 1], next = D.gian[i + 1];
    const href = (g) => (g.id === "hanh-trinh" ? "#/hanh-trinh" : "#/" + g.id);
    return `<nav class="tour-bar">
      <div class="tour-dots">${D.gian.map((g) => `<a href="${href(g)}" class="${g.id === id ? "on" : ""}" title="Gian ${g.so}: ${esc(g.ten)}">${g.so}</a>`).join("")}</div>
      <div class="tour-btns">
        ${prev ? `<a class="btn btn-ghost-dark" href="${href(prev)}">← ${esc(prev.ten)}</a>` : `<a class="btn btn-ghost-dark" href="#/">← Sảnh đón</a>`}
        ${next ? `<a class="btn btn-red" href="${href(next)}">Gian tiếp: ${esc(next.ten)} →</a>` : `<a class="btn btn-red" href="#/tra-cuu">Kết thúc · Tra cứu 🔍</a>`}
      </div></nav>`;
  }
  const block = (eyebrow, title, body, cls = "") => `<section class="block ${cls}"><div class="wrap">
      <div class="block-head"><div class="eyebrow">${eyebrow}</div><h2>${title}</h2></div>${body}</div></section>`;
  const gallery = (items) => `<div class="gallery">${items.map((it) => `<figure>${photo(it.anh, it.chuThich || it.ten)}<figcaption>${it.ten ? `<strong>${esc(it.ten)}</strong><br>` : ""}${esc(it.chuThich || it.moTa || "")}</figcaption></figure>`).join("")}</div>`;
  const panoLink = (n) => `<a class="pano-link" data-zoom="anh/pano/pano-${String(n).padStart(2, "0")}.jpg" data-cap="Ảnh chụp pano: ${esc(D.pano[n - 1])}">📌 Xem ảnh pano “${esc(D.pano[n - 1])}”</a>`;

  /* ================= SẢNH ĐÓN + HÀNH TRÌNH (TRANG CHỦ) ================= */
  function showStop(i) {
    const c = D.chang[i];
    openModal(`${photo(c.anh, c.ten)}
      <div class="modal-content">
        <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}</div>
        <h2>${esc(c.ten)}</h2>
        <p>${esc(c.chiTiet)}</p>
        <div class="links">${(c.lienKet || []).map((k) => `<a class="btn btn-red" href="#/${k}">${gianById[k] ? "Gian " + gianById[k].so + ": " + esc(gianById[k].ten) : k} →</a>`).join("")}</div>
        <div class="links">
          ${i > 0 ? `<button class="chip" data-stop="${i - 1}">← Chặng trước</button>` : ""}
          ${i < D.chang.length - 1 ? `<button class="chip" data-stop="${i + 1}">Chặng tiếp →</button>` : ""}
        </div>
      </div>`);
    $$("[data-stop]", modal).forEach((b) => (b.onclick = () => showStop(+b.dataset.stop)));
  }

  function pageHome(scrollToRoad) {
    const t = D.truong;
    const tuoi = new Date().getFullYear() - t.namThanhLap;
    app.innerHTML = `
      <section class="hero hero-photo" style="--bg:url('${esc(t.anhSanh)}')">
        <div class="eyebrow">Phòng truyền thống số</div>
        <h1>${esc(t.ten)}</h1>
        <div class="slogan">“${esc(t.khauHieu)}”</div>
        <p class="lead">${esc(t.gioiThieu)}</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#/nguon-coi">▶ Tham quan có hướng dẫn</a>
          <a class="btn btn-ghost" href="#kham-pha" data-scroll="kham-pha">🧭 Tự khám phá</a>
        </div>
        <p class="hero-note">Tham quan có hướng dẫn: đi lần lượt qua 7 gian, khoảng 10 phút.</p>
        <svg class="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" fill="#f8f3e6"/></svg>
      </section>
      <div class="stats">${t.soLieu.map((s) => `<div class="stat"><b data-count="${esc(s.so)}">${esc(s.so)}</b><span>${esc(s.nhan)}</span></div>`).join("")}
        <div class="stat"><b>${tuoi}</b><span>năm xây dựng và phát triển</span></div></div>

      <section class="section" id="kham-pha" style="padding-top:40px">
        <div class="wrap">
          <div class="page-head" style="padding-top:0"><div class="eyebrow">Tự khám phá</div><h2>Bảy gian của phòng truyền thống</h2>
            <p>Mỗi gian kể một phần câu chuyện của nhà trường. Bấm vào gian bất kỳ để vào xem.</p></div>
          <div class="tiles gian-tiles">${D.gian.map((g) => `
            <a class="tile" href="${g.id === "hanh-trinh" ? "#road" : "#/" + g.id}" ${g.id === "hanh-trinh" ? 'data-scroll="road"' : ""}>
              <div class="tile-num">Gian ${g.so}</div><div class="ico">${g.ico}</div><h3>${esc(g.ten)}</h3><p>${esc(g.moTa)}</p></a>`).join("")}
            <a class="tile tile-search" href="#/tra-cuu"><div class="tile-num">Tra cứu</div><div class="ico">🔍</div><h3>Tìm nhanh</h3><p>Tên người, năm, danh hiệu, sự kiện. Gõ không dấu cũng được.</p></a>
          </div>
        </div>
      </section>

      <div class="road-intro" id="road">
        <div class="eyebrow">Gian 2 · Hành trình</div>
        <h2>Con đường ${tuoi} năm, qua ${D.chang.length} chặng</h2>
        <p>Theo pano “Tóm tắt lịch sử nhà trường”. Cuộn xuống để đi tiếp, bấm vào từng chặng để xem chi tiết.</p>
      </div>
      <div class="road" id="roadEl">
        <svg class="road-svg" id="roadSvg"></svg>
        ${D.chang.map((c, i) => `
          <div class="stop ${i % 2 === 0 ? "left" : "right"}" data-i="${i}">
            <div class="stop-pin">${esc(c.nam)}</div>
            <article class="stop-card" data-open="${i}">
              ${photo(c.anh, c.ten, "🖼️", false)}
              <div class="stop-body">
                <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}</div>
                <h3>${esc(c.ten)}</h3>
                <p>${esc(c.tomTat)}</p>
                <span class="more">Xem chi tiết →</span>
              </div>
            </article>
          </div>`).join("")}
        <div class="road-end"><div class="flag">🚩</div><h3>Và con đường vẫn tiếp tục…</h3></div>
      </div>
      ${tourBar("hanh-trinh")}`;

    $$("[data-open]").forEach((el) => (el.onclick = () => showStop(+el.dataset.open)));
    $$("[data-scroll]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); $("#" + a.dataset.scroll).scrollIntoView({ behavior: "smooth" }); }));
    drawRoad();
    if (scrollToRoad) setTimeout(() => $("#road").scrollIntoView(), 50);
  }

  /* Vẽ con đường uốn khúc nối các chặng, tô dần màu vàng khi cuộn */
  let roadCleanup = null;
  function drawRoad() {
    const road = $("#roadEl"), svg = $("#roadSvg");
    const stops = $$(".stop", road);
    const mobile = () => window.innerWidth <= 760;

    function layout() {
      const W = road.clientWidth, H = road.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const pts = stops.map((s, i) => {
        const x = mobile() ? 34 + 24 : (i % 2 === 0 ? W * 0.74 : W * 0.26);
        const y = s.offsetTop + s.offsetHeight / 2;
        const pin = $(".stop-pin", s);
        pin.style.setProperty("--x", mobile() ? "58px" : x + "px");
        return [x, y];
      });
      const startX = mobile() ? 58 : W / 2;
      const endY = H - 110;
      let d = `M ${startX} 30`;
      let prev = [startX, 30];
      [...pts, [startX, endY]].forEach((p) => {
        const my = (prev[1] + p[1]) / 2;
        d += ` C ${prev[0]} ${my}, ${p[0]} ${my}, ${p[0]} ${p[1]}`;
        prev = p;
      });
      svg.innerHTML = `
        <path class="road-edge" d="${d}"/><path class="road-bed" d="${d}"/>
        <path class="road-dash" d="${d}"/><path class="road-progress" id="roadProg" d="${d}"/>`;
      const prog = $("#roadProg");
      const len = prog.getTotalLength();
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

  /* ================= GIAN 1 – NGUỒN CỘI ================= */
  function pageNguonCoi() {
    const h = D.hoangVanThu, cc = D.coCau, a = D.anhQuaCacThoiKy;
    app.innerHTML = gianHead("nguon-coi", "Nơi bắt đầu câu chuyện: người mà trường vinh dự mang tên, chặng đường hình thành, bộ máy và đội ngũ hôm nay.") + `
      ${block("Người mang tên trường", "Đồng chí Hoàng Văn Thụ (1909 – 1944)", `
        <div class="split">
          <div>${photo(h.anh, "Chân dung đồng chí Hoàng Văn Thụ", "⭐")}</div>
          <div><p>${esc(h.tieuSuPano)}</p>
            <div class="quote-box">“${esc(h.cauNoi)}”<small>${esc(h.cauNoiNguon)}</small></div>
            <a class="btn btn-red" href="#/hoang-van-thu">Đọc tiểu sử đầy đủ →</a> ${panoLink(3)}</div>
        </div>`)}
      ${block("Tóm tắt lịch sử nhà trường", "Từ Mường Vang 1947 đến hôm nay", `
        <div class="compare" id="cmp">
          <img src="${esc(a[3].anh)}" alt="Trường hôm nay">
          <div class="compare-old"><img src="${esc(a[1].anh)}" alt="Trường xưa"></div>
          <div class="compare-handle"><span>⇆</span></div>
          <span class="compare-tag l">Xưa</span><span class="compare-tag r">Nay</span>
        </div>
        <p class="muted center small">Kéo thanh ở giữa để so sánh ảnh trường xưa và nay. Đang cập nhật thông tin về năm chụp ảnh xưa.</p>
        <div class="prose">${D.tomTatLichSu.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="center"><a class="btn btn-red" href="#/hanh-trinh">Đi theo con đường lịch sử (Gian 2) →</a> ${panoLink(1)}</div>
        <h3 class="sub">Ngôi trường qua các thời kỳ</h3>
        ${gallery(a)}`)}
      ${block("Cơ cấu tổ chức", "Bộ máy nhà trường", `
        <div class="org">
          <div class="org-row"><div class="org-node dang">Đảng bộ · BCH Đảng ủy</div></div>
          <div class="org-row">${cc.dang.nhom.map((c) => `<div class="org-node small">${esc(c)}</div>`).join("")}</div>
          <div class="org-row"><div class="org-node bgh" data-go="lanh-dao">Ban giám hiệu</div></div>
          <div class="org-cols">
            <div><div class="org-node sub">Các tổ chuyên môn</div>${cc.toChuyenMon.map((t) => `<div class="org-leaf" data-go="to">${esc(t)}</div>`).join("")}</div>
            <div><div class="org-node sub">Tổ chức đoàn thể</div>${cc.doanThe.map((t) => `<div class="org-leaf" data-go="doan">${esc(t)}</div>`).join("")}</div>
          </div>
          <p class="muted center small">Bấm Ban giám hiệu để xem lãnh đạo, bấm tổ chuyên môn để xem ảnh các tổ, bấm đoàn thể để xem album hoạt động. ${panoLink(9)}</p>
        </div>`)}
      ${block("Cơ sở vật chất và đội ngũ", "Ngôi trường hôm nay", `
        <div class="cards3">
          <div class="card"><h3>👩‍🏫 Đội ngũ cán bộ, giáo viên</h3><ul>${D.doiNgu.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="card"><h3>🏫 Cơ sở vật chất</h3><ul>${D.coSoVatChat.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="card"><h3>🎯 Sứ mạng</h3><p>${esc(D.suMang)}</p><h3>🔭 Tầm nhìn</h3><p>${esc(D.tamNhin)}</p></div>
        </div>
        <p class="muted small">${esc(D.ghiChuSoLieu)}</p>
        ${photo("anh/tu-lieu/tap-the-2017.jpg", "Tập thể cán bộ, giáo viên nhà trường năm 2017")}`)}
      ${tourBar("nguon-coi")}`;
    $$("[data-go]").forEach((el) => (el.onclick = () => {
      const k = el.dataset.go;
      location.hash = k === "lanh-dao" ? "#/lanh-dao" : k === "to" ? "#/thay-co" : "#/doi-song";
    }));
    compareSlider($("#cmp"));
  }

  function compareSlider(box) {
    if (!box) return;
    const old = $(".compare-old", box), handle = $(".compare-handle", box);
    const set = (x) => {
      const r = box.getBoundingClientRect();
      const p = Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100));
      old.style.width = p + "%"; handle.style.left = p + "%";
      $("img", old).style.width = r.width + "px";
    };
    let drag = false;
    const start = (e) => { drag = true; set((e.touches ? e.touches[0] : e).clientX); };
    const move = (e) => { if (drag) set((e.touches ? e.touches[0] : e).clientX); };
    box.addEventListener("mousedown", start); box.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("mousemove", move); window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("mouseup", () => (drag = false)); window.addEventListener("touchend", () => (drag = false));
    const init = () => { const r = box.getBoundingClientRect(); set(r.left + r.width / 2); };
    $("img", box).complete ? init() : $("img", box).addEventListener("load", init);
    window.addEventListener("resize", init);
  }

  /* ================= ANH HÙNG HOÀNG VĂN THỤ ================= */
  function pageHVT() {
    const h = D.hoangVanThu;
    app.innerHTML = `
      <section class="hero-hvt"><div class="wrap hvt-grid">
        <div class="hvt-portrait">${photo(h.anh, "Chân dung đồng chí Hoàng Văn Thụ", "⭐")}</div>
        <div>
          <div class="eyebrow">Gian 1 · Người mà trường vinh dự mang tên</div>
          <h1>Hoàng Văn Thụ</h1>
          <div class="years">${esc(h.namSinhMat)}</div>
          <p style="font-size:18px;color:#f6e7c6">${esc(h.tomTat)}</p>
          <div class="quote">“${esc(h.cauNoi)}”</div>
          <div class="quote-src">— ${esc(h.cauNoiNguon)}</div>
        </div>
      </div></section>
      <section class="section"><div class="wrap">
        <div class="page-head" style="padding-top:0"><div class="eyebrow">Tiểu sử</div><h2>Những mốc son cuộc đời</h2></div>
        <div class="vtimeline">${h.moc.map((m) => `<div class="vt-item"><div class="vt-time">${esc(m.thoiGian)}</div><div>${esc(m.noiDung)}</div></div>`).join("")}</div>
        <div class="page-head"><div class="eyebrow">Theo pano trong phòng truyền thống</div><h2>Người cộng sản gan thép</h2></div>
        <div class="prose"><p>${esc(h.hySinhPano)}</p></div>
        <h3 class="sub">Hình ảnh</h3>
        ${gallery(h.hinhAnh)}
        <div class="sources"><strong>Nguồn:</strong> ${h.nguon.map((n) => n.url.startsWith("anh/") ? `<a data-zoom="${esc(n.url)}" data-cap="${esc(n.ten)}" href="javascript:void 0">${esc(n.ten)}</a>` : `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.ten)}</a>`).join(" · ")}.</div>
        <div class="center" style="margin-top:24px"><a class="btn btn-red" href="#/nguon-coi">← Về Gian 1: Nguồn cội</a></div>
      </div></section>`;
  }

  /* ================= GIAN 3 – TRI ÂN ================= */
  function pageTriAn() {
    const ls = D.lietSi;
    app.innerHTML = `<div class="tri-an">` + gianHead("tri-an", "Kính nhớ những người con của mái trường đã hy sinh trong các cuộc chiến đấu bảo vệ Tổ quốc.", "dark") + `
      <section class="block dark"><div class="wrap">
        <div class="candle">🕯️</div>
        <p class="center memorial-text">Những liệt sĩ là cựu học sinh Trường Hoàng Văn Thụ<br>đã hy sinh trong các cuộc chiến đấu bảo vệ Tổ quốc</p>
        <div class="memorial-wall" data-zoom="anh/tu-lieu/tuong-niem.jpg" data-cap="Bức tường chân dung liệt sĩ là cựu học sinh của trường"><img src="anh/tu-lieu/tuong-niem.jpg" alt="Chân dung các liệt sĩ là cựu học sinh"></div>
        <p class="muted-light center small">${esc(D.lietSiGhiChu)} Bấm vào ảnh để xem lớn.</p>
        <h2 class="center" style="margin-top:40px">Danh sách liệt sĩ</h2>
        ${ls.length ? `<p class="center muted-light">${ls.length} liệt sĩ · bấm vào tên để xem thông tin</p><div class="search-box"><input id="qls" type="search" placeholder="Tìm theo tên, quê quán, năm…"></div><div id="lsList" class="ls-list"></div>
          ${upd("việc đối chiếu danh sách với bảng gốc (tên được đọc từ ảnh chụp nên có thể còn sai chính tả), năm sinh, quê quán, năm nhập ngũ, năm hy sinh còn trống và ảnh chân dung của từng liệt sĩ")}`
          : upd("họ tên, năm sinh, quê quán, năm nhập ngũ và năm hy sinh của từng liệt sĩ (ảnh chụp pano hiện chưa đủ nét để đọc chính xác)")}
        <div class="ls-board" data-zoom="anh/tu-lieu/ds-liet-si.jpg" data-cap="Bảng danh sách những liệt sĩ là học sinh của trường (ảnh chụp pano)"><img src="anh/tu-lieu/ds-liet-si.jpg" alt="Bảng danh sách liệt sĩ"></div>
        <div class="center">${panoLink(3)}</div>
      </div></section></div>
      ${tourBar("tri-an")}`;
    if (ls.length) {
      const norm2 = (s) => norm(s);
      const render = () => {
        const q = norm2($("#qls").value.trim());
        const list = ls.filter((p) => !q || norm2(Object.values(p).join(" ")).includes(q));
        $("#lsList").innerHTML = list.map((p) => `<div class="ls-card" data-ls="${ls.indexOf(p)}"><div class="ls-num">${ls.indexOf(p) + 1}</div><h4>${esc(p.ten)}</h4><small>${esc(p.queQuan)}${p.queQuan && p.hySinh ? "<br>" : ""}${p.hySinh ? "Hy sinh năm " + esc(p.hySinh) : ""}</small></div>`).join("") || `<div class="empty">Không tìm thấy.</div>`;
        $$("[data-ls]").forEach((el) => (el.onclick = () => {
          const p = ls[+el.dataset.ls];
          openModal(`<div class="modal-person">${photo(p.anh, p.ten, "🕯️")}<div><div class="person-role">Liệt sĩ · số ${ls.indexOf(p) + 1} trên bảng danh sách</div><h2>${esc(p.ten)}</h2>
            <p>Năm sinh: ${esc(p.namSinh || "đang cập nhật")}<br>Quê quán: ${esc(p.queQuan || "đang cập nhật")}<br>Nhập ngũ: ${esc(p.nhapNgu || "đang cập nhật")}<br>Hy sinh: ${esc(p.hySinh || "đang cập nhật")}</p><p class="muted small">Thông tin đọc từ ảnh chụp bảng danh sách trong phòng truyền thống, đang đối chiếu lại với bảng gốc.</p></div></div>`);
        }));
      };
      $("#qls").addEventListener("input", render);
      render();
    }
  }

  /* ================= GIAN 4 – VINH QUANG ================= */
  function pageVinhQuang() {
    let cap = "bo";
    app.innerHTML = gianHead("vinh-quang", "Những phần thưởng cao quý Đảng, Nhà nước trao tặng và thành tích của thầy trò qua các thế hệ.") + `
      ${block("Phần thưởng cao quý", "Trên trục thời gian", `
        <div class="medal-line">${D.phanThuongCaoQuy.map((m) => `
          <div class="medal-item ${m.anh ? "has" : ""}" ${m.anh ? `data-zoom="${esc(m.anh)}" data-cap="${esc(m.ten + " – " + m.nam)}"` : ""}>
            <div class="medal-year">${m.nam}</div><div class="medal-dot">${/Anh hùng/.test(m.ten) ? "⭐" : /Độc lập/.test(m.ten) ? "🎖️" : /Huân chương/.test(m.ten) ? "🏅" : "🏆"}</div>
            <div class="medal-name">${esc(m.ten)}${m.ghiChu ? `<small>${esc(m.ghiChu)}</small>` : ""}</div></div>`).join("")}</div>
        <div class="split" style="margin-top:32px">
          <div>${photo("anh/tu-lieu/don-ahld.jpg", "Lễ đón nhận danh hiệu Anh hùng Lao động và khai giảng năm học 2014 – 2015")}<p class="muted small center">Lễ đón nhận danh hiệu Anh hùng Lao động và khai giảng năm học 2014 – 2015</p></div>
          <div>${photo("anh/tu-lieu/bang-ahld.jpg", "Quyết định phong tặng danh hiệu Anh hùng Lao động")}<p class="muted small center">Quyết định phong tặng danh hiệu Anh hùng Lao động</p></div>
        </div>
        ${upd("ảnh lễ đón nhận các Huân chương năm 1962, 1992, 1997, 2001, 2010")}
        <div class="center">${panoLink(10)} ${panoLink(22)}</div>`)}
      ${block("Cờ thi đua các dịp kỷ niệm", "Dạy tốt – Học tốt", `
        <div class="flags">${D.coKyNiem.map((c) => `<div class="flag-card"><div class="flag-ico">🚩</div><b>${esc(c.ten)}</b><span>${c.nam}</span></div>`).join("")}</div>
        <p class="center muted">${esc(D.coKyNiemTang)}</p>
        <h3 class="sub">Tổ chuyên môn được tặng Huân chương</h3>
        <div class="honors">${D.toDuocKhen.map((t) => `<div class="honor"><div class="medal">🏅</div><h3>Tổ ${esc(t.to)}</h3><div class="muted">${esc(t.ten)} · ${t.nam}</div></div>`).join("")}</div>`, "alt")}
      ${block("Danh hiệu theo cấp", "Bằng khen, cờ thi đua", `
        <div class="tabs" id="capTabs">
          <button class="chip on" data-c="bo">Cấp Bộ, ngành Trung ương (${D.danhHieuCapBo.length})</button>
          <button class="chip" data-c="tinh">Cấp tỉnh (${D.danhHieuCapTinh.length})</button>
          <button class="chip" data-c="canhan">Danh hiệu cá nhân</button>
        </div>
        <div id="capBox"></div>`)}
      ${block("Học sinh giỏi", "Tuyên dương, khen thưởng", `
        ${gallery([
          { anh: "anh/tu-lieu/tuyen-duong-su.jpg", ten: "Lễ tuyên dương và trao thưởng", chuThich: "Cho học sinh đoạt giải Nhất, Nhì, Ba môn Lịch sử trong kỳ thi chọn học sinh giỏi quốc gia (Hội Khoa học Lịch sử Việt Nam, Quỹ Phát triển Sử học Việt Nam)." },
          { anh: "anh/pano/pano-11.jpg", ten: "Tuyên dương giáo viên lãnh đội, học sinh đạt giải quốc gia", chuThich: "Pano ảnh các lễ tuyên dương qua nhiều năm." }
        ])}
        ${D.giaiThuong.length ? `<div class="center"><a class="btn btn-red" href="#/thanh-tich">Xem danh sách học sinh đạt giải →</a></div>` : upd("danh sách học sinh đạt giải quốc tế, quốc gia, cấp tỉnh theo từng năm và từng môn")}
        <div class="center"><a class="btn btn-ghost-dark" href="#/thanh-tich">Trang Thành tích chi tiết →</a></div>`, "alt")}
      ${tourBar("vinh-quang")}`;
    function render() {
      const box = $("#capBox");
      if (cap === "canhan") {
        box.innerHTML = `<div class="stat-grid">${D.danhHieuCaNhan.map((d) => `<div class="stat-card"><b>${esc(d.so)}</b><span>${esc(d.ten)}</span></div>`).join("")}</div>`;
        return;
      }
      const list = cap === "bo" ? D.danhHieuCapBo : D.danhHieuCapTinh;
      box.innerHTML = `<div class="hlist">${list.map((d) => `<div class="hrow"><span class="hyear">${d.nam ?? "—"}</span><span>${esc(d.ten)}</span></div>`).join("")}</div>`;
    }
    $$("#capTabs .chip").forEach((b) => (b.onclick = () => { cap = b.dataset.c; $$("#capTabs .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= GIAN 5 – CON NGƯỜI ================= */
  function pageConNguoi() {
    app.innerHTML = gianHead("con-nguoi", "Những con người làm nên truyền thống: lãnh đạo, thầy cô, các thế hệ học sinh.") + `
      ${block("Khám phá", "Bốn nhóm hồ sơ", `
        <div class="tiles">
          <a class="tile" href="#/lanh-dao"><div class="ico">🏛️</div><h3>Lãnh đạo qua các thời kỳ</h3><p>Ban giám hiệu, Đảng ủy, Đoàn, Công đoàn theo nhiệm kỳ.</p></a>
          <a class="tile" href="#/thay-co"><div class="ico">📚</div><h3>Thầy cô</h3><p>Các tổ chuyên môn, Nhà giáo Nhân dân, Nhà giáo Ưu tú.</p></a>
          <a class="tile" href="#/the-he"><div class="ico">🎓</div><h3>Các thế hệ học sinh</h3><p>Ảnh và danh sách các khóa học sinh.</p></a>
          <a class="tile" href="#cuu-hs" data-scroll="cuu-hs"><div class="ico">🌟</div><h3>Cựu học sinh tiêu biểu</h3><p>Gương mặt cựu học sinh qua các thời kỳ.</p></a>
        </div>`)}
      ${block("Những gương mặt xuất sắc", "Danh hiệu cao quý và giáo viên giỏi cấp tỉnh", `
        <div class="stat-grid">
          <div class="stat-card"><b>01</b><span>Nhà giáo Nhân dân</span></div>
          <div class="stat-card"><b>12</b><span>Nhà giáo Ưu tú</span></div>
          <div class="stat-card"><b>24</b><span>Chiến sĩ thi đua cấp tỉnh</span></div>
          <div class="stat-card"><b>92</b><span>Giáo viên giỏi cấp tỉnh</span></div>
        </div>
        ${photo("anh/tu-lieu/danh-hieu-cao-quy.jpg", "Dải chân dung các thầy cô được phong tặng danh hiệu cao quý")}
        <p class="muted small center">Dải chân dung “Những danh hiệu cao quý” trên pano.</p>
        ${upd("họ tên, môn dạy và năm được phong tặng của từng Nhà giáo Nhân dân, Nhà giáo Ưu tú và giáo viên giỏi cấp tỉnh")}
        <div class="center">${panoLink(8)}</div>`, "alt")}
      <section class="block" id="cuu-hs"><div class="wrap">
        <div class="block-head"><div class="eyebrow">Cựu học sinh</div><h2>Gương mặt cựu học sinh tiêu biểu qua các thời kỳ</h2></div>
        ${photo("anh/tu-lieu/cuu-hs.jpg", "Gương mặt cựu học sinh tiêu biểu qua các thời kỳ")}
        ${upd("họ tên, khóa học, vị trí công tác và thành tựu của từng cựu học sinh tiêu biểu")}
        <div class="center">${panoLink(15)}</div>
      </div></section>
      ${tourBar("con-nguoi")}`;
    $$("[data-scroll]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); $("#" + a.dataset.scroll).scrollIntoView({ behavior: "smooth" }); }));
  }

  /* ---------------- Lãnh đạo ---------------- */
  function showPerson(p) {
    openModal(`<div class="modal-person">
      ${photo(p.anh, "Ảnh chân dung", "👤")}
      <div>
        <div class="person-role">${esc(p.chucVu)}</div>
        <h2>${esc(p.ten)}</h2>
        <p class="muted">${term(p)}</p>
        <p>${esc(p.tieuSu)}</p>
      </div></div>`);
  }
  function pageLeaders() {
    const roles = [...new Set(D.lanhDao.map((p) => p.chucVu))];
    let role = "Tất cả";
    const nowY = new Date().getFullYear();
    const dated = D.lanhDao.filter((p) => p.tu);
    const minY = dated.length ? Math.min(...dated.map((p) => p.tu)) : nowY;
    const span = Math.max(1, nowY - minY);
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Gian 5 · Thầy và trò</div><h1>Lãnh đạo nhà trường qua các thời kỳ</h1>
        <p>Bấm vào ảnh để xem thông tin. Khi có nhiệm kỳ, trang sẽ hiện biểu đồ ai giữ chức vụ nào trong từng giai đoạn.</p></div>
      <div class="wrap">
        <div class="filters" id="roleF">${["Tất cả", ...roles].map((r) => `<button class="chip ${r === role ? "on" : ""}" data-r="${esc(r)}">${esc(r)}</button>`).join("")}</div>
        <div class="gantt" id="gantt"></div>
        <div class="people" id="people"></div>
        ${upd(D.lanhDaoGhiChu.replace(/^.*Đang cập nhật thông tin về /, "").replace(/\.$/, ""))}
        <div class="center"><a class="btn btn-ghost-dark" href="#/con-nguoi">← Về Gian 5: Thầy và trò</a></div>
      </div>`;
    function render() {
      const list = D.lanhDao.filter((p) => role === "Tất cả" || p.chucVu === role);
      const dl = list.filter((p) => p.tu).sort((a, b) => a.tu - b.tu);
      const cls = (p) => (/Phó/.test(p.chucVu) ? "pho" : /Bí thư/.test(p.chucVu) ? "dang" : "");
      const ticks = [];
      for (let y = Math.ceil(minY / 10) * 10; y <= nowY - 4; y += 10) ticks.push(y);
      $("#gantt").innerHTML = dl.length ? dl.map((p) => {
        const l = ((p.tu - minY) / span) * 100, w = (((p.den ?? nowY) - p.tu) / span) * 100;
        return `<div class="gantt-row"><div class="gantt-name">${esc(p.ten)}</div>
          <div class="gantt-track"><div class="gantt-bar ${cls(p)}" data-p="${D.lanhDao.indexOf(p)}" style="left:${l}%;width:${w}%">${esc(p.chucVu)} · ${term(p)}</div></div></div>`;
      }).join("") + `<div class="gantt-axis"><div></div><div class="ticks">${ticks.map((t) => `<span style="left:${((t - minY) / span) * 100}%">${t}</span>`).join("")}<span style="left:100%">nay</span></div></div>` : "";
      $("#gantt").hidden = !dl.length;
      $("#people").innerHTML = list.map((p) => `
        <div class="person" data-p="${D.lanhDao.indexOf(p)}">${photo(p.anh, "Ảnh chân dung", "👤", false)}
          <div class="person-body"><div class="person-role">${esc(p.chucVu)}</div><h3>${esc(p.ten)}</h3>
          <div class="person-term">${term(p)}</div></div></div>`).join("");
      $$("[data-p]").forEach((el) => (el.onclick = () => showPerson(D.lanhDao[+el.dataset.p])));
    }
    $$("#roleF .chip").forEach((b) => (b.onclick = () => { role = b.dataset.r; $$("#roleF .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ---------------- Thầy cô ---------------- */
  function showTeacher(t) {
    openModal(`<div class="modal-person">
      ${photo(t.anh, "Ảnh chân dung", "👤")}
      <div>
        <div class="person-role">${esc(t.mon)} · ${esc(t.to)}</div>
        <h2>${esc(t.ten)}</h2>
        ${t.danhHieu ? `<span class="badge">${esc(t.danhHieu)}</span>` : ""}
        <p class="muted">Công tác tại trường: ${term(t)}${t.thoiKy ? " · Giai đoạn: " + esc(t.thoiKy) : ""}</p>
        <p>${esc(t.ghiChu)}</p>
      </div></div>`);
  }
  function pageTeachers() {
    const periods = [...new Set(D.thayCo.map((t) => t.thoiKy))];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Gian 5 · Những người lái đò</div><h1>Thầy cô giáo</h1>
        <p>Nhà trường hiện có 07 tổ chuyên môn và 01 tổ Hành chính – Giáo vụ. Bấm vào ảnh để xem lớn.</p></div>
      <div class="wrap">
        <h2 class="sub">Các tổ chuyên môn</h2>
        <div class="gallery">${D.toChuyenMon.map((t) => `<figure>${photo(t.anh, t.ten)}<figcaption><strong>${esc(t.ten)}</strong></figcaption></figure>`).join("")}</div>
        <p class="muted small center">Ảnh các tổ trên pano “Những phần thưởng cao quý”. Đang cập nhật thông tin về năm chụp và tên thầy cô trong từng ảnh.</p>
        <h2 class="sub">Thầy cô qua các thời kỳ</h2>
        ${D.thayCo.length ? periods.map((p) => {
          const list = D.thayCo.filter((t) => t.thoiKy === p);
          return `<section class="era"><div class="era-head"><h2>${esc(p)}</h2><span class="muted">${list.length} thầy cô</span></div>
            <div class="people">${list.map((t) => `
              <div class="person" data-t="${D.thayCo.indexOf(t)}">${photo(t.anh, "Ảnh chân dung", "👤", false)}
                <div class="person-body"><div class="person-role">${esc(t.mon)}</div><h3>${esc(t.ten)}</h3>
                <div class="person-term">${term(t)}</div>${t.danhHieu ? `<div style="margin-top:6px"><span class="badge">${esc(t.danhHieu)}</span></div>` : ""}</div></div>`).join("")}</div></section>`;
        }).join("") : upd("danh sách thầy cô đã và đang công tác tại trường qua các thời kỳ (họ tên, môn, năm công tác, danh hiệu)")}
        <div class="center"><a class="btn btn-ghost-dark" href="#/con-nguoi">← Về Gian 5: Thầy và trò</a></div>
      </div>`;
    $$("[data-t]").forEach((el) => (el.onclick = () => showTeacher(D.thayCo[+el.dataset.t])));
  }

  /* ---------------- Các thế hệ ---------------- */
  function pageGenerations() {
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Gian 5 · Các thế hệ học sinh</div><h1>Mái trường – nơi ta lớn lên</h1>
        <p>Ảnh tập thể và gương mặt tiêu biểu của từng khóa học sinh.</p></div>
      <div class="wrap">
        <div class="gen-nav" id="genNav"></div>
        <div id="gen"></div>
        <div class="center"><a class="btn btn-ghost-dark" href="#/con-nguoi">← Về Gian 5: Thầy và trò</a></div>
      </div>`;
    if (!D.theHe.length) {
      $("#gen").innerHTML = upd("danh sách các khóa học sinh, niên khóa, ảnh tập thể và gương mặt tiêu biểu từng khóa") +
        `${photo("anh/tu-lieu/tap-the-2007.jpg", "Ảnh tập thể Trường THPT chuyên Hoàng Văn Thụ năm 2007")}<p class="muted small center">Ảnh tập thể nhà trường năm 2007 (khung ảnh trong phòng truyền thống).</p>`;
      return;
    }
    let cur = 0;
    $("#genNav").innerHTML = D.theHe.map((g, i) => `<button class="gen-tab ${i === 0 ? "on" : ""}" data-g="${i}"><b>${esc(g.khoa)}</b>${esc(g.nienKhoa)}</button>`).join("");
    function render() {
      const g = D.theHe[cur];
      $("#gen").innerHTML = `
        <div class="gen-group">${photo(g.anhTapThe, "Ảnh tập thể " + g.khoa, "📸")}
          <div class="gen-cap"><div><strong>${esc(g.khoa)}</strong> · ${esc(g.nienKhoa)}</div><span class="muted">${esc(g.ghiChu)}</span></div></div>
        <h3>Gương mặt tiêu biểu</h3>
        <div class="faces">${(g.tieuBieu || []).map((s) => `<div class="face">${photo(s.anh, s.ten, "👤")}<h4>${esc(s.ten)}</h4><small>${esc(s.lop)}<br>${esc(s.ghiChu)}</small></div>`).join("")}</div>`;
      bindZoom(app);
    }
    $$(".gen-tab").forEach((b) => (b.onclick = () => { cur = +b.dataset.g; $$(".gen-tab").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ---------------- Thành tích (trang chi tiết) ---------------- */
  function showAward(a) {
    openModal(`<div class="modal-person">
      ${photo(a.anh, "Ảnh học sinh đạt giải", "🏅")}
      <div>
        <span class="badge">${esc(a.loai === "KHKT" ? "Khoa học kỹ thuật" : a.loai === "HSG" ? "Học sinh giỏi" : "Cuộc thi")}</span>
        <h2 style="margin-top:10px">${esc(a.ten)}</h2>
        <p class="person-role">Giải ${esc(a.giai)} · ${esc(a.cap)} · ${esc(a.mon)}</p>
        <p class="muted">Lớp ${esc(a.lop)} · Năm ${esc(a.nam)}</p>
      </div></div>`);
  }
  function pageAchievements() {
    let tab = "truong", cap = "Tất cả", mon = "Tất cả";
    const caps = ["Tất cả", ...new Set(D.giaiThuong.map((a) => a.cap))];
    const mons = ["Tất cả", ...new Set(D.giaiThuong.map((a) => a.mon))];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Gian 4 · Vinh quang</div><h1>Thành tích nổi bật</h1>
        <p>Danh hiệu của nhà trường, giải thưởng của học sinh và các dự án đạt giải.</p></div>
      <div class="wrap">
        <div class="tabs" id="tabs">
          <button class="chip on" data-t="truong">🏅 Phần thưởng cao quý</button>
          <button class="chip" data-t="hocsinh">🎖️ Học sinh đạt giải</button>
          <button class="chip" data-t="duan">🔬 Dự án đạt giải</button>
        </div>
        <div id="ach"></div>
        <div class="center" style="margin-top:24px"><a class="btn btn-ghost-dark" href="#/vinh-quang">← Về Gian 4: Vinh quang</a></div>
      </div>`;
    function render() {
      const box = $("#ach");
      if (tab === "truong") {
        box.innerHTML = `<div class="honors">${D.phanThuongCaoQuy.map((h) => `<div class="honor"><div class="medal">🏅</div><h3>${esc(h.ten)}</h3><div class="muted">Năm ${esc(h.nam)}</div></div>`).join("")}</div>`;
        return;
      }
      if (tab === "duan") {
        box.innerHTML = D.duAn.length ? `<div class="projects">${D.duAn.map((p) => `<div class="project">${photo(p.anh, p.ten, "🔬")}<div class="project-body">
          <span class="badge">${esc(p.giai)}</span><h3 style="margin-top:8px">${esc(p.ten)}</h3>
          <div class="muted" style="font-size:14px">${esc(p.nhom)} · ${esc(p.linhVuc)} · ${esc(p.nam)}</div><p>${esc(p.moTa)}</p></div></div>`).join("")}</div>` : upd("các dự án khoa học kỹ thuật của học sinh đạt giải");
        bindZoom(box);
        return;
      }
      if (!D.giaiThuong.length) { box.innerHTML = upd("danh sách học sinh đạt giải quốc tế, quốc gia và cấp tỉnh theo từng năm, từng môn"); return; }
      const list = D.giaiThuong.filter((a) => (cap === "Tất cả" || a.cap === cap) && (mon === "Tất cả" || a.mon === mon)).sort((a, b) => b.nam - a.nam);
      const years = [...new Set(D.giaiThuong.map((a) => a.nam))].sort();
      const counts = years.map((y) => list.filter((a) => a.nam === y).length);
      const max = Math.max(1, ...counts);
      box.innerHTML = `
        <div class="filters">
          <select class="chip" id="fCap">${caps.map((c) => `<option value="${esc(c)}" ${c === cap ? "selected" : ""}>${c === "Tất cả" ? "Mọi cấp" : "Cấp " + esc(c)}</option>`).join("")}</select>
          <select class="chip" id="fMon">${mons.map((c) => `<option value="${esc(c)}" ${c === mon ? "selected" : ""}>${c === "Tất cả" ? "Mọi môn" : esc(c)}</option>`).join("")}</select>
        </div>
        <div class="chart"><h3>Số giải theo năm</h3>
          <div class="bars">${counts.map((c) => `<div class="bar-col"><div class="bar-val">${c}</div><div class="bar" style="height:${(c / max) * 85}%"></div></div>`).join("")}</div>
          <div class="bar-labels">${years.map((y) => `<span>${y}</span>`).join("")}</div></div>
        <div class="awards">${list.map((a) => `<div class="award" data-a="${D.giaiThuong.indexOf(a)}">${photo(a.anh, a.ten, "👤", false)}
          <div><div class="prize">Giải ${esc(a.giai)} · ${esc(a.cap)}</div><h4>${esc(a.ten)}</h4><small>${esc(a.mon)} · ${esc(a.lop)} · ${esc(a.nam)}</small></div></div>`).join("")}</div>`;
      $("#fCap").onchange = (e) => { cap = e.target.value; render(); };
      $("#fMon").onchange = (e) => { mon = e.target.value; render(); };
      $$("[data-a]").forEach((el) => (el.onclick = () => showAward(D.giaiThuong[+el.dataset.a])));
    }
    $$("#tabs .chip").forEach((b) => (b.onclick = () => { tab = b.dataset.t; $$("#tabs .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= GIAN 6 – ĐỜI SỐNG ================= */
  function pageDoiSong() {
    app.innerHTML = gianHead("doi-song", "Nhịp sống sôi nổi của nhà trường: đoàn thể, ngoại khóa, trải nghiệm, phụ huynh, đối ngoại và sự quan tâm của các cấp lãnh đạo.") + `
      <section class="block"><div class="wrap">
        <div class="filters" id="albF">${D.album.map((a, i) => `<button class="chip ${i === 0 ? "on" : ""}" data-al="${i}">${esc(a.ten)}</button>`).join("")}</div>
        <div id="alb"></div>
      </div></section>
      ${tourBar("doi-song")}`;
    let cur = 0;
    function render() {
      const a = D.album[cur];
      $("#alb").innerHTML = `<div class="album">
        <h2>${esc(a.ten)}</h2><p class="muted">${esc(a.moTa)}</p>
        ${a.anh.map((s) => photo(s, a.ten)).join("")}
        <p class="muted small center">Bấm vào ảnh để xem lớn và phóng to từng ảnh nhỏ.</p>
        ${a.bang === "truongBanCMHS" ? `<h3 class="sub">Danh sách Trưởng ban đại diện Hội Cha mẹ học sinh qua các thời kỳ</h3>
          <div class="table-wrap"><table class="tbl"><thead><tr><th>STT</th><th>Họ và tên</th><th>Năm học</th><th>Địa chỉ / đơn vị</th></tr></thead>
          <tbody>${D[a.bang].map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.ten)}</td><td>${esc(r.nam)}</td><td>${esc(r.diaChi)}</td></tr>`).join("")}</tbody></table></div>
          ${upd("các Trưởng ban từ năm học 2015 – 2016 đến nay")}` : ""}
        ${upd("năm, dịp và chú thích của từng ảnh trong album")}
      </div>`;
      bindZoom($("#alb"));
    }
    $$("#albF .chip").forEach((b) => (b.onclick = () => { cur = +b.dataset.al; $$("#albF .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= GIAN 7 – KÝ ỨC THẦY TRÒ ================= */
  function pageKyUc() {
    app.innerHTML = gianHead("ky-uc", "Những khoảnh khắc thầy và trò qua các năm, những hiện vật lưu giữ ký ức của nhà trường.") + `
      ${block("Album", "Những hình ảnh thầy và trò Trường Hoàng Văn Thụ qua các năm", `
        ${gallery(D.albumThayTro)}
        ${upd(D.albumThayTroGhiChu.replace(/^.*Đang cập nhật thông tin về /, "").replace(/\.$/, ""))}`)}
      ${block("Hiện vật", "Kỷ vật trong phòng truyền thống", gallery(D.hienVat), "alt")}
      ${block("Sổ lưu bút", "Lời nhắn gửi mái trường", `
        <div class="card center"><p>Khách tham quan, cựu học sinh có thể để lại lời nhắn, gửi ảnh và giúp nhận diện người trong ảnh cũ.</p>
        ${upd("cách gửi lời nhắn và ảnh (thầy cô duyệt trước khi hiện lên trang)")}</div>`)}
      ${tourBar("ky-uc")}`;
  }

  /* ================= TRA CỨU ================= */
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  function pageSearch() {
    const go = (h) => () => (location.hash = h);
    const idx = [
      ...D.gian.map((g) => ({ kind: "Gian " + g.so, title: g.ten, sub: g.moTa, go: go(g.id === "hanh-trinh" ? "#/hanh-trinh" : "#/" + g.id) })),
      ...D.chang.map((c, i) => ({ kind: "Lịch sử", title: c.ten, sub: `Chặng ${i + 1} · ${c.nam} · ${c.tomTat}`, go: () => showStop(i) })),
      ...D.lanhDao.map((p) => ({ kind: "Lãnh đạo", title: p.ten, sub: `${p.chucVu} · ${term(p)}`, go: () => showPerson(p) })),
      ...D.thayCo.map((t) => ({ kind: "Thầy cô", title: t.ten, sub: `${t.mon} · ${t.to} · ${term(t)}`, go: () => showTeacher(t) })),
      ...D.toChuyenMon.map((t) => ({ kind: "Tổ chuyên môn", title: t.ten, sub: "Ảnh tập thể tổ", go: go("#/thay-co") })),
      ...D.lietSi.map((p) => ({ kind: "Liệt sĩ", title: p.ten, sub: `${p.queQuan || ""} · hy sinh ${p.hySinh || ""}`, go: go("#/tri-an") })),
      ...D.phanThuongCaoQuy.map((h) => ({ kind: "Phần thưởng", title: h.ten, sub: `Năm ${h.nam}`, go: go("#/vinh-quang") })),
      ...D.coKyNiem.map((h) => ({ kind: "Cờ thi đua", title: h.ten, sub: `Năm ${h.nam}`, go: go("#/vinh-quang") })),
      ...D.danhHieuCapBo.map((h) => ({ kind: "Danh hiệu cấp Bộ", title: h.ten, sub: h.nam ? `Năm ${h.nam}` : "", go: go("#/vinh-quang") })),
      ...D.danhHieuCapTinh.map((h) => ({ kind: "Danh hiệu cấp tỉnh", title: h.ten, sub: h.nam ? `Năm ${h.nam}` : "", go: go("#/vinh-quang") })),
      ...D.giaiThuong.map((a) => ({ kind: "Giải thưởng", title: a.ten, sub: `Giải ${a.giai} ${a.cap} · ${a.mon} · ${a.nam}`, go: () => showAward(a) })),
      ...D.truongBanCMHS.map((r) => ({ kind: "Hội Cha mẹ HS", title: r.ten, sub: `Trưởng ban ${r.nam} · ${r.diaChi}`, go: go("#/doi-song") })),
      ...D.album.map((a) => ({ kind: "Album", title: a.ten, sub: a.moTa, go: go("#/doi-song") })),
      ...D.hienVat.map((h) => ({ kind: "Hiện vật", title: h.ten, sub: h.moTa, go: () => showImage(h.anh, h.ten) })),
      ...D.hoangVanThu.moc.map((m) => ({ kind: "Hoàng Văn Thụ", title: m.thoiGian, sub: m.noiDung, go: go("#/hoang-van-thu") }))
    ];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Tra cứu</div><h1>Tìm trong phòng truyền thống</h1>
        <p>Gõ tên người, năm, danh hiệu hay sự kiện. Không cần gõ dấu.</p></div>
      <div class="wrap">
        <div class="search-box"><input id="q" type="search" placeholder="Ví dụ: Huân chương, 1966, Hội Cha mẹ, Hoàng Văn Thụ…" autofocus></div>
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
      $$("[data-h]").forEach((el) => (el.onclick = () => hits[+el.dataset.h].go()));
    }
    $("#q").addEventListener("input", render);
    render();
  }

  /* ================= ĐIỀU HƯỚNG ================= */
  const routes = {
    "": () => pageHome(false), "hanh-trinh": () => pageHome(true),
    "nguon-coi": pageNguonCoi, "tri-an": pageTriAn, "vinh-quang": pageVinhQuang, "con-nguoi": pageConNguoi,
    "doi-song": pageDoiSong, "ky-uc": pageKyUc,
    "hoang-van-thu": pageHVT, "lanh-dao": pageLeaders, "thay-co": pageTeachers, "the-he": pageGenerations,
    "thanh-tich": pageAchievements, "tra-cuu": pageSearch
  };
  const navOf = { "hoang-van-thu": "nguon-coi", "lanh-dao": "con-nguoi", "thay-co": "con-nguoi", "the-he": "con-nguoi", "thanh-tich": "vinh-quang", "hanh-trinh": "" };
  function route() {
    const h = location.hash;
    if (h && !h.startsWith("#/")) return; // neo trong trang
    const r = h.replace(/^#\/?/, "");
    if (roadCleanup) { roadCleanup(); roadCleanup = null; }
    closeModal();
    (routes[r] || routes[""])();
    bindZoom(app);
    const active = r in navOf ? navOf[r] : r;
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.r === active));
    $("#nav").classList.remove("open");
    if (r !== "hanh-trinh") window.scrollTo(0, 0);
  }
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  window.addEventListener("hashchange", route);
  route();
})();
