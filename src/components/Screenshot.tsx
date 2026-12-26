import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Shot } from "../v3Showcase";
import Icon from "./Icon";

function Lightbox({
  shot,
  caption,
  onClose,
}: {
  shot: Shot;
  caption?: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const target = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  useEffect(() => {
    const view = stage.current;
    if (!view || !zoomed) return;
    view.scrollLeft = target.current.x * view.scrollWidth - view.clientWidth / 2;
    view.scrollTop = target.current.y * view.scrollHeight - view.clientHeight / 2;
  }, [zoomed]);

  function zoomAt(event: MouseEvent<HTMLImageElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    target.current = {
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
    };
    setZoomed(!zoomed);
  }

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Enlarged screenshot" onClose={onClose}>
      <div className="lightbox-bar">
        <button
          type="button"
          aria-pressed={zoomed}
          onClick={() => {
            target.current = { x: 0.5, y: 0.5 };
            setZoomed(!zoomed);
          }}
        >
          {zoomed ? "Fit to window" : "Actual size"}
        </button>
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
          <Icon name="close" />
        </button>
      </div>
      <div
        ref={stage}
        className={`lightbox-stage${zoomed ? " is-zoomed" : ""}`}
        tabIndex={zoomed ? 0 : -1}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <img src={shot.src} alt={shot.alt} width={2880} height={1800} onClick={zoomAt} />
      </div>
      {caption && <p className="lightbox-caption">{caption}</p>}
    </dialog>
  );
}

/** Screenshot in a technical frame. The bar button and the image both open the viewer. */
export default function Screenshot({
  shot,
  title,
  caption,
  controls,
  eager = false,
}: {
  shot: Shot;
  title: string;
  caption?: string;
  controls?: ReactNode;
  eager?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="frame">
      <div className="frame-bar">
        <span className="frame-title">{title}</span>
        {controls}
        <button type="button" className="frame-zoom" onClick={() => setOpen(true)}>
          <span>Full screen</span>
          <Icon name="maximize" />
        </button>
      </div>
      <img
        key={shot.src}
        src={shot.src}
        alt={shot.alt}
        width={2880}
        height={1800}
        style={{ objectPosition: shot.focus }}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        onClick={() => setOpen(true)}
      />
      {open && <Lightbox shot={shot} caption={caption} onClose={() => setOpen(false)} />}
    </figure>
  );
}
