"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { CodeWindow, RunningComputer, SpecSheet } from "./cybernet-art";

const cards = [
  {
    title: "Mình làm",
    text: "Đặc tả, thiết kế, tiêu chí nghiệm thu, chạy thử các luồng chính.",
    art: <SpecSheet className="inset-x-6 top-5 -bottom-8 -rotate-2 px-4 py-3.5" />,
  },
  {
    title: "AI làm",
    text: "Viết code và test theo đặc tả.",
    art: <CodeWindow className="top-5 -right-3 bottom-5 left-4 rotate-1" />,
  },
  {
    title: "Hiện trạng",
    text: "Chạy được trên máy với dữ liệu mẫu.",
    art: <RunningComputer />,
  },
];
const last = cards.length - 1;

type Drag = {
  startX: number;
  startY: number;
  startPosition: number;
  width: number;
  moving: boolean;
  lastX: number;
  lastTime: number;
  speed: number;
};

/**
 * Điện thoại: chồng thẻ vuốt ngang. Từ 768px: ba cột chữ, không vuốt.
 *
 * State duy nhất là `active`, thẻ đang ở trên cùng. Vị trí lúc đang kéo đổi mỗi khung hình nên
 * nằm trong ref và ghi thẳng vào style, để React không phải vẽ lại theo từng khung.
 */
export function ProjectDeck() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  // 0 là thẻ đầu, 1.5 là đang lật nửa chừng từ thẻ hai sang thẻ ba.
  const position = useRef(0);
  const frame = useRef(0);
  const drag = useRef<Drag | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function draw() {
    items.current.forEach((item, index) => {
      if (!item) return;
      const offset = index - position.current;
      item.style.transform =
        offset < 0
          ? `translate3d(${offset * 118}%, ${-offset * 10}px, 0) rotate(${offset * 9}deg)`
          : `translate3d(0, ${offset * 17}px, 0) scale(${1 - offset * 0.055})`;
      item.style.visibility = offset <= -1 ? "hidden" : "visible";
    });
  }

  /** Lò xo kéo chồng thẻ về đúng thẻ `index`, nối tiếp tốc độ của ngón tay. */
  function goTo(index: number, speed = 0) {
    const target = Math.max(0, Math.min(last, index));
    setActive(target);
    cancelAnimationFrame(frame.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position.current = target;
      draw();
      return;
    }
    let previous: number | undefined;
    const step = (time: number) => {
      const seconds = Math.min(0.032, (time - (previous ?? time - 16)) / 1000);
      previous = time;
      speed += (-190 * (position.current - target) - 25 * speed) * seconds;
      position.current += speed * seconds;
      const settled = Math.abs(position.current - target) < 0.001 && Math.abs(speed) < 0.01;
      if (settled) position.current = target;
      draw();
      if (!settled) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    if (window.matchMedia("(min-width: 48rem)").matches) return;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      startPosition: position.current,
      width: event.currentTarget.clientWidth,
      moving: false,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const current = drag.current;
    if (!current) return;

    if (!current.moving) {
      const x = Math.abs(event.clientX - current.startX);
      // Ngón tay đi dọc nhiều hơn thì để trang cuộn.
      if (x < 7 || x < Math.abs(event.clientY - current.startY)) return;
      cancelAnimationFrame(frame.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      current.moving = true;
      current.startX = event.clientX;
      current.startPosition = position.current;
      return;
    }

    const elapsed = event.timeStamp - current.lastTime;
    if (elapsed > 0) {
      current.speed = 0.6 * ((event.clientX - current.lastX) / elapsed) + 0.4 * current.speed;
    }
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;

    let next = current.startPosition - (event.clientX - current.startX) / current.width;
    // Quá thẻ đầu hoặc thẻ cuối thì nặng tay dần.
    if (next < 0) next *= 0.28;
    if (next > last) next = last + (next - last) * 0.28;
    position.current = next;
    draw();
  }

  function onPointerEnd(event: PointerEvent<HTMLUListElement>) {
    const current = drag.current;
    drag.current = null;
    if (!current?.moving) return;

    const speed = event.timeStamp - current.lastTime > 90 ? 0 : current.speed;
    const from = Math.round(current.startPosition);
    let target = Math.round(position.current);
    if (speed < -0.35) target = Math.floor(position.current) + 1;
    if (speed > 0.35) target = Math.ceil(position.current) - 1;
    goTo(Math.max(from - 1, Math.min(from + 1, target)), (-speed * 1000) / current.width);
  }

  return (
    <div role="group" aria-label="Ai làm gì trong CyberNet">
      <ul
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="deck mt-6 grid md:mt-7 md:grid-cols-3 md:gap-8"
      >
        {cards.map((card, index) => (
          <li
            key={card.title}
            ref={(item) => {
              items.current[index] = item;
            }}
            style={{
              zIndex: cards.length - index,
              transform: `translate3d(0, ${index * 17}px, 0) scale(${1 - index * 0.055})`,
            }}
            className="deck-card flex flex-col gap-4 max-md:rounded-3xl max-md:border-[1.5px] max-md:border-folder max-md:bg-white max-md:p-4.5 max-md:shadow-[0_10px_26px_rgb(28_22_51/0.1)]"
          >
            <div
              aria-hidden="true"
              className="silk relative h-58 shrink-0 grow overflow-hidden rounded-2xl md:hidden"
            >
              {card.art}
            </div>
            <div>
              <h4 className="text-xl font-bold tracking-tight text-accent md:text-lg md:font-semibold">
                {card.title}
              </h4>
              <p className="mt-0.5 text-lg leading-relaxed text-pretty text-muted max-md:text-[1.0625rem] md:text-base md:leading-relaxed">
                {card.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="deck-controls mt-9 mb-5 flex items-center justify-between md:hidden">
        <DeckButton label="Thẻ trước" disabled={active === 0} onClick={() => goTo(active - 1)}>
          <path d="M12.5 4.5 7 10l5.5 5.5" />
        </DeckButton>
        <p className="flex gap-2">
          <span className="sr-only" aria-live="polite">
            Thẻ {active + 1} trên {cards.length}: {cards[active].title}
          </span>
          {cards.map((card, index) => (
            <span
              key={card.title}
              aria-hidden="true"
              className={`h-1.5 w-6.5 rounded-full transition-colors duration-300 ${index === active ? "bg-accent" : "bg-folder"}`}
            />
          ))}
        </p>
        <DeckButton label="Thẻ sau" disabled={active === last} onClick={() => goTo(active + 1)}>
          <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
        </DeckButton>
      </div>
    </div>
  );
}

function DeckButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-folder-dark disabled:cursor-default disabled:opacity-35"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="size-5 fill-none stroke-current"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}
