import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NDP Web Design",
  description: "Bản thử CPU: Next.js đọc một dòng từ D1.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
