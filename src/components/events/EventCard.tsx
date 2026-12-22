import Image from "next/image";
import residence from "@/assets/photos/residence-dusk.jpg";
import { routes } from "@/content/site";
import type { EventDetails } from "@/content/types";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { CalendarIcon, ClockIcon, PinIcon } from "@/components/ui/Icons";

interface EventCardProps {
  event: EventDetails;
  /**
   * open  — the next gathering, taking registrations
   * later — announced, registration not open yet
   * held  — already happened; leads to all events
   */
  status: "open" | "later" | "held";
  titleId?: string;
  /** h2 where the card stands alone; h3 when it sits under a group heading. */
  as?: "h2" | "h3";
  className?: string;
}

/** The gathering at a glance: atmosphere and date plaque, title, date, time, venue, one action. */
const copy = {
  open: { eyebrow: "The next gathering", line: "A deep worship, healing, and renewal gathering.", cta: "Reserve Now", href: routes.register },
  later: { eyebrow: "Coming up", line: "A deep worship, healing, and renewal gathering. Registration opens closer to the date.", cta: null, href: null },
  held: {
    eyebrow: "Most recent gathering",
    line: "Thank you to everyone who gathered with us. The next date will be announced soon.",
    cta: "All Events",
    href: routes.events,
  },
} as const;

export function EventCard({ event, status, titleId, as: Title = "h2", className = "" }: EventCardProps) {
  const c = copy[status];
  return (
    <article className={`grain relative grid overflow-hidden rounded-[1.75rem] bg-[linear-gradient(120deg,#0b1a3f,#0a1d3a_45%,#0c3a43)] text-ivory shadow-float md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] ${className}`}>
      {/* Artwork + date plaque */}
      <div className="relative min-h-52 overflow-hidden md:min-h-full">
        {/* Atmosphere only — not a photograph of the venue, so it carries no alt text. */}
        <Image
          src={residence}
          alt=""
          fill
          placeholder="blur"
          quality={70}
          sizes="(min-width: 1024px) 304px, (min-width: 768px) 240px, 100vw"
          className="object-cover object-[50%_42%] md:object-[46%_46%]"
        />
        {/* Grade toward the card's navy so the photo sits inside the scene. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(46_196_182/0.22),transparent_60%)] mix-blend-soft-light" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0b1a3f]/85 to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-r from-transparent to-[#0b1a3f] md:block" />
        <time
          dateTime={event.startsAt}
          className="absolute bottom-4 left-4 flex flex-col items-center rounded-2xl border border-champagne/40 bg-midnight/70 px-4 py-2.5 backdrop-blur-sm"
        >
          <span className="display text-[2.4rem] leading-none text-champagne">{event.day}</span>
          <span className="eyebrow mt-1 text-[0.58rem] text-ivory/80">{event.month.slice(0, 3)} · {event.startsAt.slice(0, 4)}</span>
        </time>
      </div>

      {/* Details */}
      <div className="relative z-[1] flex flex-col gap-6 p-6 sm:p-8 lg:px-10 lg:py-9">
        <div aria-hidden="true" className="contours absolute inset-0 -z-[1] opacity-30" />
        <header>
          <p className="eyebrow flex items-center gap-3 text-[0.68rem] text-champagne">
            {c.eyebrow}
            {status !== "held" ? null : (
              <span className="rounded-pill border border-ivory/20 px-2.5 py-0.5 text-[0.58rem] tracking-[0.16em] text-mist">Held</span>
            )}
          </p>
          <Title id={titleId} className="display-3 mt-2 text-ivory-bright">
            {event.title}
          </Title>
          <p className="mt-2 text-[0.98rem] text-mist">
            {c.line}
          </p>
        </header>

        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <dl className="grid gap-5 sm:grid-cols-[auto_auto] sm:gap-x-8 lg:grid-cols-[auto_auto_minmax(0,1fr)] lg:gap-0 lg:divide-x lg:divide-ivory/12">
            <div className="flex items-start gap-3.5 lg:pr-7">
              <CalendarIcon className="mt-0.5 size-6 text-champagne" />
              <div>
                <dt className="sr-only">Date</dt>
                <dd className="font-semibold leading-snug text-ivory-bright">
                  <time dateTime={event.startsAt}>
                    {event.weekday},
                    <br />
                    {event.month} {event.day}, {event.startsAt.slice(0, 4)}
                  </time>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5 lg:px-7">
              <ClockIcon className="mt-0.5 size-6 text-champagne" />
              <div>
                <dt className="sr-only">Time</dt>
                <dd className="font-semibold leading-snug text-ivory-bright">
                  <time dateTime={event.startsAt}>{event.timeLabel}</time>
                  <br />
                  <span className="font-medium text-mist">{event.timeNote}</span>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5 sm:col-span-2 lg:col-span-1 lg:pl-7">
              <PinIcon className="mt-0.5 size-6 text-champagne" />
              <div>
                <dt className="sr-only">Venue</dt>
                <dd className="leading-snug">
                  <span className="block font-semibold text-ivory-bright">{event.venue}</span>
                  {event.address ? (
                    <address className="mt-0.5 block text-[0.92rem] not-italic text-mist">{event.address.full}</address>
                  ) : null}
                </dd>
              </div>
            </div>
          </dl>

          {c.href ? (
            <ButtonLink
              href={c.href}
              variant={status === "open" ? "primary" : "ghost-dark"}
              className="shrink-0 self-stretch sm:self-start xl:self-center"
            >
              {c.cta} <Arrow />
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
