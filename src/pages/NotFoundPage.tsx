import { Cta, PageHeader } from "../components/Ui";
import { usePageMeta } from "../router";

export function NotFoundPage() {
  usePageMeta("Page not found — SSTPA Tools", "The requested page does not exist on this site.");
  return (
    <PageHeader
      tag="404"
      title="Page not found"
      actions={<><Cta href="/">Home page</Cta><Cta href="/tools" kind="tertiary">Tool catalog</Cta></>}
    >
      <p>No page exists at this address. Use the tool catalog or header search to locate documentation.</p>
    </PageHeader>
  );
}
