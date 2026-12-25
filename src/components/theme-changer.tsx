"use client";

import clsx from "clsx";
import { useTheme } from "next-themes";

const teeth = [
  "rotate-45 ease-[cubic-bezier(0.35,1,0.75,1)] dark:rotate-405",
  "rotate-90 ease-[cubic-bezier(0.3,1,0.8,1)] dark:rotate-450",
  "rotate-135 ease-[cubic-bezier(0.25,1,0.9,1)] dark:rotate-495",
  "rotate-0 dark:rotate-360",
];

export const ThemeChanger = () => {
  const { setTheme, resolvedTheme } = useTheme();

  const handleThemeToggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      className="relative ml-4 flex size-6 cursor-pointer items-center justify-center max-xs:ml-2"
      aria-label="Toggle theme"
      onClick={handleThemeToggle}
    >
      <div className="absolute inset-0 rounded-full bg-steel" />
      {teeth.map((className) => (
        <div
          className={clsx(
            "absolute -left-[10%] h-1/4 w-[120%] rounded-[0.125rem] bg-steel transition-[rotate] duration-1000",
            className,
          )}
          key={className}
        />
      ))}
      <div className="absolute size-1/2 rounded-full bg-[hsl(45_100%_70%)]" />
      <div className="absolute size-1/4 rounded-full bg-[hsl(45_100%_40%)] transition-[translate,width,height] dark:size-1/2 dark:-translate-x-[35%] dark:bg-primary" />
    </button>
  );
};
