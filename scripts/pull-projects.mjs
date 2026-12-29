// Chép dự án công khai từ D1 vào data/projects.json. Repo này công khai,
// nên câu SQL phải tự loại bản nháp: nháp không được ra khỏi D1.
// Thêm `-- --local` để đọc D1 trên máy thay cho D1 thật.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const DATABASE_ID = "294bca51-c857-4b9d-8c4a-55704e80e66a";
const SQL = `
  SELECT json_group_array(json_object(
    'slug', p.slug,
    'name', p.name,
    'summary', p.summary,
    'problem', p.problem,
    'type', p.type,
    'coverImage', p.cover_image,
    'liveUrl', p.live_url,
    'media', (
      SELECT json_group_array(json_object(
        'kind', m.kind, 'url', m.url, 'alt', m.alt, 'poster', m.poster
      ) ORDER BY m.sort_order, m.id)
      FROM project_media m
      WHERE m.project_id = p.id
    )
  ) ORDER BY p.sort_order, p.id)
  FROM projects p
  WHERE p.status = 'published'`;

const output = execFileSync(
  process.execPath,
  ["node_modules/cf/bin/cf", "d1", "raw", DATABASE_ID, "--sql", SQL, ...process.argv.slice(2)],
  { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
);
const projects = JSON.parse(JSON.parse(output)[0].results.rows[0][0]);

mkdirSync("data", { recursive: true });
writeFileSync("data/projects.json", `${JSON.stringify(projects, null, 2)}\n`);
console.log(`Đã ghi ${projects.length} dự án công khai vào data/projects.json`);
