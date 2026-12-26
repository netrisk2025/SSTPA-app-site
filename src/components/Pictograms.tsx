import type { ReactNode } from "react";

/**
 * Pictograms drawn on a 48-unit grid with a 1.25 stroke, square caps and one blue
 * accent. Strokes use the current text color so both appearances work.
 */
function Pictogram({ children }: { children: ReactNode }) {
  return (
    <svg className="pictogram" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      {children}
    </svg>
  );
}

/** One accented node that every other node connects to. */
export const GraphPictogram = () => (
  <Pictogram>
    <path d="M24 18V9M24 30v9M18.8 21L10 15.5M29.2 21l8.8-5.5M18.8 27L10 32.5M29.2 27l8.8 5.5" />
    <circle cx="24" cy="6" r="3" />
    <circle cx="24" cy="42" r="3" />
    <circle cx="7.4" cy="14" r="3" />
    <circle cx="40.6" cy="14" r="3" />
    <circle cx="7.4" cy="34" r="3" />
    <circle cx="40.6" cy="34" r="3" />
    <circle className="accent" cx="24" cy="24" r="6" />
  </Pictogram>
);

/** A compartment block and its text form, with arrows in both directions. */
export const NotationPictogram = () => (
  <Pictogram>
    <path d="M3.6 8.6h17v30.8h-17zM3.6 16.6h17M7 12.6h10M7 21.5h8M7 26h10M7 30.5h6" />
    <path d="M34 8.6h-4.4v30.8H34M40 8.6h4.4v30.8H40M34 15h6M34 20h6M34 28h6M34 33h6" />
    <path className="accent" d="M22.6 21h5M25.8 18.8l2.2 2.2-2.2 2.2M28 27h-5M24.8 24.8L22.6 27l2.2 2.2" />
  </Pictogram>
);

/** A layered attack tree with one accented residual path. */
export const TreePictogram = () => (
  <Pictogram>
    <path d="M18.6 4.6h10.8v7H18.6zM6.6 20.6h10.8v7H6.6zM3.6 36.6h8v7h-8zM15.6 36.6h8v7h-8z" />
    <path d="M24 11.6V16H12v4.6M12 27.6V32H7.6v4.6M12 32h7.6v4.6" />
    <path className="accent" d="M24 16h12v4.6M30.6 20.6h10.8v7H30.6zM36 27.6v9M32 36.6h8v7h-8z" />
  </Pictogram>
);

/** A stack of catalogs entering a closed boundary. */
export const ReferencePictogram = () => (
  <Pictogram>
    <path d="M14 6.6H6.6v34.8H14M34 6.6h7.4v34.8H34" />
    <path d="M14.6 12.6h18.8v6H14.6zM14.6 21h18.8v6H14.6zM14.6 29.4h18.8v6H14.6zM18 15.6h5M18 24h5M18 32.4h5" />
    <path className="accent" d="M24 2.6v6.8M21.6 7l2.4 2.4L26.4 7M24 38.6v6.8M21.6 43l2.4 2.4 2.4-2.4" />
  </Pictogram>
);
