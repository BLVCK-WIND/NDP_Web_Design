import { contact } from "@/lib/contact";

const links = [
  { href: "#du-an", label: "Dự án" },
  { href: "#cach-lam-viec", label: "Cách làm việc" },
  { href: "#lien-he", label: "Liên hệ" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 sm:px-8 md:py-5">
      <a href="/" className="py-3 text-lg font-bold tracking-tight md:text-xl">
        NDP Web Design
      </a>
      <nav aria-label="Điều hướng chính" className="hidden gap-10 md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="py-3 text-muted hover:text-ink">
            {link.label}
          </a>
        ))}
      </nav>
      <a
        href={contact.zaloUrl}
        target="_blank"
        rel="noopener"
        className="py-3 font-semibold md:hidden"
      >
        Nhắn Zalo
        <span className="sr-only"> (mở tab mới)</span>
      </a>
    </header>
  );
}
