/** Facts and copy shared by several pages. Sources are named beside each block. */

export const REPO_URL = "https://github.com/netrisk2025/SSTPA-ToolsV3";
export const LICENSE_URL = "https://github.com/netrisk2025/SSTPA-ToolsV3/blob/main/LICENSE";
export const WHITE_PAPER = "/files/SSTPA-Methodology-White-Paper-v17.docx";

export interface NavItem {
  href: string;
  label: string;
}

export const NAV: NavItem[] = [
  { href: "/platform", label: "Platform" },
  { href: "/tools", label: "Tools" },
  { href: "/methodology", label: "Methodology" },
  { href: "/architecture", label: "Architecture" },
  { href: "/terminology", label: "Terminology" },
  { href: "/deployment", label: "Deployment" },
];

/** White Paper v17, sections 6.1 through 6.14. */
export interface MethodStep {
  id: string;
  title: string;
  text: string;
  output: string;
  tools: string[];
}

export const METHOD_STEPS: MethodStep[] = [
  {
    id: "assets",
    title: "Receive asset identification and protection decisions",
    text: "Stakeholders identify the assets and their initial protection needs outside SSTPA. The analyst records each asset's boundaries, dependencies, regimes, criticality, and assurances, and gives every assurance a violation criterion.",
    output: "Asset and protection baseline",
    tools: ["assets"],
  },
  {
    id: "system",
    title: "Define the system of interest and architecture",
    text: "The analysis boundary, purpose, elements, interfaces, and connections are set from the program's engineering baseline. Missing detail is recorded as an assumption or an open issue.",
    output: "System boundary and architecture",
    tools: ["navigator", "workspace", "connection"],
  },
  {
    id: "use-cases",
    title: "Analyze use cases and operational scenarios",
    text: "Each use case names its actors, their authority, the preconditions, the normal and alternate flows, and the expected result. Scenarios include maintenance, update, recovery, and disposal when they are in scope.",
    output: "Operational scenarios linked to functions and interfaces",
    tools: ["usecase"],
  },
  {
    id: "flow",
    title: "Analyze functional flow and control behavior",
    text: "Functional flow shows how activities transform inputs into outputs. The STPA control structure adds the controller, process model, control actions, and feedback, so that unsafe control actions and their causes can be identified.",
    output: "Functional flows, control loops, and causal scenarios",
    tools: ["flow"],
  },
  {
    id: "states",
    title: "Analyze security states and transitions",
    text: "Security states group the conditions that affect exposure, authority, and protection. Every transition has a trigger, guard, and timing, because protection at both endpoints does not establish protection during the change.",
    output: "Security state model",
    tools: ["state"],
  },
  {
    id: "environments",
    title: "Define environments and attacker assumptions",
    text: "Environments describe where the system is developed, operated, maintained, and retired. Attackers are characterized by access, knowledge, resources, and opportunity, and each loss is evaluated in one environment.",
    output: "Environments, valid states, and attacker assumptions",
    tools: ["context"],
  },
  {
    id: "hazards",
    title: "Identify hazards and derive security constraints",
    text: "A hazard is a system condition that permits an assurance to be violated. Security constraints prevent that condition or limit its consequences, and each one is assigned to a responsible part of the system.",
    output: "Hazards and allocated constraints",
    tools: ["context", "flow", "reference"],
  },
  {
    id: "controls",
    title: "Develop controls and verifiable requirements",
    text: "Controls enforce the constraints. A parent control states what the system MUST do, and its implementing requirements state what a system or element SHALL do, with a planned verification method.",
    output: "Tailored control baseline and requirements",
    tools: ["controls", "requirements", "reference"],
  },
  {
    id: "attacks",
    title: "Analyze attacks and feasible strategies",
    text: "Candidate attacks are examined against the declared environment and attacker. Each strategy records its prerequisites, actions, access, and affected architecture, including routes that avoid the strongest protection.",
    output: "Attack strategies linked to exposed entities",
    tools: ["attack", "reference"],
  },
  {
    id: "trace",
    title: "Trace asset exposure and protection",
    text: "The trace records where each asset is held, transported, or used across functions, elements, interfaces, and states. Comparing it with the attack scenarios exposes missing routes and routes that cannot occur.",
    output: "Asset trace and generated protection requirements",
    tools: ["trace"],
  },
  {
    id: "loss",
    title: "Construct and evaluate Loss attack trees",
    text: "A separate loss covers each selected combination of asset, assurance, and environment. The attack tree models the effort needed to cause the violation, and each remaining vulnerability receives a documented disposition.",
    output: "Loss attack trees and residual vulnerabilities",
    tools: ["loss"],
  },
  {
    id: "evidence",
    title: "Plan and obtain verification and validation evidence",
    text: "Verification shows whether requirements are satisfied. Validation shows whether the composed system protects what stakeholders need in its intended environment. A planned check is not evidence that the check has passed.",
    output: "Verification and validation results",
    tools: ["requirements", "reports"],
  },
  {
    id: "assurance",
    title: "Generate and evaluate the assurance case using GSN",
    text: "The assurance case connects bounded claims to reasoning, context, assumptions, and evidence. GSN makes the argument open to inspection, and the responsible authority decides whether to accept it.",
    output: "GSN argument and acceptance decision",
    tools: ["goalkeeper", "reports"],
  },
  {
    id: "sustain",
    title: "Recurse, integrate, and sustain the analysis",
    text: "An element that needs more detail becomes a new system of interest. Parent hazards and losses are reassessed during integration, and changes to the design, environment, or attacker return the analysis to the affected step.",
    output: "Child analyses and maintained assurance",
    tools: ["navigator", "messagecenter"],
  },
];

/** deploy/docker-compose.yml */
export const SERVICES = [
  { name: "caddy", image: "sstpa-caddy:latest", role: "Serves the web application, terminates TLS, and proxies the API", ports: "80, 443", network: "edge, backend" },
  { name: "backend", image: "my-backend:latest", role: "Go REST API", ports: "8080, internal", network: "backend" },
  { name: "neo4j", image: "neo4j:community", role: "Graph database", ports: "7687, internal", network: "backend" },
  { name: "otel-collector", image: "otel/opentelemetry-collector:latest", role: "Receives traces, metrics, and logs over OTLP", ports: "4317, 4318, 8888, internal", network: "backend" },
  { name: "prometheus", image: "prom/prometheus:latest", role: "Collects backend and collector metrics every 15 seconds", ports: "9090, internal", network: "backend" },
  { name: "tempo", image: "grafana/tempo:2.9.3", role: "Stores traces on a local volume", ports: "3200, 4317, internal", network: "backend" },
  { name: "grafana", image: "grafana/grafana:latest", role: "Displays metrics and traces at /grafana", ports: "3000, internal", network: "backend" },
];

/** Counts returned by the V3 backend for the bundled seed files. */
export const REFERENCE_FRAMEWORKS = [
  { name: "MITRE EMB3D 2.0.1", items: 230 },
  { name: "MITRE ATT&CK Enterprise and ICS 19.1", items: 120 },
  { name: "NIST SP 800-53 Rev. 5", items: 108 },
  { name: "MITRE ATLAS 5.4", items: 58 },
  { name: "Cyber Resiliency Engineering Framework", items: 29 },
  { name: "CNSSI 1253", items: 12 },
  { name: "Cyber Survivability Attributes", items: 11 },
];
