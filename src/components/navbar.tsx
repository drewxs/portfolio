"use client";

import clsx from "clsx";

import logo from "@/../public/logo.png";
import { useScrollPosition } from "@/hooks";

import { Container } from "./container";
import { Img } from "./image";
import { Socials } from "./socials";
import { ThemeChanger } from "./theme-changer";

export const Navbar = () => {
  const scrollPosition = useScrollPosition();

  return (
    <nav
      className={clsx(
        "text-mist shadow-foreground/1 dark:bg-ink/5 fixed top-0 z-100 flex w-full items-center justify-center bg-black/93 shadow-[0_0.25rem_1.25rem] backdrop-blur-xs backdrop-saturate-150 transition-[background-color,box-shadow,padding]",
        scrollPosition > 50 ? "py-4" : "py-8",
      )}
    >
      <Container className="flex justify-between">
        <div className="flex items-center gap-4">
          <Img src={logo} alt="Logo" height={36} />
          <h4 className="text-2xl/normal font-medium max-xs:hidden">Andrew X. Shah</h4>
          <h4 className="text-2xl/normal font-medium xs:hidden">Andrew S.</h4>
        </div>
        <div className="flex items-center">
          <Socials iconClassName="text-steel" />
          <ThemeChanger />
        </div>
      </Container>
    </nav>
  );
};
