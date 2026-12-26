/**
 * SSTPA Tools V3 facts and screenshots.
 *
 * Every statement here is checked against the V3 repository: tool manifests
 * (frontend/src/domain/manifests.ts), the installer README, the Compose file,
 * and the model export for the FireSat Fire Detection Payload.
 */

export type Shot = {
  src: string;
  alt: string;
  /** Object position used when the image is cropped on narrow screens. */
  focus: string;
};

const shot = (file: string, alt: string, focus = "50% 50%"): Shot => ({
  src: `/media/v3/${file}.png`,
  alt,
  focus,
});

export const workspaceShots = {
  light: shot(
    "v3-workspace-light",
    "SSTPA Tools V3 workspace in light mode: the Fire Detection Payload outline beside its SysML 2.0 text",
    "38% 50%",
  ),
  dark: shot(
    "v3-workspace-dark",
    "SSTPA Tools V3 workspace in dark mode: the Fire Detection Payload outline with the Data Drawer open",
    "38% 50%",
  ),
};

export type ToolFacts = {
  group: string;
  /** One sentence for the catalog and the page header. */
  summary: string;
  /** Scope of the tool, shown above its capabilities. */
  description: string;
  notation: string;
  /** Whether the tool's model text can be edited in place. */
  modelText: string;
  exports: string;
  shot?: Shot;
  /** What the screenshot shows. */
  caption?: string;
};

export const groups = [
  "Workspace",
  "Explore & Spec",
  "Security Analysis",
  "Assurance & Output",
  "Stewardship",
];

/** Ordered as in the V3 sidebar. */
export const toolFacts: Record<string, ToolFacts> = {
  workspace: {
    group: "Workspace",
    summary: "Presents the system outline, record properties, and model text in a single window.",
    description:
      "The workspace opens on one project and one System of Interest. The outline lists every record in scope, the Data Drawer edits its properties, and the sidebar opens the seventeen add-on tools against the same graph.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    exports: ".sysml, .kerml",
    shot: workspaceShots.light,
    caption:
      "Fire Detection Payload outline, with environments, connections, interfaces, and functions listed beside the SysML 2.0 text for the same scope.",
  },
  navigator: {
    group: "Explore & Spec",
    summary: "Displays the system hierarchy and sets the System of Interest.",
    description:
      "Navigator draws the project hierarchy from the capability down to nested subsystems. The system selected here becomes the scope for every other tool. Locate mode searches records and relationships without changing the model.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    exports: "PNG, SVG, .sysml, .kerml",
    shot: shot(
      "v3-navigator-sysml",
      "Navigator Tool showing the FireSat capability and its systems as a SysML 2.0 hierarchy",
      "60% 50%",
    ),
    caption:
      "FireSat hierarchy from capability CAP_0 to the three payload subsystems. The selected system sets the scope for every other tool.",
  },
  requirements: {
    group: "Explore & Spec",
    summary: "Records security requirements, their derivation, allocation, and verification methods.",
    description:
      "Each requirement carries a statement, a parent, the entities it is allocated to, and a verification method. The hierarchy view traces derivation, while the allocation view maps each statement to the architectural elements that satisfy it.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, .sysml",
    shot: shot(
      "v3-requirements-sysml",
      "Requirements Tool showing payload requirements and verification cases in SysML 2.0",
      "56% 60%",
    ),
    caption:
      "Payload requirements and their verification cases. Filters isolate orphan and barren requirements.",
  },
  usecase: {
    group: "Explore & Spec",
    summary: "Relates actors to the interfaces and functions that support each use case.",
    description:
      "Use cases are recorded under the Purpose of the selected system. Each one names its actors, the interfaces and functions that participate, and any include or extend relationships.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, JSON, Markdown, .sysml",
    shot: shot(
      "v3-usecase-sysml",
      "Use-Case Tool showing the Report a wildfire use case in SysML 2.0",
      "68% 60%",
    ),
    caption:
      "The “Report a wildfire” use case includes observation scheduling and performs three payload functions. All nine completeness checks pass.",
  },
  state: {
    group: "Explore & Spec",
    summary: "Defines security states, transitions, and transition criteria.",
    description:
      "States are defined by a consistent protection posture. Each transition records its trigger and criteria, and each state is related to the hazards, countermeasures, requirements, and environments that apply to it.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, .sysml",
    shot: shot(
      "v3-state-sysml",
      "State Tool showing Standby, Imaging, Downlink, and Safe Mode with their transitions",
      "62% 55%",
    ),
    caption:
      "Four payload operating states: gray transitions are functional, green transitions are required by a countermeasure, and blue transitions satisfy both.",
  },
  flow: {
    group: "Explore & Spec",
    summary: "Models functional flows and STPA control structures.",
    description:
      "Functional Flow mode orders the behavior of the system. STPA mode models control algorithms, control actions, controlled processes, feedback, and process models, and records the requirements and countermeasures derived from them.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, .sysml, .kerml",
    shot: shot(
      "v3-flow-stpa",
      "Flow Tool showing the exposure control loop as an STPA control structure in KerML 1.0",
      "58% 60%",
    ),
    caption:
      "The exposure control loop as an STPA control structure: algorithm, control action, controlled process, feedback, and process model.",
  },
  connection: {
    group: "Explore & Spec",
    summary: "Describes connections between systems and the interfaces that participate in them.",
    description:
      "A connection has an owning system, participating interfaces, directionality, and protocol properties. Security requirements can be allocated directly to the connection.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: ".sysml",
  },
  assets: {
    group: "Security Analysis",
    summary: "Records assets, their criticality, protection objectives, and governing regimes.",
    description:
      "The asset register separates each item of value from the component that hosts it. Organic, Horizontal, and Derived assets retain their parentage, criticality, required Assurances, and governing regimes.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: ".kerml",
  },
  context: {
    group: "Security Analysis",
    summary: "Defines operating environments, valid states, and hazards for each Loss.",
    description:
      "Every Loss is analyzed in one environment. The Context Tool records those environments, the states valid in each, and the hazards that threaten assets within them.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    exports: "Markdown, CSV, .sysml, .kerml",
  },
  trace: {
    group: "Security Analysis",
    summary: "Maps where each asset is held, transported, or used in every state.",
    description:
      "The trace matrix relates one asset to the components, functions, and interfaces of the system, state by state. Committed traces determine inherited criticality and protection obligations, and supply the structure of the Loss tree.",
    notation: "KerML 1.0",
    modelText: "Read only",
    exports: "CSV, Markdown, JSON, .kerml",
    shot: shot(
      "v3-trace-matrix",
      "Trace Tool matrix of interfaces, functions, and elements against operating states",
      "36% 40%",
    ),
    caption:
      "Fire Detection Telemetry traced across four states. H marks where the asset is held, T where it is transported, and U where it is used.",
  },
  attack: {
    group: "Security Analysis",
    summary: "Models attacks against the interfaces, functions, and components that expose an asset.",
    description:
      "Attacks are organized as strategies, tactics, and procedures, and are associated with the entities they exploit. Records can be project-specific or cloned from the loaded reference catalogs.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "CSV, Markdown, .kerml",
  },
  loss: {
    group: "Security Analysis",
    summary: "Constructs an attack tree for one asset, one Assurance, and one environment.",
    description:
      "The initial tree is generated from committed traces, then refined by the analyst. AND, OR, and sequential AND gates combine attack steps. Metrics are evaluated against acceptance thresholds, and residual vulnerabilities are recorded with a disposition.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, CSV, Markdown, PDF, JSON, .kerml",
    shot: shot(
      "v3-loss-attack-tree",
      "Loss Tool showing an attack tree for Fire Detection Telemetry with metric thresholds below",
      "50% 75%",
    ),
    caption:
      "Attack tree for a dispatch based on a false hotspot. Cost and probability metrics appear below the tree, each with an acceptance threshold.",
  },
  controls: {
    group: "Security Analysis",
    summary: "Selects and tailors a controls baseline and maps controls to requirements.",
    description:
      "The system is categorized by confidentiality, integrity, and availability impact. The resulting baseline is tailored, supplemented with overlays, and mapped to the requirements and countermeasures that implement it.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "CSV, Markdown, .kerml",
    shot: shot(
      "v3-controls-baseline",
      "Controls Tool showing a reviewed baseline with NIST SP 800-53 controls mapped to the model",
      "34% 30%",
    ),
    caption:
      "Reviewed baseline of NIST SP 800-53 Rev 5 controls. The source column identifies whether each control came from CNSSI 1253, CREF, or CSA.",
  },
  reference: {
    group: "Security Analysis",
    summary: "Searches the loaded security catalogs and assigns entries to model records.",
    description:
      "MITRE ATT&CK, ATLAS, EMB3D, and NIST control content is held in a partition separate from the engineering model. Assigned entries retain their framework, version, and external identifier.",
    notation: "KerML 1.0",
    modelText: "Read only",
    exports: ".kerml",
  },
  goalkeeper: {
    group: "Assurance & Output",
    summary: "Constructs GSN assurance arguments and links them to supporting evidence.",
    description:
      "Goals, strategies, contexts, and solutions are arranged in GSN Community Standard v3 notation. Solutions cite verification, validation, and Loss analysis records in the same graph, and validation reports structural gaps in the argument.",
    notation: "GSN Community Standard v3",
    modelText: "Read only, on demand",
    exports: "PNG, SVG, JSON, Markdown",
    shot: shot(
      "v3-goalkeeper-gsn",
      "Goal Keeper Tool showing a GSN v3 assurance argument for Fire Detection Telemetry",
      "56% 60%",
    ),
    caption:
      "Assurance argument for Fire Detection Telemetry. Solution Sn1 cites a Loss analysis, a validation, and a verification. Strategy S1 remains undeveloped.",
  },
  reports: {
    group: "Assurance & Output",
    summary: "Generates system descriptions, specifications, controls lists, and traceability reports.",
    description:
      "Reports are generated from the current System of Interest. System Description, System Specification, Controls List, and requirement traceability reports are available for engineering review.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    exports: "Text, Markdown, HTML, Word, PDF",
  },
  messagecenter: {
    group: "Stewardship",
    summary: "Delivers system notices and messages about owned records.",
    description:
      "The internal mailbox holds system notices, ownership messages, and correspondence between users. Messages can reference records in the model.",
    notation: "None",
    modelText: "None",
    exports: "None",
  },
  admin: {
    group: "Stewardship",
    summary: "Manages accounts, record ownership, and backend status.",
    description:
      "Authorized administrators manage the account roster, administrator privileges, ownership transfers, and backend status. Role restrictions separate these functions from analysis work.",
    notation: "None",
    modelText: "None",
    exports: "CSV, JSON, PDF",
  },
};

export const galleryOrder = [
  "navigator",
  "requirements",
  "usecase",
  "state",
  "flow",
  "trace",
  "loss",
  "controls",
  "goalkeeper",
];

/** Counts checked against the V3 schema test, tool manifests, and Compose file. */
export const facts: [string, string][] = [
  ["39", "node types"],
  ["17", "add-on tools"],
  ["7", "Docker services"],
  ["0", "external calls"],
];

export const architecture: { title: string; body: string }[] = [
  {
    title: "Unified Graph",
    body: "Architecture, assets, hazards, attacks, requirements, and evidence are typed nodes in one Neo4j database. A change committed in one tool is immediately available across every other tool.",
  },
  {
    title: "Native Notation",
    body: "Tools draw the model in SysML 2.0 and KerML 1.0 graphical notation. Assurance arguments follow the GSN Community Standard v3.",
  },
  {
    title: "Quantitative Loss Trees",
    body: "Each attack tree addresses one asset, one Assurance, and one environment. Cost and probability metrics are evaluated against acceptance thresholds.",
  },
  {
    title: "Air-Gapped Stack",
    body: "The full release package carries its own container images. Installation and operation require no internet connection.",
  },
];

/** Shortened from the V3 model export for SYS_1.1.2_0. */
export const excerpts = [
  {
    language: "SysML 2.0",
    caption: "REQ_1.1.2_1, a payload requirement with its verification method and subjects.",
    code: `requirement <'REQ_1.1.2_1'> 'Frame acceptance' {
  doc /* The telemetry module SHALL withhold
         reports that fail authentication. */
  attribute Baseline = "FireSat A";
  attribute VMethod = VMethodKind::Test;
  subject = 'CNN_1.1.2_1';
  subject = 'EL_1.1.2_3';
  subject = 'PUR_1.1.2_1';
}`,
  },
  {
    language: "KerML 1.0",
    caption: "A Holds trace from EL_1.1.2_2 to asset AST_1.1.2_1 in the Imaging state.",
    code: `connector : Holds
  from 'Fire Detection Payload System Model'
       ::'SYS_1.1.2_0'::'EL_1.1.2_2'
  to 'AST_1.1.2_1' {
  feature :>> TraceNote = "Reviewed for Imaging";
  feature :>> TraceStateHID =
    'Fire Detection Payload System Model'
    ::'SYS_1.1.2_0'::'ST_1.1.2_2';
}`,
  },
];

export const platform: [string, string][] = [
  ["Desktop", "Tauri 2 application for Linux, macOS, and Windows"],
  ["Database", "Neo4j Community Edition, with one graph shared by every tool"],
  ["Backend", "Go API with a single transactional commit path"],
  ["Deployment", "Seven-service Docker Compose stack on local hardware"],
  ["Network", "Caddy publishes ports 80 and 443; all other services are internal"],
  ["Model text", "SysML 2.0 and KerML 1.0, import and export"],
  ["Assurance", "GSN Community Standard v3"],
  [
    "Reference data",
    "MITRE ATT&CK, ATLAS, and EMB3D; NIST SP 800-53 Rev 5; CNSSI 1253; CREF; CSA",
  ],
];

/** Section titles for the methodology text preserved in content.json, in its order. */
export const principleTitles = [
  "Asset Protection Objectives",
  "Interaction and State Exposure",
  "Security Requirements",
  "Evidence and Judgment",
];
export const loopTitles = ["Design Revision", "Tier Recursion"];

export type InstallStep = {
  title: string;
  body: string;
  commands?: { label: string; code: string }[];
};

/** From the V3 installer README. */
export const installSteps: InstallStep[] = [
  {
    title: "Verify the release package",
    body: "Verify the release archive’s SHA-256 digest against the release manifest and extract it to a private directory. Docker with the Compose plugin must be installed, and ports 80 and 443 must be available.",
  },
  {
    title: "Run the installer",
    body: "The installer verifies the files, loads the bundled container images, writes random passwords to deploy/.env, and starts the services. Retain that file with the database backup.",
    commands: [
      { label: "Linux and macOS", code: "./install.sh" },
      { label: "Windows 11", code: ".\\install.ps1" },
    ],
  },
  {
    title: "Install the local certificate",
    body: "Caddy generates a local root certificate authority. Export the root certificate, verify its fingerprint, and add it to the operating system trust store before opening https://localhost.",
    commands: [
      {
        label: "Export the root certificate",
        code: "docker compose --env-file deploy/.env -f deploy/docker-compose.yml cp caddy:/data/caddy/pki/authorities/local/root.crt ./sstpa-root.crt",
      },
    ],
  },
  {
    title: "Register the root administrator",
    body: "Open the application and complete root registration. The desktop package, when included, is in desktop/ and installs with the operating system’s package installer.",
  },
  {
    title: "Load reference data and FireSat",
    body: "Load the reference data into an empty database first, because the FireSat example links to it. Loading FireSat again restores the original records and can overwrite edits.",
    commands: [
      {
        label: "From the deploy directory",
        code: "./load-reference-data.sh\n./load-firesat.sh",
      },
    ],
  },
  {
    title: "Select a System of Interest",
    body: "In Navigator, expand Space Segment and FireSat Spacecraft, then select Fire Detection Payload to set it as the System of Interest.",
  },
];

/** From deploy/docker-compose.yml. */
export const services: [string, string][] = [
  ["Caddy", "Serves the interface over HTTPS and proxies the API"],
  ["Go backend", "Applies access rules, validates changes, and commits them"],
  ["Neo4j Community", "Stores the system model, reference data, and users"],
  ["OpenTelemetry Collector", "Receives traces and metrics from the backend"],
  ["Prometheus", "Stores metrics"],
  ["Tempo", "Stores traces"],
  ["Grafana", "Displays metrics and traces on dashboards"],
];
