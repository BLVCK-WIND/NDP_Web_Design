"use client";

import { useEffect } from "react";

/**
 * Hiệu ứng vào/ra gắn với vị trí cuộn nằm trong effects.css và không cần JavaScript.
 * Phần này chỉ chạy trên trình duyệt chưa hỗ trợ (Safari trước bản 26, Firefox): gắn class khi
 * một phần vào hoặc rời màn hình.
 */
export function ScrollFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const page = document.getElementById("gioi-thieu");
    if (!page) return;

    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "seen",
            entry.isIntersecting || entry.boundingClientRect.top < 0,
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const leave = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "gone",
            !entry.isIntersecting && entry.boundingClientRect.top < 0,
          );
        }
      },
      { rootMargin: "-16% 0px 0px 0px" },
    );
    page
      .querySelectorAll(".rise, .grow, .from-left, .from-right, .draw")
      .forEach((element) => enter.observe(element));
    page.querySelectorAll(".sink, .hero-stage").forEach((element) => leave.observe(element));
    page.classList.add("no-timeline");

    return () => {
      enter.disconnect();
      leave.disconnect();
      page.classList.remove("no-timeline");
    };
  }, []);

  return null;
}
