import type { ComponentProps, ReactNode } from "react";

/** Nút viên thuốc có hình, dùng cho Menu và Đóng để hai nút trùng khít chỗ nhau. */
export function MenuPill({
  icon,
  children,
  ...props
}: ComponentProps<"button"> & { icon: string; children: ReactNode }) {
  return (
    <button
      type="button"
      {...props}
      className="flex h-11 w-25.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-folder-dark bg-white text-[0.9375rem] font-semibold"
    >
      <svg
        viewBox="0 0 18 12"
        aria-hidden="true"
        className="h-3 w-4.5 fill-none stroke-current stroke-2"
        strokeLinecap="round"
      >
        <path d={icon} />
      </svg>
      {children}
    </button>
  );
}
