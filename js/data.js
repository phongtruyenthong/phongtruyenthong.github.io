/* =====================================================================
   DỮ LIỆU PHÒNG TRUYỀN THỐNG SỐ – TRƯỜNG THPT CHUYÊN HOÀNG VĂN THỤ
   ---------------------------------------------------------------------
   Toàn bộ nội dung của trang nằm trong file này. Muốn cập nhật, chỉ cần
   sửa chữ trong dấu nháy "..." rồi lưu lại, không cần đụng tới code khác.

   - Nội dung hiện tại lấy từ ảnh chụp các pano trong phòng truyền thống
     (thư mục ảnh/pano). Chỗ nào chưa đọc được hoặc chưa có thông tin,
     trang ghi "Đang cập nhật thông tin về ...".
   - "anh"   => đường dẫn ảnh, ví dụ "anh/tu-lieu/truong-nay.jpg".
                Để trống "" thì trang hiện khung "Ảnh đang cập nhật".
   - "nguon" => pano gốc trong phòng thật (số thứ tự ảnh chụp 1–22).
   ===================================================================== */

window.PTT = {
  truong: {
    ten: "Trường THPT chuyên Hoàng Văn Thụ",
    tinh: "Hòa Bình",
    namThanhLap: 1947,
    khauHieu: "Dạy tốt – Học tốt",
    gioiThieu:
      "Từ ngôi trường tiểu học ra đời ở Mường Vang năm 1947, qua bao lần sơ tán trong chiến tranh, " +
      "trường đã trở thành trường chuyên của tỉnh Hòa Bình, Anh hùng Lao động thời kỳ đổi mới.",
    anhSanh: "anh/tu-lieu/truong-nay.jpg",
    // Dải số liệu nổi bật ở sảnh đón (theo pano "Thành tích vẻ vang" và "Cơ sở vật chất và đội ngũ")
    soLieu: [
      { so: "1947", nhan: "năm thành lập" },
      { so: "2014", nhan: "Anh hùng Lao động" },
      { so: "01", nhan: "Nhà giáo Nhân dân" },
      { so: "12", nhan: "Nhà giáo Ưu tú" },
      { so: "92", nhan: "giáo viên giỏi cấp tỉnh" }
    ]
  },

  /* ---------------- 7 GIAN CỦA PHÒNG TRUYỀN THỐNG SỐ ---------------- */
  gian: [
    { id: "nguon-coi", so: 1, ten: "Nguồn cội", ico: "🌱", moTa: "Người mang tên trường, tóm tắt lịch sử, cơ cấu tổ chức và đội ngũ." },
    { id: "hanh-trinh", so: 2, ten: "Hành trình", ico: "🛤️", moTa: "Con đường từ Mường Vang năm 1947 đến ngôi trường chuyên hôm nay." },
    { id: "tri-an", so: 3, ten: "Tri ân", ico: "🕯️", moTa: "Tưởng niệm các liệt sĩ là cựu học sinh của trường." },
    { id: "vinh-quang", so: 4, ten: "Vinh quang", ico: "🏅", moTa: "Huân chương, cờ thi đua, danh hiệu và thành tích học sinh giỏi." },
    { id: "con-nguoi", so: 5, ten: "Thầy và trò", ico: "👥", moTa: "Lãnh đạo, thầy cô, gương mặt xuất sắc và cựu học sinh tiêu biểu." },
    { id: "doi-song", so: 6, ten: "Hoạt động", ico: "🎉", moTa: "Đoàn thể, ngoại khóa, trải nghiệm, phụ huynh, đối ngoại." },
    { id: "ky-uc", so: 7, ten: "Ký ức thầy trò", ico: "📷", moTa: "Album ảnh thầy và trò qua các năm, hiện vật lưu niệm." }
  ],

  /* ---------------- GIAN 2 – HÀNH TRÌNH: CÁC CHẶNG TRÊN CON ĐƯỜNG ----------------
     Lấy theo pano "Tóm tắt lịch sử nhà trường" (ảnh 1). */
  chang: [
    {
      nam: "10/1947",
      ten: "Ra đời ở Mường Vang",
      tomTat: "Trường Tiểu học Lạc Long Quân ra đời tại Mường Vang, Lạc Sơn, Hòa Bình.",
      chiTiet: "Tháng 10 năm 1947, giữa những ngày đầu kháng chiến chống Pháp, Trường Tiểu học Lạc Long Quân ra đời tại Mường Vang, Lạc Sơn, Hòa Bình. Đang cập nhật thông tin về những thầy cô và lớp học đầu tiên.",
      anh: "anh/tu-lieu/truong-xua-1.jpg",
      lienKet: ["nguon-coi"]
    },
    {
      nam: "1951",
      ten: "Mang tên Hoàng Văn Thụ",
      tomTat: "Trường được đổi tên thành Trường Hoàng Văn Thụ và phải di chuyển qua nhiều nơi vì chiến tranh.",
      chiTiet: "Năm 1951 trường được đổi tên thành Trường Hoàng Văn Thụ. Do chiến tranh ác liệt, nhà trường phải di chuyển qua nhiều địa điểm: từ Mường Vang qua Kim Bôi sang Lương Sơn, có năm di chuyển về làng Sêu, Ứng Hòa, Hà Tây.",
      anh: "anh/tu-lieu/chan-dung-hvt.jpg",
      lienKet: ["nguon-coi"]
    },
    {
      nam: "Hòa Bình lập lại",
      ten: "Về phố Chăm, lên trường cấp II",
      tomTat: "Trường đóng ở phố Chăm, thị xã Hòa Bình, phát triển thành trường cấp II.",
      chiTiet: "Khi Hòa Bình lập lại, trường đóng trên địa bàn phố Chăm, thị xã Hòa Bình (lúc này tỉnh Hòa Bình thuộc Hà Tây). Trường phát triển thành trường cấp II; lớp 7 đầu tiên của trường chỉ có 9 học sinh. Đang cập nhật thông tin về năm cụ thể.",
      anh: "anh/tu-lieu/truong-xua-2.jpg",
      lienKet: []
    },
    {
      nam: "1959",
      ten: "Trường cấp III đầu tiên của tỉnh",
      tomTat: "Theo yêu cầu đào tạo của đất nước, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình.",
      chiTiet: "Năm 1959, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình, chuyển về đóng trên phố Đúng cùng khu học xá của Trường Trung cấp Sư phạm Hòa Bình.",
      anh: "",
      lienKet: []
    },
    {
      nam: "1966",
      ten: "Dạy tốt – học tốt dưới tán rừng",
      tomTat: "Chiến tranh phá hoại lan ra miền Bắc, trường sơ tán vào Khang Gai, xã Hòa Bình.",
      chiTiet: "Năm 1966, do chiến tranh phá hoại của giặc Mỹ leo thang ra miền Bắc, trường lại sơ tán vào Khang Gai, xã Hòa Bình. Dưới tán cây rừng già, thầy và trò vẫn thi đua Dạy tốt – Học tốt.",
      anh: "anh/tu-lieu/anh-den-trang.jpg",
      lienKet: ["tri-an"]
    },
    {
      nam: "1971 – 1987",
      ten: "Nhường đất cho công trình thế kỷ",
      tomTat: "Trường nhiều lần chuyển địa điểm, có lần để giải phóng mặt bằng xây Thủy điện Hòa Bình.",
      chiTiet: "Năm 1971 trường chuyển vào khu bến đò Chân Đồi Ba Vành; bộ phận học sinh bờ phải sông Đà được tách ra thành lập Trường Công nghiệp B. Năm 1976, theo yêu cầu giải phóng mặt bằng để xây dựng công trình Thủy điện Hòa Bình, trường chuyển xuống đóng trên địa bàn xã Thịnh Lang. Năm 1980 chuyển vào phường Hữu Nghị. Năm 1987 trường được chuyển đến vị trí hiện tại, khang trang và đẹp nhất từ khi thành lập.",
      anh: "anh/tu-lieu/thuy-dien.jpg",
      lienKet: []
    },
    {
      nam: "1991 – 2002",
      ten: "Trở thành trường chuyên",
      tomTat: "Tái lập tỉnh Hòa Bình, trường nhận nhiệm vụ đào tạo nhân tài và trở thành Trường THPT chuyên Hoàng Văn Thụ.",
      chiTiet: "Năm 1991, sau khi tái lập tỉnh Hòa Bình, trường nhận nhiệm vụ đào tạo nhân tài cho địa phương. Năm 1993, trường tách toàn bộ khối phổ thông để thành lập Trường PTTH chuyên ban Lạc Long Quân; khối chuyên còn lại đổi tên thành Trường PTTH Năng khiếu Hoàng Văn Thụ. Từ năm học 2001 – 2002, trường chính thức mang tên Trường THPT chuyên Hoàng Văn Thụ, nằm trong hệ thống trường chuyên cả nước, có quy chế hoạt động riêng.",
      anh: "anh/tu-lieu/truong-90.jpg",
      lienKet: ["vinh-quang"]
    },
    {
      nam: "2014",
      ten: "Anh hùng Lao động",
      tomTat: "Nhà trường đón nhận danh hiệu Anh hùng Lao động, cùng với khai giảng năm học 2014 – 2015.",
      chiTiet: "Sau các Huân chương Lao động hạng Ba, Nhì, Nhất và Huân chương Độc lập hạng Ba, Nhì, năm 2014 nhà trường được Nhà nước phong tặng danh hiệu Anh hùng Lao động.",
      anh: "anh/tu-lieu/don-ahld.jpg",
      lienKet: ["vinh-quang"]
    },
    {
      nam: "Hôm nay",
      ten: "Trung tâm đào tạo nhân tài",
      tomTat: "Trường từng bước hiện đại hóa, phấn đấu xứng tầm các trường chuyên trong cả nước và khu vực.",
      chiTiet: "Nhà trường đã từng bước thực hiện lộ trình hiện đại hóa trường chuyên để đáp ứng nhiệm vụ trở thành trung tâm đào tạo, bồi dưỡng nhân lực, nhân tài chất lượng cao, phấn đấu xứng tầm với các trường chuyên trong cả nước và khu vực.",
      anh: "anh/tu-lieu/truong-nay.jpg",
      lienKet: ["con-nguoi", "doi-song"]
    }
  ],

  /* ---------------- GIAN 1 – NGUỒN CỘI ---------------- */
  tomTatLichSu: [
    "Tháng 10 năm 1947 Trường Tiểu học Lạc Long Quân đã ra đời tại Mường Vang, Lạc Sơn, Hòa Bình. Năm 1951 trường được đổi tên thành Trường Hoàng Văn Thụ. Do chiến tranh ác liệt, nhà trường đã phải di chuyển qua nhiều địa điểm khác nhau: từ Mường Vang qua Kim Bôi sang Lương Sơn và có năm di chuyển về làng Sêu, Ứng Hòa, Hà Tây. Hòa Bình lập lại, trường đóng trên địa bàn phố Chăm, thị xã Hòa Bình, lúc này trường đã phát triển thành trường cấp II, lớp 7 đầu tiên của trường chỉ có 9 học sinh. Năm 1959 theo yêu cầu đào tạo của đất nước, trường trở thành trường cấp III đầu tiên của tỉnh Hòa Bình, trường chuyển về đóng trên phố Đúng cùng khu học xá của Trường Trung cấp Sư phạm Hòa Bình. Năm 1966 do chiến tranh phá hoại của giặc Mỹ leo thang ra miền Bắc, trường lại sơ tán vào Khang Gai, xã Hòa Bình. Dưới tán cây rừng già, thầy và trò vẫn thi đua Dạy tốt – Học tốt.",
    "Năm 1971 trường chuyển vào khu bến đò Chân Đồi Ba Vành, bộ phận học sinh bờ phải sông Đà được tách ra thành lập Trường Công nghiệp B. Năm 1976 theo yêu cầu giải phóng mặt bằng để xây dựng công trình Thủy điện Hòa Bình, trường được chuyển xuống đóng trên địa bàn xã Thịnh Lang. Năm 1980 chuyển vào phường Hữu Nghị. Năm 1987, trường được chuyển đến vị trí hiện tại khang trang và đẹp nhất từ khi thành lập. Năm 1991, sau khi tái lập tỉnh Hòa Bình, trường nhận nhiệm vụ đào tạo nhân tài cho địa phương. Năm 1993, trường tách toàn bộ khối phổ thông để thành lập Trường PTTH chuyên ban Lạc Long Quân. Khối chuyên còn lại đổi tên thành Trường PTTH Năng khiếu Hoàng Văn Thụ. Từ năm học 2001 – 2002 đến nay, nhà trường chính thức được đổi tên thành Trường THPT chuyên Hoàng Văn Thụ. Từ đây, trường nằm trong hệ thống trường chuyên trong cả nước, có quy chế hoạt động riêng của trường chuyên biệt: về tuyển sinh, xây dựng đội ngũ, cơ sở vật chất… Nhà trường đã từng bước thực hiện lộ trình hiện đại hóa trường chuyên để đáp ứng nhiệm vụ trở thành trung tâm đào tạo, bồi dưỡng nhân lực, nhân tài chất lượng cao, phấn đấu xứng tầm với các trường chuyên trong cả nước và khu vực.",
    "Từ ngày đầu thành lập, trải qua nhiều khó khăn gian khổ, chiến tranh ác liệt, ở đâu, vào thời kỳ nào nhà trường cũng đẩy mạnh phong trào thi đua Dạy tốt – Học tốt, đạt được những thành tích xuất sắc. Nhà trường đã được Đảng bộ và nhân dân các dân tộc tỉnh Hòa Bình tin yêu, được Đảng và Nhà nước tặng thưởng nhiều phần thưởng cao quý."
  ],
  anhQuaCacThoiKy: [
    { anh: "anh/tu-lieu/truong-xua-1.jpg", chuThich: "Ảnh tư liệu thời kỳ đầu. Đang cập nhật thông tin về năm chụp và địa điểm." },
    { anh: "anh/tu-lieu/truong-xua-2.jpg", chuThich: "Ảnh tư liệu ngôi trường xưa. Đang cập nhật thông tin về năm chụp." },
    { anh: "anh/tu-lieu/truong-90.jpg", chuThich: "Trường ở vị trí hiện nay (chuyển về từ năm 1987). Đang cập nhật thông tin về năm chụp." },
    { anh: "anh/tu-lieu/truong-nay.jpg", chuThich: "Ngôi trường hôm nay." }
  ],
  coCau: {
    dang: { ten: "Đảng bộ – BCH Đảng ủy", nhom: ["Chi bộ 1", "Chi bộ 2", "Chi bộ 3"] },
    bgh: "Ban giám hiệu",
    toChuyenMon: ["Toán", "Lý – Tin – Công nghệ", "Hóa – Sinh", "Văn", "Sử – Địa", "Ngoại ngữ", "TD – GDCD", "Hành chính – Giáo vụ"],
    doanThe: ["Công đoàn", "Đoàn TN", "Chữ thập đỏ"]
  },
  doiNgu: [
    "Nhà trường hiện có 111 giáo viên, 01 trợ giảng người Mỹ, 15 nhân viên.",
    "Trong đó gồm: 01 Tiến sĩ, 02 Nghiên cứu sinh, 46 Thạc sĩ, 75 Cử nhân.",
    "Các thầy cô đều là các giáo viên giỏi được tuyển từ các trường THPT trong tỉnh hoặc giáo viên tốt nghiệp loại giỏi từ các trường Đại học sư phạm.",
    "Có 07 tổ chuyên môn (Toán, Lý – Tin – CN, Hóa – Sinh, Văn, Sử – Địa, Ngoại ngữ, TD – GDCD) và 01 tổ Hành chính – Giáo vụ."
  ],
  coSoVatChat: [
    "Có 43 phòng học, 12 phòng học bộ môn dành cho lớp chuyên; 07 phòng tổ chuyên môn, 04 phòng thí nghiệm; 05 phòng tin học, 01 phòng nghe nhìn, phòng y tế, phòng truyền thống, nhà đa chức năng và 14 phòng làm việc khác.",
    "Thư viện hiện đại với hơn 1 vạn đầu sách.",
    "Khu nội trú 200 giường, vệ sinh khép kín.",
    "01 căng tin sạch sẽ, rộng rãi."
  ],
  suMang: "Trở thành trường chất lượng cao trong hệ thống giáo dục quốc dân Việt Nam, tiến tới hội nhập quốc tế; giáo dục, đào tạo, bồi dưỡng những học sinh có tư chất thông minh và năng khiếu đặc biệt ở các môn học trở thành những công dân khỏe mạnh về thể chất, phong phú về tâm hồn, có nhân cách và trí tuệ, biết nắm bắt cơ hội để tạo dựng thành công trong thời đại hội nhập.",
  tamNhin: "Tiên phong đổi mới, không ngừng sáng tạo, xây dựng môi trường giáo dục hiện đại, kỷ cương, đoàn kết; phát triển đội ngũ nhà giáo có tinh thần trách nhiệm, có trình độ chuyên môn vững vàng; tạo cơ hội cho mỗi học sinh phát triển toàn diện về nhân cách và trí tuệ, có thể thích nghi, thành công trong môi trường học tập, làm việc trong nước và nước ngoài.",
  ghiChuSoLieu: "Số liệu đội ngũ và cơ sở vật chất theo pano trong phòng truyền thống (ảnh tập thể đi kèm chụp năm 2017). Đang cập nhật thông tin về số liệu năm học hiện tại.",

  /* ---------------- ANH HÙNG HOÀNG VĂN THỤ ---------------- */
  hoangVanThu: {
    anh: "anh/tu-lieu/chan-dung-hvt.jpg",
    namSinhMat: "1909 – 1944",
    tomTat:
      "Người con ưu tú của dân tộc Tày, quê xứ Lạng; nhà lãnh đạo tiền bối tiêu biểu của Đảng và cách mạng Việt Nam.",
    tieuSuPano:
      "Đồng chí Hoàng Văn Thụ (1909 – 24/5/1944), dân tộc Tày, quê ở thôn Phạc Lạn, tổng Nhân Lý, châu Văn Uyên, nay là thôn Phục Lạn, xã Hoàng Văn Thụ, huyện Văn Lãng, tỉnh Lạng Sơn. Năm 1929 được kết nạp vào Đông Dương Cộng sản Đảng. Năm 1934 được bổ sung vào Xứ ủy Bắc Kỳ. Năm 1939 được bầu làm Bí thư Xứ ủy Bắc Kỳ. Năm 1940 được bầu vào Ban Chấp hành Trung ương. Năm 1941 được bầu vào Ban Thường vụ Trung ương, phụ trách công tác Công – Binh vận, sáng lập báo Cờ Giải phóng.",
    hySinhPano:
      "Tháng 8/1943, đồng chí Hoàng Văn Thụ bị thực dân Pháp bắt. Sáng ngày 24 tháng 5 năm 1944, thực dân Pháp mang ông ra xử bắn tại Bạch Mai (Hà Nội). Ông ung dung ra pháp trường Tương Mai. Khi giám thị hỏi ông có cần bịt mắt hay không, ông trả lời không cần. Quan tòa hỏi ông có cần nói lời cuối cùng, ông nói: “Trong cuộc đấu tranh sinh tử, giữa chúng tôi, những người mất nước và các ông, những kẻ cướp nước, sự hy sinh của những người như tôi là một sự dĩ nhiên. Chỉ biết rằng cuối cùng chúng tôi sẽ thắng”. Cha cố hỏi ông có cần rửa tội hay không, ông đáp: “Cảm ơn ông, tôi không có tội gì. Nếu yêu nước, cứu nước là có tội thì những người Pháp hiện giờ đang đấu tranh chống phát xít Đức đến bước ông đều là có tội cả. Ông hãy về hỏi xem họ có tội không?”. Giặc đưa thuốc lá, ông thản nhiên cầm hút và đi ra pháp trường. Thái độ bình tĩnh, hiên ngang của người chiến sỹ cộng sản đã khiến cho cả một số ít người trong hàng ngũ giặc phải bật lên tiếng thán phục: “Thật là một con người gan thép”.",
    cauNoi: "Chỉ biết rằng cuối cùng chúng tôi sẽ thắng.",
    cauNoiNguon: "Lời đồng chí Hoàng Văn Thụ trước pháp trường Tương Mai, 24/5/1944 (theo pano phòng truyền thống)",
    hinhAnh: [
      { anh: "anh/tu-lieu/tranh-hvt.jpg", chuThich: "Tranh vẽ đồng chí Hoàng Văn Thụ trước pháp trường. Đang cập nhật thông tin về tác giả và năm vẽ." },
      { anh: "anh/tu-lieu/tuong-hvt.jpg", chuThich: "Tượng đài đồng chí Hoàng Văn Thụ trong khuôn viên trường." },
      { anh: "anh/tu-lieu/que-hvt-1.jpg", chuThich: "Quê hương đồng chí Hoàng Văn Thụ (ảnh trên pano tiểu sử)." },
      { anh: "anh/tu-lieu/que-hvt-2.jpg", chuThich: "Ngôi nhà ở quê hương đồng chí Hoàng Văn Thụ (ảnh trên pano tiểu sử)." }
    ],
    moc: [
      { thoiGian: "04/11/1909", noiDung: "Sinh tại làng Phạc Lạn, tổng Nhân Lý, châu Văn Uyên, tỉnh Lạng Sơn, trong một gia đình dân tộc Tày." },
      { thoiGian: "1929", noiDung: "Được kết nạp vào Đông Dương Cộng sản Đảng." },
      { thoiGian: "1934", noiDung: "Được bổ sung vào Xứ ủy Bắc Kỳ." },
      { thoiGian: "1939", noiDung: "Được bầu làm Bí thư Xứ ủy Bắc Kỳ." },
      { thoiGian: "1940", noiDung: "Được bầu vào Ban Chấp hành Trung ương Đảng." },
      { thoiGian: "1941", noiDung: "Được bầu vào Ban Thường vụ Trung ương, phụ trách công tác Công – Binh vận, sáng lập báo Cờ Giải phóng." },
      { thoiGian: "08/1943", noiDung: "Bị thực dân Pháp bắt tại Hà Nội." },
      { thoiGian: "24/05/1944", noiDung: "Hy sinh tại pháp trường Tương Mai, Hà Nội." }
    ],
    nguon: [
      { ten: "Pano Tiểu sử đồng chí Hoàng Văn Thụ (phòng truyền thống)", url: "anh/pano/pano-03.jpg" },
      { ten: "Tạp chí Lý luận chính trị", url: "https://politicaltheory.hcma.vn/print/6003.html" },
      { ten: "Báo Nhân Dân", url: "https://nhandan.vn/trung-bay-chuyen-de-dong-chi-hoang-van-thu-lanh-dao-tien-boi-tieu-bieu-cua-dang-va-cach-mang-viet-nam-post838585.html" }
    ]
  },

  /* ---------------- GIAN 3 – TRI ÂN ----------------
     Danh sách đọc từ ảnh chụp bảng “Danh sách những liệt sỹ là học sinh của trường”
     (theo thứ tự STT trên bảng). Ô "" là bảng gốc chưa có thông tin hoặc chưa đọc được.
     Tên đọc từ ảnh chụp nên cần đối chiếu lại với bảng gốc. */
  lietSi: [
    { ten: "Nguyễn Văn Còi", namSinh: "1949", queQuan: "Hà Nam Ninh", nhapNgu: "1968", hySinh: "1973", anh: "" },
    { ten: "Nguyễn Văn Hân", namSinh: "", queQuan: "Hà Nam Ninh", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Lịch", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trần Tất Cư", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trịnh Văn Lâm", namSinh: "", queQuan: "Hòa Bình", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trần Minh Đức", namSinh: "1954", queQuan: "Hòa Bình", nhapNgu: "1969", hySinh: "1972", anh: "" },
    { ten: "Nguyễn Công Tâm", namSinh: "1952", queQuan: "Hòa Bình", nhapNgu: "1971", hySinh: "1974", anh: "" },
    { ten: "Nguyễn Ngọc Sơn", namSinh: "1953", queQuan: "Vĩnh Bảo, Hải Phòng", nhapNgu: "1970", hySinh: "1973", anh: "" },
    { ten: "Đào Tấn Việt", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Phạm Văn Thọ", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trần Quốc Thịnh", namSinh: "1952", queQuan: "P. Phương Lâm, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972", anh: "" },
    { ten: "Nguyễn Văn Mão", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Bích Hiển", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Long", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Ngọc Chiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Mạc", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Lê Vũ Tuấn", namSinh: "1949", queQuan: "", nhapNgu: "1968", hySinh: "1969", anh: "" },
    { ten: "Nguyễn Đức Thành", namSinh: "1950", queQuan: "", nhapNgu: "", hySinh: "1969", anh: "" },
    { ten: "Trần Văn Quang", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Yên", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Đỗ Văn Việt", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Lương Sơn Nam", namSinh: "1953", queQuan: "P. Đồng Tiến, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1973", anh: "" },
    { ten: "Nguyễn Xuân Thắng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Lỗ Tiến Bách", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Chiểu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Bùi Văn Hồng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Việt Tiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Mai Văn Tiến", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Phạm Văn Đức", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Hoàng Văn Thìn", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nghiêm Xuân Đại", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Cao Xuân Thủy", namSinh: "1953", queQuan: "P. Thái Bình, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972", anh: "" },
    { ten: "Nguyễn Đăng Hùng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Thêm", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Ngọc Đính", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Đào Quang Thọ", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trần Duy Hiển", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Đặng Văn Định", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Đặng Văn Tân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Xuân Khanh", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Hữu Long", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Khải", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Cân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Kế", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Phan", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Vy", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Dần", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Chính", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Thắng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Mẫu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Trịnh Văn Lân", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Phạm Văn Sửu", namSinh: "1949", queQuan: "Yên Khánh, Ninh Bình", nhapNgu: "1968", hySinh: "1969", anh: "" },
    { ten: "Vũ Bá Cừu", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Phan Bá Hồng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Lý Như Hùng", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Đào Tân Việt", namSinh: "", queQuan: "", nhapNgu: "1960", hySinh: "1963", anh: "" },
    { ten: "Hoàng Lý Hoài", namSinh: "", queQuan: "", nhapNgu: "", hySinh: "", anh: "" },
    { ten: "Nguyễn Văn Năm", namSinh: "1951", queQuan: "Thịnh Lang, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1970", anh: "" },
    { ten: "Trương Đình Ngọc", namSinh: "1951", queQuan: "P. Phương Lâm, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1970", anh: "" },
    { ten: "Nguyễn Quang Khanh", namSinh: "1950", queQuan: "Xã Sủ Ngòi, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1970", hySinh: "1972", anh: "" },
    { ten: "Nguyễn Bình Hiếu", namSinh: "1950", queQuan: "Khu Đoàn Kết, TP Hòa Bình, tỉnh Hòa Bình", nhapNgu: "1968", hySinh: "1969", anh: "" },
    { ten: "Nguyễn Đình Chiểu", namSinh: "1952", queQuan: "Yên Mông, tỉnh Hòa Bình", nhapNgu: "1971", hySinh: "1973", anh: "" },
    { ten: "Hà Đức Lịch", namSinh: "1950", queQuan: "Tiền Hải, Thái Bình", nhapNgu: "1968", hySinh: "1969", anh: "" },
    { ten: "Đỗ Đức Quang", namSinh: "1950", queQuan: "Thanh Thủy, Phú Thọ", nhapNgu: "1968", hySinh: "1975", anh: "" },
    { ten: "Đặng Xuân Mão", namSinh: "1951", queQuan: "Thanh Thủy, Phú Thọ", nhapNgu: "1968", hySinh: "1973", anh: "" }
  ],
  lietSiGhiChu: "Pano trong phòng truyền thống có khoảng 40 ảnh chân dung và bảng danh sách những liệt sĩ là học sinh của trường.",

  /* ---------------- GIAN 4 – VINH QUANG ----------------
     Theo pano "Thành tích vẻ vang" (ảnh 22) và "Những phần thưởng cao quý" (ảnh 10). */
  phanThuongCaoQuy: [
    { nam: 1962, ten: "Huân chương Lao động hạng Ba" },
    { nam: 1992, ten: "Huân chương Lao động hạng Nhì" },
    { nam: 1997, ten: "Huân chương Lao động hạng Nhất" },
    { nam: 2001, ten: "Huân chương Độc lập hạng Ba", ghiChu: "Pano “Những phần thưởng cao quý” ghi năm 2002." },
    { nam: 2007, ten: "Bằng khen của Thủ tướng Chính phủ" },
    { nam: 2009, ten: "Cờ thi đua của Chính phủ" },
    { nam: 2010, ten: "Huân chương Độc lập hạng Nhì" },
    { nam: 2014, ten: "Anh hùng Lao động", anh: "anh/tu-lieu/don-ahld.jpg" }
  ],
  coKyNiem: [
    { nam: 1992, ten: "Cờ “45 năm Dạy tốt – Học tốt”" },
    { nam: 1997, ten: "Cờ “50 năm Dạy tốt – Học tốt”" },
    { nam: 2002, ten: "Cờ “55 năm Dạy tốt – Học tốt”" },
    { nam: 2007, ten: "Cờ “60 năm Dạy tốt – Học tốt”" }
  ],
  coKyNiemTang: "của Tỉnh ủy, HĐND, UBND, UBMT Tổ quốc tỉnh Hòa Bình",
  toDuocKhen: [
    { to: "Lý – Hóa – Sinh", ten: "Huân chương Lao động hạng Ba", nam: 2000 },
    { to: "Ngoại ngữ – TD – KT – GDCD", ten: "Huân chương Lao động hạng Ba", nam: 2001 },
    { to: "Văn – Sử – Địa", ten: "Huân chương Lao động hạng Ba", nam: 2005 }
  ],
  danhHieuCapBo: [
    { nam: 1986, ten: "Bằng khen của T.Ư Đoàn TNCS Hồ Chí Minh" },
    { nam: 1989, ten: "Bằng khen của Bộ GD&ĐT" },
    { nam: 1991, ten: "Bằng khen của T.Ư Đoàn TNCS Hồ Chí Minh" },
    { nam: 1992, ten: "Bằng khen của Bộ GD&ĐT" },
    { nam: 1993, ten: "Bằng khen của BCH Tổng LĐLĐ Việt Nam" },
    { nam: 1993, ten: "Bằng khen của T.Ư Đoàn TNCS Hồ Chí Minh" },
    { nam: 1995, ten: "Bằng khen của Bộ GD&ĐT" },
    { nam: 1995, ten: "Bằng khen của BCH Tổng LĐLĐ Việt Nam" },
    { nam: 2000, ten: "Cờ của T.Ư Đoàn “Đơn vị dẫn đầu trong phong trào thi đua cấp tỉnh 3 năm liền” khối THPT" },
    { nam: 2004, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2004, ten: "Cờ của T.Ư Đoàn “Đơn vị dẫn đầu trong phong trào thi đua cấp tỉnh 3 năm liền” khối THPT" },
    { nam: 2005, ten: "Bằng khen của Bộ GD&ĐT" },
    { nam: 2005, ten: "Bằng công nhận trường đạt chuẩn Quốc gia" },
    { nam: 2006, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2007, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2008, ten: "Cờ của T.Ư Đoàn “Đơn vị dẫn đầu khối trường học tỉnh Hòa Bình”" },
    { nam: 2009, ten: "Cờ thi đua xuất sắc của Tổng Liên đoàn Lao động Việt Nam" },
    { nam: 2010, ten: "Bằng khen của Tổng Liên đoàn Lao động Việt Nam" },
    { nam: 2012, ten: "Bằng khen của BCH Công đoàn Giáo dục Việt Nam" },
    { nam: 2013, ten: "Cờ thi đua xuất sắc của BCH Công đoàn Giáo dục Việt Nam" },
    { nam: 2016, ten: "Bằng khen của Bộ GD&ĐT về thành tích xuất sắc trong công tác thực hiện phát triển đề án trường chuyên" },
    { nam: 2017, ten: "Cờ “Đơn vị thi đua xuất sắc” của Công đoàn Giáo dục Việt Nam" },
    { nam: null, ten: "Bằng khen của Bộ GD&ĐT về công tác đổi mới sáng tạo trong giáo dục" }
  ],
  danhHieuCapTinh: [
    { nam: null, ten: "Danh hiệu “Tổ chức cơ sở Đảng trong sạch vững mạnh” 29 năm liên tục" },
    { nam: 1991, ten: "Bằng khen của UBND tỉnh về xây dựng trường tiên tiến xuất sắc" },
    { nam: 1993, ten: "Bằng khen của UBND tỉnh về xây dựng trường tiên tiến xuất sắc" },
    { nam: 2002, ten: "Bằng khen của UBND tỉnh về thành tích thi “Tìm hiểu lịch sử Cách mạng nhân dân các dân tộc tỉnh Hòa Bình”" },
    { nam: 2003, ten: "Chứng nhận Tập thể lao động xuất sắc của UBND tỉnh" },
    { nam: 2004, ten: "Bằng khen của UBND tỉnh về thành tích phát triển sự nghiệp GD&ĐT giai đoạn 2000 – 2004" },
    { nam: 2005, ten: "Bằng khen của UBND tỉnh về thành tích trong phong trào “Toàn dân đoàn kết xây dựng đời sống văn hóa” giai đoạn 2001 – 2005" },
    { nam: 2005, ten: "Bằng khen của UBND tỉnh về thành tích trong công tác bảo vệ an ninh Tổ quốc" },
    { nam: 2006, ten: "Bằng khen của UBND tỉnh về công tác Bảo hiểm học sinh giai đoạn 2001 – 2005" },
    { nam: 2007, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2008, ten: "Bằng công nhận trường học 3 năm liên tục đạt danh hiệu văn hóa giai đoạn 2006 – 2008 của UBND tỉnh Hòa Bình" },
    { nam: 2010, ten: "Bằng khen của UBND tỉnh về thành tích xây dựng trường chuẩn Quốc gia giai đoạn 2000 – 2010" },
    { nam: 2010, ten: "Bằng khen của UBND tỉnh về thành tích trong công tác “Chống tiêu cực và khắc phục bệnh thành tích trong giáo dục” giai đoạn 2006 – 2010" },
    { nam: 2010, ten: "Bằng khen về thành tích thực hiện cuộc vận động “Học tập và làm theo tấm gương đạo đức Hồ Chí Minh”" },
    { nam: 2010, ten: "Bằng khen cho Tổ chức cơ sở Đảng đạt tiêu chuẩn “Trong sạch vững mạnh” tiêu biểu 3 năm (2007 – 2009)" },
    { nam: 2010, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2011, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2011, ten: "Cờ thi đua xuất sắc của Liên đoàn Lao động tỉnh Hòa Bình" },
    { nam: 2012, ten: "Chứng nhận tập thể Lao động tiên tiến của UBND tỉnh" },
    { nam: 2012, ten: "Chứng nhận tập thể Lao động xuất sắc của UBND tỉnh" },
    { nam: 2013, ten: "Cờ thi đua xuất sắc dẫn đầu khối GD THPT tỉnh Hòa Bình" },
    { nam: 2016, ten: "Bằng khen của UBND tỉnh" },
    { nam: 2017, ten: "Cờ đơn vị dẫn đầu phong trào thi đua của UBND tỉnh tặng" }
  ],
  danhHieuCaNhan: [
    { so: "01", ten: "Nhà giáo Nhân dân" },
    { so: "12", ten: "Nhà giáo Ưu tú" },
    { so: "03", ten: "Huân chương Lao động hạng Ba" },
    { so: "07", ten: "Bằng khen của Thủ tướng Chính phủ" },
    { so: "03", ten: "Bằng khen của Bộ GD&ĐT" },
    { so: "03", ten: "Bằng khen của Tổng Liên đoàn Lao động Việt Nam" },
    { so: "03", ten: "Bằng khen của Tỉnh ủy" },
    { so: "24", ten: "Chiến sĩ thi đua cấp tỉnh" },
    { so: "92", ten: "Giáo viên giỏi cấp tỉnh" },
    { so: "04", ten: "Bằng khen của T.Ư Đoàn" }
  ],

  /* GIẢI THƯỞNG CỦA HỌC SINH – mỗi giải một dòng.
     cap: "Quốc tế" | "Quốc gia" | "Tỉnh"; loai: "HSG" | "KHKT" | "Khác"
     Mẫu: { nam: 2024, ten: "Nguyễn Văn A", lop: "12 Toán", mon: "Toán", cap: "Quốc gia", giai: "Nhì", loai: "HSG", anh: "" } */
  giaiThuong: [],

  /* DỰ ÁN KHKT ĐẠT GIẢI. Mẫu: { nam: 2023, ten: "...", nhom: "...", linhVuc: "...", giai: "...", moTa: "...", anh: "" } */
  duAn: [],

  /* ---------------- GIAN 5 – CON NGƯỜI ----------------
     LÃNH ĐẠO: mỗi người một dòng. tu/den để null nếu chưa rõ nhiệm kỳ. */
  lanhDao: [
    { ten: "TS. Lê Thị Hồng", chucVu: "Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "Theo pano “Cơ sở vật chất và đội ngũ” trong phòng truyền thống. Đang cập nhật thông tin về nhiệm kỳ và tiểu sử." },
    { ten: "ThS. Quách Thắng Cảnh", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "Theo pano “Cơ sở vật chất và đội ngũ”. Đang cập nhật thông tin về nhiệm kỳ và tiểu sử." },
    { ten: "ThS. Nguyễn Thị Bạch Yến", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "Theo pano “Cơ sở vật chất và đội ngũ”. Đang cập nhật thông tin về nhiệm kỳ và tiểu sử." },
    { ten: "ThS. Nguyễn Thị Phương Lan", chucVu: "Phó Hiệu trưởng", tu: null, den: null, anh: "", tieuSu: "Theo pano “Cơ sở vật chất và đội ngũ”. Đang cập nhật thông tin về nhiệm kỳ và tiểu sử." }
  ],
  lanhDaoGhiChu: "Ban giám hiệu ghi theo pano trong phòng truyền thống. Đang cập nhật thông tin về các Hiệu trưởng, Phó Hiệu trưởng, Bí thư Đảng ủy, Bí thư Đoàn, Chủ tịch Công đoàn qua các thời kỳ.",

  /* THẦY CÔ: mỗi người một dòng.
     Mẫu: { ten: "Thầy ...", mon: "Toán", to: "Tổ Toán", thoiKy: "...", tu: 1990, den: null, anh: "", danhHieu: "Nhà giáo Ưu tú", ghiChu: "" } */
  thayCo: [],
  toChuyenMon: [
    { ten: "Tổ Toán – Tin", anh: "anh/tu-lieu/to-1.jpg" },
    { ten: "Tổ Lý – Công nghệ", anh: "anh/tu-lieu/to-2.jpg" },
    { ten: "Tổ Hóa – Sinh", anh: "anh/tu-lieu/to-3.jpg" },
    { ten: "Tổ Ngữ văn", anh: "anh/tu-lieu/to-4.jpg" },
    { ten: "Tổ Sử – Địa", anh: "anh/tu-lieu/to-5.jpg" },
    { ten: "Tổ Ngoại ngữ", anh: "anh/tu-lieu/to-6.jpg" },
    { ten: "Tổ Thể dục – GDCD", anh: "anh/tu-lieu/to-7.jpg" },
    { ten: "Tổ Hành chính – Giáo vụ", anh: "anh/tu-lieu/to-8.jpg" }
  ],

  /* CÁC THẾ HỆ HỌC SINH. Mẫu:
     { khoa: "Khóa 1", nienKhoa: "19xx – 19xx", anhTapThe: "", ghiChu: "", tieuBieu: [ { ten: "", lop: "", anh: "", ghiChu: "" } ] } */
  theHe: [],

  /* ---------------- GIAN 6 – ĐỜI SỐNG NHÀ TRƯỜNG ---------------- */
  album: [
    { id: "doan-the", ten: "Hoạt động của các đoàn thể", moTa: "Đại hội, hội nghị của Đoàn Thanh niên, Công đoàn và các tổ chức đoàn thể.", anh: ["anh/pano/pano-12.jpg"] },
    { id: "ngoai-khoa", ten: "Hoạt động ngoại khóa", moTa: "Văn nghệ, thể thao, hội thi, cắm trại qua các năm.", anh: ["anh/pano/pano-14.jpg"] },
    { id: "trai-nghiem", ten: "Hoạt động trải nghiệm sáng tạo", moTa: "Trình diễn thí nghiệm khoa học, ngày hội, câu lạc bộ.", anh: ["anh/tu-lieu/trai-nghiem.jpg"] },
    { id: "cmhs", ten: "Hội Cha mẹ học sinh", moTa: "Hoạt động của Ban đại diện Hội Cha mẹ học sinh nhà trường.", anh: ["anh/pano/pano-17.jpg"], bang: "truongBanCMHS" },
    { id: "doi-ngoai", ten: "Giao lưu đối ngoại", moTa: "Đón đoàn khách quốc tế, hội thảo khoa học các trường chuyên, cuộc thi quốc tế.", anh: ["anh/pano/pano-18.jpg"] },
    { id: "lanh-dao-tham", ten: "Sự quan tâm của các cấp lãnh đạo", moTa: "Lãnh đạo Đảng, Nhà nước, Bộ GD&ĐT và tỉnh Hòa Bình về thăm, làm việc với nhà trường.", anh: ["anh/pano/pano-20.jpg", "anh/tu-lieu/lanh-dao-tham.jpg"] }
  ],
  truongBanCMHS: [
    { ten: "Ông Thiện", nam: "1973 – 1990", diaChi: "P. Chăm Mát – TP Hòa Bình" },
    { ten: "Ông Khuất Văn Lưu", nam: "1973 – 1990", diaChi: "Xã Trung Minh – TP Hòa Bình" },
    { ten: "Ông Nguyễn Tùng Lâm", nam: "1991 – 2000", diaChi: "P. Tân Thịnh – TP Hòa Bình" },
    { ten: "Ông Nguyễn Văn Vân", nam: "2000 – 2003", diaChi: "P. Tân Thịnh – TP Hòa Bình" },
    { ten: "Ông Nguyễn Đình Thi", nam: "2003 – 2005", diaChi: "Chi cục Thuế Hòa Bình" },
    { ten: "Ông Đỗ Duy Thuần", nam: "2005 – 2006", diaChi: "Sở Giao thông Hòa Bình" },
    { ten: "Ông Vũ Văn Chiến", nam: "2006 – 2007", diaChi: "Công ty VT – XD 3-2 Hòa Bình" },
    { ten: "Ông Vũ Ngọc Sơn", nam: "2007 – 2008", diaChi: "Trung tâm sát hạch lái xe Hòa Bình" },
    { ten: "Ông Đặng Đình Thịnh", nam: "2008 – 2010", diaChi: "Trung tâm tư vấn XD Hòa Bình" },
    { ten: "Ông Đồng Thế Hưng", nam: "2010 – 2011", diaChi: "Tòa soạn báo Hòa Bình" },
    { ten: "Nguyễn Phú Oai", nam: "2011 – 2013", diaChi: "Huyện đội trưởng Kỳ Sơn" },
    { ten: "Vũ Ngọc Sơn", nam: "2013 – 2014", diaChi: "Giám đốc bến xe Hòa Bình" },
    { ten: "Hà Thị Kim Dung", nam: "2014 – 2015", diaChi: "Phó TP công tác HĐND tỉnh Hòa Bình" },
    { ten: "Vũ Hải Ninh", nam: "2016 – nay", diaChi: "Phó ban chỉ huy QS tỉnh Hòa Bình" }
  ],

  /* ---------------- GIAN 7 – KÝ ỨC THẦY TRÒ ---------------- */
  albumThayTro: [
    { anh: "anh/pano/pano-04.jpg", ten: "Những hình ảnh thầy và trò qua các năm (pano 1)", moTa: "Nhiều ảnh đen trắng thời kỳ đầu. Đang cập nhật thông tin về năm chụp." },
    { anh: "anh/pano/pano-05.jpg", ten: "Những hình ảnh thầy và trò qua các năm (pano 2)", moTa: "Các lễ kỷ niệm, khai giảng, hội thi. Đang cập nhật thông tin về năm chụp." },
    { anh: "anh/pano/pano-07.jpg", ten: "Những hình ảnh thầy và trò qua các năm (pano 3)", moTa: "Các lễ kỷ niệm, khai giảng, hội thảo. Đang cập nhật thông tin về năm chụp." }
  ],
  albumThayTroGhiChu: "Mỗi pano có khoảng 40–50 ảnh nhỏ. Đang cập nhật thông tin về năm, dịp và người trong từng ảnh; khi có ảnh gốc, mỗi ảnh sẽ được tách thành một mục riêng.",
  hienVat: [
    { anh: "anh/tu-lieu/dia-dong.jpg", ten: "Đĩa đồng lưu niệm", moTa: "Đang cập nhật thông tin về nguồn gốc, năm và người trao tặng." },
    { anh: "anh/tu-lieu/anh-den-trang.jpg", ten: "Ảnh tập thể đen trắng thời kỳ đầu", moTa: "Đang cập nhật thông tin về năm chụp và những người trong ảnh." },
    { anh: "anh/tu-lieu/tranh-hvt.jpg", ten: "Tranh đồng chí Hoàng Văn Thụ trước pháp trường", moTa: "Đang cập nhật thông tin về tác giả và năm vẽ." },
    { anh: "anh/tu-lieu/thuy-dien.jpg", ten: "Tranh ảnh Công trình Thủy điện Hòa Bình", moTa: "Gợi nhớ năm 1976 trường chuyển địa điểm để giải phóng mặt bằng xây dựng công trình." },
    { anh: "anh/tu-lieu/bang-ahld.jpg", ten: "Quyết định phong tặng danh hiệu Anh hùng Lao động", moTa: "Năm 2014." },
    { anh: "anh/tu-lieu/tap-the-2007.jpg", ten: "Ảnh tập thể Trường THPT chuyên Hoàng Văn Thụ năm 2007", moTa: "Đang cập nhật thông tin về dịp chụp." },
    { anh: "anh/tu-lieu/tap-the-2017.jpg", ten: "Tập thể cán bộ, giáo viên nhà trường năm 2017", moTa: "Dịp kỷ niệm 70 năm xây dựng và phát triển." },
    { anh: "anh/tu-lieu/tot-nghiep.jpg", ten: "Ảnh lưu niệm cùng lãnh đạo Bộ Giáo dục và Đào tạo", moTa: "Đang cập nhật thông tin về dịp và năm." }
  ],

  /* Toàn bộ 22 ảnh pano gốc trong phòng thật */
  pano: [
    "Tóm tắt lịch sử nhà trường", "Tranh đồng chí Hoàng Văn Thụ", "Tiểu sử đồng chí Hoàng Văn Thụ; Liệt sĩ là cựu học sinh",
    "Hình ảnh thầy và trò qua các năm (1)", "Hình ảnh thầy và trò qua các năm (2)", "Hình ảnh thầy và trò qua các năm (2, góc khác)",
    "Hình ảnh thầy và trò qua các năm (3)", "Những gương mặt xuất sắc", "Cơ cấu tổ chức; Cơ sở vật chất và đội ngũ",
    "Những phần thưởng cao quý; Tổ chuyên môn", "Tuyên dương, khen thưởng giáo viên, học sinh đạt giải quốc gia", "Hoạt động của các đoàn thể",
    "Hiện vật: đĩa đồng, ảnh xưa, lãnh đạo thăm trường", "Hoạt động ngoại khóa", "Cựu học sinh tiêu biểu; Trải nghiệm sáng tạo",
    "Bằng khen, ảnh tập thể 2007, tranh Thủy điện Hòa Bình", "Hoạt động của Hội Cha mẹ học sinh", "Hoạt động giao lưu đối ngoại",
    "Lễ đón nhận danh hiệu Anh hùng Lao động", "Sự quan tâm của các cấp lãnh đạo", "Tuyên dương học sinh đạt giải môn Lịch sử",
    "Thành tích vẻ vang – các danh hiệu nhà trường"
  ]
};
