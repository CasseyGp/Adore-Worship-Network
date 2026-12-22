import type { EventDetails } from "@/content/types";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { WaveDivider } from "@/components/art/WaveDivider";
import { Countdown } from "@/components/ui/Countdown";
import { ClockIcon, PinIcon } from "@/components/ui/Icons";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function EventRegistration({ event }: { event: EventDetails }) {
  return (
    <section id="register" aria-labelledby="register-title" className="bg-cinematic grain section relative overflow-hidden pb-[calc(var(--section-y)+2.5rem)]">
      <div aria-hidden="true" className="contours absolute inset-x-0 bottom-0 h-2/3 opacity-25" />
      <WaveDivider fill="var(--color-midnight)" />

      <div className="wrap relative z-[1] grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionIntro
            id="register-title"
            eyebrow="The invitation"
            title={
              <>
                An evening,
                <br />
                <em className="text-champagne">set apart.</em>
              </>
            }
          >
            <p>
              Reserve your place for {event.title} — an intimate evening of music, worship, reflection, and renewal with Adore
              Worship Movement. Places are by invitation: have your invite code ready.
            </p>
          </SectionIntro>

          {/* Date plaque */}
          <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-stretch">
            <time
              dateTime={event.startsAt}
              className="flex shrink-0 items-center gap-5 rounded-card border border-champagne/40 bg-midnight/40 px-6 py-5 sm:flex-col sm:justify-center sm:gap-0 sm:text-center"
            >
              <span className="display text-[4.5rem] leading-[0.85] text-champagne">{event.day}</span>
              <span className="flex flex-col sm:items-center">
                <span className="eyebrow text-[0.66rem] text-amber-soft sm:mt-2">{event.weekday}</span>
                <span className="display text-xl text-ivory-bright sm:hidden">{event.monthYear}</span>
              </span>
            </time>
            <div className="flex flex-col justify-center gap-3">
              <p className="display hidden text-3xl text-ivory-bright sm:block">{event.monthYear}</p>
              <p className="flex items-center gap-2.5 text-lg font-semibold text-cyan">
                <ClockIcon className="size-5" />
                {event.timeLabel} {event.timeNote ? <span className="font-medium text-mist">{event.timeNote.toLowerCase()}</span> : null}
              </p>
              {event.venue ? (
                <p className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-mist">
                  <PinIcon className="mt-0.5 size-5 text-cyan" />
                  <span>
                    <span className="block font-semibold text-ivory">{event.venue}</span>
                    {event.address?.full}
                  </span>
                </p>
              ) : null}
            </div>
          </div>

          <div className="reveal flex flex-col gap-3">
            <p className="text-[0.85rem] text-mist-dim">
              Counting down to {event.dateLabel}, {event.timeLabel} (West Africa Time)
            </p>
            <Countdown event={event} />
          </div>

          <dl className="reveal grid gap-6 border-t border-ivory/10 pt-8 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-mist-dim">Venue</dt>
              <dd className="mt-2 leading-relaxed text-mist">
                {event.venue ? (
                  <>
                    {event.venue}
                    <br />
                    {event.address?.full}
                  </>
                ) : (
                  "To be announced. Registered guests will receive details by email once confirmed."
                )}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mist-dim">Programme</dt>
              <dd className="mt-2 leading-relaxed text-mist">The order of the evening will be published once sessions are confirmed.</dd>
            </div>
          </dl>
        </div>

        <div className="reveal rounded-[1.75rem] bg-ivory-bright p-6 text-ink shadow-lift ring-1 ring-champagne/30 scheme-light sm:p-9 lg:self-start">
          <EventRegistrationForm />
        </div>
      </div>
    </section>
  );
}
