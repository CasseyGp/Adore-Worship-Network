/**
 * "Arch of light" — original Adore artwork for the event card.
 * A sanctuary arch opening onto dawn light, with resonance lines rising through it.
 * Pure SVG, so it stays crisp at any size and weighs a few hundred bytes.
 */
export function ArchOfLight({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <radialGradient id="arch-sky" cx="50%" cy="78%" r="75%">
          <stop offset="0" stopColor="#F3D9A8" />
          <stop offset=".18" stopColor="#F0B85C" stopOpacity=".95" />
          <stop offset=".45" stopColor="#0F6A63" stopOpacity=".85" />
          <stop offset="1" stopColor="#070E24" />
        </radialGradient>
        <linearGradient id="arch-night" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A3F" />
          <stop offset="1" stopColor="#070E24" />
        </linearGradient>
        <radialGradient id="arch-glow" cx="50%" cy="80%" r="50%">
          <stop offset="0" stopColor="#F3D9A8" stopOpacity=".55" />
          <stop offset="1" stopColor="#F3D9A8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="arch-door">
          <path d="M140 300V140a60 60 0 0 1 120 0v160Z" />
        </clipPath>
      </defs>

      <rect width="400" height="300" fill="url(#arch-night)" />
      <ellipse cx="200" cy="250" rx="220" ry="120" fill="url(#arch-glow)" />

      {/* Light through the doorway */}
      <g clipPath="url(#arch-door)">
        <rect x="140" y="60" width="120" height="240" fill="url(#arch-sky)" />
        <g fill="none" stroke="#F7F2E8" strokeLinecap="round">
          <path d="M120 250c30-14 50-14 80 0s50 14 80 0" strokeOpacity=".55" strokeWidth="1.2" />
          <path d="M120 230c30-14 50-14 80 0s50 14 80 0" strokeOpacity=".35" strokeWidth="1" />
          <path d="M120 210c30-14 50-14 80 0s50 14 80 0" strokeOpacity=".2" strokeWidth="1" />
        </g>
      </g>

      {/* Arch frames — a doorway within a doorway */}
      <g fill="none" strokeLinecap="round">
        <path d="M140 300V140a60 60 0 0 1 120 0v160" stroke="#E4C88F" strokeOpacity=".8" strokeWidth="1.4" />
        <path d="M118 300V138a82 82 0 0 1 164 0v162" stroke="#E4C88F" strokeOpacity=".28" strokeWidth="1" />
        <path d="M96 300V136a104 104 0 0 1 208 0v164" stroke="#5FE0D3" strokeOpacity=".16" strokeWidth="1" />
      </g>

      {/* Floor of light */}
      <ellipse cx="200" cy="300" rx="120" ry="16" fill="#F3D9A8" fillOpacity=".35" />
      {/* A few quiet stars */}
      <g fill="#F7F2E8">
        <circle cx="58" cy="52" r="1.1" fillOpacity=".7" />
        <circle cx="332" cy="38" r="1.3" fillOpacity=".6" />
        <circle cx="362" cy="96" r=".9" fillOpacity=".5" />
        <circle cx="88" cy="118" r=".8" fillOpacity=".45" />
        <circle cx="300" cy="70" r=".7" fillOpacity=".4" />
      </g>
    </svg>
  );
}
