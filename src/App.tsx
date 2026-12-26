import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import source from "./content.json";
import Screenshot from "./components/Screenshot";
import Vocabulary from "./components/Vocabulary";
import Tutorials from "./components/Tutorials";
import { setTheme, useTheme, type Theme } from "./theme";
import {
  excerpts,
  galleryOrder,
  groups,
  installSteps,
  platform,
  services,
  toolFacts,
  workspaceShots,
} from "./v3Showcase";

type Tool = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  overview: string;
  capabilities: string[];
  exampleSteps: string[];
  guidePath: string;
  posterPath: string;
};
type Clip = {
  src: string;
  poster?: string;
  captions?: string;
  duration?: string;
  note?: string;
};
type Script = { slug: string; title: string; script: string };
type AudioEntry = { src: string; duration?: string };

const order = Object.keys(toolFacts);
const tools = (source.tools as Tool[])
  .slice()
  .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
const toolBySlug = (slug: string) => tools.find((tool) => tool.slug === slug);
const paper = "/files/SSTPA-Methodology-White-Paper-v17.docx";
const repository = "https://github.com/netrisk2025/SSTPA-ToolsV3";

function useJson<T>(path: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    const abort = new AbortController();
    fetch(path, { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw new Error("Unavailable");
        return r.json();
      })
      .then(setValue)
      .catch(() => {});
    return () => abort.abort();
  }, [path]);
  return value;
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label="SSTPA Tools home">
      <img src="/sstpa-app-icon-1024.png" alt="" width={28} height={28} />
      <span>SSTPA Tools</span>
    </a>
  );
}

function ThemeToggle() {
  const next: Theme = useTheme() === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => setTheme(next)}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menu.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const current = (active: boolean) => (active ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav id="primary-nav" className={open ? "is-open" : ""} aria-label="Primary">
          <a href="/tools" aria-current={current(path.startsWith("/tools"))}>
            Tools
          </a>
          <a href="/methodology" aria-current={current(path === "/methodology")}>
            Method
          </a>
          <a href="/vocabulary" aria-current={current(path === "/vocabulary")}>
            Vocabulary
          </a>
          <a href="/tutorials" aria-current={current(path === "/tutorials")}>
            Tutorials
          </a>
          <a href="/docs/">Documentation</a>
          <a href="/installation" aria-current={current(path === "/installation")}>
            Install
          </a>
        </nav>
        <ThemeToggle />
        <button
          ref={menu}
          type="button"
          className="menu-button"
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <nav className="footer-links" aria-label="Footer">
          <a href={repository}>GitHub</a>
          <a href={paper} download>
            White paper, version 17
          </a>
          <a href="/docs/">Documentation</a>
          <a href="/installation">Installation</a>
          <a href="/vocabulary">Vocabulary</a>
          <a href="/tutorials">Tutorials</a>
        </nav>
        <p>© {new Date().getFullYear()} Nicholas Triska. All rights reserved.</p>
        <p>
          Narration made with <a href="https://whiteknight.sh/">White Knight</a>.
        </p>
      </div>
    </footer>
  );
}

function AudioGuide({ slug }: { slug: string }) {
  const scripts = useJson<{ pages: Script[] }>("/audio/scripts.json", { pages: [] });
  const tracks = useJson<Record<string, AudioEntry>>("/audio/manifest.json", {});
  const script = scripts.pages.find((page) => page.slug === slug);
  const track = tracks[slug];
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  async function toggle() {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      return;
    }
    try {
      await audio.current.play();
      setError(false);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="audio-guide">
      <div className="audio-bar">
        <button
          type="button"
          className="audio-play"
          onClick={toggle}
          disabled={!track}
          aria-label={`${playing ? "Pause" : "Play"} ${script?.title || "page"} narration`}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 1.8v12.4L14 8z" />}
          </svg>
        </button>
        <span className="audio-label">Listen to this page</span>
        <input
          type="range"
          aria-label="Seek narration"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          disabled={!ready}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (audio.current && Number.isFinite(audio.current.duration)) {
              audio.current.currentTime = (audio.current.duration * value) / 100;
              setProgress(value);
            }
          }}
        />
        <span className="audio-duration">{track?.duration}</span>
      </div>
      {track && (
        <audio
          ref={audio}
          src={track.src}
          preload="none"
          onLoadedMetadata={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setError(true)}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            setProgress(duration ? (currentTime / duration) * 100 : 0);
          }}
        />
      )}
      {error && (
        <p role="status" className="audio-error">
          The audio could not play. <a href={track?.src}>Open the audio file</a> or read the
          transcript.
        </p>
      )}
      {script && (
        <details className="transcript">
          <summary>Transcript</summary>
          <p>{script.script}</p>
        </details>
      )}
    </div>
  );
}

function Demo({ tool }: { tool: Tool }) {
  const demos = useJson<Record<string, Clip>>("/media/demos.json", {});
  const clip = demos[tool.slug];
  const [failed, setFailed] = useState(false);
  return (
    <figure className="demo">
      {clip && !failed ? (
        <video
          key={clip.src}
          controls
          playsInline
          muted
          preload="metadata"
          poster={clip.poster}
          aria-label={`${tool.name} walkthrough, FireSat example, no sound`}
        >
          <source src={clip.src} type="video/mp4" onError={() => setFailed(true)} />
          {clip.captions && (
            <track kind="captions" src={clip.captions} srcLang="en" label="Walkthrough steps" />
          )}
        </video>
      ) : (
        <img src={tool.posterPath} alt={`${tool.name} in an earlier release`} loading="lazy" />
      )}
      <figcaption>
        {failed && <p>The video could not load. The written steps cover the same ground.</p>}
        <p>
          Recorded in an earlier release, so the interface differs from V3.
          {clip?.duration && ` ${clip.duration}, no sound.`}
        </p>
        {clip?.note && <p>{clip.note}</p>}
      </figcaption>
    </figure>
  );
}

function WorkspaceHero() {
  const theme = useTheme();
  const [choice, setChoice] = useState<Theme | null>(null);
  useEffect(() => {
    setChoice(null);
  }, [theme]);
  const shown = choice ?? theme;
  const captions = {
    light: "The outline and the SysML 2.0 text show the same system.",
    dark: "The Data Drawer holds every property of the selected record.",
  };
  return (
    <div className="hero-shot">
      <Screenshot shot={workspaceShots[shown]} caption={captions[shown]} eager />
      <div className="hero-shot-foot">
        <p aria-live="polite">{captions[shown]}</p>
        <div className="segmented" role="group" aria-label="Workspace appearance">
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={shown === mode}
              onClick={() => setChoice(mode)}
            >
              {mode === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const slug = galleryOrder[selected];
  const facts = toolFacts[slug];
  const name = toolBySlug(slug)?.name ?? slug;

  function onKeyDown(event: ReactKeyboardEvent) {
    const last = galleryOrder.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="gallery">
      <div className="gallery-tabs" role="tablist" aria-label="V3 tools" onKeyDown={onKeyDown}>
        {galleryOrder.map((item, index) => (
          <button
            key={item}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${item}`}
            aria-selected={index === selected}
            aria-controls="gallery-panel"
            tabIndex={index === selected ? 0 : -1}
            onClick={(event) => {
              setSelected(index);
              event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
            }}
          >
            {toolBySlug(item)?.name.replace(/ Tool$/, "")}
          </button>
        ))}
      </div>
      <div id="gallery-panel" role="tabpanel" aria-labelledby={`tab-${slug}`}>
        {facts.shot && <Screenshot shot={facts.shot} caption={facts.caption} />}
        <div className="gallery-text">
          <h3>{name}</h3>
          <p>{facts.caption}</p>
          <p className="gallery-meta">
            <span>{facts.notation}</span>
            <a className="more" href={`/tools/${slug}`}>
              {name} details
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function PaperPanel() {
  return (
    <section className="band band-alt">
      <div className="shell paper">
        <div>
          <h2>Read the white paper.</h2>
          <p>Definitions, analytical basis, and all fourteen steps of the SSTPA method.</p>
        </div>
        <div className="paper-action">
          <a className="button" href={paper} download>
            Download the white paper
          </a>
          <p className="mono">VERSION 17, Word, 1.2 MB</p>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="hero shell">
        <h1>System security, in one model.</h1>
        <p className="lede">
          SSTPA Tools V3 is a desktop workbench for system security engineering. Architecture, attack
          trees, requirements, and assurance arguments share one graph.
        </p>
        <div className="actions">
          <a className="button" href="/tools">
            Explore SSTPA Tools
          </a>
          <a className="more" href="/methodology">
            Discover the method
          </a>
          <a className="more" href="/vocabulary">
            Speak the vocabulary
          </a>
          <a className="more" href="/tutorials">
            Experience a Tutorial
          </a>
        </div>
        <WorkspaceHero />
        <AudioGuide slug="home" />
      </section>

      <section className="band band-alt">
        <div className="shell">
          <div className="section-head">
            <h2>Seventeen tools. One graph.</h2>
            <p>
              Every tool works on the same Neo4j database. Here are nine of them, open on FireSat, the
              wildfire detection satellite that ships as the example project.
            </p>
          </div>
          <Gallery />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <div className="section-head">
            <h2>The diagram is also text.</h2>
            <p>
              Tools draw the model in SysML and KerML notation. The same model exports as text, and
              edited text commits back to the graph. Both excerpts are shortened from FireSat.
            </p>
          </div>
          <div className="excerpts">
            {excerpts.map((excerpt) => (
              <figure key={excerpt.language}>
                <figcaption>
                  <strong>{excerpt.language}</strong>
                  <span>{excerpt.caption}</span>
                </figcaption>
                <pre tabIndex={0} aria-label={`${excerpt.language} excerpt`}>
                  <code>{excerpt.code}</code>
                </pre>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-rule">
        <div className="shell split">
          <div>
            <h2>Runs on your network.</h2>
            <p>
              The full package carries its own container images, so it installs on an air-gapped
              host.
            </p>
            <a className="more" href="/installation">
              Installation steps
            </a>
          </div>
          <dl className="specs">
            {platform.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band band-rule">
        <div className="shell pair">
          <div>
            <h2>Step through an attack tree.</h2>
            <p>
              Eight narrated lessons follow one FireSat Loss from its scope to the committed tree.
              Fourteen minutes in total, with captions and transcripts.
            </p>
            <a className="more" href="/tutorials">
              Start the first lesson
            </a>
          </div>
          <div>
            <h2>Forty-one terms, defined.</h2>
            <p>
              The SSTPA vocabulary in dependency order. Each entry has a recording of a minute or
              less, a transcript, and primary sources.
            </p>
            <a className="more" href="/vocabulary">
              Open the vocabulary
            </a>
          </div>
        </div>
      </section>
      <PaperPanel />
    </>
  );
}

function PageIntro({ title, lede, slug }: { title: string; lede: string; slug: string }) {
  return (
    <section className="page-intro shell">
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      <AudioGuide slug={slug} />
    </section>
  );
}

function ToolsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const search = query.trim().toLowerCase();
  const shown = tools.filter((tool) => {
    const facts = toolFacts[tool.slug];
    return (
      (group === "All" || facts.group === group) &&
      `${tool.name} ${facts.summary} ${facts.notation} ${tool.overview}`
        .toLowerCase()
        .includes(search)
    );
  });
  return (
    <>
      <PageIntro
        title="Tools"
        lede="One workspace and seventeen add-on tools, grouped as they are in the V3 sidebar."
        slug="tools"
      />
      <section className="shell directory">
        <div className="directory-controls">
          <div className="filters" role="group" aria-label="Filter tools">
            {["All", ...groups].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === group}
                onClick={() => setGroup(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <label className="search">
            <span className="sr-only">Search tools</span>
            <input
              type="search"
              placeholder="Search tools"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <p className="sr-only" aria-live="polite">
          {shown.length} {shown.length === 1 ? "tool" : "tools"} shown
        </p>
        {groups.map((name) => {
          const members = shown.filter((tool) => toolFacts[tool.slug].group === name);
          if (!members.length) return null;
          return (
            <section className="tool-group" key={name} aria-label={name}>
              <h2>{name}</h2>
              <ul>
                {members.map((tool) => (
                  <li key={tool.slug}>
                    <a href={`/tools/${tool.slug}`}>
                      <strong>{tool.name}</strong>
                      <span>{toolFacts[tool.slug].summary}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {!shown.length && (
          <div className="empty">
            <h2>No tools match.</h2>
            <button
              type="button"
              className="button"
              onClick={() => {
                setQuery("");
                setGroup("All");
              }}
            >
              Show all tools
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function ToolPage({ tool }: { tool: Tool }) {
  const facts = toolFacts[tool.slug];
  const next = tools[(tools.indexOf(tool) + 1) % tools.length];
  return (
    <>
      <nav className="breadcrumb shell" aria-label="Breadcrumb">
        <a href="/tools">Tools</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{tool.name}</span>
      </nav>
      <PageIntro title={tool.name} lede={facts.summary} slug={tool.slug} />
      {facts.shot && (
        <section className="shell tool-shot">
          {tool.slug === "workspace" ? (
            <WorkspaceHero />
          ) : (
            <>
              <Screenshot shot={facts.shot} caption={facts.caption} eager />
              <p className="shot-caption">{facts.caption}</p>
            </>
          )}
        </section>
      )}
      <section className="shell split tool-detail">
        <div>
          <h2>What it does</h2>
          <p>{tool.overview}</p>
          <ul className="capabilities">
            {tool.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="more" href={tool.guidePath}>
            {tool.guidePath === "/docs/" ? "Documentation" : "User guide"}
          </a>
        </div>
        <dl className="specs">
          <div>
            <dt>Notation</dt>
            <dd>{facts.notation}</dd>
          </div>
          <div>
            <dt>Model text</dt>
            <dd>{facts.modelText}</dd>
          </div>
          <div>
            <dt>Exports</dt>
            <dd>{facts.exports}</dd>
          </div>
        </dl>
      </section>
      <section className="band band-alt">
        <div className="shell">
          <div className="section-head">
            <h2>FireSat walkthrough</h2>
          </div>
          <div className="walkthrough">
            <Demo tool={tool} />
            <ol className="steps">
              {tool.exampleSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="shell next">
        <a href={`/tools/${next.slug}`}>
          <span>Next</span>
          <strong>{next.name}</strong>
          <span>{toolFacts[next.slug].summary}</span>
        </a>
      </section>
    </>
  );
}

function Installation() {
  return (
    <>
      <PageIntro
        title="Installation"
        lede="Six steps from the release package to an open project. No internet connection required."
        slug="installation-admin"
      />
      <section className="shell">
        <ol className="install-steps">
          {installSteps.map((step) => (
            <li key={step.title}>
              <div>
                <h2>{step.title}</h2>
                <p>{step.body}</p>
              </div>
              {step.commands && (
                <div className="commands">
                  {step.commands.map((command) => (
                    <figure key={command.label}>
                      <figcaption>{command.label}</figcaption>
                      <pre tabIndex={0} aria-label={command.label}>
                        <code>{command.code}</code>
                      </pre>
                    </figure>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
      <section className="band band-alt">
        <div className="shell split">
          <div>
            <h2>Seven services</h2>
            <p>
              They run as one Docker Compose stack. Only Caddy publishes ports; the others sit on an
              internal network.
            </p>
            <a className="more" href={repository}>
              Source on GitHub
            </a>
          </div>
          <dl className="specs">
            {services.map(([name, role]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band">
        <div className="shell split">
          <div>
            <h2>Administration</h2>
            <p>{source.installationAdmin.admin.description}</p>
            <a className="more" href="/tools/admin">
              Admin Tool
            </a>
          </div>
          <dl className="specs">
            {source.installationAdmin.backend.partitions.map((partition) => (
              <div key={partition.name}>
                <dt>{partition.name} data</dt>
                <dd>{partition.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

function Methodology() {
  const method = source.methodology;
  return (
    <>
      <PageIntro
        title="The SSTPA method"
        lede="System Security-Theoretic Process Analysis starts with an asset and asks how the system could fail to protect it."
        slug="methodology"
      />
      <section className="shell principles">
        {method.principles.map((principle) => (
          <div key={principle.title}>
            <h2>{principle.title}</h2>
            <p>{principle.body}</p>
          </div>
        ))}
      </section>
      <section className="band band-alt">
        <div className="shell">
          <div className="section-head">
            <h2>Fourteen steps</h2>
            <p>{method.workflowNote}</p>
          </div>
          <div className="workflow">
            {method.workflow.map((step) => (
              <details key={step.number}>
                <summary>
                  <span className="workflow-number">{step.number}</span>
                  <h3>{step.title}</h3>
                </summary>
                <div>
                  <p>{step.description}</p>
                  <p>
                    <strong>Result:</strong> {step.output}
                  </p>
                  <p className="workflow-tools">
                    {step.tools.map((slug) => (
                      <a className="more" href={`/tools/${slug}`} key={slug}>
                        {toolBySlug(slug)?.name ?? slug}
                      </a>
                    ))}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="shell pair">
          {method.loops.map((loop) => (
            <div key={loop.title}>
              <h2>{loop.title}</h2>
              <p>{loop.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band band-rule">
        <div className="shell split">
          <h2>The assurance argument</h2>
          <div className="prose">
            <p>{method.assurance.body}</p>
            <p>{method.assurance.arv}</p>
          </div>
        </div>
      </section>
      <PaperPanel />
    </>
  );
}

function NotFound() {
  return (
    <section className="page-intro shell">
      <h1>Page not found</h1>
      <p className="lede">No page exists at this address.</p>
      <div className="actions">
        <a className="button" href="/">
          Go to the home page
        </a>
        <a className="more" href="/tools">
          See all tools
        </a>
      </div>
    </section>
  );
}

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "SSTPA Tools V3: system security, in one model",
    description:
      "SSTPA Tools V3 is a desktop workbench for system security engineering. Architecture, attack trees, requirements, and assurance arguments share one graph.",
  },
  "/tools": {
    title: "Tools | SSTPA Tools",
    description: "The SSTPA Tools V3 workspace and its seventeen add-on tools.",
  },
  "/installation": {
    title: "Installation | SSTPA Tools",
    description: "Install SSTPA Tools V3 on Linux, macOS, or Windows without an internet connection.",
  },
  "/methodology": {
    title: "The SSTPA method | SSTPA Tools",
    description: "The fourteen steps of System Security-Theoretic Process Analysis.",
  },
  "/vocabulary": {
    title: "Vocabulary | SSTPA Tools",
    description:
      "41 SSTPA terms with definitions, short recordings, transcripts, and sources, including how SSTPA differs from STPA and STPA-Sec.",
  },
  "/tutorials": {
    title: "Tutorials | SSTPA Tools",
    description: "Eight narrated lessons on building an attack tree in the SSTPA Loss Tool.",
  },
};

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const tool = tools.find((t) => path === `/tools/${t.slug}`);

  // One recording at a time, across every audio and video element on the page.
  useEffect(() => {
    const preventOverlap = (event: Event) => {
      if (!(event.target instanceof HTMLMediaElement)) return;
      const active = event.target;
      document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((media) => {
        if (media !== active) media.pause();
      });
    };
    document.addEventListener("play", preventOverlap, true);
    return () => document.removeEventListener("play", preventOverlap, true);
  }, []);

  useEffect(() => {
    const meta = tool
      ? { title: `${tool.name} | SSTPA Tools`, description: tool.overview }
      : (pageMeta[path] ?? {
          title: "Page not found | SSTPA Tools",
          description: pageMeta["/"].description,
        });
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [path, tool]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex={-1}>
        {path === "/" ? (
          <Home />
        ) : path === "/tools" ? (
          <ToolsPage />
        ) : path === "/installation" ? (
          <Installation />
        ) : path === "/methodology" ? (
          <Methodology />
        ) : path === "/vocabulary" ? (
          <Vocabulary />
        ) : path === "/tutorials" ? (
          <Tutorials />
        ) : tool ? (
          <ToolPage tool={tool} />
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
    </>
  );
}
