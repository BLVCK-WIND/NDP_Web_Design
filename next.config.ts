import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tạo sẵn HTML vào thư mục out/. Khách mở trang thì Cloudflare trả file, không chạy Worker.
  output: "export",
};

export default nextConfig;
