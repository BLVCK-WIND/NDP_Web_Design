# NDP Web Design

Web cá nhân của Duy Phong. Yêu cầu và quy tắc nằm trong `CLAUDE.md`.

Trang được tạo sẵn thành file tĩnh lúc build, khách mở trang không chạy Worker. Video cũng là file tĩnh: được cắt sẵn thành đoạn 2 giây, bản 720p để bắt đầu nhanh và 1080p để xem nét.

D1 → `npm run data` → `data/projects.json` (chỉ dự án công khai) → `npx cf build` → Cloudflare

- `npm ci`: cài thư viện.
- `npm run dev`: chạy trên máy.
- `npm run typecheck`: kiểm tra kiểu.
- `npm run data`: chép dự án công khai từ D1 thật. Cần `npx cf auth login` một lần. Sau đó commit `data/projects.json`.
- `npm run db:local`: tạo D1 trên máy từ `migrations/`.

`main` đổi thì Cloudflare tự chạy `npx cf build` và `npx cf deploy --prebuilt`.

Repo này công khai: không viết dự án nháp vào `migrations/` hay `data/`.

## Thêm video cho dự án

1. Cài ffmpeg một lần (Windows: `winget install ffmpeg`), rồi nén và cắt video:

   `npm run video -- "D:/video goc.mp4" ten-du-an-promo`

   Lệnh tạo cả bản 720p và 1080p trong `public/videos/ten-du-an-promo/`. Chạy lại với cùng tên thì thay video cũ. Đường dẫn cần dùng là `/videos/ten-du-an-promo/video.m3u8`. Đặt ảnh bìa video vào `public/projects/`.
2. Thêm dòng vào bảng `project_media` trong D1, xem `migrations/0004_tan_an_fish_content.sql`.
3. Chạy `npm run data`, commit rồi push.
