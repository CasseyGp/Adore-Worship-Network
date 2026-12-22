export interface NavItem {
  label: string;
  href: `/${string}`;
}

export interface EventAddress {
  street: string;
  locality: string;
  city: string;
  region: string;
  /** ISO 3166-1 alpha-2 */
  country: string;
  /** Display form, exactly as supplied by the organisers */
  full: string;
}

export interface EventDetails {
  /** Stable id, e.g. "worship-therapy-2026-12" */
  slug: string;
  name: string;
  title: string;
  presentedBy: string;
  partner: string;
  /** ISO 8601 with offset — West Africa Time */
  startsAt: string;
  /** When the gathering closes; defaults to four hours after it starts. Moves it from upcoming to past. */
  endsAt?: string;
  /** IANA zone the event is held in */
  timeZone: string;
  dateLabel: string;
  weekday: string;
  day: string;
  month: string;
  monthYear: string;
  timeLabel: string;
  /** Qualifier shown beside the time, e.g. "Prompt" */
  timeNote: string;
  /** null until the organisers confirm a venue */
  venue: string | null;
  address: EventAddress | null;
}

export interface Pillar {
  numeral: string;
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export interface OutreachArm {
  id: string;
  name: string;
  description: string;
}

export interface RoleOption {
  value: string;
  label: string;
}
