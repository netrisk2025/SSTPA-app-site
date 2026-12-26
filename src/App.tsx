import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import source from "./content.json";
import CodePanel from "./components/CodePanel";
import Icon from "./components/Icon";
import Leadspace from "./components/Leadspace";
import Screenshot from "./components/Screenshot";
import Tutorials from "./components/Tutorials";
import Vocabulary from "./components/Vocabulary";
import { setTheme, useTheme, type Theme } from "./theme";
import {
  architecture,
  excerpts,
  facts as modelFacts,
  galleryOrder,
  groups,
  installSteps,
  loopTitles,
  platform,
  principleTitles,
  services,
  toolFacts,
  workspaceShots,
} from "./v3Showcase";

type Tool = {
  slug: string;
  name: string;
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
const payloadId = "SYS_1.1.2_0";
const payload = `${payloadId} · Fire Detection Payload`;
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

function ThemeToggle() {
  const next: Theme = useTheme() === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="header-action"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => setTheme(next)}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 0 15Z" fill="currentColor" />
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
    <header className="site-header on-dark">
      <a className="brand" href="/" aria-label="SSTPA Tools home">
        <img src="/sstpa-app-icon-1024.png" alt="" width={22} height={22} />
        <span>
          <strong>SSTPA</strong> Tools
        </span>
      </a>
      <nav id="primary-nav" className={open ? "is-open" : ""} aria-label="Primary">
        <a href="/tools" aria-current={current(path.startsWith("/tools"))}>
          Tools
        </a>
        <a href="/methodology" aria-current={current(path === "/methodology")}>
          Methodology
        </a>
        <a href="/vocabulary" aria-current={current(path === "/vocabulary")}>
          Vocabulary
        </a>
        <a href="/tutorials" aria-current={current(path === "/tutorials")}>
          Tutorials
        </a>
        <a href="/docs/">Documentation</a>
        <a href="/installation" aria-current={current(path === "/installation")}>
          Installation
        </a>
      </nav>
      <ThemeToggle />
      <button
        ref={menu}
        type="button"
        className="header-action menu-button"
        aria-controls="primary-nav"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} size={20} />
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="shell">
        <nav className="footer-links" aria-label="Footer">
          <a href="/docs/">Documentation</a>
          <a href="/installation">Installation</a>
          <a href="/vocabulary">Vocabulary</a>
          <a href="/tutorials">Tutorials</a>
          <a href={paper} download>
            White paper, version 17
          </a>
          <a href={repository}>GitHub</a>
        </nav>
        <p>© {new Date().getFullYear()} Nicholas Triska. All rights reserved.</p>
        <p>
          Narration produced with <a href="https://whiteknight.sh/">White Knight</a>.
        </p>
      </div>
    </footer>
  );
}

/** Text link with the arrow that marks every onward route. */
function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="more" href={href}>
      {children}
      <Icon name="arrow" />
    </a>
  );
}

function Specs({ rows, matrix = false }: { rows: [string, string][]; matrix?: boolean }) {
  return (
    <dl className={`specs${matrix ? " is-matrix" : ""}`}>
      {rows.map(([term, detail]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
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
        <span className="audio-label">Page narration</span>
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
        <img src={tool.posterPath} alt={`${tool.name}, earlier release`} loading="lazy" />
      )}
      <figcaption>
        {failed && <p>The video could not load. The written steps describe the same sequence.</p>}
        <p>
          Recorded in an earlier release; the V3 interface differs.
          {clip?.duration && ` ${clip.duration}, no sound.`}
        </p>
        {clip?.note && <p>{clip.note}</p>}
      </figcaption>
    </figure>
  );
}

function WorkspaceFrame() {
  const theme = useTheme();
  const [choice, setChoice] = useState<Theme | null>(null);
  useEffect(() => {
    setChoice(null);
  }, [theme]);
  const shown = choice ?? theme;
  return (
    <Screenshot
      shot={workspaceShots[shown]}
      title={payload}
      caption={toolFacts.workspace.caption}
      eager
      controls={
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
      }
    />
  );
}

function toolSpecs(slug: string): [string, string][] {
  const { notation, modelText, exports } = toolFacts[slug];
  return [
    ["Notation", notation],
    ["Model text", modelText],
    ["Exports", exports],
  ];
}

function Workbench() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const slug = galleryOrder[selected];
  const facts = toolFacts[slug];
  const name = toolBySlug(slug)?.name ?? slug;

  function onKeyDown(event: ReactKeyboardEvent) {
    const last = galleryOrder.length - 1;
    const forward = selected === last ? 0 : selected + 1;
    const back = selected === 0 ? last : selected - 1;
    const next = {
      ArrowDown: forward,
      ArrowRight: forward,
      ArrowUp: back,
      ArrowLeft: back,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="workbench">
      <div className="rail" role="tablist" aria-label="V3 tools" onKeyDown={onKeyDown}>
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
            aria-controls="workbench-panel"
            tabIndex={index === selected ? 0 : -1}
            onClick={(event) => {
              setSelected(index);
              event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
            }}
          >
            <span className="index">{String(index + 1).padStart(2, "0")}</span>
            {toolBySlug(item)?.name.replace(/ Tool$/, "")}
          </button>
        ))}
      </div>
      <div id="workbench-panel" role="tabpanel" aria-labelledby={`tab-${slug}`}>
        {facts.shot && (
          <Screenshot shot={facts.shot} title={`${payloadId} · ${name}`} caption={facts.caption} />
        )}
        <div className="workbench-detail">
          <div>
            <h3>{name}</h3>
            <p>{facts.caption}</p>
            <More href={`/tools/${slug}`}>Open tool specification</More>
          </div>
          <Specs rows={toolSpecs(slug)} />
        </div>
      </div>
    </div>
  );
}

function PaperBand() {
  return (
    <section className="paper-band">
      <div className="shell">
        <div>
          <h2>SSTPA Methodology White Paper</h2>
          <p>Definitions, analytical basis, and the fourteen steps of the SSTPA method.</p>
          <p className="spec-label">VERSION 17 · DOCX · 1.2 MB</p>
        </div>
        <a className="tile" href={paper} download>
          <span>Download white paper</span>
          <Icon name="download" size={20} />
        </a>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="leadspace is-home on-dark">
        <div className="shell">
          <p className="spec-label">SSTPA TOOLS V3 / NEO4J · SYSML 2.0 · KERML 1.0 · GSN V3</p>
          <h1>Model-Based System Security Engineering</h1>
          <p className="lede">
            SSTPA Tools V3 is a desktop workbench for system security engineering. Architecture,
            attack trees, requirements, and assurance arguments are maintained in a single Neo4j
            graph and exported as SysML&nbsp;2.0 and KerML&nbsp;1.0 text.
          </p>
          <div className="action-grid">
            <a className="tile is-primary" href="/tools">
              <span>Explore SSTPA Tools</span>
              <Icon name="arrow" size={20} />
            </a>
            <a className="tile" href="/methodology">
              <span>Discover the method</span>
              <Icon name="arrow" size={20} />
            </a>
            <a className="tile" href="/vocabulary">
              <span>Speak the vocabulary</span>
              <Icon name="arrow" size={20} />
            </a>
            <a className="tile" href="/tutorials">
              <span>Experience a Tutorial</span>
              <Icon name="arrow" size={20} />
            </a>
          </div>
          <WorkspaceFrame />
          <AudioGuide slug="home" />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <div className="section-head">
            <h2>System Architecture</h2>
            <dl className="figures">
              {modelFacts.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="matrix">
            {architecture.map((item, index) => (
              <li key={item.title}>
                <span className="index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band is-layer">
        <div className="shell">
          <div className="section-head">
            <h2>Workbench Tools</h2>
            <p>
              Seventeen add-on tools operate on the System of Interest selected in Navigator. Nine
              are shown below using FireSat, the wildfire-detection satellite model distributed as
              the example project.
            </p>
          </div>
          <Workbench />
        </div>
      </section>

      <section className="band on-dark">
        <div className="shell">
          <div className="section-head">
            <h2>SysML&nbsp;2.0 and KerML&nbsp;1.0 Interchange</h2>
            <p>
              The System of Interest exports as SysML&nbsp;2.0 and KerML&nbsp;1.0 text. Edited text commits to
              the graph through the same transactional path as the graphical tools. Both listings are
              abridged from the FireSat Fire Detection Payload.
            </p>
          </div>
          <div className="listings">
            {excerpts.map((excerpt) => (
              <div key={excerpt.language}>
                <CodePanel label={excerpt.language} detail={payloadId} code={excerpt.code} model />
                <p>{excerpt.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell split">
          <div>
            <h2>Air-Gapped Deployment</h2>
            <p>
              SSTPA Tools runs on hardware controlled by the operating organization, with no
              dependency on a hosted service.
            </p>
            <More href="/installation">View installation procedure</More>
          </div>
          <Specs rows={platform} matrix />
        </div>
      </section>

      <section className="band is-layer">
        <div className="shell">
          <div className="section-head">
            <h2>Tutorials and Terminology</h2>
          </div>
          <div className="features">
            <a className="feature" href="/tutorials">
              <span className="spec-label">01 / 8 FIRESAT LESSONS</span>
              <h3>Loss Tool: Attack Trees</h3>
              <p>
                Narrated lessons follow one FireSat Loss from initial scope to the committed attack
                tree. Total running time is 13:55, with captions and transcripts.
              </p>
              <Icon name="arrow" size={20} />
            </a>
            <a className="feature" href="/vocabulary">
              <span className="spec-label">02 / 41 PRIMARY-SOURCE TERMS</span>
              <h3>SSTPA Vocabulary</h3>
              <p>
                Definitions are arranged in dependency order. Each entry includes a recording of one
                minute or less, a transcript, and its primary sources.
              </p>
              <Icon name="arrow" size={20} />
            </a>
          </div>
        </div>
      </section>
      <PaperBand />
    </>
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
      `${tool.name} ${facts.summary} ${facts.notation} ${facts.description}`
        .toLowerCase()
        .includes(search)
    );
  });
  return (
    <>
      <Leadspace
        tag="SSTPA TOOLS V3 / TOOL CATALOG"
        title="Tools"
        lede="The V3 workspace and seventeen add-on tools, cataloged by notation, model text access, and function."
      >
        <AudioGuide slug="tools" />
      </Leadspace>
      <section className="band is-catalog">
        <div className="shell">
          <div className="catalog-controls">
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
          {shown.length > 0 ? (
            <table className="catalog">
              <thead>
                <tr>
                  <th scope="col">Tool</th>
                  <th scope="col">Notation</th>
                  <th scope="col">Model text</th>
                  <th scope="col">Function</th>
                  <td />
                </tr>
              </thead>
              <tbody>
                {shown.map((tool) => {
                  const facts = toolFacts[tool.slug];
                  return (
                    <tr key={tool.slug}>
                      <th scope="row">
                        <a href={`/tools/${tool.slug}`}>{tool.name}</a>
                      </th>
                      <td className="catalog-notation">{facts.notation}</td>
                      <td className="catalog-text">{facts.modelText}</td>
                      <td className="catalog-summary">{facts.summary}</td>
                      <td className="catalog-arrow">
                        <Icon name="arrow" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="empty">
              <h2>No matching tools</h2>
              <button
                type="button"
                className="button"
                onClick={() => {
                  setQuery("");
                  setGroup("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ToolPage({ tool }: { tool: Tool }) {
  const facts = toolFacts[tool.slug];
  const next = tools[(tools.indexOf(tool) + 1) % tools.length];
  return (
    <>
      <Leadspace
        tag={
          <nav aria-label="Breadcrumb">
            <a href="/tools">TOOLS</a> / {facts.group.toUpperCase()}
          </nav>
        }
        title={tool.name}
        lede={facts.summary}
      >
        <AudioGuide slug={tool.slug} />
        {tool.slug === "workspace" ? (
          <WorkspaceFrame />
        ) : (
          facts.shot && (
            <Screenshot
              shot={facts.shot}
              title={`${payloadId} · ${tool.name}`}
              caption={facts.caption}
              eager
            />
          )
        )}
        {facts.caption && <p className="shot-caption">{facts.caption}</p>}
      </Leadspace>
      <section className="band">
        <div className="shell split">
          <h2>Capabilities</h2>
          <div>
            <p className="body-large">{facts.description}</p>
            <ul className="capabilities">
              {tool.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="band has-rule">
        <div className="shell split">
          <div>
            <h2>Specification</h2>
            <More href={tool.guidePath}>
              {tool.guidePath === "/docs/" ? "Open documentation" : "Open user guide"}
            </More>
          </div>
          <Specs rows={toolSpecs(tool.slug)} />
        </div>
      </section>
      <section className="band is-layer">
        <div className="shell">
          <div className="section-head">
            <h2>FireSat Walkthrough</h2>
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
      <a className="next" href={`/tools/${next.slug}`}>
        <span className="shell">
          <span className="spec-label">NEXT TOOL</span>
          <strong>{next.name}</strong>
          <Icon name="arrow" size={20} />
        </span>
      </a>
    </>
  );
}

function Installation() {
  return (
    <>
      <Leadspace
        tag="SSTPA TOOLS V3 / INSTALLATION"
        title="Installation and Administration"
        lede="Installation procedure for a single host, from release package verification to an open project. No internet connection is required."
      >
        <AudioGuide slug="installation-admin" />
      </Leadspace>
      <section className="band">
        <div className="shell">
          <div className="section-head">
            <h2>Installation Procedure</h2>
          </div>
          <ol className="install-steps">
            {installSteps.map((step, index) => (
              <li key={step.title}>
                <span className="index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                {step.commands && (
                  <div className="commands">
                    {step.commands.map((command) => (
                      <CodePanel key={command.label} label={command.label} code={command.code} />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band is-layer">
        <div className="shell split">
          <div>
            <h2>Service Composition</h2>
            <p>
              Seven services run in a single Docker Compose stack. Caddy publishes the external
              HTTP and HTTPS ports, while the remaining six services communicate exclusively over
              an internal network.
            </p>
            <More href={repository}>View source on GitHub</More>
          </div>
          <Specs rows={services} />
        </div>
      </section>
      <section className="band">
        <div className="shell split">
          <div>
            <h2>Administration</h2>
            <p>{source.installationAdmin.admin.description}</p>
            <More href="/tools/admin">Open Admin Tool specification</More>
          </div>
          <Specs
            rows={source.installationAdmin.backend.partitions.map(
              (partition): [string, string] => [`${partition.name} data`, partition.description],
            )}
          />
        </div>
      </section>
    </>
  );
}

function Methodology() {
  const method = source.methodology;
  return (
    <>
      <Leadspace
        tag="SSTPA METHODOLOGY / VERSION 17"
        title="System Security-Theoretic Process Analysis"
        lede="SSTPA begins with an asset and its required protection, then analyzes how the system could fail to provide it."
      >
        <AudioGuide slug="methodology" />
      </Leadspace>
      <section className="band">
        <div className="shell split">
          <h2>Analytical Basis</h2>
          <div className="specs is-matrix">
            {method.principles.map((principle, index) => (
              <div key={principle.title}>
                <h3>{principleTitles[index]}</h3>
                <p>{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band is-layer">
        <div className="shell split">
          <div>
            <h2>Fourteen-Step Workflow</h2>
            <p>{method.workflowNote}</p>
          </div>
          <div className="workflow">
            {method.workflow.map((step) => (
              <details key={step.number}>
                <summary>
                  <span className="index">{String(step.number).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <Icon name="chevron" />
                </summary>
                <div>
                  <p>{step.description}</p>
                  <p>
                    <strong>Result:</strong> {step.output}
                  </p>
                  <p className="workflow-tools">
                    {step.tools.map((slug) => (
                      <a href={`/tools/${slug}`} key={slug}>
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
        <div className="shell split">
          <h2>Iteration</h2>
          <div className="specs is-matrix">
            {method.loops.map((loop, index) => (
              <div key={loop.title}>
                <span className="spec-label">
                  STEP {loop.fromStep} TO STEP {loop.toStep}
                </span>
                <h3>{loopTitles[index]}</h3>
                <p>{loop.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band has-rule">
        <div className="shell split">
          <h2>Assurance Argument</h2>
          <div className="prose">
            <p>{method.assurance.body}</p>
            <p>{method.assurance.arv}</p>
          </div>
        </div>
      </section>
      <PaperBand />
    </>
  );
}

/** Vocabulary.tsx is a preserved file. This header replaces its own, which styles.css hides. */
function VocabularyPage() {
  return (
    <>
      <Leadspace
        tag="SSTPA METHODOLOGY / VOCABULARY"
        title="SSTPA Vocabulary"
        lede="Forty-one SSTPA terms ordered by conceptual dependency so each definition builds on preceding entries. Every entry includes an audio recording, a transcript, and primary-source citations."
      />
      <Vocabulary />
    </>
  );
}

function NotFound() {
  return (
    <Leadspace tag="ERROR 404" title="Page not found" lede="No page exists at this address.">
      <div className="actions">
        <a className="button" href="/">
          Return to the home page
        </a>
        <More href="/tools">View the tool catalog</More>
      </div>
    </Leadspace>
  );
}

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "SSTPA Tools V3 | Model-Based System Security Engineering",
    description:
      "SSTPA Tools V3 is a desktop workbench for system security engineering. Architecture, attack trees, requirements, and assurance arguments are maintained in a single graph.",
  },
  "/tools": {
    title: "Tools | SSTPA Tools",
    description: "The SSTPA Tools V3 workspace and its seventeen add-on tools.",
  },
  "/installation": {
    title: "Installation | SSTPA Tools",
    description:
      "Installation procedure for SSTPA Tools V3 on Linux, macOS, and Windows, including hosts without an internet connection.",
  },
  "/methodology": {
    title: "Methodology | SSTPA Tools",
    description: "The fourteen steps of System Security-Theoretic Process Analysis.",
  },
  "/vocabulary": {
    title: "Vocabulary | SSTPA Tools",
    description:
      "Forty-one SSTPA terms with definitions, recordings, transcripts, and sources, including distinctions from STPA and STPA-Sec.",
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
      ? { title: `${tool.name} | SSTPA Tools`, description: toolFacts[tool.slug].description }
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
          <VocabularyPage />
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
