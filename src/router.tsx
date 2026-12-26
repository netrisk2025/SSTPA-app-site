import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export function usePath(): string {
  return useSyncExternalStore(subscribe, () => normalize(window.location.pathname));
}

export function navigate(to: string) {
  const target = new URL(to, window.location.origin);
  const samePage = normalize(target.pathname) === normalize(window.location.pathname);
  window.history.pushState(null, "", target);
  notify();
  if (target.hash) {
    // The destination page renders first; its section then exists to scroll to.
    requestAnimationFrame(() => document.getElementById(target.hash.slice(1))?.scrollIntoView());
  } else {
    window.scrollTo(0, 0);
    if (!samePage) requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true }));
  }
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Client-side navigation for site pages. Files, other origins and modified clicks keep browser behavior. */
export function Link({ href, onClick, ...rest }: LinkProps) {
  const internal = href.startsWith("/") && !href.startsWith("/files/");
  function handle(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || !internal || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      onClick={handle}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(href.startsWith("/files/") ? { download: true } : {})}
      {...rest}
    />
  );
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

export function useHash(): string {
  return useSyncExternalStore(
    (listener) => {
      window.addEventListener("hashchange", listener);
      const unsubscribe = subscribe(listener);
      return () => {
        window.removeEventListener("hashchange", listener);
        unsubscribe();
      };
    },
    () => decodeURIComponent(window.location.hash.slice(1)),
  );
}
