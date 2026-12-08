/* =====================================================================
   DỮ LIỆU PHÒNG TRUYỀN THỐNG
   ---------------------------------------------------------------------
   Toàn bộ nội dung của trang nằm trong file này. Muốn cập nhật, chỉ cần
   sửa chữ trong dấu nháy "..." rồi lưu lại, không cần đụng tới code khác.

   - "mau: true"  => mục này là DỮ LIỆU MẪU, trang sẽ gắn nhãn "Dữ liệu mẫu".
                     Khi đã thay bằng thông tin thật, đổi thành  mau: false
   - "anh"        => đường dẫn ảnh, ví dụ "anh/hieu-truong-1.jpg".
                     Để trống "" thì trang tự hiện khung "Ảnh minh họa".
   ===================================================================== */

window.PTT = {
  truong: {
    ten: "Trường THPT chuyên Hoàng Văn Thụ",
    khauHieu: "Con đường truyền thống – Tiếp bước vinh quang",
    gioiThieu:
      "Phòng truyền thống trực tuyến: đi dọc con đường lịch sử nhà trường, " +
      "gặp lại thầy cô, bạn bè qua từng thế hệ và những thành tích làm nên niềm tự hào.",
    // Số liệu tổng quan trên trang chủ (MẪU – thay bằng số thật)
    soLieu: [
      { so: "00", nhan: "năm xây dựng và phát triển", mau: true },
      { so: "00", nhan: "khóa học sinh", mau: true },
      { so: "00", nhan: "giải HSG quốc gia", mau: true },
      { so: "00", nhan: "Huân chương, danh hiệu", mau: true }
    ]
  },

  /* ---------------- CON ĐƯỜNG: CÁC CHẶNG LỊCH SỬ ---------------- */
  chang: [
    {
      nam: "19xx",
      ten: "Những viên gạch đầu tiên",
      tomTat: "Trường được thành lập, những lớp học đầu tiên ra đời trong điều kiện còn nhiều khó khăn.",
      chiTiet:
        "Ghi lại hoàn cảnh ra đời, quyết định thành lập, địa điểm đầu tiên, số lớp, số giáo viên " +
        "và những con người đặt nền móng. (Nội dung mẫu – nhà trường bổ sung.)",
      anh: "",
      lienKet: ["lanh-dao", "thay-co"],
      mau: true
    },
    {
      nam: "19xx",
      ten: "Mang tên người anh hùng",
      tomTat: "Trường vinh dự mang tên đồng chí Hoàng Văn Thụ, người con ưu tú của dân tộc Tày.",
      chiTiet:
        "Ghi lại thời điểm và ý nghĩa việc trường được mang tên Hoàng Văn Thụ. (Nội dung mẫu.)",
      anh: "",
      lienKet: ["hoang-van-thu"],
      mau: true
    },
    {
      nam: "19xx",
      ten: "Trở thành trường chuyên",
      tomTat: "Trường được công nhận là trường THPT chuyên của tỉnh, mở các lớp chuyên đầu tiên.",
      chiTiet:
        "Các lớp chuyên đầu tiên, đội tuyển học sinh giỏi đầu tiên, những thầy cô tiên phong. (Nội dung mẫu.)",
      anh: "",
      lienKet: ["the-he", "thanh-tich"],
      mau: true
    },
    {
      nam: "20xx",
      ten: "Vươn tầm quốc gia",
      tomTat: "Học sinh nhà trường liên tục đạt giải học sinh giỏi quốc gia và các cuộc thi khoa học kỹ thuật.",
      chiTiet:
        "Những mùa giải đáng nhớ, những gương mặt tiêu biểu. (Nội dung mẫu.)",
      anh: "",
      lienKet: ["thanh-tich"],
      mau: true
    },
    {
      nam: "20xx",
      ten: "Danh hiệu cao quý",
      tomTat: "Nhà trường được Nhà nước trao tặng Huân chương và các danh hiệu thi đua.",
      chiTiet: "Liệt kê Huân chương, cờ thi đua, bằng khen theo năm. (Nội dung mẫu.)",
      anh: "",
      lienKet: ["thanh-tich"],
      mau: true
    },
    {
      nam: "Hôm nay",
      ten: "Tiếp bước vinh quang",
      tomTat: "Ngôi trường hôm nay và khát vọng của các thế hệ học sinh tiếp nối.",
      chiTiet: "Định hướng phát triển, cơ sở vật chất mới, lời nhắn gửi tới các thế hệ. (Nội dung mẫu.)",
      anh: "",
      lienKet: ["the-he"],
      mau: true
    }
  ],

  /* ---------------- ANH HÙNG HOÀNG VĂN THỤ ----------------
     Các mốc dưới đây lấy từ nguồn báo chí, tài liệu chính thống (đã ghi nguồn).
     Nhà trường nên đối chiếu lại trước khi công bố chính thức. */
  hoangVanThu: {
    anh: "",
    namSinhMat: "1909 – 1944",
    tomTat:
      "Người con ưu tú của dân tộc Tày, quê xứ Lạng; nhà lãnh đạo tiền bối tiêu biểu của Đảng và cách mạng Việt Nam.",
    cauNoi: "Đảng Cộng sản Đông Dương muôn năm! Việt Nam độc lập muôn năm!",
    cauNoiNguon: "Lời hô trước khi hy sinh tại trường bắn Tương Mai, 24/5/1944",
    moc: [
      { thoiGian: "04/11/1909", noiDung: "Sinh tại làng Phạc Lạn, tổng Nhân Lý, châu Văn Uyên, tỉnh Lạng Sơn, trong một gia đình dân tộc Tày." },
      { thoiGian: "Cuối 1929", noiDung: "Được kết nạp vào Đảng Cộng sản Đông Dương." },
      { thoiGian: "Giữa 1933", noiDung: "Bí thư chi bộ Đảng đầu tiên của tỉnh Lạng Sơn." },
      { thoiGian: "04/1938", noiDung: "Tham gia Xứ ủy Bắc Kỳ." },
      { thoiGian: "09/1939", noiDung: "Bí thư Xứ ủy Bắc Kỳ." },
      { thoiGian: "11/1940", noiDung: "Được bầu vào Ban Thường vụ Trung ương Đảng tại Hội nghị Trung ương 7." },
      { thoiGian: "05/1941", noiDung: "Sau Hội nghị Trung ương 8, phụ trách công tác vận động quần chúng và mặt trận." },
      { thoiGian: "25/08/1943", noiDung: "Bị mật thám Pháp bắt tại khu Tám Mái, Hà Nội; bị giam ở nhà tù Hỏa Lò." },
      { thoiGian: "24/05/1944", noiDung: "Hy sinh tại trường bắn Tương Mai, Hà Nội." }
    ],
    nguon: [
      { ten: "Tạp chí Lý luận chính trị", url: "https://politicaltheory.hcma.vn/print/6003.html" },
      { ten: "Báo Giáo dục Việt Nam", url: "https://giaoduc.net.vn/van-hoa/dong-chi-hoang-van-thu-nguoi-cong-san-kien-trung-post202898.gd" },
      { ten: "Báo Nhân Dân", url: "https://nhandan.vn/trung-bay-chuyen-de-dong-chi-hoang-van-thu-lanh-dao-tien-boi-tieu-bieu-cua-dang-va-cach-mang-viet-nam-post838585.html" }
    ]
  },

  /* ---------------- LÃNH ĐẠO QUA CÁC THỜI KỲ ----------------
     Mỗi người một dòng. chucVu: "Hiệu trưởng", "Phó Hiệu trưởng", "Bí thư Chi bộ/Đảng ủy"... */
  lanhDao: [
    { ten: "Nguyễn Văn A", chucVu: "Hiệu trưởng", tu: 1970, den: 1980, anh: "", tieuSu: "Quê quán, quá trình công tác, đóng góp nổi bật cho nhà trường. (Mẫu)", mau: true },
    { ten: "Trần Thị B", chucVu: "Hiệu trưởng", tu: 1980, den: 1992, anh: "", tieuSu: "Tiểu sử mẫu – thay bằng thông tin thật.", mau: true },
    { ten: "Lê Văn C", chucVu: "Hiệu trưởng", tu: 1992, den: 2005, anh: "", tieuSu: "Tiểu sử mẫu – thay bằng thông tin thật.", mau: true },
    { ten: "Phạm Thị D", chucVu: "Hiệu trưởng", tu: 2005, den: 2016, anh: "", tieuSu: "Tiểu sử mẫu – thay bằng thông tin thật.", mau: true },
    { ten: "Hoàng Văn E", chucVu: "Hiệu trưởng", tu: 2016, den: null, anh: "", tieuSu: "Tiểu sử mẫu – thay bằng thông tin thật.", mau: true },
    { ten: "Vũ Thị G", chucVu: "Phó Hiệu trưởng", tu: 1985, den: 1998, anh: "", tieuSu: "Tiểu sử mẫu.", mau: true },
    { ten: "Đỗ Văn H", chucVu: "Phó Hiệu trưởng", tu: 1998, den: 2012, anh: "", tieuSu: "Tiểu sử mẫu.", mau: true },
    { ten: "Bùi Thị K", chucVu: "Phó Hiệu trưởng", tu: 2012, den: null, anh: "", tieuSu: "Tiểu sử mẫu.", mau: true },
    { ten: "Ngô Văn L", chucVu: "Bí thư Chi bộ", tu: 1990, den: 2010, anh: "", tieuSu: "Tiểu sử mẫu.", mau: true },
    { ten: "Đinh Thị M", chucVu: "Bí thư Chi bộ", tu: 2010, den: null, anh: "", tieuSu: "Tiểu sử mẫu.", mau: true }
  ],

  /* ---------------- THẦY CÔ GIÁO QUA CÁC THỜI KỲ ----------------
     thoiKy: tên giai đoạn (trang sẽ nhóm theo trường này, theo thứ tự xuất hiện).
     to: tổ bộ môn. danhHieu: ví dụ "Nhà giáo Ưu tú" (để trống nếu không có). */
  thayCo: [
    { ten: "Thầy Nguyễn Văn T1", mon: "Toán", to: "Tổ Toán – Tin", thoiKy: "Những ngày đầu", tu: 1970, den: 1990, anh: "", danhHieu: "", ghiChu: "Một trong những thầy giáo đầu tiên của trường. (Mẫu)", mau: true },
    { ten: "Cô Trần Thị T2", mon: "Ngữ văn", to: "Tổ Ngữ văn", thoiKy: "Những ngày đầu", tu: 1972, den: 1995, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Thầy Lê Văn T3", mon: "Vật lý", to: "Tổ Vật lý – Công nghệ", thoiKy: "Những ngày đầu", tu: 1975, den: 1998, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Cô Phạm Thị T4", mon: "Hóa học", to: "Tổ Hóa – Sinh", thoiKy: "Thời kỳ đổi mới", tu: 1988, den: 2015, anh: "", danhHieu: "Nhà giáo Ưu tú", ghiChu: "Danh hiệu ghi mẫu, cần xác minh. (Mẫu)", mau: true },
    { ten: "Thầy Hoàng Văn T5", mon: "Lịch sử", to: "Tổ Sử – Địa – GDCD", thoiKy: "Thời kỳ đổi mới", tu: 1990, den: 2020, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Cô Vũ Thị T6", mon: "Tiếng Anh", to: "Tổ Ngoại ngữ", thoiKy: "Thời kỳ đổi mới", tu: 1993, den: null, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Thầy Đỗ Văn T7", mon: "Tin học", to: "Tổ Toán – Tin", thoiKy: "Trường chuyên", tu: 2002, den: null, anh: "", danhHieu: "", ghiChu: "Phụ trách đội tuyển HSG Tin học. (Mẫu)", mau: true },
    { ten: "Cô Bùi Thị T8", mon: "Sinh học", to: "Tổ Hóa – Sinh", thoiKy: "Trường chuyên", tu: 2005, den: null, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Thầy Ngô Văn T9", mon: "Toán", to: "Tổ Toán – Tin", thoiKy: "Trường chuyên", tu: 2008, den: null, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Cô Đinh Thị T10", mon: "Ngữ văn", to: "Tổ Ngữ văn", thoiKy: "Hội nhập", tu: 2015, den: null, anh: "", danhHieu: "", ghiChu: "(Mẫu)", mau: true },
    { ten: "Thầy Lý Văn T11", mon: "Vật lý", to: "Tổ Vật lý – Công nghệ", thoiKy: "Hội nhập", tu: 2018, den: null, anh: "", danhHieu: "", ghiChu: "Hướng dẫn dự án KHKT. (Mẫu)", mau: true }
  ],

  /* ---------------- CÁC THẾ HỆ HỌC SINH ----------------
     Mỗi khóa: ảnh tập thể + một vài gương mặt tiêu biểu. */
  theHe: [
    {
      khoa: "Khóa 1", nienKhoa: "19xx – 19xx", thoiKy: "Những ngày đầu",
      anhTapThe: "", ghiChu: "Ảnh tập thể khóa đầu tiên (mẫu).",
      tieuBieu: [
        { ten: "Học sinh A1", lop: "Lớp 10A", anh: "", ghiChu: "Hiện là ... (mẫu)" },
        { ten: "Học sinh A2", lop: "Lớp 10B", anh: "", ghiChu: "Hiện là ... (mẫu)" }
      ],
      mau: true
    },
    {
      khoa: "Khóa 10", nienKhoa: "19xx – 19xx", thoiKy: "Thời kỳ đổi mới",
      anhTapThe: "", ghiChu: "Ảnh tập thể (mẫu).",
      tieuBieu: [
        { ten: "Học sinh B1", lop: "Chuyên Toán", anh: "", ghiChu: "(mẫu)" },
        { ten: "Học sinh B2", lop: "Chuyên Văn", anh: "", ghiChu: "(mẫu)" },
        { ten: "Học sinh B3", lop: "Chuyên Anh", anh: "", ghiChu: "(mẫu)" }
      ],
      mau: true
    },
    {
      khoa: "Khóa 20", nienKhoa: "20xx – 20xx", thoiKy: "Trường chuyên",
      anhTapThe: "", ghiChu: "Ảnh tập thể (mẫu).",
      tieuBieu: [
        { ten: "Học sinh C1", lop: "Chuyên Lý", anh: "", ghiChu: "(mẫu)" },
        { ten: "Học sinh C2", lop: "Chuyên Hóa", anh: "", ghiChu: "(mẫu)" }
      ],
      mau: true
    },
    {
      khoa: "Khóa 30", nienKhoa: "20xx – 20xx", thoiKy: "Hội nhập",
      anhTapThe: "", ghiChu: "Ảnh tập thể (mẫu).",
      tieuBieu: [
        { ten: "Học sinh D1", lop: "Chuyên Tin", anh: "", ghiChu: "(mẫu)" },
        { ten: "Học sinh D2", lop: "Chuyên Sinh", anh: "", ghiChu: "(mẫu)" },
        { ten: "Học sinh D3", lop: "Chuyên Sử", anh: "", ghiChu: "(mẫu)" }
      ],
      mau: true
    }
  ],

  /* ---------------- DANH HIỆU CỦA NHÀ TRƯỜNG ---------------- */
  danhHieu: [
    { nam: "20xx", ten: "Huân chương Lao động hạng ...", capTang: "Chủ tịch nước", anh: "", mau: true },
    { nam: "20xx", ten: "Cờ thi đua của Chính phủ", capTang: "Thủ tướng Chính phủ", anh: "", mau: true },
    { nam: "20xx", ten: "Bằng khen của Bộ GD&ĐT", capTang: "Bộ Giáo dục và Đào tạo", anh: "", mau: true },
    { nam: "20xx", ten: "Trường đạt chuẩn quốc gia", capTang: "UBND tỉnh", anh: "", mau: true }
  ],

  /* ---------------- GIẢI THƯỞNG CỦA HỌC SINH ----------------
     Mỗi giải một dòng. cap: "Quốc gia" | "Quốc tế" | "Tỉnh"
     loai: "HSG" (học sinh giỏi) | "KHKT" (khoa học kỹ thuật) | "Khác" */
  giaiThuong: [
    { nam: 2019, ten: "Học sinh E1", lop: "12 Toán", mon: "Toán", cap: "Quốc gia", giai: "Nhì", loai: "HSG", anh: "", mau: true },
    { nam: 2019, ten: "Học sinh E2", lop: "12 Hóa", mon: "Hóa học", cap: "Quốc gia", giai: "Ba", loai: "HSG", anh: "", mau: true },
    { nam: 2020, ten: "Học sinh E3", lop: "11 Văn", mon: "Ngữ văn", cap: "Quốc gia", giai: "Khuyến khích", loai: "HSG", anh: "", mau: true },
    { nam: 2021, ten: "Học sinh E4", lop: "12 Tin", mon: "Tin học", cap: "Quốc gia", giai: "Nhì", loai: "HSG", anh: "", mau: true },
    { nam: 2022, ten: "Học sinh E5", lop: "12 Anh", mon: "Tiếng Anh", cap: "Quốc gia", giai: "Ba", loai: "HSG", anh: "", mau: true },
    { nam: 2023, ten: "Học sinh E6", lop: "12 Lý", mon: "Vật lý", cap: "Quốc gia", giai: "Nhất", loai: "HSG", anh: "", mau: true },
    { nam: 2024, ten: "Học sinh E7", lop: "12 Sinh", mon: "Sinh học", cap: "Quốc gia", giai: "Ba", loai: "HSG", anh: "", mau: true },
    { nam: 2024, ten: "Học sinh E8", lop: "11 Toán", mon: "Toán", cap: "Tỉnh", giai: "Nhất", loai: "HSG", anh: "", mau: true },
    { nam: 2025, ten: "Học sinh E9", lop: "12 Sử", mon: "Lịch sử", cap: "Quốc gia", giai: "Nhì", loai: "HSG", anh: "", mau: true },
    { nam: 2023, ten: "Nhóm E10, E11", lop: "11 Lý", mon: "Kỹ thuật", cap: "Quốc gia", giai: "Ba", loai: "KHKT", anh: "", mau: true },
    { nam: 2025, ten: "Học sinh E12", lop: "12 Anh", mon: "Tiếng Anh", cap: "Quốc tế", giai: "Huy chương Bạc", loai: "Khác", anh: "", mau: true }
  ],

  /* ---------------- DỰ ÁN ĐẠT GIẢI ---------------- */
  duAn: [
    { nam: 2023, ten: "Tên dự án KHKT (mẫu)", nhom: "Nhóm E10, E11", linhVuc: "Kỹ thuật cơ khí", giai: "Giải Ba Quốc gia", moTa: "Mô tả ngắn: vấn đề, giải pháp, kết quả. (Mẫu)", anh: "", mau: true },
    { nam: 2024, ten: "Tên dự án KHKT (mẫu)", nhom: "Học sinh F1", linhVuc: "Môi trường", giai: "Giải Nhất cấp tỉnh", moTa: "Mô tả ngắn. (Mẫu)", anh: "", mau: true },
    { nam: 2025, ten: "Tên dự án KHKT (mẫu)", nhom: "Nhóm F2, F3", linhVuc: "Phần mềm hệ thống", giai: "Giải Tư Quốc gia", moTa: "Mô tả ngắn. (Mẫu)", anh: "", mau: true }
  ]
};
