import type { ReactNode } from "react";

/** Line icons drawn on a 24px grid, 1.5 stroke — decorative unless given a label nearby. */
function Icon({ children, className = "size-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

type P = { className?: string };

export const CalendarIcon = (p: P) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    <path d="M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" strokeWidth="2.2" />
  </Icon>
);

export const ClockIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);

export const PinIcon = (p: P) => (
  <Icon {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </Icon>
);

export const PeopleIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
    <circle cx="16.5" cy="9.5" r="2.4" />
    <path d="M15.5 14.2c2.6-.3 4.4 1.3 5 4.3" />
  </Icon>
);

export const LayersIcon = (p: P) => (
  <Icon {...p}>
    <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8Z" />
    <path d="m3.5 12 8.5 4.5 8.5-4.5" />
    <path d="m3.5 16 8.5 4.5 8.5-4.5" />
  </Icon>
);

export const HeartIcon = (p: P) => (
  <Icon {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  </Icon>
);

export const BankIcon = (p: P) => (
  <Icon {...p}>
    <path d="M3.5 9 12 4l8.5 5" />
    <path d="M4.5 9.5h15M6 10v7M10 10v7M14 10v7M18 10v7M4 20h16M3.5 17.5h17" />
  </Icon>
);

export const CrownIcon = (p: P) => (
  <Icon {...p}>
    <path d="m4 8 4 4 4-6 4 6 4-4-1.5 10h-13Z" />
    <path d="M5.5 20.5h13" />
  </Icon>
);

export const PersonIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6" />
  </Icon>
);

export const WaveIcon = (p: P) => (
  <Icon {...p}>
    <path d="M2.5 12h3l2-5 3 11 3-14 3 11 2-3h3" />
  </Icon>
);

export const RingsIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="2.5" />
    <circle cx="12" cy="12" r="5.5" strokeOpacity=".7" />
    <circle cx="12" cy="12" r="8.5" strokeOpacity=".4" />
  </Icon>
);

export const LeafIcon = (p: P) => (
  <Icon {...p}>
    <path d="M5 19c0-8 5-13.5 14-14 .2 9-5 14-13 14Z" />
    <path d="M5 19c3-4 6-6.5 9.5-8.5" />
  </Icon>
);

export const HandsIcon = (p: P) => (
  <Icon {...p}>
    <path d="M12 21V11.5M12 11.5 8.5 5.5a1.6 1.6 0 0 0-2.8 1.6l2.3 4.4M12 11.5l3.5-6a1.6 1.6 0 0 1 2.8 1.6L16 11.5" />
    <path d="M8 11.5 6 15.5c-.8 1.6-.4 3.5 1 4.5M16 11.5l2 4c.8 1.6.4 3.5-1 4.5" />
  </Icon>
);
