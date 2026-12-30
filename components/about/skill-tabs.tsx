"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const groups = [
  {
    id: "tu-lam",
    tab: "Tự làm",
    title: "Tự làm",
    skills: [
      "Phân tích nghiệp vụ",
      "Viết đặc tả",
      "Điều phối AI",
      "Kiểm thử bằng DevTools",
      "Xây dựng chức năng CRUD, lọc, tìm kiếm và sắp xếp",
    ],
  },
  {
    id: "co-ai",
    tab: "Có AI hỗ trợ",
    title: "Dùng trong dự án, có AI hỗ trợ",
    skills: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL 8", "Docker Compose"],
  },
];

/** Điện thoại: hai tab, state là tab đang mở. Từ 768px: hiện cả hai nhóm, không có tab. */
export function SkillTabs() {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = open === 0 ? 1 : 0;
    setOpen(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Kỹ năng"
        onKeyDown={onKeyDown}
        className="skill-tabs relative mt-6 grid grid-cols-2 rounded-full border-[1.5px] border-folder bg-tint p-1 md:hidden"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent transition-transform duration-400 ease-[cubic-bezier(.2,.8,.2,1)] ${open === 1 ? "translate-x-full" : ""}`}
        />
        {groups.map((group, index) => (
          <button
            key={group.id}
            ref={(tab) => {
              tabs.current[index] = tab;
            }}
            type="button"
            role="tab"
            id={`tab-${group.id}`}
            aria-controls={group.id}
            aria-selected={index === open}
            tabIndex={index === open ? 0 : -1}
            onClick={() => setOpen(index)}
            className={`relative min-h-11.5 cursor-pointer rounded-full font-semibold transition-colors ${index === open ? "text-white" : ""}`}
          >
            {group.tab}
          </button>
        ))}
      </div>
      <div className="skill-panels mt-5 grid md:mt-6 md:gap-7">
        {groups.map((group, index) => (
          <div
            key={group.id}
            id={group.id}
            role="tabpanel"
            aria-labelledby={`tab-${group.id}`}
            data-closed={index !== open || undefined}
            data-side={index === 0 ? "left" : "right"}
            className="skill-panel"
          >
            <h3 className="skill-line text-lg font-semibold md:text-xl">{group.title}</h3>
            <ul className="mt-3 md:mt-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rise max-md:mb-2.5">
                  <span className="skill-line flex items-center gap-3.5 before:shrink-0 max-md:min-h-13.5 max-md:rounded-2xl max-md:border-[1.5px] max-md:border-folder max-md:bg-white max-md:px-5 max-md:py-2 max-md:before:size-2 max-md:before:rotate-45 max-md:before:rounded-[3px] max-md:before:bg-accent md:items-start md:gap-2 md:py-0.5 md:text-lg md:text-muted md:before:content-['·']">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
