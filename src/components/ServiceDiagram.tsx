import type { ReactNode } from "react";

function Box({ x, y, width, title, detail, accent }: { x: number; y: number; width: number; title: string; detail: string; accent?: boolean }) {
  return (
    <g className={accent ? "node accent" : "node"}>
      <rect x={x} y={y} width={width} height={56} />
      <text x={x + 14} y={y + 24} className="node-title">{title}</text>
      <text x={x + 14} y={y + 42} className="node-detail">{detail}</text>
    </g>
  );
}

/** Ends in a drawn arrowhead, so no shared marker id is needed. */
function Edge({ d, tip, direction, label }: { d: string; tip: [number, number]; direction: "right" | "down" | "left" | "up"; label?: ReactNode }) {
  const [x, y] = tip;
  const head = {
    right: `M${x - 7} ${y - 4}L${x} ${y}L${x - 7} ${y + 4}Z`,
    left: `M${x + 7} ${y - 4}L${x} ${y}L${x + 7} ${y + 4}Z`,
    down: `M${x - 4} ${y - 7}L${x} ${y}L${x + 4} ${y - 7}Z`,
    up: `M${x - 4} ${y + 7}L${x} ${y}L${x + 4} ${y + 7}Z`,
  }[direction];
  return (
    <g className="edge">
      <path d={d} />
      <path d={head} className="edge-head" />
      {label}
    </g>
  );
}

/** Request and telemetry paths defined in deploy/docker-compose.yml and its configuration files. */
export function ServiceDiagram() {
  return (
    <figure className="diagram">
      <div className="diagram-scroll" tabIndex={0} role="region" aria-label="Service diagram">
        <svg viewBox="0 0 960 372" role="img" aria-label="A browser connects to Caddy over HTTPS. Caddy proxies the API to the backend and the dashboards to Grafana. The backend uses Neo4j and sends telemetry to the OpenTelemetry collector, which forwards traces to Tempo. Prometheus scrapes metrics from the backend and the collector. Grafana queries Prometheus and Tempo.">
          <rect x="200" y="20" width="744" height="336" className="boundary" />
          <text x="216" y="42" className="boundary-label">Internal network: backend</text>
          <Edge d="M156 104H224" tip={[224, 104]} direction="right" label={<text x="160" y="94" className="edge-label">443</text>} />
          <Edge d="M384 104H464" tip={[464, 104]} direction="right" label={<text x="396" y="94" className="edge-label">/api</text>} />
          <Edge d="M624 104H744" tip={[744, 104]} direction="right" label={<text x="660" y="94" className="edge-label">Bolt</text>} />
          <Edge d="M304 132V280" tip={[304, 280]} direction="down" label={<text x="314" y="212" className="edge-label">/grafana</text>} />
          <Edge d="M584 132V192" tip={[584, 192]} direction="down" label={<text x="594" y="168" className="edge-label">OTLP</text>} />
          <Edge d="M488 132V162H432V296H464" tip={[464, 296]} direction="right" />
          <Edge d="M664 220H744" tip={[744, 220]} direction="right" label={<text x="678" y="210" className="edge-label">traces</text>} />
          <Edge d="M544 248V280" tip={[544, 280]} direction="down" label={<text x="554" y="268" className="edge-label">metrics</text>} />
          <Edge d="M384 316H464" tip={[464, 316]} direction="right" />
          <Edge d="M344 336V346H844V248" tip={[844, 248]} direction="up" />
          <Box x={16} y={76} width={140} title="Browser" detail="HTTPS client" />
          <Box x={224} y={76} width={160} title="caddy" detail="TLS and static files" />
          <Box x={464} y={76} width={160} title="backend" detail="Go REST API" accent />
          <Box x={744} y={76} width={176} title="neo4j" detail="Graph database" />
          <Box x={464} y={192} width={200} title="otel-collector" detail="Traces, metrics, logs" />
          <Box x={744} y={192} width={176} title="tempo" detail="Trace storage" />
          <Box x={224} y={280} width={160} title="grafana" detail="Dashboards" />
          <Box x={464} y={280} width={200} title="prometheus" detail="Metric storage" />
        </svg>
      </div>
      <figcaption>Request and telemetry paths. Only Caddy publishes ports on the host.</figcaption>
    </figure>
  );
}
