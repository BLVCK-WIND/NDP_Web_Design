// Nén và cắt một video thành các đoạn 2 giây (HLS) để chạy bằng file tĩnh, kể cả trên iPhone.
// Có 2 bản: 720p nhẹ để bắt đầu nhanh, 1080p nét để máy tự đổi sang khi mạng khoẻ.
// Cách dùng: npm run video -- "D:/video goc.mp4" ten-video
// Kết quả: public/videos/ten-video/video.m3u8. Máy cần có ffmpeg.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const SEGMENT_SECONDS = 2;
const RENDITIONS = [
  { name: "720p", longSide: 1280, crf: 25, maxrate: "1500k", bufsize: "2000k", level: "3.1", codec: "avc1.64001f" },
  { name: "1080p", longSide: 1920, crf: 24.5, maxrate: "4000k", bufsize: "6000k", level: "4.0", codec: "avc1.640028" },
];

const [input, name] = process.argv.slice(2);
if (!input || !/^[a-z0-9-]+$/.test(name ?? "")) {
  fail('Cách dùng: npm run video -- "file-goc.mp4" ten-video (tên chỉ gồm chữ thường không dấu, số và dấu gạch ngang)');
}
if (!existsSync(input)) fail(`Không tìm thấy file: ${input}`);

const videosDirectory = path.join(import.meta.dirname, "../public/videos");
const temporary = path.join(videosDirectory, `${name}.tmp`);
rmSync(temporary, { recursive: true, force: true });

const source = probe(input);
const longSide = Math.max(source.video.width, source.video.height);
// Video gốc nhỏ thì không phóng to: chỉ giữ bản 720p.
const renditions = RENDITIONS.filter((item, index) => index === 0 || item.longSide <= longSide);
const variants = renditions.map(encode);

// Tên thư mục đổi theo nội dung, nên máy khách giữ các đoạn video lâu dài được
// mà cắt lại video vẫn thấy bản mới.
const version = hash(temporary);
const output = path.join(videosDirectory, name);
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
renameSync(temporary, path.join(output, version));
writeFileSync(
  path.join(output, "video.m3u8"),
  ["#EXTM3U", "#EXT-X-VERSION:7", "#EXT-X-INDEPENDENT-SEGMENTS", ...variants.flatMap((item) => [item.info, `${version}/${item.name}/index.m3u8`]), ""].join("\n"),
);
for (const item of variants) {
  console.log(`${item.name}: ${(item.bytes / 1e6).toFixed(1)} MB, đoạn đầu ${Math.round(item.firstBytes / 1e3)} KB`);
}
console.log(`Xong: /videos/${name}/video.m3u8`);

function encode({ name, longSide: target, crf, maxrate, bufsize, level, codec }) {
  const directory = path.join(temporary, name);
  mkdirSync(directory, { recursive: true });
  const size = Math.min(target, longSide);

  run("ffmpeg", [
    ...["-v", "error", "-stats", "-i", path.resolve(input)],
    ...["-map", "0:v:0", "-map", "0:a:0?"],
    ...["-vf", `fps=30,scale=${size}:${size}:force_original_aspect_ratio=decrease:force_divisible_by=2`],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", crf, "-maxrate", maxrate, "-bufsize", bufsize],
    ...["-profile:v", "high", "-level", level, "-pix_fmt", "yuv420p"],
    // Mỗi đoạn mở đầu bằng một khung hình đầy đủ thì mới tua và đổi bản nét được.
    ...["-force_key_frames", `expr:gte(t,n_forced*${SEGMENT_SECONDS})`, "-sc_threshold", "0"],
    ...["-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "48000"],
    ...["-f", "hls", "-hls_time", SEGMENT_SECONDS, "-hls_playlist_type", "vod", "-hls_segment_type", "fmp4"],
    ...["-hls_fmp4_init_filename", "init.mp4", "-hls_segment_filename", "%03d.m4s", "index.m3u8"],
  ], directory);

  const playlist = readFileSync(path.join(directory, "index.m3u8"), "utf8");
  const segments = [...playlist.matchAll(/#EXTINF:([\d.]+),\n(.+)/g)].map(([, seconds, file]) => ({
    seconds: Number(seconds),
    bytes: statSync(path.join(directory, file)).size,
  }));
  const bytes = segments.reduce((sum, item) => sum + item.bytes, 0);
  const seconds = segments.reduce((sum, item) => sum + item.seconds, 0);
  // Đoạn cuối thường ngắn hơn hẳn nên không tính vào mức cao nhất.
  const peak = Math.max(...segments.filter((item) => item.seconds >= SEGMENT_SECONDS / 2).map((item) => (item.bytes * 8) / item.seconds), (bytes * 8) / seconds);
  const { video, hasAudio } = probe(path.join(directory, "index.m3u8"));

  return {
    name,
    bytes,
    firstBytes: segments[0].bytes,
    info: `#EXT-X-STREAM-INF:BANDWIDTH=${Math.ceil(peak)},AVERAGE-BANDWIDTH=${Math.ceil((bytes * 8) / seconds)},RESOLUTION=${video.width}x${video.height},FRAME-RATE=30.000,CODECS="${codec}${hasAudio ? ",mp4a.40.2" : ""}"`,
  };
}

function probe(file) {
  const { stdout } = run("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,width,height", "-of", "json", path.resolve(file)], undefined, "pipe");
  const { streams } = JSON.parse(stdout);
  const video = streams.find((item) => item.codec_type === "video");
  if (!video) fail(`File không có hình: ${file}`);
  return { video, hasAudio: streams.some((item) => item.codec_type === "audio") };
}

function run(command, args, cwd, stdout = "inherit") {
  const result = spawnSync(command, args.map(String), { cwd, stdio: ["ignore", stdout, "inherit"], encoding: "utf8" });
  if (result.error) fail(`Chưa chạy được ${command}. Trên Windows cài bằng: winget install ffmpeg`);
  if (result.status !== 0) fail(`${command} báo lỗi, video cũ vẫn giữ nguyên.`);
  return result;
}

function hash(directory) {
  const sum = createHash("sha256");
  for (const file of readdirSync(directory, { recursive: true }).sort()) {
    const full = path.join(directory, file);
    if (statSync(full).isFile()) sum.update(readFileSync(full));
  }
  return sum.digest("hex").slice(0, 10);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
