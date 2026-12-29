# NDP Web Design

Web cá nhân của Duy Phong. Yêu cầu và quy tắc nằm trong `CLAUDE.md`.

Trang được tạo sẵn thành file tĩnh lúc build, khách mở trang không chạy Worker.

D1 → `npm run data` → `data/projects.json` (chỉ dự án công khai) → `npx cf build` → Cloudflare

- `npm ci`: cài thư viện.
- `npm run dev`: chạy trên máy.
- `npm run typecheck`: kiểm tra kiểu.
- `npm run data`: chép dự án công khai từ D1 thật. Cần `npx cf auth login` một lần. Sau đó commit `data/projects.json`.
- `npm run db:local`: tạo D1 trên máy từ `migrations/`.

`main` đổi thì Cloudflare tự chạy `npx cf build` và `npx cf deploy --prebuilt`.

Repo này công khai: không viết dự án nháp vào `migrations/` hay `data/`.
