import { series } from "@/content/events";
import { routes, site } from "@/content/site";
import type { EventDetails } from "@/content/types";
import { GoldLinesTexture } from "@/components/art/GoldLinesTexture";
import { WaveDivider } from "@/components/art/WaveDivider";
import { EventCard } from "@/components/events/EventCard";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { CalendarIcon, ClockIcon, PinIcon } from "@/components/ui/Icons";
import { TheragistMark } from "@/components/ui/Logo";
import { timeText } from "@/lib/events";

/** Eyebrow + editorial heading used for each group on the page. */
function GroupHeading({ id, eyebrow, children, count }: { id: string; eyebrow: string; children: React.ReactNode; count?: number }) {
  return (
    <div className="reveal flex flex-wrap items-end justify-between gap-4 border-b border-sand-line pb-6">
      <div className="flex flex-col gap-4">
        <p className="eyebrow flex items-center gap-3 text-teal-deep">
          <span aria-hidden="true" className="h-px w-8 bg-teal-deep/60" />
          {eyebrow}
        </p>
        <h2 id={id} className="display-3 text-navy">
          {children}
        </h2>
      </div>
      {count !== undefined ? (
        <p className="eyebrow text-[0.66rem] text-champagne-deep">
          {count} {count === 1 ? "gathering" : "gatherings"}
        </p>
      ) : null}
    </div>
  );
}

/** Between announcements: an honest empty state with somewhere useful to go. */
function NothingScheduled() {
  return (
    <div className="reveal relative overflow-hidden rounded-[1.75rem] bg-ivory-bright p-6 shadow-card ring-1 ring-navy/5 sm:p-10">
      <span aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-champagne to-transparent" />
      <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full border border-champagne-deep/30 bg-sand/60 text-champagne-deep">
          <CalendarIcon className="size-7" />
        </span>
        <div className="flex flex-col gap-3">
          <p className="display text-[clamp(1.75rem,4.4vw,2.4rem)] leading-tight text-navy">
            The next gathering is <em className="text-teal-deep">being prepared.</em>
          </p>
          <p className="max-w-xl leading-relaxed text-slate">
            No {series.name} date has been announced yet. New gatherings appear here — with registration — as soon as they’re
            confirmed. Members hear first.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href={routes.outreach} variant="navy">
            Join as a Member <Arrow />
          </ButtonLink>
          {site.contactEmail ? (
            <ButtonLink href={`mailto:${site.contactEmail}`} variant="ghost-light">
              Email the Team
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** A gathering that has happened — quieter than the upcoming card, on paper rather than night. */
function PastEventCard({ event }: { event: EventDetails }) {
  const year = event.startsAt.slice(0, 4);
  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-card border border-sand-line bg-ivory-bright shadow-card sm:flex-row">
      {/* Date plaque */}
      <time
        dateTime={event.startsAt}
        className="grain relative flex shrink-0 items-center gap-4 overflow-hidden bg-[linear-gradient(140deg,#0b1a3f,#0a1d3a_55%,#0c3a43)] px-6 py-5 text-ivory sm:w-36 sm:flex-col sm:justify-center sm:gap-1 sm:px-4 sm:text-center"
      >
        <span aria-hidden="true" className="contours absolute inset-0 opacity-30" />
        <span className="display relative text-[3.25rem] leading-[0.85] text-champagne">{event.day}</span>
        <span className="relative flex flex-col sm:items-center">
          <span className="eyebrow text-[0.62rem] text-ivory/85">{event.month}</span>
          <span className="eyebrow mt-0.5 text-[0.62rem] text-mist-dim">{year}</span>
        </span>
      </time>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <header className="flex flex-col gap-2">
          <p className="eyebrow flex items-center gap-2.5 text-[0.62rem] text-champagne-deep">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-champagne-deep" />
            Held · {event.weekday}
          </p>
          <h3 className="display text-[1.85rem] leading-none text-navy">{event.title}</h3>
        </header>

        <dl className="flex flex-col gap-2.5 text-[0.92rem] leading-snug text-slate">
          <div className="flex items-start gap-2.5">
            <dt className="sr-only">Date and time</dt>
            <ClockIcon className="mt-0.5 size-4.5 shrink-0 text-teal-deep" />
            <dd>
              {event.dateLabel} · {timeText(event)}
            </dd>
          </div>
          <div className="flex items-start gap-2.5">
            <dt className="sr-only">Venue</dt>
            <PinIcon className="mt-0.5 size-4.5 shrink-0 text-teal-deep" />
            <dd>
              <span className="font-semibold text-navy">{event.venue ?? "Venue not listed"}</span>
              {event.address ? <span className="block text-[0.85rem] text-muted">{event.address.full}</span> : null}
            </dd>
          </div>
        </dl>

        <p className="mt-auto flex items-center gap-2 border-t border-sand-line pt-4 text-[0.8rem] text-muted">
          In collaboration with <TheragistMark className="text-[0.85rem] text-navy" />
        </p>
      </div>
    </article>
  );
}

/** The events page: what's next (or an honest "being prepared"), then every past gathering. */
export function EventsListing({ upcoming, past }: { upcoming: EventDetails[]; past: EventDetails[] }) {
  return (
    <section
      aria-label="Gatherings"
      className="bg-paper grain grain-light section relative overflow-hidden pb-[calc(var(--section-y)+2rem)] text-ink scheme-light"
    >
      <GoldLinesTexture className="inset-0 z-0 opacity-40" mask="radial-gradient(ellipse 50% 60% at 100% 0%, #000 20%, transparent 75%)" />

      <div className="wrap relative z-[1] flex flex-col gap-20 lg:gap-28">
        <section aria-labelledby="upcoming-title" className="flex flex-col gap-8">
          <GroupHeading id="upcoming-title" eyebrow="Upcoming">
            {upcoming.length ? (
              <>
                Coming <em className="text-teal-deep">up next.</em>
              </>
            ) : (
              <>
                Nothing on the calendar <em className="text-teal-deep">just yet.</em>
              </>
            )}
          </GroupHeading>
          {upcoming.length ? (
            <ul className="flex flex-col gap-6">
              {upcoming.map((e, i) => (
                <li key={e.slug}>
                  {/* Only the soonest gathering is open for registration. */}
                  <EventCard event={e} status={i === 0 ? "open" : "later"} as="h3" className="reveal" />
                </li>
              ))}
            </ul>
          ) : (
            <NothingScheduled />
          )}
        </section>

        {past.length ? (
          <section aria-labelledby="past-title" className="flex flex-col gap-8">
            <GroupHeading id="past-title" eyebrow="Past gatherings" count={past.length}>
              Where we’ve <em className="text-teal-deep">gathered.</em>
            </GroupHeading>
            <ul className="grid gap-5 lg:grid-cols-2">
              {past.map((e) => (
                <li key={e.slug}>
                  <PastEventCard event={e} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
