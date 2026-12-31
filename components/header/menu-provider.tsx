"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { aboutUrl, homeUrl } from "./links";
import { MobileMenu } from "./mobile-menu";

/**
 * closed: hộp thoại đã gỡ. open: đang mở. closing: rèm đang cuốn lên, xong mới gỡ hộp thoại.
 * leaving: vừa chọn một mục, các mục khác đang lui. covered: rèm che kín, chờ trang vẽ xong.
 */
export type Phase = "closed" | "open" | "closing" | "leaving" | "covered";

export type MenuState = {
  phase: Phase;
  /** Mục vừa chọn. */
  target: string | null;
  /** Đổi ý khi menu còn đang chuyển động: bỏ các khoảng chờ để không bị khựng. */
  turned: boolean;
};

const closed: MenuState = { phase: "closed", target: null, turned: false };

const MenuContext = createContext({ active: false, expanded: false, open: () => {} });

export const useMenu = () => useContext(MenuContext);

/**
 * Menu nằm trong khung chung của mọi trang, nên khi đổi trang nó không bị gỡ và rèm vẫn che được.
 * State: menu đang ở bước nào. Header của từng trang chỉ đọc state này và gọi `open`.
 */
export function MenuProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(closed);
  const { phase, target } = state;
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const shownPath = useRef(pathname);

  function open() {
    const menu = dialog.current;
    if (!menu) return;
    const turned = menu.open;
    if (!turned) {
      menu.showModal();
      menu.querySelector("button")?.focus({ preventScroll: true });
      // Chốt vị trí xuất phát của rèm, rồi React mới đổi sang bước "open".
      void menu.offsetHeight;
      router.prefetch(pathname === aboutUrl ? homeUrl : aboutUrl);
    }
    setState({ phase: "open", target: null, turned });
  }

  function close() {
    setState((old) => ({ ...old, phase: "closing", turned: isMoving(dialog.current) }));
  }

  function toggle() {
    if (phase === "closing") return open();
    // Trang kia tải lâu mà bấm Đóng: đi tới chính trang đang xem để bỏ lượt đổi trang còn dở.
    if (phase === "covered") router.replace(window.location.href, { scroll: false });
    close();
  }

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    // Mở tab mới thì để trình duyệt tự làm.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (phase === "leaving" || phase === "covered") return;
    setState({ phase: "leaving", target: event.currentTarget.href, turned: false });
  }

  // Rèm cuốn xong mới gỡ hộp thoại. Đổi ý giữa chừng thì bước này tự huỷ.
  useEffect(() => {
    const menu = dialog.current;
    if (phase !== "closing" || !menu) return;
    let live = true;
    settled(menu).then(() => {
      if (!live) return;
      menu.close();
      setState(closed);
      document.querySelector<HTMLElement>("[data-menu-button]")?.focus({ preventScroll: true });
    });
    return () => {
      live = false;
    };
  }, [phase]);

  // Các mục lui xong thì đổi trang ở phía sau rèm.
  useEffect(() => {
    const menu = dialog.current;
    if (phase !== "leaving" || !menu || !target) return;
    let live = true;
    settled(menu).then(() => {
      if (!live) return;
      const samePage = new URL(target).pathname === window.location.pathname;
      // Cùng trang thì ghi lịch sử ngay, trước khi cuộn, để Back còn nhớ chỗ đang xem.
      if (samePage && target !== window.location.href) window.history.pushState(null, "", target);
      else if (!samePage) router.push(target, { scroll: false });
      setState((old) => ({ ...old, phase: "covered" }));
    });
    return () => {
      live = false;
    };
  }, [phase, target, router]);

  // Trang cần tới đã nằm sau rèm: cuộn đúng chỗ, chờ ảnh và nét vẽ đầu tiên, rồi mới kéo rèm.
  useEffect(() => {
    if (phase !== "covered" || !target) return;
    const url = new URL(target);
    if (url.pathname !== pathname) return;
    let live = true;
    const section = url.hash && document.getElementById(url.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    painted().then(() => {
      if (live) setState((old) => ({ ...old, phase: "closing", turned: true }));
    });
    return () => {
      live = false;
    };
  }, [phase, target, pathname]);

  // Bấm Back hoặc Forward khi menu đang mở: trang phía sau đã đổi nên cất menu.
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    setState((old) => (old.phase === "open" ? { ...old, phase: "closing", turned: false } : old));
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    function onPopState(event: PopStateEvent) {
      // Bấm link # cũng báo popstate, nhưng mục lịch sử đó chưa có dữ liệu của Next. Không ghi vào thì
      // sau này Back về đó Next bỏ qua: địa chỉ đổi mà trang đứng yên.
      if (!event.state) {
        window.history.replaceState(null, "", window.location.href);
        return;
      }
      // Trang có cuộn mượt cho link #. Khi Back, trình duyệt cũng cuộn mượt về chỗ cũ, nhìn như trang bị
      // trôi, nên tắt cuộn mượt trong lúc đó.
      root.style.scrollBehavior = "auto";
      clearTimeout(timer);
      timer = window.setTimeout(() => root.style.removeProperty("scroll-behavior"), 500);
    }
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      clearTimeout(timer);
    };
  }, []);

  // Xoay ngang thành màn hình rộng thì đã có menu máy tính.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 48rem)");
    function closeWhenWide() {
      if (!wide.matches || !dialog.current?.open) return;
      dialog.current.close();
      setState(closed);
    }
    wide.addEventListener("change", closeWhenWide);
    return () => wide.removeEventListener("change", closeWhenWide);
  }, []);

  return (
    <MenuContext value={{ active: phase !== "closed", expanded: phase === "open", open }}>
      {children}
      <MobileMenu
        ref={dialog}
        about={pathname === aboutUrl}
        state={state}
        onToggle={toggle}
        onFollow={follow}
        onEscape={close}
        onForcedClose={() => setState(closed)}
      />
    </MenuContext>
  );
}

function isMoving(menu: HTMLElement | null) {
  return Boolean(menu?.getAnimations({ subtree: true }).length);
}

/** Chờ mọi chuyển động trong menu dừng hẳn. Quá 1,5 giây thì đi tiếp, để rèm không bao giờ kẹt. */
function settled(menu: HTMLElement) {
  const moving = menu.getAnimations({ subtree: true });
  return Promise.race([Promise.allSettled(moving.map((item) => item.finished)), wait(1500)]);
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/** Chờ ảnh đang nằm trong màn hình giải mã xong (tối đa 1,5 giây), rồi thêm hai khung hình. */
async function painted() {
  const images = [...document.images].filter((image) => {
    const box = image.getBoundingClientRect();
    return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
  });
  await Promise.race([
    Promise.allSettled(images.map((image) => image.decode())),
    wait(1500),
  ]);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}
