import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { PageHeader, SearchField, Tabs, tabId } from "../components/Ui";
import { selectVocabularyTerms } from "../components/vocabularyDependencies";
import { useVocabulary, type VocabularyTerm } from "../data/vocabulary";
import { Link, useHash, usePageMeta } from "../router";

interface Playback {
  slug: string | null;
  playing: boolean;
  time: number;
  failed: boolean;
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** One audio element serves the page, so two recordings can never play together. */
function usePlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<Playback>({ slug: null, playing: false, time: 0, failed: false });

  function toggle(term: VocabularyTerm) {
    const element = audio.current!;
    if (state.slug === term.slug && !state.failed) {
      if (element.paused) void element.play().catch(() => undefined);
      else element.pause();
      return;
    }
    element.src = term.audio.src;
    setState({ slug: term.slug, playing: false, time: 0, failed: false });
    // A rejected play() after a source error is reported by onError.
    void element.play().catch(() => undefined);
  }

  function seek(time: number) {
    audio.current!.currentTime = time;
    setState((current) => ({ ...current, time }));
  }

  const element = (
    <audio
      ref={audio}
      preload="none"
      onPlay={() => setState((current) => ({ ...current, playing: true }))}
      onPause={() => setState((current) => ({ ...current, playing: false }))}
      onEnded={() => setState((current) => ({ ...current, playing: false, time: 0 }))}
      onTimeUpdate={(event) => {
        const time = event.currentTarget.currentTime;
        setState((current) => ({ ...current, time }));
      }}
      onError={() => setState((current) => ({ ...current, playing: false, failed: current.slug !== null }))}
    />
  );
  return { state, toggle, seek, element };
}

function Player({ term, state, onToggle, onSeek }: {
  term: VocabularyTerm;
  state: Playback;
  onToggle: () => void;
  onSeek: (time: number) => void;
}) {
  const active = state.slug === term.slug;
  const time = active ? state.time : 0;
  const playing = active && state.playing;
  const duration = term.audio.durationSeconds;
  return (
    <div className="player">
      <button type="button" onClick={onToggle} aria-label={`${playing ? "Pause" : "Play"} ${term.term}`}>
        <Icon name={playing ? "pause" : "play"} size={16} />
      </button>
      <input
        type="range"
        min={0}
        max={duration}
        step={0.1}
        value={Math.min(time, duration)}
        disabled={!active}
        aria-label={`Position in ${term.term}`}
        aria-valuetext={`${clock(time)} of ${term.audio.duration}`}
        style={{ "--progress": `${(time / duration) * 100}%` } as React.CSSProperties}
        onChange={(event) => onSeek(Number(event.target.value))}
      />
      <span className="mono player-time">{clock(time)} / {term.audio.duration}</span>
      {active && state.failed && <p className="player-error" role="alert">The recording could not be loaded. The transcript contains the same text.</p>}
    </div>
  );
}

export function TerminologyPage() {
  usePageMeta("Terminology — SSTPA Tools", "41 recorded SSTPA terms in learning order, with definitions, transcripts, prerequisites, and primary sources.");
  const { status, terms } = useVocabulary();
  const hash = useHash();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const player = usePlayer();

  const categories = useMemo(() => [...new Set(terms.map((term) => term.category))], [terms]);
  const bySlug = useMemo(() => new Map(terms.map((term) => [term.slug, term])), [terms]);
  const positions = useMemo(() => new Map(terms.map((term, index) => [term.slug, index + 1])), [terms]);
  const needle = query.trim().toLowerCase();
  const selection = useMemo(
    () =>
      terms.length
        ? selectVocabularyTerms(terms, (term) =>
            (category === "All" || term.category === category) &&
            `${term.term} ${term.definition} ${term.script}`.toLowerCase().includes(needle))
        : null,
    [terms, category, needle],
  );

  // A link to a term must work even when the current filter hides it.
  useEffect(() => {
    if (!hash || !bySlug.has(hash)) return;
    setCategory("All");
    setQuery("");
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, bySlug]);

  const added = selection?.prerequisiteSlugs.size ?? 0;
  return (
    <>
      <PageHeader tag="Reference" title="SSTPA terminology">
        <p>
          The 41 terms are arranged in learning order, so each term follows the terms it depends on. Every entry has a
          definition, a recording, a transcript, and references.
        </p>
      </PageHeader>
      <section className="band band-base band-flush">
        <div className="container">
          {status === "loading" && <p className="empty" role="status">Loading terms</p>}
          {status === "error" && <p className="empty" role="alert">The terms could not be loaded. Reload the page to try again.</p>}
          {selection && (
            <>
              <div className="toolbar toolbar-stacked">
                <Tabs
                  items={["All", ...categories].map((value) => ({ value, label: value }))}
                  value={category}
                  onChange={setCategory}
                  label="Term categories"
                  panelId="terms"
                />
                <SearchField label="Search terms" value={query} onChange={setQuery} placeholder="Search terms, definitions, and transcripts" />
              </div>
              <div id="terms" role="tabpanel" aria-labelledby={tabId("terms", category)}>
                <p className="result-count" role="status">
                  {selection.matchedSlugs.size} {selection.matchedSlugs.size === 1 ? "term" : "terms"}
                  {added > 0 && `, with ${added} prerequisite ${added === 1 ? "term" : "terms"}`}
                </p>
                {selection.terms.length === 0 && <p className="empty">No term matches this search.</p>}
                <ol className="term-list">
                  {selection.terms.map((term) => (
                    <li key={term.slug} id={term.slug} className="term">
                      <div className="term-head">
                        <span className="mono term-number">{String(positions.get(term.slug)).padStart(2, "0")}</span>
                        <div>
                          <h2>{term.term}</h2>
                          <p className="term-category">{term.category}</p>
                          {selection.prerequisiteSlugs.has(term.slug) && <p className="badge">Prerequisite</p>}
                        </div>
                      </div>
                      <div className="term-body">
                        <p className="term-definition">{term.definition}</p>
                        <Player term={term} state={player.state} onToggle={() => player.toggle(term)} onSeek={player.seek} />
                        <details>
                          <summary>Transcript <Icon name="chevronDown" size={16} /></summary>
                          <p>{term.script}</p>
                        </details>
                      </div>
                      <dl className="term-meta">
                        {term.prerequisites.length > 0 && (
                          <div>
                            <dt>Builds on</dt>
                            <dd className="link-row">
                              {term.prerequisites.map((slug) => <Link key={slug} href={`/terminology#${slug}`}>{bySlug.get(slug)!.term}</Link>)}
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt>Sources</dt>
                          <dd>
                            <p>{term.sourceLabel}</p>
                            <ul className="plain-list">
                              {term.sources.map((source) => <li key={source.url}><Link href={source.url}>{source.label}</Link></li>)}
                            </ul>
                          </dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </section>
      {player.element}
    </>
  );
}
