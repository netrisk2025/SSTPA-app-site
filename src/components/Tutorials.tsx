import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Leadspace from "./Leadspace";
import "./Tutorials.css";

type Lesson = {
  slug: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  captions: string;
  durationSeconds: number;
  transcript: string;
};
type Course = {
  slug: string;
  title: string;
  description: string;
  project: string;
  voice: string;
  note?: string;
  lessons: Lesson[];
};
type TutorialManifest = { version: 1; course: Course };
const duration = (seconds: number) => {
  const wholeSeconds = Math.round(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
};

function isManifest(value: unknown): value is TutorialManifest {
  if (!value || typeof value !== "object") return false;
  const data = value as TutorialManifest;
  return data.version === 1 && !!data.course?.title &&
    Array.isArray(data.course.lessons) && data.course.lessons.length > 0 &&
    data.course.lessons.every((lesson) =>
      [lesson.slug, lesson.title, lesson.description, lesson.src, lesson.poster,
        lesson.captions, lesson.transcript].every((field) => typeof field === "string" && field.trim()) &&
      Number.isFinite(lesson.durationSeconds) && lesson.durationSeconds > 0 && lesson.durationSeconds <= 180);
}

function TutorialCourse({ course }: { course: Course }) {
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [mediaError, setMediaError] = useState(false);
  const [retry, setRetry] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = course.lessons[selected];
  const total = course.lessons.reduce((sum, item) => sum + item.durationSeconds, 0);

  function selectLesson(index: number) {
    video.current?.pause();
    setSelected(index);
    setMediaError(false);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      document.getElementById("tutorial-player")?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  return (
    <section className="band" id="loss-tool-course" aria-labelledby="course-title">
      <div className="shell">
      <div className="section-head">
        <h2 id="course-title">{course.title}</h2>
        <div>
          <p>{course.description}</p>
          <p className="tutorial-course-note">
            {course.note} These lessons were recorded in an earlier release; the V3 interface differs.
          </p>
          <p className="spec-label">
            {course.lessons.length} LESSONS · {duration(total)} · {course.project.toUpperCase()}
          </p>
        </div>
      </div>
      <div className="tutorial-learning-layout">
        <nav className="tutorial-syllabus" aria-label="Course lessons">
          <ol>
            {course.lessons.map((item, index) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => selectLesson(index)}
                  aria-current={index === selected ? "step" : undefined}
                  aria-controls="tutorial-player"
                >
                  <span className="index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className="tutorial-lesson-label">
                    <strong>{item.title}</strong>
                    <span>{duration(item.durationSeconds)}{completed.has(item.slug) ? ", viewed" : ""}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className="tutorial-lesson" id="tutorial-player">
          <div className="frame">
            <div className="frame-bar">
              <span className="frame-title">
                Lesson {selected + 1} of {course.lessons.length} · {lesson.title}
              </span>
              <span className="frame-time">{duration(lesson.durationSeconds)}</span>
            </div>
            <video
              key={`${lesson.slug}-${retry}`}
              ref={video}
              controls
              playsInline
              preload="none"
              poster={lesson.poster}
              aria-labelledby="lesson-title"
              aria-describedby="lesson-description"
              onPlay={(event) => {
                document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((media) => {
                  if (media !== event.currentTarget) media.pause();
                });
              }}
              onEnded={() => setCompleted((previous) => new Set(previous).add(lesson.slug))}
            >
              <source src={lesson.src} type="video/mp4" onError={() => setMediaError(true)} />
              <track kind="captions" src={lesson.captions} srcLang="en" label="English" default />
              Your browser does not support this video. Read the transcript below.
            </video>
          </div>
          {mediaError && (
            <div className="tutorial-media-error" role="status">
              <p>The video could not load. The full transcript is below.</p>
              <button type="button" onClick={() => { setMediaError(false); setRetry((value) => value + 1); }}>Retry</button>
              <a href={lesson.src}>Open the video file</a>
            </div>
          )}
          <div className="tutorial-lesson-heading">
            <h3 ref={heading} tabIndex={-1} id="lesson-title">{lesson.title}</h3>
            <p id="lesson-description">{lesson.description}</p>
          </div>
          <details className="transcript" key={lesson.slug}>
            <summary>Transcript</summary>
            <div>{lesson.transcript.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          </details>
          <div className="tutorial-lesson-navigation">
            <button type="button" disabled={selected === 0} onClick={() => selectLesson(selected - 1)}>
              <Icon name="arrow" />
              Previous lesson
            </button>
            {selected < course.lessons.length - 1 ? (
              <button type="button" onClick={() => selectLesson(selected + 1)}>Next lesson<Icon name="arrow" /></button>
            ) : (
              <a href="/tools/loss">Loss Tool specification<Icon name="arrow" /></a>
            )}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default function Tutorials() {
  const [manifest, setManifest] = useState<TutorialManifest | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const abort = new AbortController();
    setFailed(false);
    fetch("/media/tutorials.json", { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Tutorials unavailable");
        return response.json();
      })
      .then((data: unknown) => {
        if (!isManifest(data)) throw new Error("Invalid tutorials manifest");
        setManifest(data);
      })
      .catch((error: Error) => { if (error.name !== "AbortError") setFailed(true); });
    return () => abort.abort();
  }, [attempt]);

  return (
    <>
      <Leadspace
        tag="SSTPA TOOLS V3 / TUTORIALS"
        title="Tutorials"
        lede="A narrated course on constructing, evaluating, and committing a Loss Tool attack tree, using the FireSat example model."
      />
      {manifest ? <TutorialCourse course={manifest.course} /> : (
        <section className="tutorial-load-state band" id="loss-tool-course" aria-live="polite">
          <div className="shell">
          {failed ? <>
            <p>The lessons could not load.</p>
            <button className="button" type="button" onClick={() => setAttempt((value) => value + 1)}>Try again</button>
            <a className="more" href="/docs/tool-loss.html">Loss Tool guide<Icon name="arrow" /></a>
          </> : <p role="status">Loading the lessons…</p>}
          </div>
        </section>
      )}
      <section className="band is-layer">
        <div className="shell">
          <div className="section-head">
            <h2>Reference Material</h2>
          </div>
          <div className="features">
            <a className="feature" href="/docs/tool-loss.html">
              <h3>Loss Tool User Guide</h3>
              <p>Written reference for the tool used in these lessons.</p>
              <Icon name="arrow" size={20} />
            </a>
            <a className="feature" href="/vocabulary">
              <h3>SSTPA Vocabulary</h3>
              <p>Definitions of Loss, attack tree, residual vulnerability, and related terms.</p>
              <Icon name="arrow" size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
