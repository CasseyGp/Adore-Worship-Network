/**
 * Organic wave edge between two sections. Place at the top or bottom of a section;
 * `fill` is the colour of the neighbouring section so the edge reads as one surface flowing into the next.
 */
interface WaveDividerProps {
  fill: string;
  position?: "top" | "bottom";
  /** Champagne hairline tracing the wave */
  line?: boolean;
  className?: string;
}

export function WaveDivider({ fill, position = "bottom", line = true, className = "" }: WaveDividerProps) {
  const flip = position === "top";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-[2] h-[clamp(2.5rem,6vw,5rem)] ${flip ? "top-0 rotate-180" : "bottom-0"} ${className}`}
    >
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block size-full">
        <path d="M0 48C240 16 420 72 720 44S1200 8 1440 36V80H0Z" fill={fill} />
        {line ? (
          <path d="M0 48C240 16 420 72 720 44S1200 8 1440 36" fill="none" stroke="#E4C88F" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ) : null}
      </svg>
    </div>
  );
}
