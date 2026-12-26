import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "../router";
import { Icon, type IconName } from "./Icon";

/** Carbon expressive button: label at the left edge, icon at the right edge. */
export function Cta({ href, children, icon = "arrowRight", kind = "primary" }: {
  href: string;
  children: ReactNode;
  icon?: IconName;
  kind?: "primary" | "tertiary";
}) {
  return (
    <Link href={href} className={`cta cta-${kind}`}>
      <span>{children}</span>
      <Icon name={icon} size={20} />
    </Link>
  );
}

export function ArrowLink({ href, children, icon = "arrowRight" }: { href: string; children: ReactNode; icon?: IconName }) {
  return (
    <Link href={href} className="arrow-link">
      <span>{children}</span>
      <Icon name={icon} size={16} />
    </Link>
  );
}

export function PageHeader({ tag, title, children, actions }: {
  tag?: string;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="container grid">
        <div className="page-header-main">
          {tag && <p className="tag">{tag}</p>}
          <h1>{title}</h1>
        </div>
        <div className="page-header-side">
          <div className="lead">{children}</div>
          {actions && <div className="cta-row">{actions}</div>}
        </div>
      </div>
    </header>
  );
}

/** Section with a sticky heading column on wide screens. */
export function Section({ id, title, intro, children, tone = "base", layout = "split" }: {
  id?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  tone?: "base" | "layer";
  layout?: "split" | "stacked";
}) {
  return (
    <section id={id} className={`band band-${tone}`}>
      <div className={`container ${layout === "split" ? "grid section-split" : "section-stacked"}`}>
        <div className="section-head">
          <h2>{title}</h2>
          {intro && <div className="section-intro">{intro}</div>}
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

/** Carbon line tabs. Arrow keys, Home and End move the selection. */
export function Tabs<T extends string>({ items, value, onChange, label, panelId }: {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  panelId: string;
}) {
  const list = useRef<HTMLDivElement>(null);
  function onKeyDown(event: KeyboardEvent) {
    const index = items.findIndex((item) => item.value === value);
    const next = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChange(items[next].value);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }
  return (
    <div className="tabs" role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
      {items.map((item) => (
        <button
          key={item.value}
          id={`${panelId}-tab-${item.value.replace(/[^a-z0-9]+/gi, "-")}`}
          type="button"
          role="tab"
          aria-selected={item.value === value}
          aria-controls={panelId}
          tabIndex={item.value === value ? 0 : -1}
          onClick={() => onChange(item.value)}
        >
          {item.label}
          {item.count !== undefined && <span className="tab-count">{item.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function tabId(panelId: string, value: string) {
  return `${panelId}-tab-${value.replace(/[^a-z0-9]+/gi, "-")}`;
}

export function SearchField({ label, value, onChange, placeholder }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const id = useId();
  return (
    <div className="search-field">
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <Icon name="search" size={16} />
      <input id={id} type="search" value={value} placeholder={placeholder} autoComplete="off" onChange={(event) => onChange(event.target.value)} />
      {value && (
        <button type="button" className="icon-button" aria-label="Clear search" onClick={() => onChange("")}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  }
  return (
    <button type="button" className="copy-button" onClick={copy} aria-label={state === "idle" ? label : undefined}>
      <Icon name={state === "copied" ? "check" : "copy"} size={16} />
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}</span>
    </button>
  );
}

export function DataTable({ caption, head, rows, mono = [] }: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  /** Indexes of the columns set in the monospaced face. */
  mono?: number[];
}) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table className="data-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) =>
                column === 0 ? (
                  <th key={column} scope="row" className={mono.includes(column) ? "mono" : undefined}>{cell}</th>
                ) : (
                  <td key={column} className={mono.includes(column) ? "mono" : undefined}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
