"use client";

import { config } from "@fortawesome/fontawesome-svg-core";
import { ThemeProvider } from "next-themes";

import { Wrapper } from "@/types";

config.autoAddCss = false;

export const Providers = ({ children }: Wrapper) => {
  return <ThemeProvider defaultTheme="dark">{children}</ThemeProvider>;
};
