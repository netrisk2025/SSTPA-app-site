import { Fragment } from "react";
import { CopyButton } from "./Ui";

type Language = "sysml" | "kerml" | "shell" | "json";

const KEYWORDS =
  /^(?:package|private|import|part|doc|attribute|state|transition|first|then|composite|feature|connector|from|to|connection|connect|port|action|requirement|subject)$/;

/** Splits a line into comments, strings, quoted names, metadata tags and words. */
const TOKENS = /(\/\*.*?\*\/|\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'])*')|(#\w+)|(\b[A-Za-z_]\w*\b)|([\s\S])/g;

function highlight(line: string, language: Language) {
  if (language === "shell") {
    return line.startsWith("#") ? <span className="tok-comment">{line}</span> : line;
  }
  const parts = [...line.matchAll(TOKENS)];
  return parts.map((match, index) => {
    const [text, comment, string, name, tag, word] = match;
    let type = "";
    if (comment) type = "comment";
    else if (string) type = "string";
    else if (name) type = "name";
    else if (tag) type = "keyword";
    else if (word && language !== "json" && KEYWORDS.test(word)) type = "keyword";
    return type ? <span key={index} className={`tok-${type}`}>{text}</span> : <Fragment key={index}>{text}</Fragment>;
  });
}

export function CodePanel({ title, code, language, numbered = true }: {
  title: string;
  code: string;
  language: Language;
  numbered?: boolean;
}) {
  return (
    <figure className="code-panel">
      <figcaption>
        <span>{title}</span>
        <CopyButton text={code} label={`Copy ${title}`} />
      </figcaption>
      <pre tabIndex={0} aria-label={title}>
        <code className={numbered ? "numbered" : undefined}>
          {code.split("\n").map((line, index) => (
            <span className="code-line" key={index}>
              {numbered && <span className="line-number" aria-hidden="true">{index + 1}</span>}
              <span className="line-text">{highlight(line, language)}{"\n"}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
