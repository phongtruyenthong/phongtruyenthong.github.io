(function () {
  "use strict";
  const D = window.PTT;
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MAU = '<span class="tag-mau">Dữ liệu mẫu</span>';
  const mau = (o) => (o && o.mau ? " " + MAU : "");

  /* Ảnh: nếu chưa có đường dẫn thì hiện khung "Ảnh minh họa" */
  function photo(src, label, ico = "🖼️") {
    const inner = src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : "";
    return `<div class="ph">${inner}<span class="ph-label"><span class="ph-ico">${ico}</span>${esc(label)}</span></div>`;
  }
  const term = (p) => `${p.tu} – ${p.den ?? "nay"}`;

  /* ---------------- Modal ---------------- */
  const modal = $("#modal");
  function openModal(html) {
    $("#modalBody").innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.closest(".modal-content a[href^='#/']")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  const SECTION_NAMES = {
    "hoang-van-thu": "Anh hùng Hoàng Văn Thụ",
    "lanh-dao": "Lãnh đạo qua các thời kỳ",
    "thay-co": "Thầy cô giáo qua các thời kỳ",
    "the-he": "Các thế hệ học sinh",
    "thanh-tich": "Thành tích nổi bật"
  };

  function showStop(i) {
    const c = D.chang[i];
    openModal(`${photo(c.anh, "Ảnh tư liệu chặng " + (i + 1))}
      <div class="modal-content">
        <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}</div>
        <h2>${esc(c.ten)}${mau(c)}</h2>
        <p>${esc(c.tomTat)}</p>
        <p class="muted">${esc(c.chiTiet)}</p>
        <div class="links">${(c.lienKet || []).map((k) => `<a class="btn btn-red" href="#/${k}">${SECTION_NAMES[k]} →</a>`).join("")}</div>
        <div class="links">
          ${i > 0 ? `<button class="chip" data-stop="${i - 1}">← Chặng trước</button>` : ""}
          ${i < D.chang.length - 1 ? `<button class="chip" data-stop="${i + 1}">Chặng tiếp →</button>` : ""}
        </div>
      </div>`);
    $$("[data-stop]", modal).forEach((b) => (b.onclick = () => showStop(+b.dataset.stop)));
  }

  function showPerson(p) {
    openModal(`<div class="modal-person">
      ${photo(p.anh, "Ảnh chân dung", "👤")}
      <div>
        <div class="person-role">${esc(p.chucVu)}</div>
        <h2>${esc(p.ten)}${mau(p)}</h2>
        <p class="muted">Nhiệm kỳ: ${term(p)}</p>
        <p>${esc(p.tieuSu)}</p>
      </div></div>`);
  }

  function showAward(a) {
    openModal(`<div class="modal-person">
      ${photo(a.anh, "Ảnh học sinh đạt giải", "🏅")}
      <div>
        <span class="badge">${esc(a.loai === "KHKT" ? "Khoa học kỹ thuật" : a.loai === "HSG" ? "Học sinh giỏi" : "Cuộc thi")}</span>
        <h2 style="margin-top:10px">${esc(a.ten)}${mau(a)}</h2>
        <p class="person-role">Giải ${esc(a.giai)} · ${esc(a.cap)} · ${esc(a.mon)}</p>
        <p class="muted">Lớp ${esc(a.lop)} · Năm ${esc(a.nam)}</p>
      </div></div>`);
  }

  /* ================= TRANG CHỦ: CON ĐƯỜNG ================= */
  function pageHome() {
    const t = D.truong;
    app.innerHTML = `
      <section class="hero">
        <div class="eyebrow">Phòng truyền thống trực tuyến</div>
        <h1>${esc(t.ten)}</h1>
        <div class="slogan">“${esc(t.khauHieu)}”</div>
        <p class="lead">${esc(t.gioiThieu)}</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#road" data-scroll>Bắt đầu hành trình ↓</a>
          <a class="btn btn-ghost" href="#/tra-cuu">🔍 Tra cứu nhanh</a>
        </div>
        <svg class="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" fill="#f8f3e6"/></svg>
      </section>
      <div class="stats">${t.soLieu.map((s) => `<div class="stat"><b>${esc(s.so)}</b><span>${esc(s.nhan)}</span>${s.mau ? "<br>" + MAU : ""}</div>`).join("")}</div>

      <div class="road-intro" id="road">
        <div class="eyebrow">Con đường hình thành và phát triển</div>
        <h2>Đi qua ${D.chang.length} chặng đường lịch sử</h2>
        <p>Cuộn xuống để đi tiếp. Bấm vào từng chặng để xem chi tiết và đi tới chuyên mục liên quan.</p>
      </div>
      <div class="road" id="roadEl">
        <svg class="road-svg" id="roadSvg"></svg>
        ${D.chang.map((c, i) => `
          <div class="stop ${i % 2 === 0 ? "left" : "right"}" data-i="${i}">
            <div class="stop-pin">${esc(c.nam)}</div>
            <article class="stop-card" data-open="${i}">
              ${photo(c.anh, "Ảnh tư liệu")}
              <div class="stop-body">
                <div class="stop-num">Chặng ${i + 1} · ${esc(c.nam)}${mau(c)}</div>
                <h3>${esc(c.ten)}</h3>
                <p>${esc(c.tomTat)}</p>
                <span class="more">Xem chi tiết →</span>
              </div>
            </article>
          </div>`).join("")}
        <div class="road-end"><div class="flag">🚩</div><h3>Và con đường vẫn tiếp tục…</h3></div>
      </div>

      <section class="section" style="background:var(--paper-2)">
        <div class="wrap">
          <div class="page-head" style="padding-top:0"><div class="eyebrow">Khám phá theo chuyên mục</div><h2>Phòng truyền thống</h2></div>
          <div class="tiles">
            <a class="tile" href="#/hoang-van-thu"><div class="ico">⭐</div><h3>Anh hùng Hoàng Văn Thụ</h3><p>Tiểu sử người mà trường vinh dự mang tên.</p></a>
            <a class="tile" href="#/lanh-dao"><div class="ico">🏛️</div><h3>Lãnh đạo qua các thời kỳ</h3><p>Ảnh, tiểu sử, nhiệm kỳ của Ban giám hiệu.</p></a>
            <a class="tile" href="#/thay-co"><div class="ico">📚</div><h3>Thầy cô giáo qua các thời kỳ</h3><p>Các thế hệ thầy cô theo từng giai đoạn, từng tổ bộ môn.</p></a>
            <a class="tile" href="#/the-he"><div class="ico">🎓</div><h3>Các thế hệ học sinh</h3><p>Ảnh tập thể và gương mặt tiêu biểu từng khóa.</p></a>
            <a class="tile" href="#/thanh-tich"><div class="ico">🏆</div><h3>Thành tích nổi bật</h3><p>Danh hiệu, giải HSG, cuộc thi, dự án KHKT.</p></a>
          </div>
        </div>
      </section>`;

    $$("[data-open]").forEach((el) => (el.onclick = () => showStop(+el.dataset.open)));
    $("[data-scroll]").onclick = (e) => { e.preventDefault(); $("#road").scrollIntoView({ behavior: "smooth" }); };
    drawRoad();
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

  /* ================= ANH HÙNG HOÀNG VĂN THỤ ================= */
  function pageHVT() {
    const h = D.hoangVanThu;
    app.innerHTML = `
      <section class="hero-hvt"><div class="wrap hvt-grid">
        <div class="hvt-portrait">${photo(h.anh, "Chân dung đồng chí Hoàng Văn Thụ", "⭐")}</div>
        <div>
          <div class="eyebrow">Người mà trường vinh dự mang tên</div>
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
        <div class="sources"><strong>Nguồn tham khảo:</strong> ${h.nguon.map((n) => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.ten)}</a>`).join(" · ")}.
          Nhà trường nên đối chiếu lại trước khi công bố chính thức.</div>
      </div></section>`;
  }

  /* ================= LÃNH ĐẠO ================= */
  function pageLeaders() {
    const roles = [...new Set(D.lanhDao.map((p) => p.chucVu))];
    let role = "Tất cả";
    const nowY = new Date().getFullYear();
    const minY = Math.min(...D.lanhDao.map((p) => p.tu));
    const span = nowY - minY;
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Qua các thời kỳ</div><h1>Lãnh đạo nhà trường</h1>
        <p>Biểu đồ nhiệm kỳ giúp nhìn nhanh ai giữ chức vụ nào trong từng giai đoạn. Bấm vào thanh hoặc ảnh để xem tiểu sử.</p></div>
      <div class="wrap">
        <div class="filters" id="roleF">${["Tất cả", ...roles].map((r) => `<button class="chip ${r === role ? "on" : ""}" data-r="${esc(r)}">${esc(r)}</button>`).join("")}</div>
        <div class="gantt" id="gantt"></div>
        <div class="people" id="people"></div>
      </div>`;
    function render() {
      const list = D.lanhDao.filter((p) => role === "Tất cả" || p.chucVu === role).sort((a, b) => a.tu - b.tu);
      const cls = (p) => (/Phó/.test(p.chucVu) ? "pho" : /Bí thư/.test(p.chucVu) ? "dang" : "");
      const ticks = [];
      for (let y = Math.ceil(minY / 10) * 10; y <= nowY - 4; y += 10) ticks.push(y);
      $("#gantt").innerHTML = list.map((p, i) => {
        const l = ((p.tu - minY) / span) * 100, w = (((p.den ?? nowY) - p.tu) / span) * 100;
        return `<div class="gantt-row"><div class="gantt-name">${esc(p.ten)}</div>
          <div class="gantt-track"><div class="gantt-bar ${cls(p)}" data-p="${D.lanhDao.indexOf(p)}" style="left:${l}%;width:${w}%" title="${esc(p.chucVu)} ${term(p)}">${esc(p.chucVu)} · ${term(p)}</div></div></div>`;
      }).join("") + `<div class="gantt-axis"><div></div><div class="ticks">${ticks.map((t) => `<span style="left:${((t - minY) / span) * 100}%">${t}</span>`).join("")}<span style="left:100%">nay</span></div></div>`;
      $("#people").innerHTML = list.map((p) => `
        <div class="person" data-p="${D.lanhDao.indexOf(p)}">${photo(p.anh, "Ảnh chân dung", "👤")}
          <div class="person-body"><div class="person-role">${esc(p.chucVu)}</div><h3>${esc(p.ten)}</h3>
          <div class="person-term">${term(p)}${mau(p)}</div></div></div>`).join("");
      $$("[data-p]").forEach((el) => (el.onclick = () => showPerson(D.lanhDao[+el.dataset.p])));
    }
    $$("#roleF .chip").forEach((b) => (b.onclick = () => { role = b.dataset.r; $$("#roleF .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= THẦY CÔ GIÁO ================= */
  function showTeacher(t) {
    openModal(`<div class="modal-person">
      ${photo(t.anh, "Ảnh chân dung", "👤")}
      <div>
        <div class="person-role">${esc(t.mon)} · ${esc(t.to)}</div>
        <h2>${esc(t.ten)}${mau(t)}</h2>
        ${t.danhHieu ? `<span class="badge">${esc(t.danhHieu)}</span>` : ""}
        <p class="muted">Công tác tại trường: ${term(t)} · Giai đoạn: ${esc(t.thoiKy)}</p>
        <p>${esc(t.ghiChu)}</p>
      </div></div>`);
  }
  function pageTeachers() {
    const periods = [...new Set(D.thayCo.map((t) => t.thoiKy))];
    const groups = ["Tất cả", ...new Set(D.thayCo.map((t) => t.to))];
    let to = "Tất cả";
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Những người lái đò</div><h1>Thầy cô giáo qua các thời kỳ</h1>
        <p>Các thế hệ thầy cô đã gắn bó với mái trường, xếp theo từng giai đoạn. Chọn tổ bộ môn để lọc, bấm vào ảnh để xem thông tin.</p></div>
      <div class="wrap">
        <div class="filters" id="toF">${groups.map((g) => `<button class="chip ${g === to ? "on" : ""}" data-g="${esc(g)}">${g === "Tất cả" ? "Tất cả tổ" : esc(g)}</button>`).join("")}</div>
        <div id="teach"></div>
      </div>`;
    function render() {
      $("#teach").innerHTML = periods.map((p) => {
        const list = D.thayCo.filter((t) => t.thoiKy === p && (to === "Tất cả" || t.to === to));
        if (!list.length) return "";
        return `<section class="era"><div class="era-head"><h2>${esc(p)}</h2><span class="muted">${list.length} thầy cô</span></div>
          <div class="people">${list.map((t) => `
            <div class="person" data-t="${D.thayCo.indexOf(t)}">${photo(t.anh, "Ảnh chân dung", "👤")}
              <div class="person-body"><div class="person-role">${esc(t.mon)}</div><h3>${esc(t.ten)}</h3>
              <div class="person-term">${term(t)}${mau(t)}</div>${t.danhHieu ? `<div style="margin-top:6px"><span class="badge">${esc(t.danhHieu)}</span></div>` : ""}</div></div>`).join("")}</div></section>`;
      }).join("") || `<div class="empty">Chưa có thầy cô nào trong tổ này.</div>`;
      $$("[data-t]").forEach((el) => (el.onclick = () => showTeacher(D.thayCo[+el.dataset.t])));
    }
    $$("#toF .chip").forEach((b) => (b.onclick = () => { to = b.dataset.g; $$("#toF .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= CÁC THẾ HỆ ================= */
  function pageGenerations() {
    let cur = 0;
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Các thế hệ học sinh</div><h1>Mái trường – nơi ta lớn lên</h1>
        <p>Chọn một khóa để xem ảnh tập thể và những gương mặt tiêu biểu.</p></div>
      <div class="wrap">
        <div class="gen-nav">${D.theHe.map((g, i) => `<button class="gen-tab ${i === 0 ? "on" : ""}" data-g="${i}"><b>${esc(g.khoa)}</b>${esc(g.nienKhoa)}</button>`).join("")}</div>
        <div id="gen"></div>
      </div>`;
    function render() {
      const g = D.theHe[cur];
      $("#gen").innerHTML = `
        <div class="gen-group">${photo(g.anhTapThe, "Ảnh tập thể " + g.khoa, "📸")}
          <div class="gen-cap"><div><strong>${esc(g.khoa)}</strong> · ${esc(g.nienKhoa)} · ${esc(g.thoiKy)}${mau(g)}</div><span class="muted">${esc(g.ghiChu)}</span></div></div>
        <h3>Gương mặt tiêu biểu</h3>
        <div class="faces">${g.tieuBieu.map((s) => `<div class="face">${photo(s.anh, "Ảnh cá nhân", "👤")}<h4>${esc(s.ten)}</h4><small>${esc(s.lop)}<br>${esc(s.ghiChu)}</small></div>`).join("")}</div>`;
    }
    $$(".gen-tab").forEach((b) => (b.onclick = () => { cur = +b.dataset.g; $$(".gen-tab").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= THÀNH TÍCH ================= */
  function pageAchievements() {
    let tab = "hocsinh", cap = "Tất cả", mon = "Tất cả", loai = "Tất cả";
    const caps = ["Tất cả", ...new Set(D.giaiThuong.map((a) => a.cap))];
    const mons = ["Tất cả", ...new Set(D.giaiThuong.map((a) => a.mon))];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Niềm tự hào</div><h1>Thành tích nổi bật</h1>
        <p>Danh hiệu của nhà trường, giải thưởng của học sinh và các dự án đạt giải.</p></div>
      <div class="wrap">
        <div class="tabs" id="tabs">
          <button class="chip" data-t="truong">🏅 Danh hiệu nhà trường</button>
          <button class="chip on" data-t="hocsinh">🎖️ Học sinh đạt giải</button>
          <button class="chip" data-t="duan">🔬 Dự án đạt giải</button>
        </div>
        <div id="ach"></div>
      </div>`;
    function render() {
      const box = $("#ach");
      if (tab === "truong") {
        box.innerHTML = `<div class="honors">${D.danhHieu.map((h) => `<div class="honor"><div class="medal">🏅</div><h3>${esc(h.ten)}</h3><div class="muted">${esc(h.capTang)} · ${esc(h.nam)}</div>${mau(h)}</div>`).join("")}</div>`;
        return;
      }
      if (tab === "duan") {
        box.innerHTML = `<div class="projects">${D.duAn.map((p) => `<div class="project">${photo(p.anh, "Ảnh dự án", "🔬")}<div class="project-body">
          <span class="badge">${esc(p.giai)}</span> ${mau(p)}<h3 style="margin-top:8px">${esc(p.ten)}</h3>
          <div class="muted" style="font-size:14px">${esc(p.nhom)} · ${esc(p.linhVuc)} · ${esc(p.nam)}</div><p>${esc(p.moTa)}</p></div></div>`).join("")}</div>`;
        return;
      }
      const list = D.giaiThuong.filter((a) => (cap === "Tất cả" || a.cap === cap) && (mon === "Tất cả" || a.mon === mon) && (loai === "Tất cả" || a.loai === loai)).sort((a, b) => b.nam - a.nam);
      const years = [...new Set(D.giaiThuong.map((a) => a.nam))].sort();
      const counts = years.map((y) => list.filter((a) => a.nam === y).length);
      const max = Math.max(1, ...counts);
      box.innerHTML = `
        <div class="filters">
          <select class="chip" id="fCap">${caps.map((c) => `<option value="${esc(c)}" ${c === cap ? "selected" : ""}>${c === "Tất cả" ? "Mọi cấp" : "Cấp " + esc(c)}</option>`).join("")}</select>
          <select class="chip" id="fMon">${mons.map((c) => `<option value="${esc(c)}" ${c === mon ? "selected" : ""}>${c === "Tất cả" ? "Mọi môn" : esc(c)}</option>`).join("")}</select>
          <select class="chip" id="fLoai">${[["Tất cả", "Mọi loại giải"], ["HSG", "Học sinh giỏi"], ["KHKT", "Khoa học kỹ thuật"], ["Khác", "Cuộc thi khác"]].map(([v, t]) => `<option value="${v}" ${v === loai ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
        <div class="chart"><h3>Số giải theo năm ${MAU}</h3>
          <div class="bars">${counts.map((c) => `<div class="bar-col"><div class="bar-val">${c}</div><div class="bar" style="height:${(c / max) * 85}%"></div></div>`).join("")}</div>
          <div class="bar-labels">${years.map((y) => `<span>${y}</span>`).join("")}</div></div>
        ${list.length ? `<div class="awards">${list.map((a) => `<div class="award" data-a="${D.giaiThuong.indexOf(a)}">${photo(a.anh, "Ảnh", "👤")}
          <div><div class="prize">Giải ${esc(a.giai)} · ${esc(a.cap)}</div><h4>${esc(a.ten)}</h4><small>${esc(a.mon)} · ${esc(a.lop)} · ${esc(a.nam)}</small></div></div>`).join("")}</div>` : `<div class="empty">Không có giải nào khớp bộ lọc.</div>`}`;
      $("#fCap").onchange = (e) => { cap = e.target.value; render(); };
      $("#fMon").onchange = (e) => { mon = e.target.value; render(); };
      $("#fLoai").onchange = (e) => { loai = e.target.value; render(); };
      $$("[data-a]").forEach((el) => (el.onclick = () => showAward(D.giaiThuong[+el.dataset.a])));
    }
    $$("#tabs .chip").forEach((b) => (b.onclick = () => { tab = b.dataset.t; $$("#tabs .chip").forEach((x) => x.classList.toggle("on", x === b)); render(); }));
    render();
  }

  /* ================= TRA CỨU ================= */
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  function pageSearch() {
    const idx = [
      ...D.chang.map((c, i) => ({ kind: "Lịch sử", title: c.ten, sub: `Chặng ${i + 1} · ${c.nam} · ${c.tomTat}`, go: () => showStop(i) })),
      ...D.lanhDao.map((p) => ({ kind: "Lãnh đạo", title: p.ten, sub: `${p.chucVu} · ${term(p)}`, go: () => showPerson(p) })),
      ...D.thayCo.map((t) => ({ kind: "Thầy cô", title: t.ten, sub: `${t.mon} · ${t.to} · ${term(t)}${t.danhHieu ? " · " + t.danhHieu : ""}`, go: () => showTeacher(t) })),
      ...D.theHe.flatMap((g) => g.tieuBieu.map((s) => ({ kind: "Học sinh", title: s.ten, sub: `${g.khoa} (${g.nienKhoa}) · ${s.lop}`, go: () => (location.hash = "#/the-he") }))),
      ...D.giaiThuong.map((a) => ({ kind: "Giải thưởng", title: a.ten, sub: `Giải ${a.giai} ${a.cap} · ${a.mon} · ${a.nam}`, go: () => showAward(a) })),
      ...D.duAn.map((p) => ({ kind: "Dự án", title: p.ten, sub: `${p.giai} · ${p.nhom} · ${p.nam}`, go: () => (location.hash = "#/thanh-tich") })),
      ...D.danhHieu.map((h) => ({ kind: "Danh hiệu", title: h.ten, sub: `${h.capTang} · ${h.nam}`, go: () => (location.hash = "#/thanh-tich") })),
      ...D.hoangVanThu.moc.map((m) => ({ kind: "Hoàng Văn Thụ", title: m.thoiGian, sub: m.noiDung, go: () => (location.hash = "#/hoang-van-thu") }))
    ];
    app.innerHTML = `
      <div class="page-head wrap"><div class="eyebrow">Tra cứu</div><h1>Tìm trong phòng truyền thống</h1>
        <p>Gõ tên thầy cô, học sinh, môn thi, năm học hay sự kiện. Không cần gõ dấu.</p></div>
      <div class="wrap">
        <div class="search-box"><input id="q" type="search" placeholder="Ví dụ: Hiệu trưởng, Toán, 2023, Quốc gia…" autofocus></div>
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
  const routes = { "": pageHome, "hoang-van-thu": pageHVT, "lanh-dao": pageLeaders, "thay-co": pageTeachers, "the-he": pageGenerations, "thanh-tich": pageAchievements, "tra-cuu": pageSearch };
  function route() {
    const h = location.hash;
    if (h && !h.startsWith("#/")) return; // neo trong trang
    const r = h.replace(/^#\/?/, "");
    if (roadCleanup) { roadCleanup(); roadCleanup = null; }
    closeModal();
    (routes[r] || pageHome)();
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.r === r));
    $("#nav").classList.remove("open");
    window.scrollTo(0, 0);
  }
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  window.addEventListener("hashchange", route);
  route();
})();
