// Chạy trước `next build`: đọc D1 rồi ghi ra data/, để trang tĩnh dùng.
// Không đọc được D1 thì dừng luôn, để không deploy một trang thiếu dữ liệu.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const where = process.argv[2];
if (where !== "--remote" && where !== "--local") {
  throw new Error("Cần --remote (D1 thật) hoặc --local (D1 trên máy).");
}

function query(sql) {
  const out = execFileSync(
    "npx",
    ["wrangler", "d1", "execute", "DB", where, "--json", "--command", sql],
    { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
  );
  return JSON.parse(out)[0].results;
}

// Bước 1 thay câu này bằng: SELECT ... FROM projects WHERE status = 'published'.
const [row] = query("SELECT datetime('now') AS pulled_at");

mkdirSync("data", { recursive: true });
writeFileSync("data/site.json", JSON.stringify({ pulledAt: row.pulled_at }, null, 2));
console.log(`Đã đọc D1 (${where}) lúc ${row.pulled_at} UTC.`);
