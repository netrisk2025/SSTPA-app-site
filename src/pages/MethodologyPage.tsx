import { ArrowLink, Cta, DataTable, PageHeader, Section } from "../components/Ui";
import { METHOD_STEPS, WHITE_PAPER } from "../data/site";
import { toolBySlug } from "../data/tools";
import { Link, usePageMeta } from "../router";

const LOSS_TABLE = [
  ["Meaning", "An unacceptable outcome for stakeholders", "The effort an attacker needs to violate one assurance on one asset in one environment"],
  ["Larger value", "A worse outcome", "A harder attack under the stated assumptions"],
  ["Representation", "A statement of the outcome to prevent", "An attack tree with the violation at its root"],
  ["Role in the analysis", "Sets priorities and hazards", "Measures resistance and supports residual-risk decisions"],
];

export function MethodologyPage() {
  usePageMeta("Methodology — SSTPA Tools", "The fourteen-step SSTPA systems security engineering workflow from version 17 of the methodology white paper, with the SSTPA Tools V3 tool used at each step.");
  return (
    <>
      <PageHeader
        tag="White paper version 17 · 4 October 2026"
        title="SSTPA methodology"
        actions={<><Cta href={WHITE_PAPER} icon="download">Download the white paper</Cta><Cta href="/terminology" kind="tertiary">Terminology</Cta></>}
      >
        <p>
          System Security-Theoretic Process Analysis is a systems security engineering method centered on assets. It connects
          system behavior and control to security requirements, attacker effort, and the evidence behind an acceptance decision.
        </p>
      </PageHeader>
      <Section
        title="Foundations"
        intro={<p>SSTPA builds on STPA, developed at MIT by Nancy Leveson and John Thomas, and on systems security engineering practice.</p>}
      >
        <div className="prose">
          <p>
            STPA explains losses as failures to enforce constraints on system behavior, including cases in which no component
            has failed. SSTPA applies that reasoning to assets, their required assurances, and an adversary. It examines how each
            asset is held, transported, and used across operating states and environments.
          </p>
          <p>The two methods define loss differently. SSTPA records stakeholder consequences separately from attacker effort.</p>
        </div>
        <DataTable caption="Loss in STPA and in SSTPA" head={["Property", "Loss in STPA", "Loss in SSTPA"]} rows={LOSS_TABLE} />
      </Section>
      <Section
        title="Fourteen-step workflow"
        tone="layer"
        intro={<p>The steps follow sections 6.1 through 6.14 of the white paper. They express dependencies, and the analysis returns to earlier steps when evidence or design changes.</p>}
      >
        <ol className="method-list">
          {METHOD_STEPS.map((step, index) => (
            <li key={step.id} id={step.id}>
              <span className="method-number mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <dl>
                  <div><dt>Output</dt><dd>{step.output}</dd></div>
                  <div>
                    <dt>Tools</dt>
                    <dd className="link-row">
                      {step.tools.map((slug) => <Link key={slug} href={`/tools/${slug}`}>{toolBySlug(slug)!.name}</Link>)}
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Scope and closure">
        <div className="prose">
          <p>
            Asset identification and valuation come from stakeholders and domain specialists. SSTPA does not replace functional
            design, configuration management, or the authority responsible for certification.
          </p>
          <p>
            An analysis is ready for a decision when its coverage of states, environments, interactions, and attack strategies has
            been justified, and every residual vulnerability has a documented disposition. The result applies to the stated
            configuration, assumptions, and evidence.
          </p>
          <ArrowLink href={WHITE_PAPER} icon="download">SSTPA methodology white paper, version 17 (Word)</ArrowLink>
        </div>
      </Section>
    </>
  );
}
