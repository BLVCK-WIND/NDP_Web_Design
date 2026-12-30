"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { contact } from "@/lib/contact";
import { aboutUrl, cvUrl, links } from "./links";
import "./mobile-menu.css";

const pill =
  "flex h-11 w-25.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-folder-dark bg-white text-[0.9375rem] font-semibold";

/**
 * State duy nhất: menu đang mở hay đóng. Dùng thẻ <dialog> của trình duyệt nên phím Esc, giữ tiêu
 * điểm trong menu và trả tiêu điểm về nút Menu đều có sẵn.
 */
export function MobileMenu({ about }: { about: boolean }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Xoay ngang thành màn hình rộng thì đã có menu máy tính, nên đóng menu này.
  useEffect(() => {
    const wide = window.matchMedia("(width >= 48rem)");
    const closeWhenWide = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", closeWhenWide);
    return () => wide.removeEventListener("change", closeWhenWide);
  }, []);

  function show() {
    dialog.current?.showModal();
    closeButton.current?.focus();
    setOpen(true);
  }

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    const url = new URL(event.currentTarget.href);
    // Link sang trang khác: để menu nguyên cho tới khi trang mới hiện ra.
    if (url.pathname !== window.location.pathname) return;
    dialog.current?.close();
    if (!url.hash) {
      event.preventDefault();
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={show} className={pill}>
        <Icon path="M1 2.5h16M1 9.5h16" />
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain text-ink"
      >
        <div className="flex min-h-full flex-col px-5 pb-[clamp(1rem,6svh,3rem)] sm:px-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <a href="/" onClick={followLink} className="py-3 font-bold tracking-tight sm:text-lg">
              NDP Web Design
            </a>
            <button
              ref={closeButton}
              type="button"
              onClick={() => dialog.current?.close()}
              className={pill}
            >
              <Icon path="m4 1 10 10M14 1 4 11" />
              Đóng
            </button>
          </div>
          <nav aria-label="Menu điện thoại" className="flex flex-1 flex-col">
            {links.map((link) => {
              const current = about && link.href === aboutUrl;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={followLink}
                  aria-current={current ? "page" : undefined}
                  className="flex max-h-31 min-h-12 flex-1 items-end justify-between border-b-[1.5px] border-[#9c89de] pb-2.5 text-[1.625rem] leading-tight font-bold tracking-tight uppercase"
                >
                  {link.label}
                  {current && (
                    <span aria-hidden="true" className="mr-1 mb-2.5 size-3 rounded-full bg-accent" />
                  )}
                </a>
              );
            })}
          </nav>
          <a
            {...(about
              ? { href: cvUrl, download: true }
              : { href: contact.zaloUrl, target: "_blank", rel: "noopener" })}
            className={`mt-[clamp(1rem,5svh,2.5rem)] flex h-13.5 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white ${about ? "bg-accent" : "bg-ink"}`}
          >
            {about ? "Tải CV (PDF)" : "Nhắn Zalo"}
            {!about && <span className="sr-only"> (mở tab mới)</span>}
          </a>
        </div>
      </dialog>
    </>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 18 12"
      aria-hidden="true"
      className="h-3 w-4.5 fill-none stroke-current stroke-2"
      strokeLinecap="round"
    >
      <path d={path} />
    </svg>
  );
}
