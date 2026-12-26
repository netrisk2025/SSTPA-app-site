import { useEffect, useState } from "react";
import { CodePanel } from "../components/CodePanel";
import { Icon } from "../components/Icon";
import { GraphPictogram, NotationPictogram, ReferencePictogram, TreePictogram } from "../components/Pictograms";
import { Screenshot } from "../components/Screenshot";
import { ArrowLink, Cta, Tabs, tabId } from "../components/Ui";
import { KERML_LISTING, SYSML_LISTING } from "../data/listings";
import { WHITE_PAPER } from "../data/site";
import { TOOL_GROUPS, TOOLS, toolBySlug, toolsInGroup, type ToolGroup } from "../data/tools";
import { Link, usePageMeta } from "../router";
import { useTheme } from "../theme";

const fromTool = (slug: string) => {
  const { image, imageAlt } = toolBySlug(slug)!;
  return { image, alt: imageAlt };
};

const DARK = { image: "v3-workspace-dark", alt: "SSTPA Tools workspace in dark appearance with the Fire Detection Payload data drawer open" };

const HERO_VIEWS = [
  { value: "workspace", label: "Workspace", ...fromTool("workspace") },
  { value: "loss", label: "Loss attack tree", ...fromTool("loss") },
  { value: "gsn", label: "Goal Keeper GSN v3", ...fromTool("goalkeeper") },
  { value: "stpa", label: "STPA control loop", ...fromTool("flow") },
  { value: "dark", label: "Dark mode", ...DARK },
] as const;

const FEATURES = [
  { tag: "Platform", title: "Desktop workspace", text: "Tools open as tabs, in split view, or in separate windows on Linux, macOS, and Windows.", href: "/platform" },
  { tag: "Architecture", title: "Single commit pipeline", text: "Engineering changes pass through one transactional pipeline with role checks and owner notifications.", href: "/architecture" },
  { tag: "Methodology", title: "Fourteen-step workflow", text: "Version 17 of the white paper maps each analysis step to its engineering output.", href: "/methodology" },
  { tag: "Deployment", title: "Air-gapped installation", text: "The release archive bundles all seven container images, configuration files, and SHA-256 manifests.", href: "/deployment" },
];

const INSIDE = [
  {
    icon: <GraphPictogram />,
    title: "Single authoritative Neo4j graph",
    text: "All tools read and write one graph with 39 canonical node types. The Go backend validates every commit, enforces role-based access control, and notifies owners of modified nodes.",
    href: "/architecture#graph",
    link: "Graph and commit pipeline",
  },
  {
    icon: <NotationPictogram />,
    title: "Native SysML 2.0, KerML 1.0, and GSN v3",
    text: "Diagrams render in the graphical notation of each standard. SysML 2.0 and KerML 1.0 text is generated directly from the graph, and permitted edits validate and commit back to it.",
    href: "/architecture#translation",
    link: "Model translation",
  },
  {
    icon: <TreePictogram />,
    title: "Structured attack trees and residual risk",
    text: "Attack trees use a bundled ELK layout worker with no external requests. The Loss tool computes exact path counts and evaluates metrics as independent scalar bounds or complete scenarios.",
    href: "/tools/loss",
    link: "Loss tool specification",
  },
  {
    icon: <ReferencePictogram />,
    title: "Air-gapped reference sustainment",
    text: "A five-stage Python pipeline packages NIST SP 800-53 Rev. 5, CNSSI 1253, ATT&CK, ATLAS, EMB3D, CREF, and Cyber Survivability Attributes for disconnected networks.",
    href: "/architecture#sustainment",
    link: "Reference sustainment pipeline",
  },
];

const METRICS = [
  { value: "39", label: "Canonical node types" },
  { value: "17", label: "Add-on tools" },
  { value: "< 100 ms", label: "SysML 2.0 export of 5,000 nodes and 20,000 relationships (2 s SRS target)" },
  { value: "0", label: "External runtime network calls" },
];

const FIRESAT_VIEWS = [
  { value: "hierarchy", label: "Hierarchy", ...fromTool("navigator") },
  { value: "control", label: "STPA control loop", ...fromTool("flow") },
  { value: "attack", label: "Attack tree", ...fromTool("loss") },
  { value: "gsn", label: "GSN v3 assurance case", ...fromTool("goalkeeper") },
] as const;

const RESOURCES = [
  { tag: "Guide", title: "Air-gapped deployment", text: "Verify, install, and operate the container stack on a disconnected network.", href: "/deployment", icon: "arrowRight" },
  { tag: "Reference", title: "SSTPA terminology", text: "41 recorded engineering terms with transcripts, dependency chains, and primary sources.", href: "/terminology", icon: "arrowRight" },
  { tag: "White paper", title: "SSTPA methodology, version 17", text: "Complete methodology specification, dated 4 October 2026 (Microsoft Word format).", href: WHITE_PAPER, icon: "download" },
] as const;

function Hero() {
  const theme = useTheme();
  const [view, setView] = useState<(typeof HERO_VIEWS)[number]["value"]>(() => (theme === "dark" ? "dark" : "workspace"));
  useEffect(() => {
    setView((prev) => {
      if (theme === "dark" && prev === "workspace") return "dark";
      if (theme === "light" && prev === "dark") return "workspace";
      return prev;
    });
  }, [theme]);
  const current = HERO_VIEWS.find((item) => item.value === view)!;
  return (
    <section className="hero">
      <div className="container grid">
        <div className="hero-copy">
          <p className="tag">SSTPA Tools V3.0</p>
          <h1>Model-based system security engineering</h1>
          <p className="lead">
            SSTPA Tools unites system architecture, security requirements, attack trees, and assurance arguments in a
            single Neo4j graph. Engineers author and verify models in SysML 2.0, KerML 1.0, and GSN v3 within an
            air-gapped or local deployment.
          </p>
          <div className="cta-row">
            <Cta href="/tools">Explore the tools</Cta>
            <Cta href={WHITE_PAPER} icon="download" kind="tertiary">White paper v17</Cta>
          </div>
        </div>
        <div className="hero-media">
          <Tabs items={HERO_VIEWS} value={view} onChange={setView} label="Product views" panelId="hero-view" />
          <div className="matte" id="hero-view" role="tabpanel" aria-labelledby={tabId("hero-view", view)}>
            <Screenshot image={current.image} alt={current.alt} priority />
          </div>
        </div>
      </div>
      <nav className="feature-strip" aria-label="Highlights">
        <div className="container">
          {FEATURES.map((feature) => (
            <Link key={feature.href} href={feature.href}>
              <span className="tag">{feature.tag}</span>
              <span className="feature-title">{feature.title}</span>
              <span className="feature-text">{feature.text}</span>
              <Icon name="arrowRight" size={20} />
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}

function Explorer() {
  const [slug, setSlug] = useState("trace");
  const tool = toolBySlug(slug)!;
  const group = tool.group;
  const number = (target: string) => String(TOOLS.findIndex((item) => item.slug === target)).padStart(2, "0");
  return (
    <section className="band band-base">
      <div className="container">
        <div className="band-heading">
          <h2>Workbench explorer</h2>
          <p>Inspect the main workspace and all 17 add-on tools using the bundled FireSat reference model.</p>
        </div>
        <Tabs<ToolGroup>
          items={TOOL_GROUPS.map((value) => ({ value, label: value, count: toolsInGroup(value).length }))}
          value={group}
          onChange={(value) => setSlug(toolsInGroup(value)[0].slug)}
          label="Tool groups"
          panelId="explorer"
        />
        <div className="explorer" id="explorer" role="tabpanel" aria-labelledby={tabId("explorer", group)}>
          <div className="explorer-rail" role="group" aria-label={`${group} tools`}>
            {toolsInGroup(group).map((item) => (
              <button key={item.slug} type="button" aria-pressed={item.slug === slug} onClick={() => setSlug(item.slug)}>
                <span className="mono">{number(item.slug)}</span>
                {item.name}
              </button>
            ))}
          </div>
          <div className="explorer-stage">
            <Screenshot image={tool.image} alt={tool.imageAlt} />
            <div className="explorer-detail">
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.summary}</p>
                <ArrowLink href={`/tools/${tool.slug}`}>View {tool.name} specification</ArrowLink>
              </div>
              <dl className="spec-strip">
                <div><dt>Notation</dt><dd>{tool.notation}</dd></div>
                <div><dt>Model text</dt><dd>{tool.modelText}</dd></div>
                <div><dt>Exports</dt><dd>{tool.exports.join(", ") || "None"}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FireSat() {
  const [view, setView] = useState<(typeof FIRESAT_VIEWS)[number]["value"]>("hierarchy");
  const current = FIRESAT_VIEWS.find((item) => item.value === view)!;
  return (
    <section className="band band-base">
      <div className="container grid firesat">
        <div className="firesat-media">
          <Tabs items={FIRESAT_VIEWS} value={view} onChange={setView} label="FireSat views" panelId="firesat-view" />
          <div className="matte" id="firesat-view" role="tabpanel" aria-labelledby={tabId("firesat-view", view)}>
            <Screenshot image={current.image} alt={current.alt} />
          </div>
        </div>
        <div className="firesat-copy">
          <p className="tag">Reference architecture</p>
          <h2>FireSat reference model</h2>
          <p>
            The bundled example models a wildfire detection satellite from capability level down to payload subsystems.
            It includes operational use cases, an STPA control loop, two protected assets, two attack trees, and two
            GSN v3 assurance arguments.
          </p>
          <ol className="path-list" aria-label="Path from the capability to the payload">
            <li><span className="mono">CAP_0</span>FireSat Capability</li>
            <li><span className="mono">SYS_1_0</span>Space Segment</li>
            <li><span className="mono">SYS_1.1_0</span>FireSat Spacecraft</li>
            <li><span className="mono">SYS_1.1.2_0</span>Fire Detection Payload</li>
          </ol>
          <dl className="figures">
            <div><dt>Nodes</dt><dd>188</dd></div>
            <div><dt>Relationships</dt><dd>383</dd></div>
            <div><dt>Reference items</dt><dd>568</dd></div>
          </dl>
          <p className="note">The metric values, evidence records, and bundled reference catalog form a teaching data set. Do not use them as a basis for authorization decisions.</p>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  usePageMeta(
    "SSTPA Tools — Model-based system security engineering",
    "SSTPA Tools V3 connects system architecture, requirements, attack trees, and assurance arguments in one Neo4j graph with SysML 2.0, KerML 1.0, and GSN v3 notation.",
  );
  return (
    <>
      <Hero />
      <section className="band band-layer">
        <div className="container grid section-split">
          <div className="section-head">
            <h2>Core architecture</h2>
            <div className="section-intro"><p>Four architectural decisions govern how SSTPA Tools stores, renders, analyzes, and updates a security model.</p></div>
          </div>
          <div className="section-body tile-grid">
            {INSIDE.map((item) => (
              <article className="tile" key={item.title}>
                {item.icon}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ArrowLink href={item.href}>{item.link}</ArrowLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Explorer />
      <section className="band band-dark on-dark">
        <div className="container">
          <div className="band-heading">
            <h2>Bidirectional SysML 2.0 and KerML 1.0 interchange</h2>
            <p>
              The translation engine exports the Neo4j graph to standard textual notation and validates edited text back
              into transactional change sets. Both listings below are unmodified excerpts from the FireSat payload export.
            </p>
          </div>
          <dl className="metric-strip">
            {METRICS.map((metric) => (
              <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
            ))}
          </dl>
          <div className="code-pair">
            <CodePanel title="SysML 2.0" code={SYSML_LISTING} language="sysml" />
            <CodePanel title="KerML 1.0" code={KERML_LISTING} language="kerml" />
          </div>
        </div>
      </section>
      <FireSat />
      <section className="band band-layer">
        <div className="container">
          <div className="band-heading"><h2>Documentation and resources</h2></div>
          <div className="resource-grid">
            {RESOURCES.map((resource) => (
              <Link key={resource.href} href={resource.href} className="resource-tile">
                <span className="tag">{resource.tag}</span>
                <span className="resource-title">{resource.title}</span>
                <span className="resource-text">{resource.text}</span>
                <Icon name={resource.icon} size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
