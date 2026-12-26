import { useEffect, useRef, useState } from "react";
import { NAV, REPO_URL } from "../data/site";
import { TOOL_GROUPS, toolsInGroup } from "../data/tools";
import { Link, usePath } from "../router";
import { setTheme, useTheme } from "../theme";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";
import { SearchOverlay } from "./SearchOverlay";

const ALIASES: Record<string, string> = { "/vocabulary": "/terminology", "/installation": "/deployment" };

function isCurrent(path: string, href: string) {
  const page = ALIASES[path] ?? path;
  return page === href || page.startsWith(`${href}/`);
}

function ToolMenu() {
  return (
    <div className="mega-menu" id="tools-menu">
      <div className="container">
        <Link href="/tools" className="mega-heading">
          <span>All tools</span>
          <Icon name="arrowRight" size={20} />
        </Link>
        <div className="mega-columns">
          {TOOL_GROUPS.filter((group) => group !== "Workspace").map((group) => (
            <div key={group}>
              <p>{group}</p>
              <ul>
                {toolsInGroup(group).map((tool) => (
                  <li key={tool.slug}><Link href={`/tools/${tool.slug}`}>{tool.name}</Link></li>
                ))}
              </ul>
              {group === "Stewardship" && (
                <>
                  <p>Main window</p>
                  <ul><li><Link href="/tools/workspace">Workspace</Link></li></ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Masthead() {
  const path = usePath();
  const theme = useTheme();
  const [menu, setMenu] = useState<"none" | "tools" | "mobile">("none");
  const [searching, setSearching] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toolsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setMenu("none"), [path]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenu("none");
        setSearching(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (menu === "none") return;
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setMenu("none");
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenu("none");
      (menu === "tools" ? toolsButton : mobileButton).current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menu]);

  // A link to the current page does not change the path, so close the menu here as well.
  const closeOnLink = (event: React.MouseEvent) => {
    if ((event.target as Element).closest("a")) setMenu("none");
  };

  return (
    <header className="masthead" ref={root} onClick={closeOnLink}>
      <div className="masthead-bar">
        <button
          ref={mobileButton}
          type="button"
          className="utility-button masthead-toggle"
          aria-label={menu === "mobile" ? "Close menu" : "Open menu"}
          aria-expanded={menu === "mobile"}
          aria-controls="mobile-menu"
          onClick={() => setMenu(menu === "mobile" ? "none" : "mobile")}
        >
          <Icon name={menu === "mobile" ? "close" : "menu"} />
        </button>
        <Link href="/" className="masthead-brand" aria-label="SSTPA Tools home">
          <BrandLogo height={20} />
        </Link>
        <span className="masthead-rule" aria-hidden="true" />
        <nav className="masthead-nav" aria-label="Main">
          {NAV.map((item) =>
            item.href === "/tools" ? (
              <button
                key={item.href}
                ref={toolsButton}
                type="button"
                className={isCurrent(path, item.href) ? "is-current" : undefined}
                aria-expanded={menu === "tools"}
                aria-controls="tools-menu"
                onClick={() => setMenu(menu === "tools" ? "none" : "tools")}
              >
                {item.label}
                <Icon name="chevronDown" size={16} />
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={isCurrent(path, item.href) ? "is-current" : undefined}
                aria-current={isCurrent(path, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="masthead-utilities">
          <button type="button" className="utility-button" aria-label="Search" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl+K)" onClick={() => setSearching(true)}>
            <Icon name="search" />
          </button>
          <Link href={REPO_URL} className="utility-button" aria-label="SSTPA-ToolsV3 on GitHub" title="SSTPA-ToolsV3 on GitHub">
            <Icon name="github" />
          </Link>
          <button
            type="button"
            className="utility-button"
            aria-label={theme === "dark" ? "Use light appearance" : "Use dark appearance"}
            title={theme === "dark" ? "Use light appearance" : "Use dark appearance"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Icon name={theme === "dark" ? "light" : "dark"} />
          </button>
        </div>
      </div>
      {menu === "tools" && <ToolMenu />}
      {menu === "mobile" && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(path, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
      {searching && <SearchOverlay onClose={() => setSearching(false)} />}
    </header>
  );
}
