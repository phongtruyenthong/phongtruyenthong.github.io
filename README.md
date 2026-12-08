# Phòng truyền thống trực tuyến – Trường THPT chuyên Hoàng Văn Thụ

Bản demo web tĩnh (HTML/CSS/JS thuần, không cần cài đặt), chạy trên GitHub Pages.

## Cấu trúc trang
- **Con đường** (trang chủ): các chặng lịch sử nối bằng một con đường uốn khúc, tô màu dần khi cuộn; bấm từng chặng để xem chi tiết và đi tới chuyên mục liên quan.
- **Anh hùng Hoàng Văn Thụ**: chân dung, câu nói, các mốc tiểu sử (có ghi nguồn).
- **Lãnh đạo**: biểu đồ nhiệm kỳ + thẻ ảnh, lọc theo chức vụ, bấm để xem tiểu sử.
- **Các thế hệ**: chọn khóa để xem ảnh tập thể và gương mặt tiêu biểu.
- **Thành tích**: danh hiệu nhà trường, học sinh đạt giải (lọc cấp/môn/loại, biểu đồ theo năm), dự án đạt giải.
- **Tra cứu**: tìm nhanh mọi thứ, gõ không dấu cũng được.

## Cập nhật nội dung
Mọi nội dung nằm trong `js/data.js`. Sửa chữ trong dấu nháy, lưu lại là xong.
- Ảnh: chép ảnh vào thư mục `anh/`, rồi ghi đường dẫn vào trường `anh`, ví dụ `anh: "anh/hieu-truong-1.jpg"`. Để trống thì trang hiện khung "Ảnh minh họa".
- Mục có `mau: true` sẽ hiện nhãn **Dữ liệu mẫu**. Khi đã thay bằng thông tin thật, đổi thành `mau: false`.

> Lưu ý: các tên người, năm, giải thưởng hiện tại đều là **dữ liệu mẫu**, trừ các mốc tiểu sử đồng chí Hoàng Văn Thụ (lấy từ nguồn báo chí, nên đối chiếu lại).
