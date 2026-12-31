/**
 * RR Garden lockup: a monoline "RR | GARDEN" wordmark with a gold divider and
 * an open "A" holding a gold square, over a "Premium Plots" subtitle that is
 * spaced to the full width of the wordmark. The letters are drawn as strokes
 * so they look the same everywhere; size it by width.
 */
const R = (x: number) => `M${x} 48V5h15a12 12 0 0 1 0 24H${x}M${x + 14} 29l13 19`;

const wordmark = [
  R(3),
  R(60),
  "M180.2 11.3A21.5 21.5 0 1 0 186.5 27H169", // G
  "M202 48 219.5 5 237 48", // open A
  R(262),
  "M318 5v43h12a21.5 21.5 0 0 0 0-43Z", // D
  "M405 5h-23v43h23M382 26.5h20", // E
  "M433 48V5l33 43V5", // N
].join("");

export function Logo({
  tone = "brand",
  className = "",
  compact = false,
}: {
  tone?: "brand" | "light" | "current";
  className?: string;
  /** Smaller size for the top navbar. */
  compact?: boolean;
}) {
  const brand = tone === "brand";

  return (
    <svg
      viewBox="0 0 469 88"
      role="img"
      aria-label="RR Garden — Premium Plots"
      className={`block h-auto select-none ${brand ? "text-ink" : "text-current"} ${
        compact ? "w-[156px] sm:w-[196px]" : "w-[220px] sm:w-[250px]"
      } ${className}`}
    >
      <path d={wordmark} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="bevel" />
      <path d="M115.5 0v53" className="stroke-gold" strokeWidth="3" />
      <rect x="215" y="30" width="9" height="9" className="fill-gold" />
      <text
        x="2"
        y="86"
        textLength="465"
        lengthAdjust="spacing"
        fontSize="24"
        fontWeight="500"
        className={brand ? "fill-forest" : "fill-current opacity-80"}
        style={{ fontFamily: "var(--font-logo), sans-serif" }}
      >
        PREMIUM PLOTS
      </text>
    </svg>
  );
}
