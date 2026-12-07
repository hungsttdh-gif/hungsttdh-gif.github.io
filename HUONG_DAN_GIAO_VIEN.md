# Hướng dẫn kết nối bảng điểm Google Sheets (giao diện giáo viên)

Sau khi làm xong, thầy sẽ:
- Xem **học sinh nào đang làm bài** (làm được bao nhiêu câu, còn kết nối hay không).
- Xem **điểm từng lần nộp bài** của cả lớp, lọc theo đề hoặc tìm theo tên/số điện thoại.
- Xem **thống kê theo đề, theo học sinh, phân bố điểm** và **xuất Excel**.
- Mọi kết quả cũng nằm trong một **bảng Google Sheets** của riêng thầy.

Việc cần làm một lần, khoảng 10 phút. Giao diện Google có thể hiển thị tiếng Việt hoặc tiếng Anh; dưới đây ghi cả hai.

## Bước 1. Tạo bảng tính
1. Vào https://sheets.google.com (đăng nhập Gmail của thầy).
2. Bấm **Trống / Blank** để tạo bảng tính mới. Đặt tên, ví dụ: `Diem VSAT Thay Hung`.

## Bước 2. Dán mã nhận điểm
1. Trong bảng tính, vào menu **Tiện ích mở rộng / Extensions** → **Apps Script**.
2. Xóa hết mã mẫu có sẵn. Mở file `Code.gs` trong gói này bằng Notepad, chép toàn bộ và dán vào.
3. Ở dòng đầu, đổi `DOI_MAT_KHAU_O_DAY` thành **mật khẩu giáo viên** thầy tự đặt, ví dụ `thayhung@2027`. Đây là mật khẩu để vào giao diện giáo viên, học sinh không nhìn thấy.
4. Bấm biểu tượng đĩa mềm **Lưu / Save**.

## Bước 3. Triển khai thành địa chỉ web
1. Bấm nút xanh **Triển khai / Deploy** (góc trên bên phải) → **Tùy chọn triển khai mới / New deployment**.
2. Bấm biểu tượng bánh răng bên cạnh "Chọn loại", chọn **Ứng dụng web / Web app**.
3. Điền:
   - *Thực thi dưới dạng / Execute as*: **Tôi / Me**.
   - *Người có quyền truy cập / Who has access*: **Bất kỳ ai / Anyone**.
4. Bấm **Triển khai / Deploy**. Google hỏi cấp quyền: bấm **Cho phép truy cập / Authorize access**, chọn tài khoản Gmail của thầy. Nếu hiện cảnh báo "Google hasn't verified this app" thì bấm **Nâng cao / Advanced** → **Đi tới … (không an toàn) / Go to … (unsafe)** → **Cho phép / Allow**. Đây là mã do chính thầy dán nên an toàn.
5. Sao chép **URL ứng dụng web / Web app URL**, địa chỉ dài có đuôi `/exec`.

## Bước 4. Dán địa chỉ vào trang web
1. Vào kho GitHub `hungsttdh-gif.github.io`, bấm vào file **config.json**.
2. Bấm biểu tượng **bút chì / Edit this file**. Sửa thành (dán địa chỉ thầy vừa sao chép vào giữa hai dấu ngoặc kép):
   `{"sheetUrl":"https://script.google.com/macros/s/.../exec"}`
3. Bấm **Commit changes… / Lưu thay đổi** (hai lần: một lần ở nút xanh, một lần xác nhận).
4. Tải lại **index.html** mới trong gói này lên kho (**Add file → Upload files**, trùng tên sẽ thay file cũ) và bấm **Commit changes**.

## Bước 5. Sử dụng
- Mở `https://hungsttdh-gif.github.io/` → thanh menu bấm **Giáo viên** → nhập mật khẩu ở bước 2.
- Giao diện tự làm mới mỗi 20 giây. Bấm **Xuất Excel** để tải file thống kê.
- Muốn xem hoặc chỉnh dữ liệu gốc, mở bảng tính Google Sheets (trang **KetQua** là kết quả, trang **DangLam** là tiến độ đang làm bài).

## Khi cần sửa mã hoặc đổi mật khẩu
Sửa mã trong Apps Script, bấm **Triển khai / Deploy → Quản lý bản triển khai / Manage deployments** → biểu tượng bút chì → *Phiên bản / Version*: **Phiên bản mới / New version** → **Triển khai / Deploy**. Địa chỉ giữ nguyên.

## Lưu ý quan trọng
- Học sinh chỉ gửi điểm về bảng tính của thầy sau khi trang đã được nối ở Bước 4. Trước đó điểm chỉ lưu trên máy từng em.
- Mật khẩu giáo viên nằm trong Apps Script, **không** nằm trên GitHub nên học sinh không thấy. Tuy vậy địa chỉ nhận điểm là công khai trong mã trang web, về lý thuyết một người rành kỹ thuật có thể gửi điểm giả. Với lớp ôn thi thì rủi ro thấp; nếu dùng điểm để xếp hạng chính thức, thầy nên đối chiếu thêm.
- Google Apps Script miễn phí có giới hạn số lượt chạy. Lớp vài chục em nộp bài cùng lúc thường vẫn ổn.
- Họ tên và số điện thoại của học sinh được lưu vào bảng tính Google của thầy. Thầy nên thông báo cho học sinh và phụ huynh, và không chia sẻ bảng tính cho người khác.
