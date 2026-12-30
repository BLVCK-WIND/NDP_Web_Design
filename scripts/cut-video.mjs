// Cắt một video thành các đoạn 4 giây (HLS) để chạy bằng file tĩnh, kể cả trên iPhone.
// Cách dùng: npm run video -- "D:/video goc.mp4" ten-video
// Kết quả: public/videos/ten-video/video.m3u8. Máy cần có ffmpeg.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const [input, name] = process.argv.slice(2);

if (!input || !/^[a-z0-9-]+$/.test(name ?? "")) {
  fail('Cách dùng: npm run video -- "file-goc.mp4" ten-video (tên chỉ gồm chữ thường không dấu, số và dấu gạch ngang)');
}
if (!existsSync(input)) fail(`Không tìm thấy file: ${input}`);

const directory = path.join(import.meta.dirname, "../public/videos", name);
if (existsSync(directory)) fail(`Đã có public/videos/${name}. Xoá thư mục đó trước, hoặc đặt tên khác.`);
mkdirSync(directory, { recursive: true });

const result = spawnSync(
  "ffmpeg",
  [
    ...["-v", "warning", "-stats", "-i", path.resolve(input)],
    ...["-map", "0:v:0", "-map", "0:a:0?"],
    ...["-vf", "fps=30,scale='min(1920,iw)':-2"],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "24.5", "-maxrate", "5M", "-bufsize", "10M"],
    ...["-profile:v", "high", "-level", "4.0", "-pix_fmt", "yuv420p"],
    // Mỗi đoạn phải mở đầu bằng một khung hình đầy đủ thì mới tua tới đó được.
    ...["-force_key_frames", "expr:gte(t,n_forced*4)", "-sc_threshold", "0"],
    ...["-c:a", "aac", "-b:a", "128k", "-ac", "2"],
    ...["-f", "hls", "-hls_time", "4", "-hls_playlist_type", "vod", "-hls_segment_type", "fmp4"],
    ...["-hls_fmp4_init_filename", "init.mp4", "-hls_segment_filename", "%03d.m4s", "video.m3u8"],
  ],
  { cwd: directory, stdio: "inherit" },
);
if (result.error) fail("Chưa chạy được ffmpeg. Trên Windows cài bằng: winget install ffmpeg");
if (result.status !== 0) fail(`ffmpeg báo lỗi. Xoá public/videos/${name} rồi thử lại.`);

const files = readdirSync(directory);
const total = files.reduce((sum, file) => sum + statSync(path.join(directory, file)).size, 0);
console.log(`Xong: /videos/${name}/video.m3u8 (${files.length} file, ${(total / 1e6).toFixed(1)} MB)`);

function fail(message) {
  console.error(message);
  process.exit(1);
}
