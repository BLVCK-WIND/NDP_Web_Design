"use client";

import { useEffect, useState } from "react";
import { useMenu } from "./menu-provider";

// Trong khoảng này coi như đang ở đầu trang.
const topZone = 24;
// Cuộn ít hơn mức này thì bỏ qua, để tay hơi rung không làm thanh nhấp nháy.
const minMove = 8;

/**
 * Điện thoại: thanh trên cùng ẩn khi cuộn xuống, hiện lại khi cuộn lên. State: ẩn hay hiện,
 * nền trắng hay trong suốt. Từ 768px thanh đứng yên ở đầu trang.
 */
export function HeaderBar({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const { active: menuActive } = useMenu();
  const [bar, setBar] = useState({ hidden: false, solid: false });

  useEffect(() => {
    let last = window.scrollY;

    function update(hidden: boolean, solid: boolean) {
      setBar((old) => (old.hidden === hidden && old.solid === solid ? old : { hidden, solid }));
    }

    function onScroll() {
      // iPhone kéo quá mép trang thì scrollY vượt giới hạn, không tính là cuộn.
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(bottom, window.scrollY));
      if (y <= topZone || menuActive) {
        // Menu đang che thì giữ thanh hiện sẵn, để lúc rèm cuốn lên không thấy thanh nhảy.
        update(false, y > topZone);
      } else if (y > last + minMove) {
        // Đang trôi lên thì giữ nguyên nền, tránh chớp trắng trên dải lụa.
        setBar((old) => (old.hidden ? old : { ...old, hidden: true }));
      } else if (y < last - minMove) {
        update(false, true);
      } else {
        return;
      }
      last = y;
    }

    if (last > topZone) update(false, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuActive]);

  return (
    <header
      className={`transition-[translate,background-color,border-color] duration-300 ease-out has-[:focus-visible]:translate-y-0 motion-reduce:transition-none max-md:sticky max-md:top-0 max-md:z-20 max-md:border-b-[1.5px] md:translate-none ${
        bar.solid ? "max-md:border-folder max-md:bg-[#fefeff]" : "max-md:border-transparent"
      } ${bar.hidden ? "max-md:-translate-y-[calc(100%+1px)]" : ""} ${className}`}
    >
      {children}
    </header>
  );
}
