/**
 * Catalog of the main workspace and the 17 add-on tools.
 *
 * Groups, notation, model text authority, node contexts and export formats follow
 * `frontend/src/domain/manifests.ts` in SSTPA Tools V3. Modes are the mode names
 * in the V3 interface. Behavior follows the SRS V7 tool sections.
 */
export type ToolGroup =
  | "Workspace"
  | "Explore & Spec"
  | "Security Analysis"
  | "Assurance & Output"
  | "Stewardship";

export const TOOL_GROUPS: ToolGroup[] = [
  "Workspace",
  "Explore & Spec",
  "Security Analysis",
  "Assurance & Output",
  "Stewardship",
];

export type ModelText = "Read and edit" | "Read only" | "On demand, read only" | "None";

export interface Tool {
  slug: string;
  name: string;
  group: ToolGroup;
  /** One sentence for tables and the explorer. */
  summary: string;
  /** Opening paragraph of the specification page. */
  description: string;
  notation: string;
  languages: string;
  modelText: ModelText;
  modelTextNote: string;
  modes: { name: string; text: string }[];
  capabilities: { title: string; text: string }[];
  /** Node types that open the tool directly on the selection. */
  contexts: string;
  exports: string[];
  image: string;
  imageAlt: string;
  caption: string;
}

export const TOOLS: Tool[] = [
  {
    slug: "workspace",
    name: "Workspace",
    group: "Workspace",
    summary: "Architecture outline, property editing, and model text for one System of Interest.",
    description:
      "The workspace opens on a System of Interest and lists its environments, connections, interfaces, functions, elements, purposes, states, and assets. Every add-on tool opens as a tab in the same window and reads the same graph.",
    notation: "SysML 2.0 and KerML 1.0 outline",
    languages: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "The model text panel switches between SysML 2.0 and KerML 1.0, and between the whole System of Interest and the current selection.",
    modes: [
      { name: "Main Architecture", text: "Lists the primary nodes of the System of Interest by type, each with its SysML 2.0 or KerML 1.0 keyword and identifier." },
      { name: "Data Drawer", text: "Edits the properties and relationships of one node. Changes stay staged until they are committed." },
      { name: "Model Text", text: "Shows the same model as text, with a read view, an edit view, copy, and download." },
    ],
    capabilities: [
      { title: "Tabs, split view, and pop-out windows", text: "Two tools can share the window side by side, and a tool can move to its own window for a second display." },
      { title: "Command palette", text: "Ctrl+K or ⌘K searches tools, systems, and nodes by name or identifier." },
      { title: "Staged commits", text: "A confirmation dialog previews the changes before the backend applies them in one transaction." },
      { title: "Light and dark appearance", text: "The workspace follows the operating system or a fixed light or dark setting." },
    ],
    contexts: "All 39 node types",
    exports: ["SysML 2.0", "KerML 1.0"],
    image: "v3-workspace-light",
    imageAlt: "SSTPA Tools workspace showing the Fire Detection Payload architecture outline beside its SysML 2.0 text",
    caption: "Fire Detection Payload (SYS_1.1.2_0) architecture outline beside generated SysML 2.0 text.",
  },
  {
    slug: "navigator",
    name: "Navigator",
    group: "Explore & Spec",
    summary: "Browses the capability and system hierarchy, sets the System of Interest, and clones nodes.",
    description:
      "Navigator draws the project from its capability down through every tier of system. It is the only tool that changes the System of Interest, and it also locates nodes in other systems for association or cloning.",
    notation: "SysML 2.0 packages and parts",
    languages: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    modelTextNote: "The panel shows the selected node and its displayed neighborhood in the language of that node.",
    modes: [
      { name: "SoI Selection", text: "Selects a system and, after confirmation, makes it the System of Interest for every open panel." },
      { name: "Association", text: "Returns a node from another system to the calling tool, for example an external connection for a local interface." },
      { name: "Search / Locate", text: "Finds nodes by identifier, UUID, name, or description, with a type filter and an exact-match option." },
      { name: "Clone", text: "Copies a node into the System of Interest with new identifiers, either alone or with its requirements." },
    ],
    capabilities: [
      { title: "Three hierarchy scopes", text: "The diagram can show systems only, systems with primary nodes, or the full set of nodes." },
      { title: "Path to root", text: "The inspector lists every ancestor of the selected node up to the capability." },
      { title: "Source protection", text: "Cloning never modifies the source system. Relationships are stripped, and cloned requirements are marked as orphans." },
    ],
    contexts: "All 39 node types",
    exports: ["PNG", "SVG", "SysML 2.0", "KerML 1.0"],
    image: "v3-navigator-sysml",
    imageAlt: "Navigator showing the FireSat hierarchy from the capability to the payload subsystems",
    caption: "FireSat system hierarchy from CAP_0 through SYS_1.1.2_0, with the inspector tracing the payload path to root.",
  },
  {
    slug: "requirements",
    name: "Requirements",
    group: "Explore & Spec",
    summary: "Requirement hierarchy, allocation, verification, and orphan or barren gap filters.",
    description:
      "The Requirements tool manages requirement statements, their parents, the entities that bear them, and the verifications that check them. Requirements appear as SysML 2.0 requirement and verification compartments.",
    notation: "SysML 2.0 requirement diagram",
    languages: "SysML 2.0",
    modelText: "Read and edit",
    modelTextNote: "Edits may change requirement nodes and their parentage, allocation, and verification relationships.",
    modes: [
      { name: "Hierarchy", text: "Shows a requirement with a set number of parent tiers above it and child tiers below it." },
      { name: "Allocation", text: "Shows one entity with all of the requirements allocated to it." },
    ],
    capabilities: [
      { title: "Orphan and barren filters", text: "An orphan has no parent requirement. A barren requirement has no child, or no bearer other than the purpose." },
      { title: "Tier numbering", text: "A requirement's tier is the distance from the project to the system that owns it." },
      { title: "Cross-system parentage", text: "A requirement can have a parent in another branch when the backend confirms that no cycle would result." },
    ],
    contexts: "Opened from the tool list",
    exports: ["PNG", "SVG", "SysML 2.0"],
    image: "v3-requirements-sysml",
    imageAlt: "Requirements tool showing the payload requirement hierarchy with verification compartments",
    caption: "Payload requirements with SysML 2.0 verification compartments and barren-requirement flags in the list.",
  },
  {
    slug: "usecase",
    name: "Use-Case",
    group: "Explore & Spec",
    summary: "Mission threads, actors, and participating interfaces and functions, with nine completeness checks.",
    description:
      "The Use-Case tool defines mission threads for the System of Interest. Each use case records its actors, preconditions, postconditions, and flows, and links to the interfaces and functions that take part.",
    notation: "SysML 2.0 use case diagram",
    languages: "SysML 2.0",
    modelText: "Read and edit",
    modelTextNote: "Edits may change use case properties and the include, involve, and extend relationships.",
    modes: [
      { name: "List", text: "Lists the use cases of the System of Interest with their completeness counts." },
      { name: "Edit", text: "Edits the diagram, the actors, and the statement, condition, and flow properties." },
      { name: "Validation", text: "Reports missing participants, actors without an interface, and participants without requirements." },
      { name: "Export", text: "Presents the diagram and exports one use case or the full set." },
    ],
    capabilities: [
      { title: "Nine completeness conditions", text: "Each commit recomputes whether a use case has actors, interfaces, functions, requirements, conditions, and a normal flow." },
      { title: "Typed actors", text: "Actors are human, system, external system, device, or organization, and each links to at least one interface." },
      { title: "Requirement placement", text: "Requirements attach to the participating functions and interfaces, never to the use case itself." },
    ],
    contexts: "UseCase, Purpose, System, SystemFunction, Interface",
    exports: ["PNG", "SVG", "JSON", "Markdown", "SysML 2.0"],
    image: "v3-usecase-sysml",
    imageAlt: "Use-Case tool showing the Report a wildfire diagram and its property inspector",
    caption: "Report a wildfire (UC_1.1.2_1) in Edit mode with an external actor, included use case, three performed functions, and property inspector.",
  },
  {
    slug: "state",
    name: "State",
    group: "Explore & Spec",
    summary: "States and guarded transitions, including transitions that a countermeasure requires.",
    description:
      "The State tool draws the state machine of the System of Interest. Each transition records its trigger, guard, rationale, and priority, and states whether a function or a countermeasure requires it.",
    notation: "SysML 2.0 state transition diagram",
    languages: "SysML 2.0",
    modelText: "Read and edit",
    modelTextNote: "Edits may change states and transitions. Environment validity is shown here and edited in Context.",
    modes: [
      { name: "Diagram", text: "Shows and edits all states and transitions of the System of Interest." },
      { name: "Context", text: "Centers the diagram on a related state, countermeasure, hazard, or requirement." },
      { name: "Criteria / Relationships", text: "Shows transition criteria, lifecycle order, and environment validity." },
    ],
    capabilities: [
      { title: "Three transition kinds", text: "A transition is functional, required by a countermeasure, or both. Line style and color identify the kind." },
      { title: "Countermeasure reference", text: "A transition required by a countermeasure must name that countermeasure before it can be committed." },
      { title: "Lifecycle sequence", text: "The order assigned to each state supplies the starting sequence for ordered gates in the Loss tool." },
    ],
    contexts: "System, State, Countermeasure, Hazard, Requirement",
    exports: ["PNG", "SVG", "SysML 2.0"],
    image: "v3-state-sysml",
    imageAlt: "State tool showing the Standby, Imaging, Safe Mode, and Downlink states with labeled transitions",
    caption: "The four payload states. Green transitions to Safe Mode are required by countermeasures.",
  },
  {
    slug: "flow",
    name: "Flow",
    group: "Explore & Spec",
    summary: "Functional flows and STPA control loops drawn from the same functions and interfaces.",
    description:
      "The Flow tool models how functions exchange information, material, or energy. The same functions can then be cast into an STPA control structure with a control algorithm, a process model, control actions, feedback, and a controlled process.",
    notation: "SysML 2.0 flows and KerML 1.0 control structures",
    languages: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "Functional Flow uses SysML 2.0. STPA Control Flow uses KerML 1.0.",
    modes: [
      { name: "Functional Flow", text: "Connects functions and interfaces with physical and logical flow properties." },
      { name: "STPA Control Flow", text: "Shows the control loop: the algorithm generates actions, the process produces feedback, and feedback informs the process model." },
    ],
    capabilities: [
      { title: "Role casting", text: "A function can act as a control algorithm, a controlled process, or a process model. An interface cannot act as a process model." },
      { title: "Hazard and countermeasure links", text: "Hazards attach to control actions, and countermeasures attach to feedback." },
      { title: "Countermeasure overlay", text: "The overlay marks the flows that a countermeasure affects." },
    ],
    contexts: "SystemFunction, Interface, FunctionalFlow, ControlStructure and its five role nodes",
    exports: ["PNG", "SVG", "SysML 2.0", "KerML 1.0"],
    image: "v3-flow-stpa",
    imageAlt: "Flow tool in STPA Control Flow mode showing the Exposure control loop",
    caption: "Exposure control loop (CS_1.1.2_1) showing the control algorithm, control action, controlled process, feedback, process model, and linked hazard.",
  },
  {
    slug: "connection",
    name: "Connection",
    group: "Explore & Spec",
    summary: "Connections between systems, their participating ports, and their protocol and flow properties.",
    description:
      "The Connection tool shows how interfaces on different systems join. Each connection records its type, protocol, OSI layer, directionality, timing class, security class, and payload.",
    notation: "SysML 2.0 connections and ports",
    languages: "SysML 2.0",
    modelText: "Read and edit",
    modelTextNote: "The panel shows the selected connection with its port ends and attributes.",
    modes: [
      { name: "Selection", text: "Chooses one or more connections from the project, listed by tier and system." },
      { name: "Filtering", text: "Limits the canvas by system tier, connection property, or OSI layer." },
      { name: "Display", text: "Shows the selected connections and edits their participants and ownership." },
    ],
    capabilities: [
      { title: "Participation across systems", text: "An interface can join a connection that another system owns." },
      { title: "Physical and logical flow", text: "Each port records its physical type, logical layer, protocol, and timing class." },
      { title: "Inherited criticality", text: "A connection inherits criticality from the traced interfaces that take part in it." },
    ],
    contexts: "Interface, Connection",
    exports: ["SysML 2.0"],
    image: "v3-connection-sysml",
    imageAlt: "Connection tool with CNN_1.1.2_1 Detection Downlink selected between Fire Detection Payload and Ground Receiving Station, with its SysML 2.0 connection inspector open",
    caption: "CNN_1.1.2_1 Detection Downlink selected in Display mode with its SysML 2.0 connection inspector open, showing S-band radio and CCSDS Space Packet attributes.",
  },
  {
    slug: "assets",
    name: "Asset Manager",
    group: "Security Analysis",
    summary: "Assets, criticality, assurances, regimes, and the losses and root goals they generate.",
    description:
      "Asset Manager records what the system must protect. Each asset carries its criticality, its required assurances, and its governing regimes, and links to the losses and root assurance goals that follow from them.",
    notation: "KerML 1.0 features and connectors",
    languages: "KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "The panel shows the selected assets with their regimes, losses, and root goals.",
    modes: [
      { name: "Table", text: "Lists assets with their type, criticality, assurances, regimes, allocations, losses, and findings." },
      { name: "Detail", text: "Edits one asset and shows the status of its attack trees and root goal." },
      { name: "Regime", text: "Maintains regime templates and copies them to individual assets." },
      { name: "Validation", text: "Reports missing relationships, losses without an environment, and invalidated attack trees." },
    ],
    capabilities: [
      { title: "Loss and goal generation", text: "A commit creates one loss and one root goal for each pair of criticality and assurance that lacks them." },
      { title: "Primary and derived assets", text: "A derived asset inherits criticality from its primary asset and can add its own assurances." },
      { title: "No silent deletion", text: "Removing a criticality or assurance names the unsupported losses in a warning and leaves them in the model." },
    ],
    contexts: "System, Asset, Interface, SystemFunction, Component, State, Environment",
    exports: ["KerML 1.0"],
    image: "v3-assets-kerml",
    imageAlt: "Asset Manager showing two FireSat assets with KerML 1.0 connectors to their losses, root goals, and regimes",
    caption: "Fire Detection Telemetry and Command Signing Keys listed in Table mode with their KerML 1.0 loss, regime, and root goal hierarchy.",
  },
  {
    slug: "context",
    name: "Context",
    group: "Security Analysis",
    summary: "Environments, the states valid in each one, and the environment assigned to every loss.",
    description:
      "The Context tool defines the environments in which the system operates. It records which states are valid in each environment, associates hazards, and gives each loss the single environment in which it is evaluated.",
    notation: "SysML 2.0 environments and KerML 1.0 connectors",
    languages: "SysML 2.0, KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "Environments use SysML 2.0. Hazards, state validity, and loss allocation use KerML 1.0.",
    modes: [
      { name: "Environment Detail", text: "Edits one environment, its valid states, and its hazards." },
      { name: "State–Environment Matrix", text: "Assigns states to environments in a grid and sets the lifecycle sequence." },
      { name: "Loss Allocation", text: "Assigns an environment to each loss and generates the missing combinations." },
    ],
    capabilities: [
      { title: "One environment per loss", text: "The backend rejects a second environment on the same loss." },
      { title: "Generate Missing", text: "The tool lists each missing combination of asset, criticality, assurance, and environment before it creates the losses and goals." },
      { title: "Shared state order", text: "The sequence set here orders the states in the Trace and Loss tools." },
    ],
    contexts: "System, Environment, State, Loss, Asset, Hazard",
    exports: ["Markdown", "CSV", "SysML 2.0", "KerML 1.0"],
    image: "v3-context-matrix",
    imageAlt: "Context tool in the State–Environment Matrix view mapping four payload states and their sequence numbers across two operating environments",
    caption: "State–Environment Matrix assigning lifecycle sequence numbers (0–3) and valid states across Ground Integration & Test Environment and Payload Operating Environment.",
  },
  {
    slug: "trace",
    name: "Trace",
    group: "Security Analysis",
    summary: "Matrix of where each asset is held, transported, or used in every state.",
    description:
      "The Trace tool records asset exposure for one asset at a time. Rows are interfaces, functions, and elements. Columns are states. Each cell states whether the entity holds, transports, or uses the asset in that state.",
    notation: "KerML 1.0 Holds, Transports, and Uses connectors",
    languages: "KerML 1.0",
    modelText: "Read only",
    modelTextNote: "The panel shows current trace connectors. Changes are made in the matrix.",
    modes: [
      { name: "Trace Entry", text: "Assigns H, T, or U to each cell and shows whether every entity is ready for loss analysis." },
      { name: "Validation", text: "Reports untraced entities, invalidated relationships, and losses with partial trace data." },
      { name: "Criticality Review", text: "Lists the assets that contribute each criticality flag to an entity." },
      { name: "New Entity", text: "Adds an interface, function, element, or state without leaving the tool." },
      { name: "Export", text: "Writes the matrix, the analysis report, and the criticality source report." },
    ],
    capabilities: [
      { title: "Six-phase atomic commit", text: "One transaction supersedes old traces, adds new ones, recomputes criticality, updates connections, generates requirements, and marks orphans." },
      { title: "Generated protection requirements", text: "Each traced entity receives a SHALL statement for every assurance on the asset." },
      { title: "Trace history", text: "Replaced relationships are marked superseded and stay in the graph." },
    ],
    contexts: "System, Asset, Interface, SystemFunction, Component, State",
    exports: ["CSV", "Markdown", "JSON", "KerML 1.0"],
    image: "v3-trace-matrix",
    imageAlt: "Trace tool showing the exposure matrix of interfaces, functions, elements, and states for Fire Detection Telemetry",
    caption: "Trace matrix for Fire Detection Telemetry (AST_1.1.2_1) marking Hold (H), Transport (T), and Use (U) cells, with four entities ready for loss analysis.",
  },
  {
    slug: "attack",
    name: "Attack",
    group: "Security Analysis",
    summary: "Attacks against traced entities, arranged as strategy, tactic, and procedure.",
    description:
      "The Attack tool builds the set of attacks that the Loss tool draws from. Analysts write attacks or clone them from MITRE ATT&CK, ATLAS, and EMB3D, then link each one to the interface, function, or element it exploits.",
    notation: "KerML 1.0 features and connectors",
    languages: "KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "Cloned attacks carry an #externalref annotation with the framework, identifier, and source address.",
    modes: [
      { name: "Entity", text: "Lists interfaces, functions, and elements with their attacks and their readiness for loss analysis." },
      { name: "Hierarchy", text: "Shows all attacks as a tree of strategies, tactics, and procedures." },
    ],
    capabilities: [
      { title: "Three-level hierarchy", text: "Each attack has at most one parent, and the tree is limited to strategy, tactic, and procedure." },
      { title: "Clone from reference", text: "The clone copies the name, description, identifier, and source address into an editable project node." },
      { title: "Metric values", text: "Procedures hold the numeric values, such as cost or probability, that the attack tree evaluates." },
    ],
    contexts: "System, Attack, Interface, SystemFunction, Component, Asset, Loss",
    exports: ["CSV", "Markdown", "KerML 1.0"],
    image: "v3-attack-kerml",
    imageAlt: "Attack tool in Hierarchy mode showing two attack strategies with subordinate tactics and procedures",
    caption: "Two FireSat attack hierarchies in KerML 1.0 notation. Data Manipulation and Data from Local System carry #externalref links to ATT&CK T1565 and T1005.",
  },
  {
    slug: "loss",
    name: "Loss",
    group: "Security Analysis",
    summary: "Attack trees for one asset, one assurance, and one environment, with path and metric analysis.",
    description:
      "In SSTPA, a loss is the effort an attacker needs to violate one assurance on one asset in one environment. The Loss tool builds that attack tree from the trace, attack, and countermeasure data, then evaluates its paths and metrics.",
    notation: "KerML 1.0 AtAnd, AtOr, and AtSand connectors",
    languages: "KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "The Loss tool is the only tool permitted to change attack tree relationships.",
    modes: [
      { name: "Trace Coverage", text: "Shows which entities and states have trace data before a tree is built." },
      { name: "Attack Tree", text: "Builds and edits the tree with AND, OR, and sequential AND gates." },
      { name: "Path Analysis", text: "Lists root-to-leaf paths with their metric values and residual vulnerability status." },
    ],
    capabilities: [
      { title: "ELK layered layout", text: "A bundled layout worker arranges the tree downward or to the right and makes no network requests." },
      { title: "Exact path counts", text: "Paths are counted with arbitrary-precision integers. The tool lists up to 10,000 of them and states when the list is truncated." },
      { title: "Scalar and scenario metrics", text: "Scalar analysis bounds each metric independently. Scenario analysis keeps complete sets of values together, after the Amenaza attack tree model." },
      { title: "Residual vulnerabilities", text: "A leaf attack with no countermeasure is a residual vulnerability. Allowing it requires a written reason of at least 20 characters." },
      { title: "Capacity limits", text: "Warnings start at 800 nodes, depth 16, or width 40. The backend rejects trees beyond 1,000 nodes, depth 20, or width 50." },
    ],
    contexts: "System, Loss, Asset, Attack, Countermeasure, State, Interface, SystemFunction, Component, Environment",
    exports: ["PNG", "SVG", "CSV", "Markdown", "PDF", "JSON", "KerML 1.0"],
    image: "v3-loss-attack-tree",
    imageAlt: "Loss tool showing the attack tree for Dispatch based on a false hotspot with scalar metric bounds",
    caption: "Attack tree for Dispatch based on a false hotspot (LOS_1.1.2_1), tracing from the root loss through gates and attacks to countermeasure CM_1.1.2_1.",
  },
  {
    slug: "controls",
    name: "Controls",
    group: "Security Analysis",
    summary: "Control baselines from CNSSI 1253, overlays, survivability, and resilience, with tailoring.",
    description:
      "The Controls tool develops the security control baseline for the System of Interest. Confidentiality, integrity, and availability are categorized independently, and every selected control records the sources that selected it.",
    notation: "KerML 1.0 features and connectors",
    languages: "KerML 1.0",
    modelText: "Read and edit",
    modelTextNote: "The panel shows the baseline and its mapped security controls with their external references.",
    modes: [
      { name: "Categorization & Baseline", text: "Sets the three impact levels and overlays, then generates the candidate baseline." },
      { name: "Cyber Resilience (CREF)", text: "Selects resilience principles, techniques, and approaches with their rationale." },
      { name: "Cyber Survivability (CSA)", text: "Selects survivability attributes and records how each one applies." },
      { name: "CSA Expansion", text: "Expands the selected attributes and approaches into NIST SP 800-53 controls." },
      { name: "Tailoring & Mapping", text: "Tailors controls and maps each one to a project control and its requirements." },
      { name: "Traceability", text: "Follows a selection from design principle to control, countermeasure, and requirement." },
    ],
    capabilities: [
      { title: "Five baseline sources", text: "The baseline is the union of CNSSI 1253, overlays, survivability attributes, resilience approaches, and controls the analyst adds." },
      { title: "Mandatory tailoring rationale", text: "A control cannot be tailored out without a written reason, and it stays visible in the baseline." },
      { title: "Baseline status", text: "A baseline moves through draft, reviewed, baselined, and approved." },
    ],
    contexts: "System, ControlsBaseline, SecurityControl",
    exports: ["CSV", "Markdown", "KerML 1.0"],
    image: "v3-controls-baseline",
    imageAlt: "Controls tool in Tailoring & Mapping mode showing SC-8, SC-12, and SI-7 mapped to project controls",
    caption: "Payload control baseline (CBL_1.1.2_1) in Tailoring & Mapping mode showing SC-8, SC-12, and SI-7 with selection sources and mapped project controls.",
  },
  {
    slug: "reference",
    name: "Reference",
    group: "Security Analysis",
    summary: "Read-only catalogs from NIST, CNSS, and MITRE, with assignment to project nodes.",
    description:
      "The Reference tool browses the frameworks loaded into the read-only partition of the graph. Analysts can assign an item to a project node or clone it as an editable node that keeps its source reference.",
    notation: "KerML 1.0 #externalref annotations",
    languages: "KerML 1.0",
    modelText: "Read only",
    modelTextNote: "Licensed catalog content is not translated. The panel shows the annotation placed on the project node.",
    modes: [
      { name: "Research", text: "Browses a framework by hierarchy, type, identifier, or name without changing the project." },
      { name: "Assignment", text: "Links a compatible reference item to the selected project node." },
    ],
    capabilities: [
      { title: "Seven frameworks", text: "ATT&CK, ATLAS, EMB3D, NIST SP 800-53 Rev. 5, CNSSI 1253, CREF, and Cyber Survivability Attributes." },
      { title: "Source record", text: "The inspector shows the framework version, identifier, source address, license, and related items." },
      { title: "Protected data", text: "No tool can edit a reference item. Removing an assignment deletes only the link." },
    ],
    contexts: "SecurityControl, Component, System, Hazard, Attack, Countermeasure",
    exports: ["KerML 1.0"],
    image: "v3-reference-catalog",
    imageAlt: "Reference tool in Research mode with MITRE ATT&CK technique T0813 Denial of Control selected and its read-only inspector open",
    caption: "MITRE ATT&CK 19.1 AK_Technique list with T0813 Denial of Control selected and its read-only inspector displaying source URI, STIX metadata, and mitigation links.",
  },
  {
    slug: "goalkeeper",
    name: "Goal Keeper",
    group: "Assurance & Output",
    summary: "Assurance arguments in GSN Community Standard v3, linked to verification and loss evidence.",
    description:
      "Goal Keeper builds the assurance argument for an asset and its loss. Goals, strategies, solutions, contexts, assumptions, and justifications follow the core notation of the GSN Community Standard, version 3.",
    notation: "GSN Community Standard v3",
    languages: "GSN v3",
    modelText: "On demand, read only",
    modelTextNote: "The View menu opens the SysML 2.0 and KerML 1.0 equivalent in a dialog. The canvas stays in GSN.",
    modes: [
      { name: "Structure", text: "Edits the argument on the GSN canvas." },
      { name: "Evidence", text: "Lists each solution with its validation, verification, and loss evidence." },
      { name: "Validation", text: "Reports unsupported goals, solutions without evidence, unreachable nodes, and cycles." },
      { name: "Export", text: "Presents and exports the argument." },
    ],
    capabilities: [
      { title: "Unclipped statements", text: "Each symbol shows its identifier and its complete statement at every zoom level." },
      { title: "Evidence links", text: "A solution is complete only when it references a validation, a verification, or a loss." },
      { title: "Undeveloped goals", text: "The GSN diamond marks goals and strategies that still need support." },
      { title: "Stated limits", text: "Structural validity does not establish that the evidence is sufficient. That judgment stays with the reviewer." },
    ],
    contexts: "Asset, Loss, the six GSN node types, Validation, Verification",
    exports: ["PNG", "SVG", "JSON", "Markdown"],
    image: "v3-goalkeeper-gsn",
    imageAlt: "Goal Keeper showing a GSN version 3 assurance argument with goals, strategy, context, assumption, justification, and solution evidence",
    caption: "GSN v3 assurance argument for Fire Detection Telemetry (G_1.1.2_1). The diamond below S1 marks an undeveloped strategy, and Sn1 links to loss, validation, and verification evidence.",
  },
  {
    slug: "reports",
    name: "Reports",
    group: "Assurance & Output",
    summary: "Fifteen engineering, risk management, survivability, and resilience reports.",
    description:
      "The Reports tool writes documents from the current state of the graph. The catalog covers system descriptions, specifications, requirement gaps, control traceability, and risk management packages.",
    notation: "Document preview",
    languages: "SysML 2.0, KerML 1.0",
    modelText: "Read only",
    modelTextNote: "A report can include the SysML 2.0 and KerML 1.0 text as an appendix.",
    modes: [
      { name: "Report list", text: "Selects one of 15 report types for the System of Interest." },
      { name: "Preview", text: "Shows the generated report before it is exported or printed." },
    ],
    capabilities: [
      { title: "System reports", text: "System Description, System Specification, and Requirement-Traceability Gap Analysis." },
      { title: "Control reports", text: "Controls List, Security Requirements Traceability Matrix, RMF Data Package, Control Implementation Summary, Tailoring Report, and Overlay Report." },
      { title: "Survivability and resilience reports", text: "Cyber Survivability Attribute, cyber resilience, and survivability design reports with their control and requirement matrices." },
    ],
    contexts: "Opened from the tool list",
    exports: ["Text", "Markdown", "HTML", "Word", "PDF", "SysML 2.0", "KerML 1.0"],
    image: "v3-reports-md",
    imageAlt: "Reports tool listing all 15 report types and previewing the System Description for Fire Detection Payload",
    caption: "System Description preview for Fire Detection Payload (SYS_1.1.2_0) with Markdown, text, Word, PDF, and model appendix export controls.",
  },
  {
    slug: "messagecenter",
    name: "Message Center",
    group: "Stewardship",
    summary: "Direct messages and the change notices sent to the owners of modified nodes.",
    description:
      "Every node in the graph has an owner. When another user commits a change to that node, the backend writes a notice to the owner's mailbox. Users can also send direct messages that cite node identifiers.",
    notation: "Mailbox",
    languages: "None",
    modelText: "None",
    modelTextNote: "Messages are account data and are not part of the exported model.",
    modes: [
      { name: "Inbox", text: "Lists received messages with their subject, date, node identifier, sender, type, and status." },
      { name: "Sent", text: "Lists the messages the current user has sent." },
    ],
    capabilities: [
      { title: "Change notices", text: "Each notice lists the affected nodes, the action, and the commit that caused it." },
      { title: "Three message types", text: "Messages are direct, change notification, or system." },
      { title: "Recoverable deletion", text: "Deleting a message removes it from the user's list. An administrator can restore it." },
    ],
    contexts: "Opened from the toolbar or the tool list",
    exports: [],
    image: "v3-messagecenter",
    imageAlt: "Message Center inbox with the Welcome to SSTPA Tools system message open in the reading pane",
    caption: "Inbox with the \"Welcome to SSTPA Tools\" system message open in the reading pane.",
  },
  {
    slug: "admin",
    name: "Admin",
    group: "Stewardship",
    summary: "Accounts, mailboxes, node ownership, sandboxes, and backend status.",
    description:
      "The Admin tool is limited to administrators, and the backend checks the role on every request. It manages accounts and transfers ownership of project data without editing engineering content.",
    notation: "Tables",
    languages: "None",
    modelText: "None",
    modelTextNote: "Account data is not part of the exported model.",
    modes: [
      { name: "Accounts", text: "Creates, edits, suspends, reinstates, and disenrolls accounts." },
      { name: "Messages", text: "Reviews, transfers, restores, and deletes mailbox messages." },
      { name: "Ownership Transfer", text: "Moves owned nodes from one account to an active user." },
      { name: "Sandboxes", text: "Transfers or deletes sandboxes." },
      { name: "Backend Status", text: "Shows service status, database version, node counts, and active sessions." },
    ],
    capabilities: [
      { title: "Three roles", text: "Accounts are User, Admin, or Root Admin. Only active users can own project data." },
      { title: "Five-step disenrollment", text: "An account closes only after its nodes, sandboxes, and messages have been reassigned or removed." },
      { title: "Protected root account", text: "The Root Admin account cannot be suspended, disenrolled, or demoted." },
    ],
    contexts: "Administrators only",
    exports: ["CSV", "JSON", "PDF"],
    image: "v3-admin",
    imageAlt: "Admin tool in Accounts mode showing active User and Root Admin accounts",
    caption: "Accounts roster displaying roles, active status, activity timestamps, and CSV or JSON export controls.",
  },
];

export const ADD_ON_COUNT = TOOLS.length - 1;

export const toolBySlug = (slug: string) => TOOLS.find((tool) => tool.slug === slug);
export const toolsInGroup = (group: ToolGroup) => TOOLS.filter((tool) => tool.group === group);
export const screenshot = (image: string) => `/media/v3/${image}.png`;
