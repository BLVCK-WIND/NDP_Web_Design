import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { MenuProvider } from "@/components/header/menu-provider";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-be-vietnam-pro",
});

export const metadata: Metadata = {
  title: "NDP Web Design | Trang web cho quán và shop nhỏ",
  description:
    "Duy Phong thiết kế và làm trang web cho quán và shop nhỏ. Xem dự án đã làm và nhắn Zalo để trao đổi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={beVietnamPro.variable}>
      <body className="font-sans antialiased">
        <MenuProvider>{children}</MenuProvider>
      </body>
    </html>
  );
}
