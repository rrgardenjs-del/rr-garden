/**
 * RR Garden "Open A" (Concept 04) wordmark lockup:
 * thin geometric "RR | GARDEN" with a vertical gold divider and subtitle.
 */
export function LogoMark({
  size = 28,
  tone = "brand",
}: {
  size?: number;
  tone?: "brand" | "light" | "current";
}) {
  const text = tone === "brand" ? "text-forest" : "text-current";
  return (
    <span
      className={`font-display inline-flex items-center leading-none font-light tracking-[0.2em] uppercase ${text}`}
      style={{ fontSize: size * 0.72 }}
      aria-hidden="true"
    >
      <span>RR</span>
      <span className="bg-gold ml-2 inline-block h-[1.05em] w-[1.5px]" />
    </span>
  );
}

/** Lockup: Concept 04 ("Open A") — "RR | GARDEN" with subtitle. */
export function Logo({
  tone = "brand",
  className = "",
  compact = false,
}: {
  tone?: "brand" | "light" | "current";
  className?: string;
  /** Tighten spacing on very small screens in the top navbar. */
  compact?: boolean;
}) {
  const text = tone === "brand" ? "text-ink" : "text-current";
  const sub = tone === "brand" ? "text-ink/70" : "text-current opacity-75";

  return (
    <span className={`inline-flex flex-col items-start select-none ${text} ${className}`}>
      <span
        className={`font-display flex items-center leading-none font-normal uppercase ${
          compact
            ? "text-[17px] tracking-[0.2em] sm:text-[20px] sm:tracking-[0.24em]"
            : "text-[20px] tracking-[0.24em] sm:text-[22px]"
        }`}
      >
        <span>RR</span>
        <span
          className={`bg-gold inline-block h-[1.05em] w-[1.5px] shrink-0 ${
            compact ? "mx-2 sm:mx-2.5" : "mx-2.5"
          }`}
          aria-hidden="true"
        />
        <span>GARDEN</span>
      </span>
      <span
        className={`font-sans mt-1.5 leading-none font-medium uppercase ${sub} ${
          compact
            ? "hidden text-[8.5px] tracking-[0.34em] sm:block"
            : "text-[8.5px] tracking-[0.34em] sm:text-[9px]"
        }`}
      >
        Premium Plots
      </span>
    </span>
  );
}
