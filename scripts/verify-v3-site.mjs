/**
 * Release check for the SSTPA Tools V3 website. Run it after `npm run build`.
 * It checks assets in public/ and dist/, internal links, routes, the sitemap,
 * terminology data, and the editorial rules in README.md.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import {
  verifyVocabularyDependencyBehavior,
  verifyVocabularyLearningSequence,
} from "./verify-vocabulary-dependencies.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const at = (...parts) => join(root, ...parts);
const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};
const section = (name, run) => {
  const before = failures.length;
  let detail;
  try {
    detail = run();
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
  const count = failures.length - before;
  console.log(`${count ? "FAIL" : "ok  "} ${name}${count ? ` (${count})` : detail ? `: ${detail}` : ""}`);
};
const walk = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(directory, entry.name)) : [join(directory, entry.name)],
  );
const hash = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");

if (!existsSync(at("dist", "index.html"))) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}

/** The asset must exist, start with the expected bytes and reach dist/ unchanged. */
function checkAsset(path, signature) {
  const source = at("public", path);
  const built = at("dist", path);
  if (!existsSync(source)) return check(false, `public/${path} is missing`);
  if (!existsSync(built)) return check(false, `dist/${path} is missing`);
  const head = readFileSync(source).subarray(0, 16);
  check(signature.some((bytes) => head.subarray(0, bytes.length).equals(bytes)), `public/${path} has an unexpected file signature`);
  check(hash(source) === hash(built), `dist/${path} differs from public/${path}`);
}

const SCREENSHOTS = [
  "workspace-light", "workspace-dark", "navigator-sysml", "requirements-sysml", "usecase-sysml", "state-sysml",
  "flow-stpa", "connection-sysml", "assets-kerml", "context-matrix", "trace-matrix", "attack-kerml",
  "loss-attack-tree", "controls-baseline", "reference-catalog", "goalkeeper-gsn", "reports-md", "messagecenter", "admin",
].map((name) => `v3-${name}`);
const TOOLS = [
  "workspace", "navigator", "requirements", "usecase", "state", "flow", "connection", "assets", "context", "trace",
  "attack", "loss", "controls", "reference", "goalkeeper", "reports", "messagecenter", "admin",
];

const sources = walk(at("src")).map((path) => ({ path: relative(root, path), text: readFileSync(path, "utf8") }));
const sourceText = sources.map((source) => source.text).join("\n");
const vocabulary = JSON.parse(readFileSync(at("public/audio/vocabulary.json"), "utf8")).terms;

section("Screenshots", () => {
  for (const name of SCREENSHOTS) {
    const path = `media/v3/${name}.png`;
    checkAsset(path, [Buffer.from([0x89, 0x50, 0x4e, 0x47])]);
    if (existsSync(at("public", path))) {
      const header = readFileSync(at("public", path)).subarray(16, 24);
      check(header.readUInt32BE(0) === 2880 && header.readUInt32BE(4) === 1800, `${path} is not 2880×1800`);
    }
    check(sourceText.includes(`"${name}"`), `${name} is not used on any page`);
  }
  return `${SCREENSHOTS.length} images`;
});

section("Fonts", () => {
  const files = ["sans", "mono"].flatMap((face) => [300, 400, 500, 600].map((weight) => `ibm-plex-${face}-latin-${weight}-normal.woff2`));
  for (const file of files) {
    checkAsset(`fonts/${file}`, [Buffer.from("wOF2")]);
    check(sourceText.includes(`/fonts/${file}`), `${file} is not declared in the stylesheet`);
  }
  return `${files.length} files`;
});

section("White paper", () => {
  checkAsset("files/SSTPA-Methodology-White-Paper-v17.docx", [Buffer.from("PK")]);
});

section("Terminology", () => {
  verifyVocabularyDependencyBehavior();
  verifyVocabularyLearningSequence(vocabulary);
  check(vocabulary.length === 41, `Expected 41 terms, found ${vocabulary.length}`);
  check(hash(at("public/audio/vocabulary.json")) === hash(at("dist/audio/vocabulary.json")), "dist/audio/vocabulary.json is stale");
  for (const term of vocabulary) {
    // MP3 files start with an ID3 tag or an MPEG frame sync.
    checkAsset(term.audio.src.slice(1), [Buffer.from("ID3"), Buffer.from([0xff, 0xfb]), Buffer.from([0xff, 0xf3])]);
    check(term.definition && term.script && term.sources.length > 0, `${term.slug} is incomplete`);
    check(term.sources.every((source) => source.url.startsWith("https://")), `${term.slug} has a source without HTTPS`);
  }
  return `${vocabulary.length} terms and recordings`;
});

const PAGES = ["/", "/platform", "/tools", "/methodology", "/architecture", "/terminology", "/deployment"];
const ALIASES = ["/vocabulary", "/installation"];
const ROUTES = [...PAGES, ...ALIASES, ...TOOLS.map((slug) => `/tools/${slug}`)];

section("Routes", () => {
  const app = readFileSync(at("src/App.tsx"), "utf8");
  for (const route of [...PAGES, ...ALIASES]) check(app.includes(`"${route}": `), `App.tsx has no page for ${route}`);
  const catalog = readFileSync(at("src/data/tools.ts"), "utf8");
  const slugs = [...catalog.matchAll(/^\s+slug: "([^"]+)"/gm)].map((match) => match[1]);
  check(JSON.stringify(slugs) === JSON.stringify(TOOLS), `Tool catalog differs from the V3 manifest: ${slugs.join(", ")}`);
  const rewrites = JSON.parse(readFileSync(at("vercel.json"), "utf8")).rewrites.map((rule) => rule.source);
  for (const route of ROUTES.filter((route) => route !== "/")) {
    check(rewrites.includes(route) || (route.startsWith("/tools/") && rewrites.includes("/tools/:path*")), `vercel.json does not route ${route}`);
  }
  return `${ROUTES.length} addresses`;
});

section("Sitemap", () => {
  const sitemap = readFileSync(at("public/sitemap.xml"), "utf8");
  const listed = [...sitemap.matchAll(/<loc>https:\/\/www\.sstpa\.app([^<]*)<\/loc>/g)].map((match) => match[1]);
  const expected = ROUTES.filter((route) => !ALIASES.includes(route));
  for (const route of expected) check(listed.includes(route), `sitemap.xml omits ${route}`);
  for (const route of listed) check(expected.includes(route), `sitemap.xml lists unknown address ${route}`);
  return `${listed.length} addresses`;
});

section("Internal links", () => {
  const ids = new Set([
    ...[...sourceText.matchAll(/\bid(?:=|: )"([a-z0-9-]+)"/g)].map((match) => match[1]),
    ...vocabulary.map((term) => term.slug),
  ]);
  const links = [
    ...sourceText.matchAll(/(?:href=|href: |src=|WHITE_PAPER = |fetch\()"(\/[^"]*|#[^"]*)"/g),
    ...readFileSync(at("index.html"), "utf8").matchAll(/(?:href|content)="(\/[^"]*)"/g),
  ].map((match) => match[1]);
  for (const link of new Set(links)) {
    const [path, fragment] = link.split("#");
    if (path) check(ROUTES.includes(path) || existsSync(at("dist", path)), `Dead link: ${link}`);
    if (fragment) check(ids.has(fragment), `Missing link target: ${link}`);
  }
  // Methodology steps and terms refer to tools by slug.
  for (const [, list] of sourceText.matchAll(/^\s+tools: \[([^\]]*)\]/gm)) {
    for (const [, slug] of list.matchAll(/"([^"]+)"/g)) check(TOOLS.includes(slug), `Unknown tool in a methodology step: ${slug}`);
  }
  return `${new Set(links).size} distinct links`;
});

section("Legacy content", () => {
  const legacy = /0\.1\.0|\/tutorials|\/docs\/|demos\.json|preservation|white-paper-v1[0-6]|SSTPA Tools V[12]\b/i;
  const files = [
    ...sources,
    ...["index.html", "vercel.json", "README.md", "FloorPlan.md", "public/sitemap.xml", "public/site.webmanifest", "public/robots.txt"]
      .map((path) => ({ path, text: readFileSync(at(path), "utf8") })),
  ];
  for (const { path, text } of files) check(!legacy.test(text), `${path} mentions legacy content: ${text.match(legacy)?.[0]}`);
  for (const path of ["docs", "Audio", "media/demos", "media/tutorials"]) check(!existsSync(at("dist", path)), `dist/${path} is a legacy directory`);
});

section("Editorial rules", () => {
  const banned =
    /\b(?:empower\w*|seamless\w*|revolution\w*|unlock\w*|comprehensive\w*|cutting-edge|next-generation|robust\w*|effortless\w*|elevat\w+|holistic\w*|game-changing|leverag\w+|supercharg\w+)\b/i;
  for (const { path, text } of [...sources, { path: "index.html", text: readFileSync(at("index.html"), "utf8") }]) {
    check(!banned.test(text), `${path} uses a banned word: ${text.match(banned)?.[0]}`);
  }
});

section("Square geometry", () => {
  const radii = [...sourceText.matchAll(/border-radius:\s*([^;]+);|borderRadius/g)].filter((match) => match[1]?.trim() !== "0");
  check(radii.length === 0, "A rounded corner is declared in src/");
});

section("Production bundle", () => {
  const html = readFileSync(at("dist/index.html"), "utf8");
  for (const [, path] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) check(existsSync(at("dist", path)), `dist${path} is missing`);
  const newest = Math.max(...walk(at("src")).map((path) => statSync(path).mtimeMs));
  check(statSync(at("dist/index.html")).mtimeMs >= newest, "dist/ is older than src/. Run `npm run build`.");
});

if (failures.length) {
  console.error(`\n${failures.length} problem${failures.length === 1 ? "" : "s"}:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("\nAll checks passed.");
