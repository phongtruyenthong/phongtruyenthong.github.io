/* =====================================================================
   DỮ LIỆU PHÒNG TRUYỀN THỐNG SỐ
   ---------------------------------------------------------------------
   Toàn bộ nội dung của trang nằm trong file này. Muốn cập nhật, chỉ cần
   sửa chữ trong dấu nháy "..." rồi lưu lại, không cần đụng tới code khác.

   - Ảnh nằm trong thư mục anh/pano/ (ảnh lớn) và anh/pano/nho/ (ảnh nhỏ).
     Trong file này chỉ ghi TÊN ảnh, không ghi đuôi .jpg,
     ví dụ  anh: "c-le-don-ahld"
   - Thông tin nào để trống "" (hoặc danh sách rỗng []) thì trang tự hiện
     dòng "Đang cập nhật thông tin về ...".
   - Nội dung hiện tại được chép lại từ các pano trong phòng truyền thống
     (ảnh chụp ngày 17/12/2026). Nhà trường nên đối chiếu lại.
   ===================================================================== */

window.PTT = {
  truong: {
    ten: "Trường THPT chuyên Hoàng Văn Thụ",
    namThanhLap: 1947,
    khauHieu: "Dạy tốt – Học tốt",
    gioiThieu:
      "Từ Trường Tiểu học Lạc Long Quân ra đời tại Mường Vang tháng 10 năm 1947 đến ngôi trường chuyên " +
      "Anh hùng Lao động hôm nay. Mời bạn bước vào 7 gian trưng bày của phòng truyền thống.",
    anhNen: "c-tap-the-2017",
    soLieu: [
      { so: "1947", nhan: "năm thành lập" },
      { so: "2014", nhan: "danh hiệu Anh hùng Lao động" },
      { so: "65", nhan: "liệt sĩ là cựu học sinh" },
      { so: "13", nhan: "Nhà giáo Nhân dân, Nhà giáo Ưu tú" },
      { so: "92", nhan: "giáo viên giỏi cấp tỉnh" }
    ]
  },

  /* ---------------- 7 GIAN TRƯNG BÀY (thứ tự = lộ trình tham quan) ---------------- */
  gian: [
    { id: "nguon-coi", so: 1, icon: "🏮", ten: "Nguồn cội", tieuDe: "Nguồn cội của mái trường",
      ngan: "Đồng chí Hoàng Văn Thụ, tóm tắt lịch sử, cơ cấu tổ chức.",
      moTa: "Người mà trường vinh dự mang tên, chặng đường hình thành từ năm 1947 và bộ máy nhà trường hôm nay.",
      thuyetMinh: "Tháng 10 năm 1947, giữa núi rừng Mường Vang, Lạc Sơn, Trường Tiểu học Lạc Long Quân ra đời. Năm 1951 trường được đổi tên thành Trường Hoàng Văn Thụ, mang tên người chiến sĩ cộng sản kiên trung của dân tộc Tày." },
    { id: "hanh-trinh", so: 2, icon: "🛤️", ten: "Hành trình", tieuDe: "Con đường xây dựng và trưởng thành",
      ngan: "Các chặng lịch sử trên con đường từ 1947 đến nay.",
      moTa: "Đi dọc con đường lịch sử: những lần sơ tán, chuyển trường, đổi tên và trở thành trường chuyên.",
      thuyetMinh: "Do chiến tranh, trường đã nhiều lần di chuyển: Mường Vang, Kim Bôi, Lương Sơn, làng Sêu, phố Chăm, Khang Gai, Ba Vành, Thịnh Lang, Hữu Nghị, rồi đến vị trí hiện nay từ năm 1987. Ở đâu thầy và trò cũng thi đua Dạy tốt – Học tốt." },
    { id: "tri-an", so: 3, icon: "🕯️", ten: "Tri ân", tieuDe: "Tri ân những người con đã ngã xuống",
      ngan: "Những liệt sĩ là cựu học sinh của trường.",
      moTa: "Những cựu học sinh đã hy sinh trong các cuộc chiến đấu bảo vệ Tổ quốc.",
      thuyetMinh: "Nhiều học sinh của trường đã gác bút lên đường nhập ngũ. 65 người đã không trở về. Tên tuổi các anh được nhà trường ghi nhớ và lưu giữ tại đây." },
    { id: "vinh-quang", so: 4, icon: "🏅", ten: "Vinh quang", tieuDe: "Những phần thưởng cao quý",
      ngan: "Huân chương, Anh hùng Lao động, danh hiệu, học sinh giỏi.",
      moTa: "Huân chương Lao động, Huân chương Độc lập, danh hiệu Anh hùng Lao động và các danh hiệu thi đua qua các năm.",
      thuyetMinh: "Từ Huân chương Lao động hạng Ba năm 1962 đến danh hiệu Anh hùng Lao động năm 2014, mỗi phần thưởng là kết tinh công sức của nhiều thế hệ thầy và trò." },
    { id: "con-nguoi", so: 5, icon: "👩‍🏫", ten: "Con người", tieuDe: "Những con người làm nên truyền thống",
      ngan: "Lãnh đạo, thầy cô, cựu học sinh tiêu biểu, các thế hệ.",
      moTa: "Lãnh đạo nhà trường, những thầy cô xuất sắc, cựu học sinh tiêu biểu và các thế hệ học sinh.",
      thuyetMinh: "Nhà trường có 1 Nhà giáo Nhân dân, 12 Nhà giáo Ưu tú, 24 chiến sĩ thi đua cấp tỉnh và 92 giáo viên giỏi cấp tỉnh." },
    { id: "doi-song", so: 6, icon: "🎉", ten: "Đời sống", tieuDe: "Đời sống nhà trường",
      ngan: "Đoàn thể, ngoại khóa, đối ngoại, Hội Cha mẹ học sinh.",
      moTa: "Hoạt động của các đoàn thể, ngoại khóa, trải nghiệm sáng tạo, Hội Cha mẹ học sinh, giao lưu đối ngoại và sự quan tâm của các cấp lãnh đạo.",
      thuyetMinh: "Bên cạnh giờ học trên lớp là phong trào Đoàn, Công đoàn, những buổi ngoại khóa, giao lưu quốc tế và sự đồng hành của các thế hệ cha mẹ học sinh." },
    { id: "ky-uc", so: 7, icon: "📷", ten: "Ký ức thầy trò", tieuDe: "Ký ức thầy và trò",
      ngan: "Album ảnh qua các năm, hiện vật, sổ lưu bút.",
      moTa: "Những hình ảnh thầy và trò qua các năm, hiện vật trong phòng truyền thống và lời nhắn gửi mái trường.",
      thuyetMinh: "Mỗi bức ảnh là một kỷ niệm. Nếu bạn nhận ra mình, thầy cô hay bạn bè trong ảnh, hãy giúp nhà trường ghi lại tên và năm học." }
  ],

  /* ---------------- GIAN 2 – HÀNH TRÌNH: CÁC CHẶNG TRÊN CON ĐƯỜNG ----------------
     anh: tên ảnh minh họa (để "" nếu chưa có). lienKet: gian liên quan. */
  chang: [
    { nam: "10/1947", ten: "Ra đời giữa núi rừng Mường Vang",
      tomTat: "Trường Tiểu học Lạc Long Quân ra đời tại Mường Vang, Lạc Sơn, Hòa Bình.",
      chiTiet: "Tháng 10 năm 1947, trong những ngày đầu kháng chiến chống thực dân Pháp, Trường Tiểu học Lạc Long Quân được thành lập tại Mường Vang, Lạc Sơn, Hòa Bình. Đây là tiền thân của Trường THPT chuyên Hoàng Văn Thụ ngày nay. (Ảnh: ảnh tư liệu trên pano Tóm tắt lịch sử.)",
      anh: "c-xua-1", lienKet: ["nguon-coi"] },
    { nam: "1951", ten: "Mang tên Hoàng Văn Thụ",
      tomTat: "Trường được đổi tên thành Trường Hoàng Văn Thụ, vừa học vừa sơ tán qua nhiều nơi.",
      chiTiet: "Năm 1951 trường được đổi tên thành Trường Hoàng Văn Thụ. Do chiến tranh ác liệt, nhà trường phải di chuyển qua nhiều địa điểm: từ Mường Vang qua Kim Bôi sang Lương Sơn, có năm di chuyển về làng Sêu, Ứng Hòa, Hà Tây. Khi Hòa Bình lập lại, trường đóng trên địa bàn phố Chăm, thị xã Hòa Bình và phát triển thành trường cấp II; lớp 7 đầu tiên của trường chỉ có 9 học sinh.",
      anh: "c-hvt-tranh", lienKet: ["nguon-coi"] },
    { nam: "1959", ten: "Trường cấp III đầu tiên của tỉnh",
      tomTat: "Theo yêu cầu đào tạo của đất nước, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình.",
      chiTiet: "Năm 1959, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình và chuyển về đóng cùng khu học xá của Trường Trung cấp Sư phạm Hòa Bình.",
      anh: "", lienKet: ["nguon-coi"] },
    { nam: "1966", ten: "Dạy và học dưới tán rừng Khang Gai",
      tomTat: "Chiến tranh phá hoại leo thang, trường sơ tán vào Khang Gai, thầy trò vẫn thi đua Dạy tốt – Học tốt.",
      chiTiet: "Năm 1966, do chiến tranh phá hoại của đế quốc Mỹ leo thang ra miền Bắc, trường lại sơ tán vào Khang Gai, xã Hòa Bình. Dưới tán cây rừng già, thầy và trò vẫn thi đua Dạy tốt – Học tốt. Nhiều học sinh của trường thời kỳ này đã lên đường nhập ngũ và anh dũng hy sinh.",
      anh: "c-anh-den-trang", lienKet: ["tri-an"] },
    { nam: "1971 – 1980", ten: "Những lần chuyển trường",
      tomTat: "Từ bến đò chân đồi Ba Vành, xuống Thịnh Lang nhường đất cho Thủy điện Hòa Bình, rồi vào phường Hữu Nghị.",
      chiTiet: "Năm 1971 trường chuyển vào khu bến đò chân đồi Ba Vành; bộ phận học sinh bờ phải sông Đà được tách ra thành lập Trường Công nghiệp B. Năm 1976, theo yêu cầu giải phóng mặt bằng để xây dựng công trình Thủy điện Hòa Bình, trường chuyển xuống đóng trên địa bàn xã Thịnh Lang. Năm 1980 trường chuyển vào phường Hữu Nghị.",
      anh: "c-tranh-toan-canh", lienKet: ["ky-uc"] },
    { nam: "1987", ten: "Về vị trí hiện nay",
      tomTat: "Trường được chuyển đến vị trí hiện tại, khang trang và đẹp nhất từ khi thành lập.",
      chiTiet: "", anh: "c-xua-4", lienKet: ["nguon-coi"] },
    { nam: "1993", ten: "Trường PTTH Năng khiếu Hoàng Văn Thụ",
      tomTat: "Tách khối phổ thông thành Trường PTTH chuyên ban Lạc Long Quân; khối chuyên đổi tên thành Trường PTTH Năng khiếu Hoàng Văn Thụ.",
      chiTiet: "Năm 1991, sau khi tái lập tỉnh Hòa Bình, trường nhận nhiệm vụ đào tạo nhân tài cho địa phương. Năm 1993, trường tách toàn bộ khối phổ thông để thành lập Trường PTTH chuyên ban Lạc Long Quân; khối chuyên còn lại đổi tên thành Trường PTTH Năng khiếu Hoàng Văn Thụ. Năm 1997, trường kỷ niệm 50 năm thành lập và được tặng Huân chương Lao động hạng Nhất.",
      anh: "", lienKet: ["vinh-quang"] },
    { nam: "2001 – 2002", ten: "Trường THPT chuyên Hoàng Văn Thụ",
      tomTat: "Trường chính thức mang tên Trường THPT chuyên Hoàng Văn Thụ, nằm trong hệ thống trường chuyên cả nước.",
      chiTiet: "Từ năm học 2001 – 2002, trường chính thức đổi tên thành Trường THPT chuyên Hoàng Văn Thụ, có quy chế hoạt động riêng của trường chuyên biệt về tuyển sinh, xây dựng đội ngũ, cơ sở vật chất. Nhà trường từng bước thực hiện lộ trình hiện đại hóa trường chuyên, trở thành trung tâm đào tạo, bồi dưỡng nhân lực, nhân tài chất lượng cao.",
      anh: "c-xua-3", lienKet: ["con-nguoi/thay-co", "vinh-quang"] },
    { nam: "2014", ten: "Anh hùng Lao động",
      tomTat: "Ngày 04/9/2014, nhà trường đón nhận danh hiệu Anh hùng Lao động và khai giảng năm học 2014 – 2015.",
      chiTiet: "Danh hiệu Anh hùng Lao động là phần thưởng cao quý nhất, ghi nhận gần 70 năm phấn đấu của nhiều thế hệ thầy và trò.",
      anh: "c-le-don-ahld", lienKet: ["vinh-quang"] },
    { nam: "2017 – nay", ten: "70 năm và tiếp bước",
      tomTat: "Kỷ niệm 70 năm xây dựng và phát triển; tiên phong đổi mới, hướng tới hội nhập.",
      chiTiet: "Tầm nhìn của nhà trường: tiên phong đổi mới, không ngừng sáng tạo, xây dựng môi trường giáo dục hiện đại, kỷ cương, đoàn kết; tạo cơ hội cho mỗi học sinh phát triển toàn diện, thích nghi và thành công trong môi trường học tập, làm việc trong nước và nước ngoài.",
      anh: "c-tap-the-2017", lienKet: ["con-nguoi", "ky-uc"] }
  ],

  /* ---------------- GIAN 1 – NGUỒN CỘI ---------------- */
  hoangVanThu: {
    anh: "c-hvt-chan-dung",
    namSinhMat: "1909 – 1944",
    tomTat: "Người con ưu tú của dân tộc Tày, quê xứ Lạng; nhà lãnh đạo tiền bối tiêu biểu của Đảng và cách mạng Việt Nam.",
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
    ],
    panos: [
      { anh: "c-hvt-tranh", chuThich: "Tranh vẽ đồng chí Hoàng Văn Thụ trước kẻ thù, treo trong phòng truyền thống" },
      { anh: "p03-tieu-su-hvt-liet-si", chuThich: "Pano “Tiểu sử đồng chí Hoàng Văn Thụ” (bên trái)" }
    ]
  },

  lichSu: {
    tieuDe: "Từ Trường Tiểu học Lạc Long Quân đến Trường THPT chuyên Hoàng Văn Thụ",
    doan: [
      "Tháng 10 năm 1947, Trường Tiểu học Lạc Long Quân ra đời tại Mường Vang, Lạc Sơn, Hòa Bình. Năm 1951 trường được đổi tên thành Trường Hoàng Văn Thụ. Do chiến tranh ác liệt, nhà trường phải di chuyển qua nhiều địa điểm khác nhau: từ Mường Vang qua Kim Bôi sang Lương Sơn, có năm di chuyển về làng Sêu, Ứng Hòa, Hà Tây. Hòa Bình lập lại, trường đóng trên địa bàn phố Chăm, thị xã Hòa Bình; lúc này trường đã phát triển thành trường cấp II, lớp 7 đầu tiên của trường chỉ có 9 học sinh.",
      "Năm 1959, theo yêu cầu đào tạo của đất nước, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình, chuyển về đóng cùng khu học xá của Trường Trung cấp Sư phạm Hòa Bình. Năm 1966, do chiến tranh phá hoại của giặc Mỹ leo thang ra miền Bắc, trường lại sơ tán vào Khang Gai, xã Hòa Bình; dưới tán cây rừng già, thầy và trò vẫn thi đua Dạy tốt – Học tốt.",
      "Năm 1971 trường chuyển vào khu bến đò chân đồi Ba Vành; bộ phận học sinh bờ phải sông Đà được tách ra thành lập Trường Công nghiệp B. Năm 1976, theo yêu cầu giải phóng mặt bằng để xây dựng công trình Thủy điện Hòa Bình, trường chuyển xuống đóng trên địa bàn xã Thịnh Lang. Năm 1980 chuyển vào phường Hữu Nghị. Năm 1987, trường được chuyển đến vị trí hiện tại, khang trang và đẹp nhất từ khi thành lập.",
      "Năm 1991, sau khi tái lập tỉnh Hòa Bình, trường nhận nhiệm vụ đào tạo nhân tài cho địa phương. Năm 1993, trường tách toàn bộ khối phổ thông để thành lập Trường PTTH chuyên ban Lạc Long Quân; khối chuyên còn lại đổi tên thành Trường PTTH Năng khiếu Hoàng Văn Thụ. Từ năm học 2001 – 2002 đến nay, nhà trường chính thức mang tên Trường THPT chuyên Hoàng Văn Thụ, nằm trong hệ thống trường chuyên cả nước, phấn đấu trở thành trung tâm đào tạo, bồi dưỡng nhân lực, nhân tài chất lượng cao, xứng tầm với các trường chuyên trong cả nước và khu vực.",
      "Từ ngày đầu thành lập, trải qua nhiều khó khăn gian khổ, chiến tranh ác liệt, ở đâu, vào thời kỳ nào nhà trường cũng đẩy mạnh phong trào thi đua Dạy tốt – Học tốt, đạt được những thành tích xuất sắc, được Đảng bộ và nhân dân các dân tộc tỉnh Hòa Bình tin yêu, được Đảng và Nhà nước tặng thưởng nhiều phần thưởng cao quý."
    ],
    ghiChu: "Chép lại từ pano “Tóm tắt lịch sử nhà trường” trong phòng truyền thống.",
    pano: "p01-tom-tat-lich-su",
    anhXuaNay: [
      { anh: "c-xua-1", chuThich: "Ảnh tư liệu 1 trên pano Tóm tắt lịch sử (đang cập nhật năm, địa điểm)" },
      { anh: "c-xua-2", chuThich: "Ảnh tư liệu 2 (đang cập nhật năm, địa điểm)" },
      { anh: "c-xua-3", chuThich: "Ảnh tư liệu 3 (đang cập nhật năm, địa điểm)" },
      { anh: "c-xua-4", chuThich: "Ngôi trường ngày nay (đang cập nhật năm chụp)" }
    ]
  },

  coCau: {
    dang: { ten: "Đảng bộ · BCH Đảng ủy", chiBo: ["Chi bộ 1", "Chi bộ 2", "Chi bộ 3"] },
    bgh: { ten: "Ban giám hiệu" },
    toChuyenMon: ["Toán", "Lý – Tin – Công nghệ", "Hóa – Sinh", "Văn", "Sử – Địa", "Ngoại ngữ", "Thể dục – GDCD", "Hành chính – Giáo vụ"],
    doanThe: ["Công đoàn", "Đoàn Thanh niên", "Chữ thập đỏ"],
    chiTiet: {
      dang: "Đảng bộ nhà trường có Ban Chấp hành Đảng ủy và 3 chi bộ. Đảng bộ đạt danh hiệu “Tổ chức cơ sở Đảng trong sạch vững mạnh” 29 năm liên tục.",
      bgh: "Hiệu trưởng: TS. Lê Thị Hồng. Phó Hiệu trưởng: ThS. Quách Thắng Cảnh, ThS. Nguyễn Thị Bạch Yến, ThS. Nguyễn Thị Phương Lan (theo pano Cơ sở vật chất và đội ngũ)."
    },
    ghiChu: "Theo pano “Cơ cấu tổ chức nhà trường”."
  },

  coSoVatChat: {
    doan: [
      "Đội ngũ: 111 giáo viên, 01 trợ giảng người Mỹ, 15 nhân viên; trong đó 01 tiến sĩ, 02 nghiên cứu sinh, 46 thạc sĩ, 75 cử nhân. Các thầy cô đều là giáo viên giỏi được tuyển từ các trường THPT trong tỉnh hoặc tốt nghiệp loại giỏi các trường đại học sư phạm. Có 07 tổ chuyên môn và 01 tổ Hành chính – Giáo vụ.",
      "Cơ sở vật chất: 43 phòng học, 12 phòng học bộ môn dành cho lớp chuyên, 07 phòng tổ chuyên môn, 04 phòng thí nghiệm, 05 phòng tin học, 01 phòng nghe nhìn, phòng y tế, phòng truyền thống, nhà đa chức năng và 14 phòng làm việc khác; thư viện hiện đại với hơn 1 vạn đầu sách; khu nội trú 200 giường; căng tin.",
      "Sứ mạng: trở thành trường chất lượng cao trong hệ thống giáo dục quốc dân Việt Nam, tiến tới hội nhập quốc tế; giáo dục, đào tạo, bồi dưỡng những học sinh có tư chất thông minh và năng khiếu đặc biệt trở thành những công dân khỏe mạnh về thể chất, phong phú về tâm hồn, có nhân cách và trí tuệ.",
      "(Số liệu ghi trên pano, khoảng năm 2017.)"
    ],
    panos: [
      { anh: "p09-co-cau-to-chuc", chuThich: "Pano “Cơ cấu tổ chức nhà trường” và “Cơ sở vật chất và đội ngũ”" },
      { anh: "c-tap-the-2017", chuThich: "Tập thể cán bộ, giáo viên nhà trường năm 2017, dịp kỷ niệm 70 năm xây dựng và phát triển" }
    ]
  },

  /* ---------------- GIAN 3 – TRI ÂN ----------------
     Danh sách chép từ bảng “Danh sách những liệt sỹ là học sinh của trường”.
     Ô để trống "" là bảng gốc chưa có thông tin. */
  lietSi: {
    tieuDe: "Những liệt sĩ là cựu học sinh trường Hoàng Văn Thụ đã hy sinh trong các cuộc chiến đấu bảo vệ Tổ quốc",
    loiTuong: "Các anh đã gác bút nghiên lên đường, để lại tuổi hai mươi nơi chiến trường. Tổ quốc ghi công, mái trường mãi mãi ghi nhớ.",
    pano: "c-liet-si-tuong",
    chanDung: [],
    ghiChu: "Danh sách chép lại từ bảng trong phòng truyền thống. Những ô “Đang cập nhật” là bảng gốc chưa có thông tin; nhà trường và gia đình có thể giúp bổ sung.",
    danhSach: [
      { ten: "Nguyễn Văn Còi", namSinh: "1949", queQuan: "Hà Nam Ninh", nhapNgu: "1968", hySinh: "1973" },
      { ten: "Nguyễn Văn Hân", namSinh: "", queQuan: "Hà Nam Ninh", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Lịch", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "" },
      { ten: "Trần Tất Cư", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "" },
      { ten: "Trịnh Văn Lâm", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "" },
      { ten: "Trần Minh Đức", namSinh: "1954", queQuan: "Hòa Bình", nhapNgu: "1969", hySinh: "1972" },
      { ten: "Nguyễn Công Tâm", namSinh: "1952", queQuan: "Hòa Bình", nhapNgu: "1971", hySinh: "1974" },
      { ten: "Nguyễn Ngọc Sơn", namSinh: "1953", queQuan: "Vĩnh Bảo, Hải Phòng", nhapNgu: "1970", hySinh: "1973" },
      { ten: "Đào Tấn Việt", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Phạm Văn Thọ", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Trần Quốc Thịnh", namSinh: "1952", queQuan: "P. Phương Lâm, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972" },
      { ten: "Nguyễn Văn Mão", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Bích Hiển", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Long", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Ngọc Chiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Mạc", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Lê Vũ Tuấn", namSinh: "1949", queQuan: "", nhapNgu: "1968", hySinh: "1969" },
      { ten: "Nguyễn Đức Thành", namSinh: "1950", queQuan: "", nhapNgu: "", hySinh: "1969" },
      { ten: "Trần Văn Quang", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Yên", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Đỗ Văn Việt", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Lương Sơn Nam", namSinh: "1953", queQuan: "P. Đồng Tiến, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1973" },
      { ten: "Nguyễn Xuân Thắng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Lỗ Tiến Bách", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Chiểu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Bùi Văn Hồng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Việt Tiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Mai Văn Tiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Phạm Văn Đức", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Hoàng Văn Thìn", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nghiêm Xuân Đại", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Cao Xuân Thủy", namSinh: "1953", queQuan: "P. Thái Bình, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972" },
      { ten: "Nguyễn Đăng Hùng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Thêm", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Ngọc Đính", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Đào Quang Thọ", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Trần Duy Hiển", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Đặng Văn Định", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Đặng Văn Tân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Xuân Khanh", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Hữu Long", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Khải", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Cân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Kế", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Phan", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Vy", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Dần", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Chính", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Thắng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Mẫu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Trịnh Văn Lân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Phạm Văn Sửu", namSinh: "1949", queQuan: "Yên Khánh, Ninh Bình", nhapNgu: "1968", hySinh: "1969" },
      { ten: "Vũ Bá Cừu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Phan Bá Hồng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Lý Như Hùng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Đào Tân Việt", namSinh: "", queQuan: "", nhapNgu: "1960", hySinh: "1963" },
      { ten: "Hoàng Lý Hoài", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "" },
      { ten: "Nguyễn Văn Năm", namSinh: "1951", queQuan: "Thịnh Lang, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1970" },
      { ten: "Trương Đình Ngọc", namSinh: "1951", queQuan: "P. Phương Lâm, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1970" },
      { ten: "Nguyễn Quang Khanh", namSinh: "1950", queQuan: "Xã Sủ Ngòi, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972" },
      { ten: "Nguyễn Bình Hiếu", namSinh: "1950", queQuan: "Khu Đoàn Kết, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1969" },
      { ten: "Nguyễn Đình Chiểu", namSinh: "1952", queQuan: "Yên Mông, tỉnh Hòa Bình", nhapNgu: "1971", hySinh: "1973" },
      { ten: "Hà Đức Lịch", namSinh: "1950", queQuan: "Tiền Hải, Thái Bình", nhapNgu: "1968", hySinh: "1969" },
      { ten: "Đỗ Đức Quang", namSinh: "1950", queQuan: "Thanh Thủy, Phú Thọ", nhapNgu: "1968", hySinh: "1975" },
      { ten: "Đặng Xuân Mão", namSinh: "1951", queQuan: "Thanh Thủy, Phú Thọ", nhapNgu: "1968", hySinh: "1973" }
    ]
  },

  /* ---------------- GIAN 4 – VINH QUANG ---------------- */
  vinhQuang: {
    phanThuong: [
      { nam: "1962", ten: "Huân chương Lao động hạng Ba" },
      { nam: "1992", ten: "Huân chương Lao động hạng Nhì" },
      { nam: "1997", ten: "Huân chương Lao động hạng Nhất" },
      { nam: "2001 / 2002", ten: "Huân chương Độc lập hạng Ba" },
      { nam: "2010", ten: "Huân chương Độc lập hạng Nhì" },
      { nam: "2014", ten: "Anh hùng Lao động", noiBat: true }
    ],
    panos: [
      { anh: "p10-phan-thuong-cao-quy", chuThich: "Pano “Những phần thưởng cao quý”" },
      { anh: "p22-thanh-tich-ve-vang", chuThich: "Pano “Thành tích vẻ vang – Các danh hiệu nhà trường”" }
    ],
    ghiChuDanhHieu: "Chép lại từ pano “Thành tích vẻ vang”. Huân chương Độc lập hạng Ba: pano này ghi năm 2001, pano “Những phần thưởng cao quý” ghi năm 2002; đang cập nhật năm chính xác.",
    danhHieuTheoCap: [
      { cap: "Danh hiệu cao quý", icon: "🎖️", ds: [
        { nam: "1962", ten: "Huân chương Lao động hạng Ba" },
        { nam: "1992", ten: "Huân chương Lao động hạng Nhì" },
        { nam: "1997", ten: "Huân chương Lao động hạng Nhất" },
        { nam: "2001", ten: "Huân chương Độc lập hạng Ba" },
        { nam: "2007", ten: "Bằng khen của Thủ tướng Chính phủ" },
        { nam: "2009", ten: "Cờ thi đua của Chính phủ" },
        { nam: "2010", ten: "Huân chương Độc lập hạng Nhì" },
        { nam: "2014", ten: "Anh hùng Lao động" } ] },
      { cap: "Cấp Bộ, ngành trung ương", icon: "🏆", ds: [
        { nam: "1986", ten: "Bằng khen của Trung ương Đoàn TNCS Hồ Chí Minh" },
        { nam: "1989", ten: "Bằng khen của Bộ GD&ĐT" },
        { nam: "1991", ten: "Bằng khen của Trung ương Đoàn TNCS Hồ Chí Minh" },
        { nam: "1992", ten: "Bằng khen của Bộ GD&ĐT" },
        { nam: "1993", ten: "Bằng khen của BCH Tổng Liên đoàn Lao động Việt Nam" },
        { nam: "1993", ten: "Bằng khen của Trung ương Đoàn TNCS Hồ Chí Minh" },
        { nam: "1995", ten: "Bằng khen của Bộ GD&ĐT" },
        { nam: "1995", ten: "Bằng khen của BCH Tổng Liên đoàn Lao động Việt Nam" },
        { nam: "2000", ten: "Cờ của TW Đoàn “Đơn vị dẫn đầu trong phong trào thi đua cấp tỉnh 3 năm liền” khối THPT" },
        { nam: "2004", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2004", ten: "Cờ của TW Đoàn “Đơn vị dẫn đầu trong phong trào thi đua cấp tỉnh 3 năm liền” khối THPT (2 lần)" },
        { nam: "2005", ten: "Bằng khen của Bộ GD&ĐT" },
        { nam: "2005", ten: "Bằng công nhận trường đạt chuẩn Quốc gia" },
        { nam: "2006", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2007", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2008", ten: "Cờ của TW Đoàn “Đơn vị dẫn đầu khối trường học tỉnh Hòa Bình”" },
        { nam: "2009", ten: "Cờ thi đua xuất sắc của Tổng Liên đoàn Lao động Việt Nam" },
        { nam: "2010", ten: "Bằng khen của Tổng Liên đoàn Lao động Việt Nam" },
        { nam: "2012", ten: "Bằng khen của BCH Công đoàn Giáo dục Việt Nam" },
        { nam: "2013", ten: "Cờ thi đua xuất sắc của BCH Công đoàn Giáo dục Việt Nam" },
        { nam: "2016", ten: "Bằng khen của Bộ GD&ĐT về thành tích xuất sắc trong thực hiện đề án phát triển trường chuyên" },
        { nam: "2017", ten: "Cờ Đơn vị thi đua xuất sắc của Công đoàn Giáo dục Việt Nam" },
        { nam: "Đang cập nhật", ten: "Bằng khen của Bộ GD&ĐT về công tác đổi mới sáng tạo trong giáo dục" } ] },
      { cap: "Cấp tỉnh", icon: "🎗️", ds: [
        { nam: "29 năm liên tục", ten: "Danh hiệu “Tổ chức cơ sở Đảng trong sạch vững mạnh”" },
        { nam: "1991", ten: "Bằng khen của UBND tỉnh về xây dựng trường tiên tiến xuất sắc" },
        { nam: "1992", ten: "Cờ “45 năm Dạy tốt – Học tốt”" },
        { nam: "1993", ten: "Bằng khen của UBND tỉnh về xây dựng trường tiên tiến xuất sắc" },
        { nam: "1997", ten: "Cờ “50 năm Dạy tốt – Học tốt”" },
        { nam: "2002", ten: "Bằng khen của UBND tỉnh về thành tích thi “Tìm hiểu lịch sử Cách mạng nhân dân các dân tộc tỉnh Hòa Bình”" },
        { nam: "2002", ten: "Cờ “55 năm Dạy tốt – Học tốt”" },
        { nam: "2003", ten: "Chứng nhận Tập thể lao động xuất sắc của UBND tỉnh" },
        { nam: "2004", ten: "Bằng khen của UBND tỉnh về thành tích phát triển sự nghiệp GD&ĐT giai đoạn 2000 – 2004" },
        { nam: "2005", ten: "Bằng khen của UBND tỉnh về phong trào “Toàn dân đoàn kết xây dựng đời sống văn hóa” giai đoạn 2001 – 2005" },
        { nam: "2005", ten: "Bằng khen của UBND tỉnh về thành tích trong công tác bảo vệ an ninh Tổ quốc" },
        { nam: "2006", ten: "Bằng khen của UBND tỉnh về công tác Bảo hiểm học sinh giai đoạn 2001 – 2005" },
        { nam: "2007", ten: "Cờ “60 năm Dạy tốt – Học tốt”" },
        { nam: "2007", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2008", ten: "Bằng công nhận trường học 3 năm liên tục đạt danh hiệu văn hóa giai đoạn 2006 – 2008 của UBND tỉnh" },
        { nam: "2010", ten: "Bằng khen của UBND tỉnh về thành tích xây dựng trường chuẩn Quốc gia giai đoạn 2000 – 2010" },
        { nam: "2010", ten: "Bằng khen của UBND tỉnh về công tác “Chống tiêu cực và khắc phục bệnh thành tích trong giáo dục” giai đoạn 2006 – 2010" },
        { nam: "2010", ten: "Bằng khen về thực hiện cuộc vận động “Học tập và làm theo tấm gương đạo đức Hồ Chí Minh”" },
        { nam: "2010", ten: "Bằng khen cho Tổ chức cơ sở Đảng đạt tiêu chuẩn “Trong sạch vững mạnh” tiêu biểu 3 năm (2007 – 2009)" },
        { nam: "2010", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2011", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2011", ten: "Cờ thi đua xuất sắc của Liên đoàn Lao động tỉnh Hòa Bình" },
        { nam: "2012", ten: "Chứng nhận Tập thể Lao động tiên tiến của UBND tỉnh" },
        { nam: "2012", ten: "Chứng nhận Tập thể Lao động xuất sắc của UBND tỉnh" },
        { nam: "2013", ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
        { nam: "2016", ten: "Bằng khen của UBND tỉnh" },
        { nam: "2017", ten: "Cờ đơn vị dẫn đầu phong trào thi đua của UBND tỉnh" } ] }
    ],
    coThiDua: [
      "Cờ 45 năm Dạy tốt, Học tốt (1992)",
      "Cờ 50 năm Dạy tốt, Học tốt (1997)",
      "Cờ 55 năm Dạy tốt, Học tốt (2002)",
      "Cờ 60 năm Dạy tốt, Học tốt (2007)",
      "Của Tỉnh ủy, HĐND, UBND, UBMTTQ tỉnh Hòa Bình"
    ],
    toChuyenMon: [
      "Tổ Lý – Hóa – Sinh: Huân chương Lao động hạng Ba (2000)",
      "Tổ Ngoại ngữ – Thể dục – Kỹ thuật – GDCD: Huân chương Lao động hạng Ba (2001)",
      "Tổ Văn – Sử – Địa: Huân chương Lao động hạng Ba (2005)"
    ],
    panosCo: [
      { anh: "c-to-chuyen-mon", chuThich: "Ảnh tập thể các tổ chuyên môn dưới chân tượng đài Hoàng Văn Thụ" },
      { anh: "c-le-don-ahld", chuThich: "Lễ đón nhận danh hiệu Anh hùng Lao động và khai giảng năm học 2014 – 2015, ngày 04/9/2014" }
    ],
    caNhan: [
      { so: "01", ten: "Nhà giáo Nhân dân", thayCo: true },
      { so: "12", ten: "Nhà giáo Ưu tú", thayCo: true },
      { so: "03", ten: "Huân chương Lao động hạng Ba" },
      { so: "07", ten: "Bằng khen của Thủ tướng Chính phủ" },
      { so: "03", ten: "Bằng khen của Bộ GD&ĐT" },
      { so: "03", ten: "Bằng khen của Tổng Liên đoàn Lao động Việt Nam" },
      { so: "03", ten: "Bằng khen của Tỉnh ủy" },
      { so: "24", ten: "Chiến sĩ thi đua cấp tỉnh", thayCo: true },
      { so: "92", ten: "Giáo viên giỏi cấp tỉnh", thayCo: true },
      { so: "04", ten: "Bằng khen của Trung ương Đoàn" }
    ],
    panosHSG: [
      { anh: "p11-tuyen-duong-quoc-gia", chuThich: "Pano “Những hình ảnh tuyên dương, khen thưởng giáo viên lãnh đội, học sinh đạt giải quốc gia”" },
      { anh: "p21-tuyen-duong-lich-su", chuThich: "Lễ tuyên dương và trao thưởng cho học sinh giải Nhất – Nhì – Ba môn Lịch sử" }
    ]
  },

  /* Giải thưởng học sinh: mỗi giải một dòng, ví dụ
     { nam: 2023, ten: "Nguyễn Văn A", lop: "12 Toán", mon: "Toán", cap: "Quốc gia", giai: "Nhì" } */
  giaiThuong: [],

  /* ---------------- GIAN 5 – CON NGƯỜI ----------------
     lanhDao: tu/den là năm bắt đầu/kết thúc nhiệm kỳ (để null nếu chưa rõ). */
  lanhDao: [
    { ten: "TS. Lê Thị Hồng", chucVu: "Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "", ghiChu: "Theo pano Cơ sở vật chất và đội ngũ · nhiệm kỳ đang cập nhật" },
    { ten: "ThS. Quách Thắng Cảnh", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "", ghiChu: "Theo pano Cơ sở vật chất và đội ngũ · nhiệm kỳ đang cập nhật" },
    { ten: "ThS. Nguyễn Thị Bạch Yến", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "", ghiChu: "Theo pano Cơ sở vật chất và đội ngũ · nhiệm kỳ đang cập nhật" },
    { ten: "ThS. Nguyễn Thị Phương Lan", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "", ghiChu: "Theo pano Cơ sở vật chất và đội ngũ · nhiệm kỳ đang cập nhật" }
  ],
  thayCo: [],
  cuuHocSinh: [],
  theHe: [],

  /* ---------------- GIAN 6 & 7 – ALBUM ẢNH ----------------
     gian: "doi-song" hoặc "ky-uc". anh: danh sách tên ảnh. */
  albums: [
    { id: "doan-the", gian: "doi-song", ten: "Hoạt động của các đoàn thể", moTa: "Hình ảnh hoạt động của Công đoàn, Đoàn Thanh niên và các đoàn thể trong nhà trường.", anh: ["p12-doan-the"] },
    { id: "ngoai-khoa", gian: "doi-song", ten: "Hoạt động ngoại khóa", moTa: "Văn nghệ, thể thao, cắm trại và các hoạt động ngoài giờ lên lớp.", anh: ["p14-ngoai-khoa"] },
    { id: "trai-nghiem", gian: "doi-song", ten: "Hoạt động trải nghiệm sáng tạo", moTa: "Học sinh trải nghiệm, khám phá và sáng tạo.", anh: ["p15-cuu-hs-trai-nghiem"] },
    { id: "cha-me-hoc-sinh", gian: "doi-song", ten: "Hoạt động của Hội Cha mẹ học sinh", moTa: "Sự đồng hành của các thế hệ cha mẹ học sinh trong các lễ khai giảng, tổng kết, khen thưởng.", anh: ["p17-hoi-cha-me-hs"],
      bang: { tieuDe: "Trưởng ban đại diện Hội phụ huynh nhà trường qua các thời kỳ", cot: ["STT", "Họ và tên", "Năm học", "Địa chỉ / công tác"],
        dong: [
          ["1", "Ông Thiện", "1973 – 1990", "P. Chăm Mát, TP Hòa Bình"],
          ["2", "Ông Khuất Văn Lưu", "1973 – 1990", "Xã Trung Minh, TP Hòa Bình"],
          ["3", "Ông Nguyễn Tùng Lâm", "1991 – 2000", "P. Tân Thịnh, TP Hòa Bình"],
          ["4", "Ông Nguyễn Văn Vân", "2000 – 2003", "P. Tân Thịnh, TP Hòa Bình"],
          ["5", "Ông Nguyễn Đình Thi", "2003 – 2005", "Chi cục Thuế Hòa Bình"],
          ["6", "Ông Đỗ Duy Thuần", "2005 – 2006", "Sở Giao thông Hòa Bình"],
          ["7", "Ông Vũ Văn Chiến", "2006 – 2007", "Công ty VT – XD 3-2 Hòa Bình"],
          ["8", "Ông Vũ Ngọc Sơn", "2007 – 2008", "Trung tâm sát hạch lái xe Hòa Bình"],
          ["9", "Ông Đặng Đình Thịnh", "2008 – 2010", "Trung tâm tư vấn XD Hòa Bình"],
          ["10", "Ông Đồng Thế Hưng", "2010 – 2011", "Tòa soạn báo Hòa Bình"],
          ["11", "Ông Nguyễn Phú Oai", "2011 – 2013", "Huyện đội trưởng Kỳ Sơn"],
          ["12", "Ông Vũ Ngọc Sơn", "2013 – 2014", "Giám đốc bến xe Hòa Bình"],
          ["13", "Bà Hà Thị Kim Dung", "2014 – 2015", "Phó TP công tác HĐND tỉnh Hòa Bình"],
          ["14", "Ông Vũ Hải Ninh", "2016 – nay", "Phó Ban chỉ huy quân sự tỉnh Hòa Bình"]
        ],
        ghiChu: "Chép lại từ bảng trong phòng truyền thống." } },
    { id: "doi-ngoai", gian: "doi-song", ten: "Hoạt động giao lưu đối ngoại", moTa: "Giao lưu với các đoàn khách, trường bạn trong nước và quốc tế.", anh: ["p18-doi-ngoai"] },
    { id: "lanh-dao-tham-truong", gian: "doi-song", ten: "Sự quan tâm của các cấp lãnh đạo", moTa: "Lãnh đạo Đảng, Nhà nước, Bộ GD&ĐT và tỉnh Hòa Bình về thăm, làm việc với nhà trường.", anh: ["p20-lanh-dao-tham", "c-lanh-dao-tham-truong", "c-anh-tuong-dai"] },
    { id: "thay-tro-qua-cac-nam", gian: "ky-uc", ten: "Những hình ảnh thầy và trò qua các năm", moTa: "Bốn pano ảnh thầy và trò trường Hoàng Văn Thụ qua nhiều thế hệ.", anh: ["p04-thay-tro-1", "p05-thay-tro-2", "p06-thay-tro-3", "p07-thay-tro-4"] },
    { id: "anh-tap-the", gian: "ky-uc", ten: "Ảnh tập thể và lễ kỷ niệm", moTa: "Ảnh tập thể thầy trò, lễ đón nhận danh hiệu và các dịp kỷ niệm lớn.", anh: ["c-tap-the-2017", "c-anh-tap-the-thay-tro", "c-le-don-ahld", "p16-hien-vat-anh-tap-the", "p19-le-don-ahld"] }
  ],

  hienVat: [
    { ten: "Đĩa đồng lưu niệm (chữ “Chí”)", anh: "c-dia-dong", moTa: "" },
    { ten: "Đĩa đồng lưu niệm (chữ “Tâm”)", anh: "c-dia-dong-2", moTa: "" },
    { ten: "Ảnh đen trắng tập thể xưa", anh: "c-anh-den-trang", moTa: "Ảnh do ông Trịnh Văn Thảo kính tặng Trường chuyên Hoàng Văn Thụ Hòa Bình." },
    { ten: "Tranh toàn cảnh Công trình Thủy điện Hòa Bình", anh: "c-tranh-toan-canh", moTa: "Quà tặng Trường PTTH Năng khiếu Hoàng Văn Thụ nhân dịp kỷ niệm 50 năm thành lập trường (1947 – 1997)." },
    { ten: "Tranh vẽ đồng chí Hoàng Văn Thụ", anh: "c-hvt-tranh", moTa: "" },
    { ten: "Ảnh khung: lễ trao bằng, Bộ Giáo dục và Đào tạo", anh: "c-anh-le-trao-bang", moTa: "" },
    { ten: "Ảnh khung: lãnh đạo tỉnh nói chuyện với thầy trò (10/2007)", anh: "c-anh-tuong-dai", moTa: "Lãnh đạo tỉnh và Sở GD&ĐT nói chuyện với thầy, trò nhà trường, tháng 10/2007." }
  ]
};
