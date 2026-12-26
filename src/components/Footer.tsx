import { REPO_URL, WHITE_PAPER } from "../data/site";
import { Link } from "../router";
import { BrandLogo } from "./BrandLogo";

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
        <div className="footer-legal">
          <p>© 2025–2026 Nicholas Triska. All rights reserved. SSTPA Tools is proprietary software, licensed under contractual terms provided by the author.</p>
          <p>Users retain ownership of the data and reports they generate during legitimate use of the software, except for embedded proprietary schemas and templates.</p>
        </div>
      </div>
    </footer>
  );
}
