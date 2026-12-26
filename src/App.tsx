import { useEffect, type ReactNode } from "react";
import { Footer } from "./components/Footer";
import { Masthead } from "./components/Masthead";
import { toolBySlug } from "./data/tools";
import { ArchitecturePage } from "./pages/ArchitecturePage";
import { DeploymentPage } from "./pages/DeploymentPage";
import { HomePage } from "./pages/HomePage";
import { MethodologyPage } from "./pages/MethodologyPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PlatformPage } from "./pages/PlatformPage";
import { TerminologyPage } from "./pages/TerminologyPage";
import { ToolPage } from "./pages/ToolPage";
import { ToolsPage } from "./pages/ToolsPage";
import { usePath } from "./router";

const PAGES: Record<string, () => ReactNode> = {
  "/": () => <HomePage />,
  "/platform": () => <PlatformPage />,
  "/tools": () => <ToolsPage />,
  "/methodology": () => <MethodologyPage />,
  "/architecture": () => <ArchitecturePage />,
  "/terminology": () => <TerminologyPage />,
  "/vocabulary": () => <TerminologyPage />,
  "/deployment": () => <DeploymentPage />,
  "/installation": () => <DeploymentPage />,
};

function resolve(path: string): ReactNode {
  if (Object.hasOwn(PAGES, path)) return PAGES[path]();
  const tool = path.startsWith("/tools/") ? toolBySlug(path.slice("/tools/".length)) : undefined;
  return tool ? <ToolPage key={tool.slug} tool={tool} /> : <NotFoundPage />;
}

export default function App() {
  const path = usePath();
  // On a direct visit the browser looks for the hash target before React renders it.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Masthead />
      <main id="main" tabIndex={-1}>{resolve(path)}</main>
      <Footer />
    </>
  );
}
