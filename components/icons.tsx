type IconProps = { className?: string };

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className={className}>
      <path
        d="M4 14 14 4M6 4h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 76 76" aria-hidden="true" className={className}>
      <circle cx="38" cy="38" r="38" fill="#fff" />
      <path
        d="M30 23 55 38 30 53Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Dấu cộng khi đóng, dấu trừ khi mở. */
export function ToggleIcon({ open, className }: IconProps & { open: boolean }) {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" className={className}>
      <path
        d={open ? "M5 13h16" : "M5 13h16M13 5v16"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Cạnh cong nối tab với thân thư mục. */
export function TabEdge({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 44 42"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`-mx-px h-[calc(100%+1px)] w-9 shrink-0 fill-current sm:w-11 ${side === "left" ? "-scale-x-100" : ""}`}
    >
      <path d="M0 0c22 0 22 42 44 42H0Z" />
    </svg>
  );
}
