import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const KEY = "sstpa-theme";
const listeners = new Set<() => void>();

function stored(): Theme {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

let current: Theme = stored();

function apply() {
  document.documentElement.dataset.theme = current;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", current === "dark" ? "#161616" : "#ffffff");
}
apply();

export function setTheme(next: Theme) {
  current = next;
  apply();
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked. The choice then lasts for the current visit.
  }
  listeners.forEach((listener) => listener());
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
  );
}
