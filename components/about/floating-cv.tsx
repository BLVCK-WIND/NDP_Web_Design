"use client";

import { useEffect, useState } from "react";

/** Nút tải CV nổi trên điện thoại. State: đang hiện hay ẩn, ẩn khi đã thấy một nút CV khác. */
export function FloatingCv({ cvUrl, className }: { cvUrl: string; className: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const intro = document.getElementById("tai-cv");
    const contact = document.getElementById("lien-he");
    if (!intro || !contact) return;

    let pastIntro = false;
    let atContact = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === intro) {
          pastIntro = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        } else {
          atContact = entry.isIntersecting || entry.boundingClientRect.top < 0;
        }
      }
      setShown(pastIntro && !atContact);
    });
    observer.observe(intro);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <p
      inert={!shown}
      className={`pointer-events-none fixed inset-x-0 bottom-[max(1.125rem,env(safe-area-inset-bottom))] z-10 flex justify-center transition duration-400 ease-[cubic-bezier(.2,.8,.2,1)] md:hidden ${shown ? "" : "translate-y-32 opacity-0"}`}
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
