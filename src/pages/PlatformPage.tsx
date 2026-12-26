import { useState } from "react";
import { Screenshot } from "../components/Screenshot";
import { ArrowLink, Cta, DataTable, PageHeader, Section, Tabs, tabId } from "../components/Ui";
import { usePageMeta } from "../router";

const APPEARANCES = {
  light: { image: "v3-workspace-light", alt: "Workspace in light appearance with the architecture outline and SysML 2.0 text", caption: "Light appearance showing the Fire Detection Payload architecture outline and the SysML 2.0 model text panel." },
  dark: { image: "v3-workspace-dark", alt: "Workspace in dark appearance with the data drawer open on the Fire Detection Payload", caption: "Dark appearance showing the Fire Detection Payload data drawer." },
};

const REGIONS = [
  ["Toolbar", "Displays the capability-to-system breadcrumb, global search, backend connection status, messages, theme toggle, settings, and active user."],
  ["Sidebar", "Lists the active System of Interest, child systems, and 17 add-on tools across four collapsible groups."],
  ["Document area", "Hosts one tab per open tool, with optional side-by-side split view."],
  ["Data drawer", "Edits properties and relationships for the selected node and stages changes before commit."],
  ["Model text panel", "Displays SysML 2.0 or KerML 1.0 text for the System of Interest or current selection."],
];

const FEATURES = [
  { title: "Tabs, split view, and pop-out windows", text: "Each tool opens in a tab. Split view places two tools side by side, and Pop Out moves the active tool to its own window." },
  { title: "Data drawer", text: "Property and relationship edits are staged in the drawer. Before a commit, a dialog lists the changes and any validation errors." },
  { title: "Command palette", text: "Press Ctrl+K or ⌘K to search tools, systems, and nodes across the active model." },
  { title: "Appearance", text: "The workspace follows the operating system setting or a fixed light or dark appearance. Diagrams use the same setting." },
  { title: "Model text", text: "The text can be read, edited, copied, and downloaded. Edited text is validated before the backend accepts it." },
  { title: "Example reset", text: "The FireSat example can be restored to its original state from the workspace." },
];

const LAUNCH = [
  { title: "Connect", text: "The launcher checks for the backend on port 8080 of the local machine and starts it when it is not running." },
  { title: "Authenticate", text: "The first launch registers the Root Admin account. Later launches ask for a user name and password, and the backend verifies the SHA-384 password hash." },
  { title: "Hand off", text: "The launcher passes the session to the workspace through standard input. It writes no password, command-line token, or credential file." },
  { title: "Shut down", text: "When the workspace closes, the launcher revokes the session, stops only the server it started, and waits up to 30 seconds." },
];

export function PlatformPage() {
  usePageMeta("Platform — SSTPA Tools", "The SSTPA Tools V3 desktop workspace: tabs, split view, pop-out windows, data drawer, command palette, model text, and startup launcher.");
  const [appearance, setAppearance] = useState<keyof typeof APPEARANCES>("light");
  const view = APPEARANCES[appearance];
  return (
    <>
      <PageHeader
        tag="Platform"
        title="Unified desktop workspace"
        actions={<><Cta href="/tools">Tool catalog</Cta><Cta href="/deployment" kind="tertiary">Installation guide</Cta></>}
      >
        <p>
          SSTPA Tools runs as a Tauri 2 desktop application. The architecture outline, property editor, model text panel,
          and all 17 add-on tools share one window and one active System of Interest.
        </p>
      </PageHeader>
      <section className="band band-layer band-media">
        <div className="container">
          <Tabs
            items={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]}
            value={appearance}
            onChange={setAppearance}
            label="Workspace appearance"
            panelId="appearance"
          />
          <div id="appearance" role="tabpanel" aria-labelledby={tabId("appearance", appearance)}>
            <Screenshot image={view.image} alt={view.alt} caption={view.caption} priority />
          </div>
        </div>
      </section>
      <Section title="Window layout" intro={<p>The workspace frame remains consistent across every tool.</p>}>
        <DataTable caption="Regions of the workspace window" head={["Region", "Contents"]} rows={REGIONS} />
      </Section>
      <Section title="Workspace capabilities" tone="layer">
        <div className="definition-grid">
          {FEATURES.map((feature) => (
            <article key={feature.title}><h3>{feature.title}</h3><p>{feature.text}</p></article>
          ))}
        </div>
      </Section>
      <Section
        title="Startup launcher"
        intro={<p>A separate Tauri application starts the backend, signs the user in, and opens the workspace.</p>}
      >
        <ol className="step-list">
          {LAUNCH.map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>
          ))}
        </ol>
        <ArrowLink href="/tools/workspace">Workspace specification</ArrowLink>
      </Section>
    </>
  );
}
