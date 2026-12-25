"use client";

import clsx from "clsx";

import { useScrolled } from "@/hooks";
import { Wrapper } from "@/types";

export const NavShell = ({ children }: Wrapper) => {
  const scrolled = useScrolled(50);

  return (
    <nav
      className={clsx(
        "fixed top-0 z-100 flex w-full items-center justify-center bg-black/93 text-mist shadow-[0_0.25rem_1.25rem] shadow-foreground/1 backdrop-blur-xs backdrop-saturate-150 transition-[background-color,box-shadow,padding] dark:bg-ink/5",
        scrolled ? "py-4" : "py-8",
      )}
    >
      {children}
    </nav>
  );
};
