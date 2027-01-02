# Ôn thi Sinh học – THẦY ĐỖ HÙNG (TN – ĐGNL – VSAT)

Trang web: https://hungsttdh-gif.github.io/

## Các file / thư mục
- `index.html` – trang web cho học sinh (banner tím hồng có ảnh Thầy Hùng, dễ dùng trên điện thoại).
- `exams.json` – kho đề.
- `tao-de.html` – công cụ của thầy để tạo `exams.json` (nạp file Word hoặc gõ văn bản).
- `MAU/` – các file mẫu: 2 mẫu đề Tốt nghiệp, 2 mẫu đề VSAT, 1 mẫu đề có bài đọc (Word) và 2 mẫu nhập nhanh (.txt).
- `config.json`, `Code.gs`, `HUONG_DAN_GIAO_VIEN.md` – phần nối bảng điểm Google Sheets (nếu thầy đã làm thì không cần đụng tới).

## Cập nhật bản mới (khi thầy nhận gói “cập nhật”)
1. Giải nén file zip.
2. Vào kho GitHub → **Add file → Upload files** (Thêm file → Tải file lên).
3. Kéo `index.html`, `tao-de.html`, `README.md` và thư mục `MAU` vào → **Commit changes** (Lưu thay đổi).
4. Tải cả `exams.json` mới (đã gồm 5 đề với bài đọc được sửa). Nếu trước đó thầy đã nạp thêm đề khác ngoài 5 đề này, đừng thay file; hãy dùng `tao-de.html` mở `exams.json` cũ rồi nạp lại các file Word có bài đọc.
5. Không tải lại `config.json` để khỏi mất địa chỉ bảng điểm đang dùng.

## Nạp đề mới – 3 cách
Mở `https://hungsttdh-gif.github.io/tao-de.html` trên máy tính:
1. **Mở exams.json hiện có** (bước 1) để giữ các đề cũ.
2. Thêm đề (bước 2) bằng một trong các cách:
   - **Từ file Word:** chọn file `.docx`, công cụ tự nhận ra đề VSAT hay đề Tốt nghiệp và báo ngay câu nào thiếu đáp án. Hỗ trợ nhiều kiểu trình bày (xem thư mục `MAU`).
   - **Nhập nhanh bằng văn bản:** bấm “Chèn mẫu”, thay nội dung bằng đề của thầy rồi bấm “Thêm đề này”. Không cần Word.
   - **Tải file mẫu:** tải mẫu Word hoặc .txt, điền đề rồi nạp.
3. Sửa tên đề và số phút nếu cần (bước 3). Đề VSAT nên có chữ “ĐỀ SỐ n” trong tên.
4. Bấm **Tải exams.json**. Nếu máy đổi tên thành `exams (1).json` thì đổi lại đúng `exams.json`.
5. Lên GitHub: **Add file → Upload files**, kéo `exams.json` mới vào, **Commit changes**. Sau 1–2 phút học sinh thấy đề mới.

## Đề có bài đọc (câu chùm)
Trong file Word, đặt dòng hướng dẫn dạng **“Đọc nội dung sau và trả lời các câu hỏi từ 10 đến 12.”** ngay trước bài đọc (văn bản, bảng, hình ảnh), rồi tới Câu 10, 11, 12. Trang web tự hiện bài đọc cạnh các câu 10–12 (máy tính: bài đọc bên trái, câu hỏi bên phải; điện thoại: bài đọc ở trên). Xem file `MAU/MAU_DE_VSAT_BAI_DOC.docx`.

## Đề thi Học kì 1 và Học kì 2 lớp 12 (2 nút mới)
Trang chủ có thêm hai nút **📝 Đề thi HK1 lớp 12** và **📝 Đề thi HK2 lớp 12** (cũng có trên thanh menu); mỗi nút dẫn tới một mục riêng chứa các đề tương ứng. Đề HK dùng cùng cấu trúc 3 phần như đề Tốt nghiệp (thang 10 điểm).
- **Cách 1 – nạp trực tiếp trên web** (khi thầy đăng nhập quyền chỉnh sửa): ở khung “Nạp đề thi” bấm **Nạp đề thi HK1 lớp 12** hoặc **Nạp đề thi HK2 lớp 12**, chọn file Word.
- **Cách 2 – dùng `tao-de.html`:** nạp file Word như bình thường; ở Bước 3, cột **Mục** của mỗi đề chọn “Đề thi HK1 lớp 12” hoặc “Đề thi HK2 lớp 12” → **Tải exams.json** → tải lên GitHub.
- Đề không chọn mục HK vẫn nằm ở mục “Thi thử Tốt nghiệp” như cũ. Các đề đã có trong `exams.json` không bị ảnh hưởng.
- Khi cập nhật: tải lên `index.html`, `tao-de.html`, `README.md` mới. **Không cần thay `exams.json`** (chỉ thay khi đã nạp đề HK mới bằng Cách 2).

## Cú pháp nhập nhanh bằng văn bản
```
KIỂU: TOT NGHIEP        (hoặc VSAT; đề HK chọn mục ở Bước 3)
TÊN ĐỀ: Đề thi thử ... Đề số 2
THỜI GIAN: 50

# PHẦN I – TRẮC NGHIỆM
Câu 1. Nội dung câu hỏi
A. ...   B. ...   C. ...   D. ...   (mỗi phương án một dòng)
Đáp án: B
Giải thích: ...

# ĐÚNG SAI
Câu 1. Nội dung
a) ...  b) ...  c) ...  d) ...      (mỗi ý một dòng)
Đáp án: Đ S Đ S

# GHÉP NỐI            (chỉ có ở đề VSAT)
Câu 1. Nội dung
1. ...  2. ...  3. ...  4. ...      (cột trái)
A. ...  B. ...  C. ...  D. ...      (cột phải)
Đáp án: 1-B 2-A 3-D 4-C

# TRẢ LỜI NGẮN
Câu 1. Nội dung
Đáp án: 14,3
```
Bài đọc dùng dòng `BÀI ĐỌC (Câu 2-3): ...` đặt trước các câu của bài đọc (hình ảnh nên nạp bằng Word).
Chỉ số dưới/trên viết `CO_{2}`, `x^{2}`.

## Lưu ý
- Điểm lưu trên máy học sinh; khi đã nối bảng điểm theo `HUONG_DAN_GIAO_VIEN.md` thì thầy xem cả lớp ở mục **Giáo viên**.
- Kho GitHub ở chế độ công khai nên ai cũng xem được nội dung đề trong `exams.json`.

## Ôn tập và tài liệu theo chuyên đề (đăng bằng file PDF)
- `ontap.html` (trang ôn tập lớp 10, 11, 12), `noidung.js` (nội dung chuyên đề), `tailieu.json` (danh sách tài liệu), thư mục `TAILIEU/` (các file PDF).
- Đăng tài liệu: mở `https://hungsttdh-gif.github.io/quanly-tailieu.html` trên máy tính, làm 4 bước:
  1. Tự nạp `tailieu.json` hiện có (hoặc bấm mở file nếu báo chưa nạp được).
  2. Chọn **Lớp**, **Chuyên đề**, rồi chọn (hoặc kéo thả) **file Word (.docx) hoặc PDF** (mỗi file tối đa 25 MB, chọn được nhiều file).
  3. Kiểm tra, sửa tên tài liệu, xoá nếu nhầm.
  4. **Cách 1 (nhanh):** dán mã token GitHub (làm một lần, có hướng dẫn ngay trên trang) rồi bấm **Đăng lên GitHub**. **Cách 2:** bấm **Tải gói tailieu.zip**, giải nén, vào GitHub **Add file → Upload files**, kéo `tailieu.json` và thư mục `TAILIEU` vào → **Commit changes**.
- Trang cần có đủ `noidung.js` cùng thư mục với `ontap.html` và `quanly-tailieu.html`.
- Các tài liệu cũ đăng bằng link Google Drive vẫn hiển thị bình thường (nhãn “Link cũ”), thầy có thể xoá hoặc đăng lại bằng PDF.
- Khi cập nhật web lần sau, không chép đè `tailieu.json` và thư mục `TAILIEU` đã có tài liệu.

## Video bài giảng
- `video.html`: trang xem video theo lớp; `video.json` và thư mục `video/` được tạo tự động khi đăng video đầu tiên (không cần tải lên trước, không chép đè về sau).
- Đăng: mở `video.html` → “Dành cho giáo viên” → nhập token GitHub → dán link YouTube hoặc chọn MP4 tối đa 25 MB.
