import Link from "next/link";
import { contact } from "@/lib/contact";
import { HeaderBar } from "./header-bar";
import { aboutUrl, homeUrl, links } from "./links";
import { MenuButton } from "./menu-button";

/**
 * `about`: đang ở trang Giới thiệu. Trang đó dành cho nhà tuyển dụng nên không có nút Zalo,
 * và menu nằm trên dải lụa nên chữ dùng màu đậm.
 */
export function SiteHeader({ about = false }: { about?: boolean }) {
  return (
    <HeaderBar className={about ? "max-md:-mb-16 md:absolute md:inset-x-0 md:top-0 md:z-1" : ""}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 max-md:h-16 max-[23.4rem]:gap-2 sm:gap-6 sm:px-8 md:py-5">
        <Link
          href={homeUrl}
          className="py-3 font-bold tracking-tight whitespace-nowrap sm:text-lg md:text-xl"
        >
          NDP Web Design
        </Link>
        <nav
          aria-label="Điều hướng chính"
          className="flex gap-10 whitespace-nowrap max-md:hidden max-md:noscript:flex max-md:noscript:gap-3 max-md:noscript:text-xs"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={about && link.href === aboutUrl ? "page" : undefined}
              className={`py-3 aria-[current]:font-bold ${
                about ? "text-ink hover:text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3.5 md:hidden max-[23.4rem]:gap-2 noscript:hidden">
          {!about && (
            <a
              href={contact.zaloUrl}
              target="_blank"
              rel="noopener"
              className="py-2.5 text-[0.9375rem] font-semibold whitespace-nowrap max-[23.4rem]:text-sm max-[21.5rem]:hidden"
            >
              Nhắn Zalo
              <span className="sr-only"> (mở tab mới)</span>
            </a>
          )}
          <MenuButton />
        </div>
      </div>
    </HeaderBar>
  );
}
