"use client";

import { MenuPill } from "./menu-pill";
import { useMenu } from "./menu-provider";

export function MenuButton() {
  const { expanded, open } = useMenu();

  return (
    <MenuPill
      icon="M1 2.5h16M1 9.5h16"
      data-menu-button
      aria-haspopup="dialog"
      aria-expanded={expanded}
      onClick={open}
    >
      Menu
    </MenuPill>
  );
}
