import type { ReactNode } from "react";

/** Gray 100 page header on the 16-column grid. */
export default function Leadspace({
  tag,
  title,
  lede,
  children,
}: {
  tag: ReactNode;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <section className="leadspace on-dark">
      <div className="shell">
        <div className="spec-label">{tag}</div>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        {children}
      </div>
    </section>
  );
}
