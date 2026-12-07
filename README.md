# Ôn thi Sinh học – THẦY ĐỖ HÙNG (TN – ĐGNL – VSAT)

Trang web luyện thi trực tuyến: học sinh đăng nhập bằng họ tên và số điện thoại, làm đề, tự chấm điểm, xem lời giải và xuất điểm ra Excel.

> **Tài khoản GitHub của thầy:** `hungsttdh-gif`
> Tạo kho có tên đúng là **`hungsttdh-gif.github.io`** (chế độ công khai) thì địa chỉ trang web sẽ là: **https://hungsttdh-gif.github.io/**

## Các file trong gói
- `index.html` – trang web cho học sinh.
- `exams.json` – kho đề (đã có sẵn 4 đề).
- `tao-de.html` – công cụ của thầy: đổi file Word đề thi thành `exams.json`.
- `config.json` – nơi dán địa chỉ bảng điểm Google Sheets (xem `HUONG_DAN_GIAO_VIEN.md`).
- `Code.gs` – mã dán vào Google Apps Script để nhận điểm của học sinh.
- `HUONG_DAN_GIAO_VIEN.md` – hướng dẫn bật giao diện giáo viên (theo dõi học sinh, thống kê điểm).
- `.nojekyll` – file kỹ thuật của GitHub (có thể không hiện trong thư mục, không sao).

## Bảng đối chiếu các nút trên GitHub (giao diện GitHub bằng tiếng Anh)
| Chữ trên màn hình | Nghĩa tiếng Việt |
|---|---|
| New repository | Tạo kho lưu trữ mới |
| Repository name | Tên kho |
| Public | Công khai (ai cũng xem được) |
| Create repository | Tạo kho |
| uploading an existing file | tải lên file có sẵn |
| Commit changes | Lưu thay đổi |
| Settings | Cài đặt |
| Pages | Trang web (GitHub Pages) |
| Deploy from a branch | Phát hành từ một nhánh |
| Branch: main, folder: / (root) | Nhánh main, thư mục gốc |
| Save | Lưu |
| Add file → Upload files | Thêm file → Tải file lên |

Mẹo: bấm chuột phải trên trang GitHub trong Chrome → **Dịch sang tiếng Việt** để xem giao diện bằng tiếng Việt.

## Đưa trang web lên GitHub (miễn phí)
1. Đăng nhập https://github.com. Bấm dấu **+** ở góc trên bên phải → chọn **New repository** (Tạo kho mới).
2. Ô **Repository name** (Tên kho) gõ đúng: `hungsttdh-gif.github.io`. Chọn **Public** (Công khai). Bấm **Create repository** (Tạo kho).
3. Giải nén file zip trên máy. Ở trang kho vừa tạo, bấm dòng chữ **uploading an existing file** (tải lên file có sẵn). Kéo thả cả 5 file vào ô giữa màn hình. Cuộn xuống, bấm nút xanh **Commit changes** (Lưu thay đổi).
4. Bấm **Settings** (Cài đặt) của kho → cột bên trái chọn **Pages**. Ở mục *Build and deployment*, phần *Source* chọn **Deploy from a branch**. Phần *Branch* chọn **main** và thư mục **/ (root)** → bấm **Save** (Lưu).
5. Chờ 1–2 phút rồi tải lại trang. GitHub hiện dòng "Your site is live at …" (Trang web của bạn đã hoạt động tại …). Mở địa chỉ đó để thử, rồi gửi cho học sinh.

## Thêm hoặc đổi đề thi sau này
1. Mở `https://hungsttdh-gif.github.io/tao-de.html` trên máy tính.
2. Bấm **Mở exams.json hiện có** → chọn file `exams.json` đang dùng (tải từ kho GitHub về) để giữ các đề cũ.
3. Bấm **Thêm đề dạng VSAT** hoặc **Thêm đề Tốt nghiệp** → chọn file Word đúng mẫu. Công cụ báo ngay câu nào thiếu đáp án.
4. Bấm **Tải exams.json**.
5. Vào kho trên GitHub → **Add file → Upload files** (Thêm file → Tải file lên) → kéo `exams.json` mới vào (trùng tên sẽ thay file cũ) → **Commit changes** (Lưu thay đổi). Sau 1–2 phút học sinh thấy đề mới.

Muốn xóa một đề: mở `exams.json` bằng công cụ, bấm **Xóa** ở đề đó, tải lại và đưa lên GitHub.

## Lưu ý
- Điểm và lịch sử làm bài lưu trên máy từng học sinh. Khi đã nối bảng điểm, thầy vào menu **Giáo viên** để xem cả lớp.
- Khi chưa nối bảng điểm: họ tên và số điện thoại chỉ nằm trên máy học sinh. Sau khi nối theo `HUONG_DAN_GIAO_VIEN.md`, kết quả và tiến độ làm bài được gửi về bảng Google Sheets riêng của thầy để thầy theo dõi.
- Kho ở chế độ công khai nên ai cũng xem được nội dung đề trong `exams.json`.
