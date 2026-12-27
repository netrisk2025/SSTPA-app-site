import { LICENSE_URL, REPO_URL, WHITE_PAPER } from "../data/site";
import { Link } from "../router";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { href: "/platform", label: "Desktop workspace" },
      { href: "/architecture#graph", label: "Graph and commit pipeline" },
      { href: "/architecture#translation", label: "Model translation" },
      { href: "/architecture#sustainment", label: "Reference sustainment" },
    ],
  },
  {
    title: "Workbench tools",
    links: [
      { href: "/tools", label: "All tools" },
      { href: "/tools/requirements", label: "Requirements" },
      { href: "/tools/trace", label: "Trace" },
      { href: "/tools/loss", label: "Loss" },
      { href: "/tools/goalkeeper", label: "Goal Keeper" },
    ],
  },
  {
    title: "Methodology",
    links: [
      { href: "/methodology", label: "Fourteen-step workflow" },
      { href: "/terminology", label: "Terminology" },
      { href: WHITE_PAPER, label: "White paper, version 17" },
    ],
  },
  {
    title: "Deployment and source",
    links: [
      { href: "/deployment", label: "Installation guide" },
      { href: "/deployment#development", label: "Developer quick start" },
      { href: "/architecture#services", label: "Services" },
      { href: REPO_URL, label: "SSTPA-ToolsV3 on GitHub" },
      { href: LICENSE_URL, label: "License (MIT-NoClaude-OpenAI-1.0)" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container">
        <Link href="/" className="footer-brand" aria-label="SSTPA Tools home"><BrandLogo height={28} /></Link>
        <nav className="footer-columns" aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <section className="footer-license" aria-labelledby="footer-license-heading">
          <div className="footer-license-body">
            <p className="footer-license-tag mono">Source-available license · MIT-NoClaude-OpenAI-1.0</p>
            <h2 id="footer-license-heading">MIT + No Anthropic + No OpenAI License</h2>
            <p>
              SSTPA Tools V3 is released under the MIT + No Claude or OpenAI License
              (<span className="mono">LicenseRef-MIT-NoClaude-OpenAI-1.0</span>). Anyone may use, copy, modify,
              distribute, and sell the software under permissive MIT terms, except Anthropic, PBC and OpenAI
              (including their affiliates, personnel, crawlers, and training pipelines), to whom no rights are granted.
            </p>
          </div>
          <Link href={LICENSE_URL} className="footer-license-link">
            Read LICENSE on GitHub
            <Icon name="external" size={16} />
          </Link>
        </section>
        <div className="footer-legal">
          <p>© 2025–2026 Nicholas Triska. Licensed under MIT-NoClaude-OpenAI-1.0 (LicenseRef-MIT-NoClaude-OpenAI-1.0).</p>
          <p>Users retain full ownership of all models, data, and reports generated with SSTPA Tools.</p>
        </div>
      </div>
    </footer>
  );
}
