import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const key = "sstpa-theme";
const system = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

let override = stored();
const systemTheme = (): Theme => (system.matches ? "dark" : "light");
const current = (): Theme => override ?? systemTheme();

function apply() {
  if (override) document.documentElement.dataset.theme = override;
  else delete document.documentElement.dataset.theme;
  listeners.forEach((listener) => listener());
}

system.addEventListener("change", apply);
window.addEventListener("storage", (event) => {
  if (event.key === key) {
    override = stored();
    apply();
  }
});
apply();

// The shell header is Gray 100 in both appearances.
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#161616");

/** Switch appearance. Choosing the system's own appearance resumes following it. */
export function setTheme(theme: Theme) {
  override = theme === systemTheme() ? null : theme;
  try {
    if (override) localStorage.setItem(key, override);
    else localStorage.removeItem(key);
  } catch {
    // Private browsing can block storage. The choice still applies to this page.
  }
  apply();
}

export function useTheme() {
  return useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, current);
}
