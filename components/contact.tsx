import { contact } from "@/lib/contact";
import { ZaloLink } from "./zalo-link";

export function Contact() {
  return (
    <section id="lien-he" className="bg-accent text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-28">
        <div>
          <h2 className="text-3xl leading-[1.2] font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.15]">
            Kể mình nghe về quán của bạn.
          </h2>
          <p className="mt-5 max-w-[32rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            Nhắn Zalo là nhanh nhất. Bạn cũng có thể gửi email.
          </p>
          <ZaloLink variant="inverse" className="mt-8 px-8 text-lg" />
        </div>
        <dl className="grid gap-6">
          <div>
            <dt className="text-lg">Zalo · {contact.name}</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
              {contact.phone}
            </dd>
          </div>
          <div>
            <dt className="text-lg">Email</dt>
            <dd className="text-xl font-semibold sm:text-2xl">
              <a
                href={`mailto:${contact.email}`}
                className="inline-block py-2 underline decoration-2 underline-offset-8 focus-visible:outline-white"
              >
                {contact.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
