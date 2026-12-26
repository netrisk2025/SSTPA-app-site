import { useEffect, useState, type ReactNode } from "react";
import Icon from "./Icon";

const token =
  /(\/\*[\s\S]*?\*\/)|("[^"]*")|('[A-Z]+_[\d.]+(?:_\d+)?')|\b(requirement|doc|attribute|subject|connector|from|to|feature|true|false)\b/g;
const kinds = ["comment", "string", "hid", "keyword"];

/** Split highlighted source into lines, so a comment that spans lines keeps its color. */
function highlight(code: string): ReactNode[][] {
  const lines: ReactNode[][] = [[]];
  const push = (text: string, kind?: string) =>
    text.split("\n").forEach((part, index) => {
      if (index) lines.push([]);
      const line = lines[lines.length - 1];
      if (part)
        line.push(
          kind ? (
            <span key={line.length} className={`tok-${kind}`}>
              {part}
            </span>
          ) : (
            part
          ),
        );
    });
  let end = 0;
  for (const match of code.matchAll(token)) {
    push(code.slice(end, match.index));
    push(match[0], kinds[match.slice(1).findIndex(Boolean)]);
    end = match.index + match[0].length;
  }
  push(code.slice(end));
  return lines;
}

function CopyButton({ code, label }: { code: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  const text = { idle: "Copy", copied: "Copied", failed: "Copy failed" }[state];
  return (
    <button
      type="button"
      className="code-copy"
      aria-label={`${text}: ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setState("copied");
        } catch {
          setState("failed");
        }
      }}
    >
      <span aria-live="polite">{text}</span>
      <Icon name={state === "copied" ? "check" : "copy"} />
    </button>
  );
}

export default function CodePanel({
  label,
  detail,
  code,
  model = false,
}: {
  label: string;
  detail?: string;
  code: string;
  /** Model text has line numbers and highlighting. Shell commands wrap instead. */
  model?: boolean;
}) {
  return (
    <figure className={`code-panel${model ? " is-model" : ""}`}>
      <figcaption>
        <strong>{label}</strong>
        {detail && <span>{detail}</span>}
        <CopyButton code={code} label={label} />
      </figcaption>
      <pre tabIndex={0} aria-label={label}>
        <code>
          {model
            ? highlight(code).map((line, index) => (
                <span className="code-line" key={index}>
                  {line}
                  {"\n"}
                </span>
              ))
            : code}
        </code>
      </pre>
    </figure>
  );
}
