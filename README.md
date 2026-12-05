# Ôn thi Sinh học – THẦY ĐỖ HÙNG (TN – ĐGNL – VSAT)

Trang web luyện thi trực tuyến: học sinh đăng nhập bằng họ tên + số điện thoại, làm đề, tự chấm điểm, xem lời giải và xuất điểm ra Excel.

> **Tài khoản GitHub của thầy:** `hungsttdh-gif`
> Tạo kho tên đúng là **`hungsttdh-gif.github.io`** (Public) thì link trang web sẽ là: **https://hungsttdh-gif.github.io/**

## Các file trong gói
- `index.html` – trang web cho học sinh.
- `exams.json` – kho đề (đã có sẵn 4 đề).
- `tao-de.html` – công cụ của thầy: đổi file Word đề thi thành `exams.json`.
- `.nojekyll` – file kỹ thuật cho GitHub Pages (có thể không hiện trong thư mục, không sao).

## Đưa lên GitHub Pages (miễn phí)
1. Vào https://github.com và tạo tài khoản (Sign up).
2. Bấm **New repository**.
   - Đặt tên kho: **TÊN-TÀI-KHOẢN.github.io** (ví dụ `thayhung.github.io`) để có link ngắn nhất `https://thayhung.github.io/`. Hoặc đặt tên bất kỳ (ví dụ `on-thi-sinh`), link sẽ là `https://TÊN-TÀI-KHOẢN.github.io/on-thi-sinh/`.
   - Chọn **Public** → **Create repository**.
3. Bấm **uploading an existing file**, kéo thả toàn bộ file đã giải nén (`index.html`, `exams.json`, `tao-de.html`, `README.md`, `.nojekyll`) → **Commit changes**.
4. Vào **Settings → Pages**. Ở mục *Build and deployment*, chọn **Deploy from a branch**, nhánh **main**, thư mục **/ (root)** → **Save**.
5. Chờ 1–2 phút, tải lại trang Settings → Pages sẽ hiện link trang web. Gửi link (hoặc mã QR) cho học sinh.

## Thêm / đổi đề
1. Mở `https://…/tao-de.html` trên máy tính.
2. (Nên làm) Bấm **Mở exams.json hiện có** → chọn file `exams.json` đang có (tải từ kho GitHub) để giữ các đề cũ.
3. Bấm **Thêm đề dạng VSAT** hoặc **Thêm đề Tốt nghiệp** → chọn file Word (đúng mẫu). Công cụ báo ngay câu nào thiếu đáp án.
4. Bấm **Tải exams.json**.
5. Vào kho GitHub → **Add file → Upload files** → kéo `exams.json` mới vào (trùng tên sẽ thay file cũ) → **Commit changes**. Sau 1–2 phút học sinh thấy đề mới.

Muốn xóa đề: mở `exams.json` bằng công cụ, bấm **Xóa** ở đề đó, tải lại và đưa lên GitHub.

## Lưu ý
- Điểm và lịch sử làm bài lưu trên **máy của từng học sinh**. Học sinh bấm *Thống kê → Xuất file Excel* rồi gửi cho thầy.
- Họ tên và số điện thoại không được gửi đi đâu khác ngoài máy học sinh.
- Kho GitHub **Public** nên ai cũng xem được nội dung đề trong `exams.json`.
