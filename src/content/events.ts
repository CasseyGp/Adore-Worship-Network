import type { EventDetails } from "./types";

/** The programme every Worship Therapy gathering belongs to — true of all dates, past and future. */
export const series = {
  name: "Worship Therapy",
  presentedBy: "Adore Worship Movement",
  partner: "Theragist",
  timeZone: "Africa/Lagos",
} as const;

/**
 * Every gathering, newest first. To announce the next one, add it to the top of this list:
 * the site switches to "upcoming" mode (registration, countdown, "Reserve your place") by itself,
 * and moves it to "Past gatherings" once it has ended.
 */
export const events: EventDetails[] = [
  {
    slug: "worship-therapy-2027-01",
    name: "Worship Therapy",
    title: "Worship Therapy Experience",
    presentedBy: "Adore Worship Movement",
    partner: "Theragist",
    startsAt: "2027-01-29T17:00:00+01:00",
    timeZone: "Africa/Lagos",
    dateLabel: "Friday, January 29, 2027",
    weekday: "Friday",
    day: "29",
    month: "January",
    monthYear: "January 2027",
    timeLabel: "5:00 PM",
    timeNote: "Prompt",
    venue: "1 Oak Apartments Guzape",
    address: {
      street: "1146 Adamu Aliero Crescent",
      locality: "Guzape",
      city: "Abuja",
      region: "FCT",
      country: "NG",
      full: "1146 Adamu Aliero Crescent, Guzape, Abuja, FCT.",
    },
  },
  {
    slug: "worship-therapy-2026-12",
    name: "Worship Therapy",
    title: "Worship Therapy Experience",
    presentedBy: "Adore Worship Movement",
    partner: "Theragist",
    startsAt: "2026-12-11T17:00:00+01:00",
    timeZone: "Africa/Lagos",
    dateLabel: "Friday, December 11, 2026",
    weekday: "Friday",
    day: "11",
    month: "December",
    monthYear: "December 2026",
    timeLabel: "5:00 PM",
    timeNote: "Prompt",
    venue: "1 Oak Apartments Guzape",
    address: {
      street: "1146 Adamu Aliero Crescent",
      locality: "Guzape",
      city: "Abuja",
      region: "FCT",
      country: "NG",
      full: "1146 Adamu Aliero Crescent, Guzape, Abuja, FCT.",
    },
  },
  {
    slug: "worship-therapy-2026-10",
    name: "Worship Therapy",
    title: "Worship Therapy",
    presentedBy: "Adore Worship Movement",
    partner: "Theragist",
    startsAt: "2026-10-23T17:00:00+01:00",
    timeZone: "Africa/Lagos",
    dateLabel: "Friday, October 23, 2026",
    weekday: "Friday",
    day: "23",
    month: "October",
    monthYear: "October 2026",
    timeLabel: "5:00 PM",
    timeNote: "",
    venue: "Solace Homes, Guzape",
    address: null,
  },
];

const FOUR_HOURS = 4 * 60 * 60 * 1000;
export const endsAtMs = (e: EventDetails) => (e.endsAt ? Date.parse(e.endsAt) : Date.parse(e.startsAt) + FOUR_HOURS);
