import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NDP Web Design",
  description: "Web cá nhân của Duy Phong.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
