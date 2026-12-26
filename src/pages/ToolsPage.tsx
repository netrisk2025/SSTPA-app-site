import { useState } from "react";
import { DataTable, PageHeader, SearchField, Tabs, tabId } from "../components/Ui";
import { TOOL_GROUPS, TOOLS, toolsInGroup, type ToolGroup } from "../data/tools";
import { Link, usePageMeta } from "../router";

type Filter = "All" | ToolGroup;

export function ToolsPage() {
  usePageMeta("Tools — SSTPA Tools", "Catalog of the SSTPA Tools V3 workspace and its 17 add-on tools, with notation, model text access, and export formats.");
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const rows = TOOLS.filter(
    (tool) =>
      (filter === "All" || tool.group === filter) &&
      [tool.name, tool.summary, tool.notation, tool.group, tool.modelText, ...tool.exports, ...tool.modes.map((mode) => mode.name)]
        .join(" ")
        .toLowerCase()
        .includes(needle),
  );
  return (
    <>
      <PageHeader tag="Tools" title="Workspace and 17 add-on tools">
        <p>
          Each tool presents a specific projection of the graph in SysML 2.0, KerML 1.0, or GSN v3 notation. Tool groups
          match the application sidebar.
        </p>
      </PageHeader>
      <section className="band band-base band-flush">
        <div className="container">
          <div className="toolbar">
            <Tabs<Filter>
              items={[{ value: "All", label: "All", count: TOOLS.length }, ...TOOL_GROUPS.map((value) => ({ value, label: value, count: toolsInGroup(value).length }))]}
              value={filter}
              onChange={setFilter}
              label="Tool groups"
              panelId="catalog"
            />
            <SearchField label="Search the tool catalog" value={query} onChange={setQuery} placeholder="Search by name, notation, or export" />
          </div>
          <div id="catalog" role="tabpanel" aria-labelledby={tabId("catalog", filter)} className="catalog">
            <p className="result-count" role="status">{rows.length === 1 ? "1 item" : `${rows.length} items`}</p>
            {rows.length > 0 ? (
              <DataTable
                caption="SSTPA Tools catalog"
                head={["Tool", "Purpose", "Group", "Notation", "Model text", "Exports"]}
                rows={rows.map((tool) => [
                  <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>,
                  tool.summary,
                  tool.group,
                  tool.notation,
                  tool.modelText,
                  tool.exports.join(", ") || "None",
                ])}
              />
            ) : (
              <p className="empty">No tool in this group matches “{query}”.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
