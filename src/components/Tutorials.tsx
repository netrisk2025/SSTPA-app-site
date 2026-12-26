import { useEffect, useRef, useState } from "react";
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
    <section className="tutorial-course shell" id="loss-tool-course" aria-labelledby="course-title">
      <div className="tutorial-course-intro">
        <h2 id="course-title">{course.title}</h2>
        <p>{course.description}</p>
        <p className="tutorial-course-note">
          {course.lessons.length} lessons, {duration(total)} in total. {course.note} They were
          recorded in an earlier release, so the interface differs from V3.
        </p>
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
                  <span className="tutorial-lesson-number" aria-hidden="true">{index + 1}</span>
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
          <div className="tutorial-video-frame">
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
              Previous lesson
            </button>
            {selected < course.lessons.length - 1 ? (
              <button type="button" onClick={() => selectLesson(selected + 1)}>Next lesson</button>
            ) : (
              <a href="/tools/loss">Loss Tool details</a>
            )}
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
      <section className="page-intro shell">
        <h1>Tutorials</h1>
        <p className="lede">Build and review an attack tree in the Loss Tool, one short lesson at a time.</p>
      </section>
      {manifest ? <TutorialCourse course={manifest.course} /> : (
        <section className="tutorial-load-state shell" id="loss-tool-course" aria-live="polite">
          {failed ? <>
            <p>The lessons could not load.</p>
            <button className="button" type="button" onClick={() => setAttempt((value) => value + 1)}>Try again</button>
            <a className="more" href="/docs/tool-loss.html">Loss Tool guide</a>
          </> : <p role="status">Loading the lessons…</p>}
        </section>
      )}
      <section className="band band-alt">
        <div className="shell pair">
          <div>
            <h2>Loss Tool guide</h2>
            <p>The written reference for the tool used in these lessons.</p>
            <a className="more" href="/docs/tool-loss.html">Open the guide</a>
          </div>
          <div>
            <h2>Terms used here</h2>
            <p>Definitions of Loss, attack tree, residual vulnerability, and related SSTPA terms.</p>
            <a className="more" href="/vocabulary">Open the vocabulary</a>
          </div>
        </div>
      </section>
    </>
  );
}
