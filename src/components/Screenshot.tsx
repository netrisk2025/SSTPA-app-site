import { useEffect, useRef, useState } from "react";
import { screenshot } from "../data/tools";
import { Icon } from "./Icon";

interface Props {
  image: string;
  alt: string;
  caption?: string;
  /** The first image on a page loads immediately. */
  priority?: boolean;
}

/** Framed V3 screenshot that opens at full resolution in a dialog. */
export function Screenshot({ image, alt, caption, priority = false }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="screenshot">
      <button type="button" className="screenshot-frame" onClick={() => setOpen(true)} aria-label={`Enlarge: ${alt}`}>
        <img
          key={image}
          src={screenshot(image)}
          alt={alt}
          width={2880}
          height={1800}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
        <span className="screenshot-zoom"><Icon name="zoom" size={20} /></span>
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      {open && <Lightbox image={image} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  );
}

function Lightbox({ image, alt, onClose }: { image: string; alt: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState(false);
  useEffect(() => {
    const element = dialog.current!;
    // showModal traps focus, closes on Escape and returns focus to the opener.
    if (!element.open) element.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={alt}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="lightbox-bar">
        <p>{alt}</p>
        <button type="button" onClick={() => setActual(!actual)} aria-pressed={actual}>
          {actual ? "Fit to window" : "Actual size"}
        </button>
        <button type="button" className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close image">
          <Icon name="close" />
        </button>
      </div>
      <div className={`lightbox-stage ${actual ? "is-actual" : ""}`} tabIndex={0}>
        <img src={screenshot(image)} alt={alt} width={2880} height={1800} />
      </div>
    </dialog>
  );
}
