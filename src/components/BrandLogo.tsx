/**
 * SSTPA eight-bar wordmark.
 *
 * Each letter is drawn on a 38-unit cap height cut into eight 3-unit bars with
 * 2-unit gaps. Bars are drawn directly, not masked, so several copies can share
 * a page without colliding ids. `[left, right]` is a rectangular bar;
 * `[topLeft, topRight, bottomRight, bottomLeft]` is a bar cut by a diagonal.
 */
type Bar = [number, number] | [number, number, number, number];
type Letter = { width: number; rows: Bar[][] };

const BAR = 3;
const PITCH = 5;
const SPACING = 5;

/** Half-turn symmetry and wide openings keep the S distinct from an 8 at header size. */
const S: Letter = {
  width: 36,
  rows: [
    [[3, 36]],
    [[0, 36]],
    [[0, 12]],
    [[0, 33]],
    [[3, 36]],
    [[24, 36]],
    [[0, 36]],
    [[0, 33]],
  ],
};

const T: Letter = {
  width: 38,
  rows: [
    [[0, 38]],
    [[0, 38]],
    [[0, 8], [13, 25], [30, 38]],
    [[13, 25]],
    [[13, 25]],
    [[13, 25]],
    [[7, 31]],
    [[7, 31]],
  ],
};

const P: Letter = {
  width: 37,
  rows: [
    [[0, 32]],
    [[0, 36]],
    [[5, 17], [25, 37]],
    [[5, 17], [25, 37]],
    [[5, 36]],
    [[5, 32]],
    [[0, 22]],
    [[0, 22]],
  ],
};

/** The A keeps the slabs of the other letters and cuts its legs on one diagonal. */
const A: Letter = (() => {
  const width = 44;
  const left = (y: number) => 16 - (12 * y) / 28;
  const stem = 11.5;
  const rows: Bar[][] = [0, 1, 2, 3, 4, 5].map((row) => {
    const top = row * PITCH;
    const bottom = top + BAR;
    const a = left(top);
    const b = left(bottom);
    if (row < 3 || row === 4) return [[a, width - a, width - b, b]];
    return [
      [a, a + stem, b + stem, b],
      [width - a - stem, width - a, width - b, width - b - stem],
    ];
  });
  rows.push([[0, 17], [27, 44]], [[0, 17], [27, 44]]);
  return { width, rows };
})();

const LETTERS = [S, S, T, P, A];
/** The A leans away from the P, so that pair is set closer. */
const PA_KERN = -3;
const round = (value: number) => Math.round(value * 100) / 100;

const { path, width: WIDTH } = (() => {
  let x = 0;
  let d = "";
  for (const letter of LETTERS) {
    if (letter === A) x += PA_KERN;
    letter.rows.forEach((bars, row) => {
      const y = 1 + row * PITCH;
      for (const bar of bars) {
        const [a, b, c, e] = bar.length === 2 ? [bar[0], bar[1], bar[1], bar[0]] : bar;
        d += `M${round(x + a)} ${y}H${round(x + b)}L${round(x + c)} ${y + BAR}H${round(x + e)}Z`;
      }
    });
    x += letter.width + SPACING;
  }
  return { path: d, width: x - SPACING };
})();

export function BrandLogo({ height = 20 }: { height?: number }) {
  return (
    <svg
      className="brand-logo"
      viewBox={`0 0 ${WIDTH} 40`}
      height={height}
      width={(WIDTH / 40) * height}
      role="img"
      aria-label="SSTPA"
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  );
}
