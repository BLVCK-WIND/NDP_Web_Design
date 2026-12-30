"use client";

import { useEffect, useState } from "react";

/** Nút tải CV nổi trên điện thoại. State: đang hiện hay ẩn, ẩn khi đã thấy một nút CV khác. */
export function FloatingCv({ cvUrl, className }: { cvUrl: string; className: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const intro = document.getElementById("tai-cv");
    const contact = document.getElementById("lien-he");
    if (!intro || !contact) return;

    // Nới vùng quan sát ra hết phía dưới (hoặc phía trên) màn hình, nên cuộn vọt qua cũng không sót.
    let pastIntro = false;
    let atContact = false;
    const introObserver = new IntersectionObserver(
      ([entry]) => {
        pastIntro = !entry.isIntersecting;
        setShown(pastIntro && !atContact);
      },
      { root: document, rootMargin: "0px 0px 99999px 0px" },
    );
    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        atContact = entry.isIntersecting;
        setShown(pastIntro && !atContact);
      },
      { root: document, rootMargin: "99999px 0px 0px 0px" },
    );
    introObserver.observe(intro);
    contactObserver.observe(contact);
    return () => {
      introObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  return (
    <p
      inert={!shown}
      className={`pointer-events-none fixed inset-x-0 bottom-[max(1.125rem,env(safe-area-inset-bottom))] z-10 flex justify-end px-5 transition duration-400 ease-[cubic-bezier(.2,.8,.2,1)] md:hidden ${shown ? "" : "translate-y-32 opacity-0"}`}
    >
      <a
        href={cvUrl}
        download
        className={`${className} pointer-events-auto shadow-[0_10px_26px_rgb(90_65_181/0.38)]`}
      >
        Tải CV (PDF)
      </a>
    </p>
  );
}
