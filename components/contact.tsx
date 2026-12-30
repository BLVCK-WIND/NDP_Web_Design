import { contact } from "@/lib/contact";
import { ArrowIcon } from "./icons";

const rows = [
  { label: `Zalo · ${contact.name}`, value: contact.phone, href: contact.zaloUrl, newTab: true },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, newTab: false },
];

export function Contact() {
  return (
    <section
      id="lien-he"
      className="mx-auto max-w-7xl px-5 pb-14 max-md:scroll-mt-16 sm:px-8 lg:pb-24"
    >
      <div className="grid gap-8 border-t-[1.5px] border-line pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-20">
        <div>
          <h2 className="text-[2rem] leading-[1.18] font-bold tracking-[-0.03em] text-balance sm:text-5xl sm:leading-[1.15]">
            Kể mình nghe về quán của bạn.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted sm:mt-5 sm:text-xl sm:leading-relaxed">
            Nhắn Zalo là nhanh nhất. Bạn cũng có thể gửi email.
          </p>
        </div>
        <ul>
          {rows.map((row) => (
            <li key={row.href} className="border-t-[1.5px] border-folder-dark">
              <a
                href={row.href}
                {...(row.newTab && { target: "_blank", rel: "noopener" })}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5"
              >
                <span>
                  <span className="block text-muted">{row.label}</span>
                  <span className="mt-0.5 block text-xl font-bold tracking-tight group-hover:text-accent sm:text-3xl">
                    {row.value}
                  </span>
                </span>
                {row.newTab && <span className="sr-only">(mở tab mới)</span>}
                <ArrowIcon className="size-5 shrink-0 text-accent sm:size-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
