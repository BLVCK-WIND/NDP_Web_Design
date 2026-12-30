import { contact } from "@/lib/contact";

const aboutUrl = "/gioi-thieu";

const links = [
  { href: "/#du-an", label: "Dự án" },
  { href: "/#cach-lam-viec", label: "Cách làm việc" },
  { href: aboutUrl, label: "Giới thiệu" },
  // Trang nào cũng có phần liên hệ riêng ở cuối.
  { href: "#lien-he", label: "Liên hệ" },
];

/** `about`: đang ở trang Giới thiệu. Trang đó dành cho nhà tuyển dụng nên không có nút Zalo. */
export function SiteHeader({ about = false }: { about?: boolean }) {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2 sm:gap-6 sm:px-8 md:py-5">
      <a href="/" className="py-3 font-bold tracking-tight whitespace-nowrap sm:text-lg md:text-xl">
        NDP Web Design
      </a>
      <nav aria-label="Điều hướng chính" className="flex gap-4 whitespace-nowrap sm:gap-6 md:gap-10">
        {links.map((link) => {
          const current = about && link.href === aboutUrl;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={`py-3 max-md:text-sm ${link.href === aboutUrl ? "" : "max-md:hidden"} ${
                current ? "font-semibold text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          );
        })}
        {!about && (
          <a
            href={contact.zaloUrl}
            target="_blank"
            rel="noopener"
            className="py-3 text-sm font-semibold md:hidden"
          >
            Nhắn Zalo
            <span className="sr-only"> (mở tab mới)</span>
          </a>
        )}
      </nav>
    </header>
  );
}
