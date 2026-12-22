import { cacheLife } from "next/cache";
import { endsAtMs, events } from "@/content/events";
import type { EventDetails } from "@/content/types";

export interface EventTimeline {
  /** Soonest first */
  upcoming: EventDetails[];
  /** Most recent first */
  past: EventDetails[];
  /** The gathering open for registration, if any */
  next: EventDetails | null;
  /** Shown where the site presents "the" gathering: the next one, else the most recent. */
  featured: EventDetails | null;
}

/**
 * Splits the gatherings into upcoming and past against the current time.
 * Cached and refreshed hourly, so pages stay static yet move an event to "past" on their own
 * once it has ended — no redeploy needed.
 */
export async function getEventTimeline(): Promise<EventTimeline> {
  "use cache";
  cacheLife("hours");
  const now = Date.now();
  const upcoming = events.filter((e) => endsAtMs(e) > now).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const past = events.filter((e) => endsAtMs(e) <= now).sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
  const next = upcoming[0] ?? null;
  return { upcoming, past, next, featured: next ?? past[0] ?? null };
}

/** "5:00 PM prompt" / "5:00 PM" */
export const timeText = (e: EventDetails) => [e.timeLabel, e.timeNote.toLowerCase()].filter(Boolean).join(" ");
/** "1 Oak Apartments Guzape, 1146 Adamu Aliero Crescent, …" */
export const placeText = (e: EventDetails) => (e.venue ? [e.venue, e.address?.full].filter(Boolean).join(", ") : "Venue to be announced");
