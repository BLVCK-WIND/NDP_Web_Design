"use client";

import { useEffect, type CSSProperties, type MouseEvent, type RefObject } from "react";
import { contact } from "@/lib/contact";
import { aboutUrl, cvUrl, homeUrl, links } from "./links";
import type { MenuState } from "./menu-provider";
import { MenuPill } from "./menu-pill";
import "./mobile-menu.css";

const silkUrl = "/about/lua-menu.webp";

/** Giao diện menu. State nằm ở MenuProvider, chuyển động nằm ở mobile-menu.css. */
export function MobileMenu({
  ref,
  about,
  state,
  onToggle,
  onFollow,
  onEscape,
  onForcedClose,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  about: boolean;
  state: MenuState;
  onToggle: () => void;
  onFollow: (event: MouseEvent<HTMLAnchorElement>) => void;
  onEscape: () => void;
  onForcedClose: () => void;
}) {
  useEffect(() => {
    // Giải mã ảnh lụa trước, để lần mở đầu tiên không khựng. Máy tính không dùng nên không tải.
    if (window.matchMedia("(min-width: 48rem)").matches) return;
    const silk = new Image();
    silk.src = silkUrl;
    silk.decode().catch(() => {});
  }, []);

  // Khoá cuộn bằng cách chặn cử chỉ, không đổi CSS của trang nên trang phía sau không nhảy.
  // React gắn touchmove và wheel kiểu passive, nên phải tự gắn mới chặn được.
  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const body = menu.querySelector(".menu-body")!;
    function block(event: Event) {
      if (body.scrollHeight <= body.clientHeight) event.preventDefault();
    }
    function blockKeys(event: KeyboardEvent) {
      if (/^(Arrow|Page|Home|End)/.test(event.key)) block(event);
    }
    menu.addEventListener("touchmove", block, { passive: false });
    menu.addEventListener("wheel", block, { passive: false });
    menu.addEventListener("keydown", blockKeys);
    return () => {
      menu.removeEventListener("touchmove", block);
      menu.removeEventListener("wheel", block);
      menu.removeEventListener("keydown", blockKeys);
    };
  }, [ref]);

  const isTarget = (href: string) =>
    state.target !== null && new URL(href, window.location.href).href === state.target;

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      data-phase={state.phase}
      data-turned={state.turned || undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (state.phase === "open") onEscape();
      }}
      // Có trình duyệt vẫn tự đóng khi bấm Esc hai lần liền.
      onClose={onForcedClose}
      className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-transparent"
    >
      <div className="menu-curtain absolute inset-x-0 top-0" />
      <div className="menu-body absolute inset-0 overflow-y-auto overscroll-contain">
        <div className="flex min-h-full flex-col px-5 pb-[clamp(1rem,6svh,3rem)] sm:px-8">
          <div className="menu-top flex h-16 shrink-0 items-center justify-between">
            <a
              href={homeUrl}
              onClick={onFollow}
              className="py-3 font-bold tracking-tight sm:text-lg"
            >
              NDP Web Design
            </a>
            <MenuPill icon="m4 1 10 10M14 1 4 11" onClick={onToggle}>
              Đóng
            </MenuPill>
          </div>
          <nav aria-label="Menu điện thoại" className="flex flex-1 flex-col">
            {links.map((link, index) => {
              const current = about && link.href === aboutUrl;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onFollow}
                  aria-current={current ? "page" : undefined}
                  data-target={isTarget(link.href) || undefined}
                  style={order(index)}
                  className="menu-item flex max-h-31 min-h-12 flex-1 items-end justify-between border-b-[1.5px] border-[#9c89de] pb-2.5 text-[1.625rem] leading-tight font-bold tracking-tight uppercase"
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
            style={order(links.length)}
            className={`menu-item mt-[clamp(1rem,5svh,2.5rem)] flex h-13.5 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white ${about ? "bg-accent" : "bg-ink"}`}
          >
            {about ? "Tải CV (PDF)" : "Nhắn Zalo"}
            {!about && <span className="sr-only"> (mở tab mới)</span>}
          </a>
        </div>
      </div>
    </dialog>
  );
}

/** Thứ tự lúc vào (từ trên xuống) và lúc lui (từ dưới lên). */
function order(index: number) {
  return { "--in": index, "--out": Math.max(0, links.length - 1 - index) } as CSSProperties;
}
