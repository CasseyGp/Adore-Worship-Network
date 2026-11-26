/**
 * Two slow ribbons of light — teal and champagne — drawn once across the hero.
 * Original Adore line art: it echoes the waveform in the brand without repeating it.
 */
export function LightRibbon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none" className={`pointer-events-none ${className}`}>
      <defs>
        <linearGradient id="ribbon-gold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#E4C88F" stopOpacity="0" />
          <stop offset=".35" stopColor="#E4C88F" stopOpacity=".75" />
          <stop offset=".8" stopColor="#F0B85C" stopOpacity=".35" />
          <stop offset="1" stopColor="#F0B85C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbon-teal" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#5FE0D3" stopOpacity="0" />
          <stop offset=".45" stopColor="#5FE0D3" stopOpacity=".55" />
          <stop offset="1" stopColor="#5FE0D3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="draw"
        pathLength={1}
        style={{ ["--i" as string]: 0 }}
        d="M0 250C180 210 300 120 520 150S860 290 1060 230 1320 110 1440 120"
        stroke="url(#ribbon-gold)"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="draw"
        pathLength={1}
        style={{ ["--i" as string]: 1 }}
        d="M0 276C200 236 320 158 540 182S880 306 1080 254 1330 142 1440 150"
        stroke="url(#ribbon-teal)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="draw"
        pathLength={1}
        style={{ ["--i" as string]: 2 }}
        d="M0 298C220 262 340 194 560 214S900 322 1100 276 1340 172 1440 178"
        stroke="url(#ribbon-teal)"
        strokeOpacity=".5"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
