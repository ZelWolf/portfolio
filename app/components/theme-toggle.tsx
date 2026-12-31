"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

function subscribe(callback: () => void) {
  window.addEventListener("portfolio-theme", callback);
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const update = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {}
    const next =
      saved === "light" || saved === "dark"
        ? saved
        : preference.matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#191b1b" : "#f5f2eb");
    window.dispatchEvent(new Event("portfolio-theme"));
  };
  preference.addEventListener("change", update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", update);
    preference.removeEventListener("change", update);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme || "dark",
    () => "dark",
  );
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#191b1b" : "#f5f2eb");
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={toggle}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
