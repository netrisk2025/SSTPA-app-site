import { Icon } from "../components/Icon";
import { Screenshot } from "../components/Screenshot";
import { DataTable, Section } from "../components/Ui";
import { METHOD_STEPS } from "../data/site";
import { TOOLS, type Tool } from "../data/tools";
import { Link, usePageMeta } from "../router";

export function ToolPage({ tool }: { tool: Tool }) {
  usePageMeta(`${tool.name} — SSTPA Tools`, tool.description);
  const index = TOOLS.indexOf(tool);
  const previous = TOOLS[index - 1];
  const next = TOOLS[index + 1];
  const steps = METHOD_STEPS.map((step, position) => ({ ...step, number: position + 1 })).filter((step) => step.tools.includes(tool.slug));
  return (
    <>
      <header className="page-header tool-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/tools">Tools</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{tool.name}</span>
          </nav>
          <div className="grid">
            <div className="page-header-main">
              <p className="tag">{tool.group}</p>
              <h1>{tool.name}</h1>
            </div>
            <div className="page-header-side"><p className="lead">{tool.description}</p></div>
          </div>
        </div>
      </header>
      <section className="band band-layer band-media">
        <div className="container">
          <Screenshot image={tool.image} alt={tool.imageAlt} caption={tool.caption} priority />
        </div>
      </section>
      <Section title="Specification">
        <DataTable
          caption={`${tool.name} specification`}
          head={["Property", "Value"]}
          rows={[
            ["Notation", tool.notation],
            ["Model languages", tool.languages],
            ["Model text", <>{tool.modelText}. {tool.modelTextNote}</>],
            ["Opens from", tool.contexts],
            ["Exports", tool.exports.join(", ") || "None"],
            ...(steps.length
              ? [[
                  "Methodology",
                  <ul className="plain-list">
                    {steps.map((step) => (
                      <li key={step.id}><Link href={`/methodology#${step.id}`}>Step {step.number}. {step.title}</Link></li>
                    ))}
                  </ul>,
                ]]
              : []),
          ]}
        />
      </Section>
      <Section title={tool.slug === "workspace" ? "Views" : "Modes of operation"} tone="layer">
        <DataTable caption={`${tool.name} modes`} head={["Mode", "Function"]} rows={tool.modes.map((mode) => [mode.name, mode.text])} />
      </Section>
      <Section title="Capabilities">
        <div className="definition-grid">
          {tool.capabilities.map((capability) => (
            <article key={capability.title}><h3>{capability.title}</h3><p>{capability.text}</p></article>
          ))}
        </div>
      </Section>
      <nav className="pager" aria-label="Tools">
        <div className="container">
          {previous ? (
            <Link href={`/tools/${previous.slug}`} rel="prev">
              <Icon name="arrowLeft" /><span><small>Previous</small>{previous.name}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/tools/${next.slug}`} rel="next" className="pager-next">
              <span><small>Next</small>{next.name}</span><Icon name="arrowRight" />
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
