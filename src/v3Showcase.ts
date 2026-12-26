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
  summary: string;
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
    summary: "The system outline, its properties, and its model text in one window.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    exports: ".sysml, .kerml",
    shot: workspaceShots.light,
    caption:
      "The Fire Detection Payload, with its environments, connections, interfaces, and functions listed beside the SysML 2.0 text for the same scope.",
  },
  navigator: {
    group: "Explore & Spec",
    summary: "Browse the system hierarchy and choose the System of Interest.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    exports: "PNG, SVG, .sysml, .kerml",
    shot: shot(
      "v3-navigator-sysml",
      "Navigator Tool showing the FireSat capability and its systems as a SysML 2.0 hierarchy",
      "60% 50%",
    ),
    caption:
      "FireSat from the capability, CAP_0, down to the payload’s three subsystems. The system you select here is the one every other tool opens on.",
  },
  requirements: {
    group: "Explore & Spec",
    summary: "Write requirements, derive children, and record how each is verified.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, .sysml",
    shot: shot(
      "v3-requirements-sysml",
      "Requirements Tool showing payload requirements and verification cases in SysML 2.0",
      "56% 60%",
    ),
    caption:
      "Payload requirements with their verification cases. Filters isolate orphan and barren requirements.",
  },
  usecase: {
    group: "Explore & Spec",
    summary: "Connect actors to the interfaces and functions they depend on.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, JSON, Markdown, .sysml",
    shot: shot(
      "v3-usecase-sysml",
      "Use-Case Tool showing the Report a wildfire use case in SysML 2.0",
      "68% 60%",
    ),
    caption:
      "“Report a wildfire” includes scheduling an observation and performs three payload functions. It passes all nine completeness checks.",
  },
  state: {
    group: "Explore & Spec",
    summary: "Define operating states and what moves the system between them.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, .sysml",
    shot: shot(
      "v3-state-sysml",
      "State Tool showing Standby, Imaging, Downlink, and Safe Mode with their transitions",
      "62% 55%",
    ),
    caption:
      "Four payload states. Gray transitions are functional, green are required by a countermeasure, and blue are both.",
  },
  flow: {
    group: "Explore & Spec",
    summary: "Model functional flows and STPA control structures.",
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
    summary: "Describe links between systems and their participating interfaces.",
    notation: "SysML 2.0",
    modelText: "Read and edit",
    exports: ".sysml",
  },
  assets: {
    group: "Security Analysis",
    summary: "Record what needs protection, how critical it is, and who governs it.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: ".kerml",
  },
  context: {
    group: "Security Analysis",
    summary: "Set the environments, valid states, and hazards for each Loss.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    exports: "Markdown, CSV, .sysml, .kerml",
  },
  trace: {
    group: "Security Analysis",
    summary: "Map where an asset is held, transported, or used in each state.",
    notation: "KerML 1.0",
    modelText: "Read only",
    exports: "CSV, Markdown, JSON, .kerml",
    shot: shot(
      "v3-trace-matrix",
      "Trace Tool matrix of interfaces, functions, and elements against operating states",
      "36% 40%",
    ),
    caption:
      "Fire Detection Telemetry, traced against four states. H marks where it is held, T where it is transported, and U where it is used.",
  },
  attack: {
    group: "Security Analysis",
    summary: "Model attacks against the parts of the system that expose an asset.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "CSV, Markdown, .kerml",
  },
  loss: {
    group: "Security Analysis",
    summary: "Build an attack tree for one asset, one assurance, and one environment.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "PNG, SVG, CSV, Markdown, PDF, JSON, .kerml",
    shot: shot(
      "v3-loss-attack-tree",
      "Loss Tool showing an attack tree for Fire Detection Telemetry with metric thresholds below",
      "50% 75%",
    ),
    caption:
      "The tree for a dispatch based on a false hotspot. Cost and probability metrics sit below it, each with an acceptance threshold.",
  },
  controls: {
    group: "Security Analysis",
    summary: "Select a controls baseline, tailor it, and map it to requirements.",
    notation: "KerML 1.0",
    modelText: "Read and edit",
    exports: "CSV, Markdown, .kerml",
    shot: shot(
      "v3-controls-baseline",
      "Controls Tool showing a reviewed baseline with NIST SP 800-53 controls mapped to the model",
      "34% 30%",
    ),
    caption:
      "A reviewed baseline of NIST SP 800-53 Rev 5 controls. The source column shows whether each came from CNSSI 1253, CREF, or CSA.",
  },
  reference: {
    group: "Security Analysis",
    summary: "Search the loaded security catalogs and assign items to the model.",
    notation: "KerML 1.0",
    modelText: "Read only",
    exports: ".kerml",
  },
  goalkeeper: {
    group: "Assurance & Output",
    summary: "Construct an assurance argument for an asset and cite supporting evidence.",
    notation: "GSN Community Standard v3",
    modelText: "Read only, on demand",
    exports: "PNG, SVG, JSON, Markdown",
    shot: shot(
      "v3-goalkeeper-gsn",
      "Goal Keeper Tool showing a GSN v3 assurance argument for Fire Detection Telemetry",
      "56% 60%",
    ),
    caption:
      "An assurance argument for Fire Detection Telemetry. Solution Sn1 cites a loss analysis, a validation, and a verification. Strategy S1 is still undeveloped.",
  },
  reports: {
    group: "Assurance & Output",
    summary: "Generate system descriptions, specifications, and traceability reports.",
    notation: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    exports: "Text, Markdown, HTML, Word, PDF",
  },
  messagecenter: {
    group: "Stewardship",
    summary: "Read system notices and messages about records you own.",
    notation: "None",
    modelText: "None",
    exports: "None",
  },
  admin: {
    group: "Stewardship",
    summary: "Manage accounts, ownership, and backend status.",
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

/** Shortened from the V3 model export for SYS_1.1.2_0. */
export const excerpts = [
  {
    language: "SysML 2.0",
    caption: "A requirement, and the parts of the payload it applies to.",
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
    caption: "A trace: the processing unit holds the telemetry while imaging.",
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
  ["Database", "Neo4j Community Edition, one graph for every tool"],
  ["Backend", "Go API with a single, transactional commit path"],
  ["Deployment", "Seven-service Docker Compose stack on your own hardware"],
  ["Network", "Installs and runs without an internet connection"],
  ["Model text", "SysML 2.0 and KerML 1.0, read and written"],
  ["Assurance", "GSN Community Standard v3"],
  [
    "Reference data",
    "MITRE ATT&CK, ATLAS, and EMB3D; NIST SP 800-53 Rev 5; CNSSI 1253; CREF; CSA",
  ],
];

export type InstallStep = {
  title: string;
  body: string;
  commands?: { label: string; code: string }[];
};

/** From the V3 installer README. */
export const installSteps: InstallStep[] = [
  {
    title: "Check the package",
    body: "Compare the ZIP’s SHA-256 digest with the release manifest, then extract it to a private directory. Docker with Compose must already be installed, and ports 80 and 443 must be free.",
  },
  {
    title: "Run the installer",
    body: "It verifies the files, loads the bundled container images, writes random passwords to deploy/.env, and starts the services. Keep that file with your database backup.",
    commands: [
      { label: "Linux and macOS", code: "./install.sh" },
      { label: "Windows 11", code: ".\\install.ps1" },
    ],
  },
  {
    title: "Trust the local certificate",
    body: "Caddy signs its own certificate. Export the root, verify it, and add it to your trust store before you open https://localhost.",
    commands: [
      {
        label: "Export the root certificate",
        code: "docker compose --env-file deploy/.env -f deploy/docker-compose.yml cp caddy:/data/caddy/pki/authorities/local/root.crt ./sstpa-root.crt",
      },
    ],
  },
  {
    title: "Register the root administrator",
    body: "Open the application and complete root registration. The desktop package, when included, is in desktop/ and installs with your operating system’s installer.",
  },
  {
    title: "Load reference data and FireSat",
    body: "Use an empty database and load the reference data first; the FireSat example links to it. Loading FireSat again restores the original records and can overwrite edits.",
    commands: [
      {
        label: "From the deploy directory",
        code: "./load-reference-data.sh\n./load-firesat.sh",
      },
    ],
  },
  {
    title: "Open a system",
    body: "In Navigator, follow Space Segment, FireSat Spacecraft, Fire Detection Payload. Select the payload to make it the System of Interest.",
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
