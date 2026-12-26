import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { METHOD_STEPS } from "../data/site";
import { TOOLS } from "../data/tools";
import { useVocabulary } from "../data/vocabulary";
import { navigate } from "../router";
import { Icon } from "./Icon";

interface Entry {
  group: string;
  title: string;
  detail: string;
  href: string;
  /** Extra searchable text that is not displayed. */
  terms?: string;
}

const PAGES: Entry[] = [
  { title: "Platform", detail: "Desktop workspace, tabs, split view, data drawer, and command palette", href: "/platform", terms: "tauri launcher light dark theme startup" },
  { title: "Tools", detail: "Catalog of the workspace and 17 add-on tools", href: "/tools" },
  { title: "Methodology", detail: "Fourteen-step SSTPA workflow", href: "/methodology", terms: "white paper" },
  { title: "Architecture", detail: "Backend, graph, model translation, and services", href: "/architecture" },
  { title: "Terminology", detail: "41 recorded definitions", href: "/terminology", terms: "vocabulary glossary audio" },
  { title: "Deployment", detail: "Installation on a disconnected network", href: "/deployment", terms: "installation install air-gapped" },
].map((page) => ({ ...page, group: "Pages" }));

const SPECS: Entry[] = [
  { title: "Graph and commit pipeline", detail: "39 node types and one transactional commit pipeline", href: "/architecture#graph", terms: "neo4j acid api commit cypher rbac owner notification" },
  { title: "SysML 2.0 and KerML 1.0 translation", detail: "G2M export, M2G import, and the SSTPA Profile", href: "/architecture#translation", terms: "g2m m2g interchange profile" },
  { title: "Services", detail: "Seven containers on two networks", href: "/architecture#services", terms: "docker compose caddy grafana prometheus tempo opentelemetry otel" },
  { title: "Reference sustainment", detail: "Five-stage offline pipeline and seven frameworks", href: "/architecture#sustainment", terms: "python nist 800-53 cnssi 1253 att&ck atlas emb3d cref csa" },
  { title: "Install the package", detail: "install.sh and install.ps1", href: "/deployment#install", terms: "sha-256 checksum linux macos windows" },
  { title: "Trust the local certificate", detail: "Export the Caddy root certificate", href: "/deployment#certificate", terms: "tls ca https" },
  { title: "Load example data", detail: "Reference catalog and FireSat loaders", href: "/deployment#data", terms: "load-firesat load-reference-data" },
  { title: "Developer quick start", detail: "In-memory backend and Vite frontend", href: "/deployment#development", terms: "go npm run dev" },
].map((spec) => ({ ...spec, group: "Specifications" }));

const STATIC_ENTRIES: Entry[] = [
  ...TOOLS.map((tool) => ({
    group: "Tools",
    title: tool.name,
    detail: tool.summary,
    href: `/tools/${tool.slug}`,
    terms: `${tool.notation} ${tool.group} ${tool.modes.map((mode) => mode.name).join(" ")}`,
  })),
  ...PAGES,
  ...METHOD_STEPS.map((step, index) => ({
    group: "Methodology",
    title: step.title,
    detail: `Step ${index + 1}. ${step.output}`,
    href: `/methodology#${step.id}`,
    terms: step.text,
  })),
  ...SPECS,
];

/** Lower scores rank first: title prefix, title, detail, then hidden text. */
function score(entry: Entry, query: string): number {
  const title = entry.title.toLowerCase();
  if (title.startsWith(query)) return 0;
  if (title.includes(query)) return 1;
  if (entry.detail.toLowerCase().includes(query)) return 2;
  if (entry.terms?.toLowerCase().includes(query)) return 3;
  return Infinity;
}

const PER_GROUP = 5;

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const vocabulary = useVocabulary();

  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal();
  }, []);

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [{ name: "Pages", entries: PAGES }];
    const all: Entry[] = [
      ...STATIC_ENTRIES,
      ...vocabulary.terms.map((term) => ({
        group: "Terminology",
        title: term.term,
        detail: term.definition,
        href: `/terminology#${term.slug}`,
      })),
    ];
    const ranked = all
      .map((entry) => ({ entry, rank: score(entry, needle) }))
      .filter(({ rank }) => rank < Infinity)
      .sort((a, b) => a.rank - b.rank);
    // Groups appear in the order of their best match.
    const byGroup = new Map<string, Entry[]>();
    for (const { entry } of ranked) {
      const list = byGroup.get(entry.group) ?? [];
      if (list.length < PER_GROUP) byGroup.set(entry.group, [...list, entry]);
    }
    return [...byGroup].map(([name, entries]) => ({ name, entries }));
  }, [query, vocabulary.terms]);

  const flat = groups.flatMap((group) => group.entries);

  function open(entry: Entry | undefined) {
    if (!entry) return;
    dialog.current?.close();
    navigate(entry.href);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      open(flat[active]);
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!flat.length) return;
    const next = (active + (event.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length;
    setActive(next);
    results.current?.querySelectorAll("[role=option]")[next]?.scrollIntoView({ block: "nearest" });
  }

  let index = -1;
  return (
    <dialog
      ref={dialog}
      className="search-overlay"
      aria-label="Search the site"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="search-panel">
        <div className="search-bar">
          <Icon name="search" />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={flat.length ? `${listId}-${active}` : undefined}
            aria-label="Search tools, terms, steps and specifications"
            placeholder="Search tools, terms, steps, and specifications"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" className="utility-button" aria-label="Close search" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        <div className="search-results" id={listId} role="listbox" aria-label="Results" ref={results}>
          {groups.map((group) => (
            <div key={group.name} role="group" aria-label={group.name} className="search-group">
              <p className="search-group-name" aria-hidden="true">{group.name}</p>
              <div>
                {group.entries.map((entry) => {
                  index += 1;
                  const position = index;
                  return (
                    <div
                      key={entry.href}
                      id={`${listId}-${position}`}
                      role="option"
                      aria-selected={position === active}
                      className="search-result"
                      onMouseMove={() => position !== active && setActive(position)}
                      onClick={() => open(entry)}
                    >
                      <span className="search-result-title">{entry.title}</span>
                      <span className="search-result-detail">{entry.detail}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {!flat.length && <p className="search-empty" role="status">No results for “{query}”.</p>}
      </div>
    </dialog>
  );
}
