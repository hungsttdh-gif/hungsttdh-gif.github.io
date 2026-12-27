# Cài đặt phần bài giảng video

## Cách nhanh: phát MP4 ngay, không cần tài khoản
1. Đổi tên video thành dạng `bai5.mp4`. Tải lên bằng trình duyệt GitHub được tối đa 25 MB mỗi file.
2. Trên GitHub, mở thư mục `VIDEO` rồi **Add file → Upload files**.
3. Sửa `video.json` thành:

```json
[
 {"lop": 11, "chu_de": "1", "so_bai": "5", "ten_bai": "Hô hấp ở động vật",
  "url": "VIDEO/bai5.mp4",
  "muc": ["00:00 Khái quát", "02:30 Các hình thức hô hấp"]}
]
```

Thêm bài mới: thêm một khối `{...}` nữa, cách nhau bằng dấu phẩy.

**Khi đã nối Supabase theo phần dưới, trang chỉ đọc bài trên Supabase, không đọc `video.json` nữa.**

## Cách giáo viên đăng nhập và tải video lên
GitHub Pages chỉ chứa trang tĩnh, nên tài khoản và video được lưu ở Supabase (có gói miễn phí).

## 1. Tạo dự án
Đăng ký tại https://supabase.com rồi chọn **New project**.

## 2. Chạy lệnh cài đặt
Vào **SQL Editor**, dán đoạn sau, **đổi email** ở dòng cuối rồi bấm **Run**.

```sql
create table giao_vien (email text primary key);
create table bai_giang (
  id bigint generated always as identity primary key,
  lop int not null, chu_de text, so_bai text, ten_bai text not null,
  muc jsonb not null default '[]', video_path text, youtube_id text,
  nguoi_dang uuid not null default auth.uid(),
  created_at timestamptz not null default now()
);
alter table giao_vien enable row level security;
alter table bai_giang enable row level security;

grant select on giao_vien to authenticated;
grant select on bai_giang to anon, authenticated;
grant insert, delete on bai_giang to authenticated;

create policy gv_xem on giao_vien for select to authenticated
  using (email = auth.jwt()->>'email');
create policy bg_xem on bai_giang for select using (true);
create policy bg_them on bai_giang for insert to authenticated
  with check (nguoi_dang = auth.uid() and exists (select 1 from giao_vien));
create policy bg_xoa on bai_giang for delete to authenticated
  using (nguoi_dang = auth.uid() and exists (select 1 from giao_vien));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('video', 'video', true, 52428800, array['video/mp4']);

create policy v_xem on storage.objects for select to authenticated
  using (bucket_id = 'video');
create policy v_them on storage.objects for insert to authenticated
  with check (bucket_id = 'video' and exists (select 1 from public.giao_vien));
create policy v_xoa on storage.objects for delete to authenticated
  using (bucket_id = 'video' and owner_id = auth.uid()::text);

insert into giao_vien values ('email-cua-thay@example.com');
```

## 3. Tạo tài khoản giáo viên
- **Authentication → Users → Add user**: nhập đúng email ở trên và đặt mật khẩu (chọn tự xác nhận email).
- Trong phần cài đặt Authentication, **tắt cho phép người dùng tự đăng ký**.
- Thêm giáo viên khác: tạo user, rồi chạy lại dòng `insert into giao_vien ...` với email của người đó.

## 4. Gắn vào trang web
- Lấy **Project URL** và khoá **anon / publishable** trong phần API của dự án.
- Dán vào `URL_DA` và `KHOA` trong `bai-giang.html`. Không dùng khoá `service_role`.
- Tải `bai-giang.html` lên GitHub.

## Lưu ý
- Gói miễn phí: mỗi file tối đa 50 MB, tổng dung lượng 1 GB.
- Video 15 phút cần nén (ví dụ bằng HandBrake: 720p, bitrate hình khoảng 300 kbps, tiếng 64 kbps, được khoảng 40 MB).
- Video lớn hơn: đăng YouTube ở chế độ "Không công khai" rồi dán link.
- Ai có đường dẫn đều xem được video, không nên tải lên video có thông tin riêng của học sinh.
