const paths = {
  arrow: "M2 8h11M8.5 3.5 13 8l-4.5 4.5",
  download: "M8 2v9M4 7.5 8 11.5l4-4M2.5 14h11",
  copy: "M5.5 5.5h8v8h-8zM3.5 10.5h-1v-8h8v1",
  check: "m2.5 8.5 3.5 3.5 7.5-8",
  maximize: "M9.5 2.5h4v4M13.5 2.5l-5 5M6.5 13.5h-4v-4M2.5 13.5l5-5",
  menu: "M2 4h12M2 8h12M2 12h12",
  close: "m3.5 3.5 9 9M12.5 3.5l-9 9",
  chevron: "m3.5 6 4.5 4.5L12.5 6",
} as const;

/** Square-cut 16-unit icons. Plex Latin has no arrow glyphs, so arrows are drawn here. */
export default function Icon({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 16 ? 1 : 1.25}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
