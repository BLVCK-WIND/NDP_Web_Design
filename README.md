# NDP Web Design

Web cá nhân của Duy Phong. Yêu cầu và quy tắc nằm trong `CLAUDE.md`.

Trang được tạo sẵn thành file tĩnh lúc build: `scripts/pull-data.mjs` đọc D1, `next build` xuất HTML ra `out/`, Cloudflare trả thẳng các file đó.

- `npm ci`: cài thư viện.
- `npm run dev`: chạy trên máy với D1 trên máy.
- `npm run typecheck`: kiểm tra kiểu.
- `npm run deploy`: đọc D1 thật, build rồi deploy. Cloudflare chạy lệnh này mỗi khi `main` đổi.
