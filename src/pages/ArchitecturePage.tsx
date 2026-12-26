import { CodePanel } from "../components/CodePanel";
import { ServiceDiagram } from "../components/ServiceDiagram";
import { ArrowLink, Cta, DataTable, PageHeader, Section } from "../components/Ui";
import { COMMIT_LISTING } from "../data/listings";
import { REFERENCE_FRAMEWORKS, REPO_URL, SERVICES } from "../data/site";
import { usePageMeta } from "../router";

const COMPONENTS = [
  ["backend/", "Go 1.26 REST API with one commit pipeline, analysis engines, model translation, authentication, and Prometheus metrics"],
  ["frontend/", "React 19 and TypeScript workspace in Tauri 2, with SVG renderers for SysML 2.0, KerML 1.0, and GSN v3"],
  ["startup/", "Tauri 2 launcher for the backend, sign-in, and shutdown"],
  ["deploy/", "Docker Compose stack with seven services on two networks"],
  ["sustainment/", "Python 3.12 reference data pipeline with five stages"],
  ["example-data/", "FireSat model, validator, and seed files"],
  ["installer/", "Packaging scripts, SHA-256 manifests, and a CycloneDX inventory"],
];

const LABELS = [
  ["SysML 2.0", "16", "Project, Sandbox, System, Environment, Connection, Interface, SystemFunction, Component, State, Purpose, UseCase, Constraint, Requirement, Validation, Verification, FunctionalFlow"],
  ["KerML 1.0", "22", "Security, ControlStructure, ControlAlgorithm, ProcessModel, ControlAction, Feedback, ControlledProcess, Asset, DerivedAsset, Regime, Hazard, Loss, Attack, Countermeasure, SecurityControl, ControlsBaseline, and the six GSN node types"],
  ["Structure only", "1", "Perspective"],
];

const COMMIT_STEPS = [
  { title: "Authorize", text: "The backend checks the session, the user's role, and the relationships that the calling tool may change." },
  { title: "Validate", text: "Node properties, relationship endpoints, and cycles are checked. An expected version must match the stored one, and a manual attack tree edit must include it." },
  { title: "Apply and derive", text: "The change set, generated requirements, inherited criticality, and invalidated analyses are written in one transaction." },
  { title: "Notify", text: "Each owner of a node changed by another user receives a message that lists the nodes and the commit." },
];

const ENDPOINTS = [
  ["GET /api/model/sysml", "Exports a System of Interest, a capability, or a set of nodes as SysML 2.0"],
  ["GET /api/model/kerml", "Exports the same scopes as KerML 1.0, with optional trace history"],
  ["GET /api/model/profile", "Returns the SSTPA Profile library"],
  ["POST /api/model/validate", "Parses edited text and returns diagnostics and a summary of differences"],
  ["POST /api/model/commit", "Converts valid text to a change set and commits it"],
];

const PROFILE = [
  ["SSTPA Domain", "Classifiers, enumerations, and STPA control roles"],
  ["SSTPA Associations", "Typed connectors for the KerML relationships"],
  ["SSTPA Metadata", "Definitions of keywords such as #system, #environment, and #externalref"],
];

const STAGES = [
  ["1", "Acquire", "sstpa-ref-acquire", "Reads local sources, or HTTPS sources pinned by version or SHA-256"],
  ["2", "Normalize", "sstpa-ref-normalize", "Converts STIX 2.1, ATLAS YAML, OSCAL JSON, and crosswalk files to one intermediate form"],
  ["3", "Transform", "sstpa-ref-transform", "Produces graph nodes and relationships"],
  ["4", "Validate", "sstpa-ref-validate", "Loads the result into a temporary Neo4j database, or runs static checks offline"],
  ["5", "Package", "sstpa-ref-package", "Writes a versioned archive with its validation report"],
];

export function ArchitecturePage() {
  usePageMeta("Architecture — SSTPA Tools", "SSTPA Tools V3 architecture: Go backend, Neo4j graph, transactional commit pipeline, SysML 2.0 and KerML 1.0 translation, container services, and the reference data pipeline.");
  const total = REFERENCE_FRAMEWORKS.reduce((sum, framework) => sum + framework.items, 0);
  return (
    <>
      <PageHeader
        tag="Architecture"
        title="Backend, graph, and model translation"
        actions={<><Cta href="/deployment">Deployment guide</Cta><Cta href={REPO_URL} icon="external" kind="tertiary">Source on GitHub</Cta></>}
      >
        <p>
          A Go backend owns validation, analysis, model translation, and access control. It persists the engineering graph
          in Neo4j Community Edition and translates between graph records and standard SysML 2.0 and KerML 1.0 text.
        </p>
      </PageHeader>
      <Section title="Repository layout">
        <DataTable caption="Repository directories" head={["Directory", "Contents"]} rows={COMPONENTS} mono={[0]} />
      </Section>
      <Section
        id="graph"
        tone="layer"
        title="Graph and commit pipeline"
        intro={<p>The schema defines 39 canonical node types. Reference data occupies a separate read-only partition.</p>}
      >
        <DataTable caption="Node types by language" head={["Language", "Types", "Nodes"]} rows={LABELS} />
        <h3 className="subhead">One pipeline for engineering changes</h3>
        <p className="prose">
          Tools stage their edits and commit them as one change set. Trace, Loss, Controls, and model text have their own
          endpoints, which apply the same rules. The backend either applies the full change set or rejects it. A dry run returns the same validation result without writing to the graph.
        </p>
        <ol className="step-list">
          {COMMIT_STEPS.map((step) => <li key={step.title}><h4>{step.title}</h4><p>{step.text}</p></li>)}
        </ol>
        <CodePanel title="Commit request" code={COMMIT_LISTING} language="json" />
        <h3 className="subhead">Two store drivers</h3>
        <p className="prose">
          The Neo4j driver issues Cypher 25 statements for production use. An in-memory transactional driver supports
          development and tests. Both use the same validation, translation, and HTTP code.
        </p>
      </Section>
      <Section
        id="translation"
        title="SysML 2.0 and KerML 1.0 translation"
        intro={<p>G2M exports the graph to model text. M2G reads model text back to the graph.</p>}
      >
        <DataTable caption="Model translation endpoints" head={["Endpoint", "Function"]} rows={ENDPOINTS} mono={[0]} />
        <p className="prose">
          Each diagnostic reports line, column, rule identifier, and source excerpt. Deletions are rejected unless the request
          explicitly allows them. The backend <code>TestPerformance</code> suite verifies SysML 2.0 export of 5,000 nodes and
          20,000 relationships against the 2-second SRS target (completing in under 100 milliseconds), a 200-node subset export
          within 250 milliseconds, and a 2,000-line import within 1 second.
        </p>
        <h3 className="subhead">SSTPA Profile</h3>
        <p className="prose">
          Exported text imports a read-only library named SSTPA Profile, which is bound to schema version 7.0. The library
          contains three packages.
        </p>
        <DataTable caption="Packages in the SSTPA Profile" head={["Package", "Contents"]} rows={PROFILE} />
      </Section>
      <Section
        id="services"
        tone="layer"
        title="Services"
        intro={<p>Docker Compose runs seven containers. The backend network has no route outside the host.</p>}
      >
        <ServiceDiagram />
        <DataTable
          caption="Docker Compose services"
          head={["Service", "Image", "Function", "Ports", "Networks"]}
          rows={SERVICES.map((service) => [service.name, service.image, service.role, service.ports, service.network])}
          mono={[0, 1]}
        />
        <h3 className="subhead">Authentication and roles</h3>
        <p className="prose">
          The backend hashes passwords with SHA-384 and issues bearer tokens. It enforces three roles, User, Admin, and Root
          Admin, on each request.
        </p>
      </Section>
      <Section
        id="sustainment"
        title="Reference sustainment"
        intro={<p>The pipeline prepares reference catalogs on a development host for transfer to a disconnected network.</p>}
      >
        <DataTable caption="Pipeline stages" head={["Stage", "Name", "Command", "Function"]} rows={STAGES} mono={[2]} />
        <h3 className="subhead">Bundled catalog</h3>
        <p className="prose">
          The seed file contains {total} items from seven frameworks. It is a curated teaching subset. Tailoring and
          authorization decisions require the full source publications.
        </p>
        <DataTable
          caption="Items in the bundled reference catalog"
          head={["Framework", "Items"]}
          rows={REFERENCE_FRAMEWORKS.map((framework) => [framework.name, framework.items])}
        />
        <ArrowLink href="/tools/reference">Reference tool specification</ArrowLink>
      </Section>
    </>
  );
}
