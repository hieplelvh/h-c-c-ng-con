# Cài phần đăng nhập và báo cáo qua email (khoảng 5 phút)

Phần này chạy bằng Google Apps Script trên tài khoản Google của người quản lý. Miễn phí, không cần máy chủ.
Dữ liệu (phụ huynh, hồ sơ các con, kết quả luyện) nằm trong một Google Sheet tên **"Học cùng Con – dữ liệu"** trong Drive của anh.
Mail mã đăng nhập và mail báo cáo được gửi từ Gmail của anh (Gmail thường gửi được khoảng 100 mail mỗi ngày).

## Các bước

1. Mở https://script.google.com → **Dự án mới**. Đặt tên dự án: `Học cùng Con`.
2. Xoá hết chữ trong tệp `Code.gs`, dán toàn bộ nội dung tệp [`server/Code.gs`](Code.gs) vào, bấm biểu tượng **Lưu**.
3. Ở thanh trên, chọn hàm **setup** rồi bấm **Chạy**. Google hỏi quyền: bấm *Xem xét quyền* → chọn tài khoản →
   *Nâng cao* → *Đi tới Học cùng Con (không an toàn)* → *Cho phép*. (Cảnh báo này xuất hiện vì đây là script tự viết, chưa đăng ký với Google.)
   Chạy xong sẽ có Google Sheet dữ liệu và lịch gửi báo cáo lúc 20 giờ mỗi tối.
4. Bấm **Triển khai** → **Tùy chọn triển khai mới** → bánh răng → **Ứng dụng web**.
   - Thực thi dưới dạng: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   Bấm **Triển khai**, sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).
5. Dán URL đó vào tệp `common/config.js` trong kho GitHub (hoặc gửi cho Claude để dán giúp):
   ```js
   window.HCC_API = 'https://script.google.com/macros/s/…/exec';
   ```

Xong. Trang chủ sẽ hiện ô **Phụ huynh đăng nhập**.

## Quản lý

- **Chỉ cho một số phụ huynh dùng:** mở Google Sheet dữ liệu, trang `Allow`, ghi mỗi email một dòng ở cột A.
  Khi trang này còn trống thì ai có link cũng đăng ký được.
- **Xem kết quả:** trang `Logs` ghi từng lượt luyện (con nào, phần nào, đúng bao nhiêu câu). Trang `Children` là danh sách hồ sơ.
- **Sửa code sau này:** dán code mới vào `Code.gs`, rồi **Triển khai → Quản lý triển khai → bút chì → Phiên bản: Phiên bản mới → Triển khai**.
  Làm như vậy thì URL giữ nguyên, không phải sửa `config.js`.
- Đổi giờ gửi báo cáo: sửa `REPORT_HOUR` ở đầu `Code.gs` rồi chạy lại hàm `setup`.
