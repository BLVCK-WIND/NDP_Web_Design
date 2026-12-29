import { ZaloLink } from "./zalo-link";

const links = [
  { href: "#du-an", label: "Dự án" },
  { href: "#cach-lam-viec", label: "Cách làm việc" },
  { href: "#lien-he", label: "Liên hệ" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
      <a href="/" className="py-2.5 text-lg font-semibold tracking-tight">
        NDP Web Design
      </a>
      <nav aria-label="Điều hướng chính" className="hidden gap-8 md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="py-3 text-muted hover:text-ink">
            {link.label}
          </a>
        ))}
      </nav>
      <ZaloLink className="max-sm:px-5" />
    </header>
  );
}
