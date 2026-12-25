"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export const ThemeChanger = () => {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { setTheme, resolvedTheme } = useTheme();

  const handleThemeToggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) return null;
  return (
    <button className="theme-changer" onClick={handleThemeToggle}>
      <div className="gear"></div>
      <div className="gear tooth"></div>
      <div className="gear tooth"></div>
      <div className="gear tooth"></div>
      <div className="gear tooth"></div>
      <div className="circle"></div>
      <div className="circle inner"></div>
    </button>
  );
};
