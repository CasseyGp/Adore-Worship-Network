import { getFaqs, routes, site } from "@/content/site";
import { getEventTimeline, placeText, timeText } from "@/lib/events";
import { SmartLink } from "@/components/ui/Button";
import { GoldLinesTexture } from "@/components/art/GoldLinesTexture";
import { WaveDivider } from "@/components/art/WaveDivider";
import { SectionIntro } from "@/components/ui/SectionIntro";

/**
 * Native <details> accordion — keyboard and screen-reader friendly with zero JS.
 * `.accordion` animates the open/close height where the browser supports ::details-content.
 */
export async function Faq() {
  const { next } = await getEventTimeline();
  const faqs = getFaqs(next);
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper section relative isolate overflow-hidden pb-[calc(var(--section-y)+2rem)] text-ink scheme-light">
      <GoldLinesTexture
        className="inset-0 -z-10 opacity-45"
        mask="radial-gradient(ellipse 55% 75% at 0% 100%, #000 20%, transparent 75%), radial-gradient(ellipse 45% 55% at 100% 0%, #000 15%, transparent 70%)"
      />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <SectionIntro
            id="faq-title"
            tone="light"
            eyebrow="FAQ"
            title={
              <>
                Questions <em className="text-teal-deep">before you come</em>
              </>
            }
          />
          <div className="reveal rounded-card border border-sand-line bg-ivory-bright p-5 text-[0.92rem] leading-relaxed text-slate shadow-card">
            <p className="eyebrow text-[0.64rem] text-champagne-deep">At a glance</p>
            {next ? (
              <>
                <p className="mt-2 font-semibold text-navy">{next.title}</p>
                <p>
                  <time dateTime={next.startsAt}>
                    {next.dateLabel} · {timeText(next)}
                  </time>
                </p>
                <p className="mt-1">{placeText(next)}</p>
              </>
            ) : (
              <>
                <p className="mt-2 font-semibold text-navy">Next gathering: to be announced</p>
                <p>
                  New dates are published on the{" "}
                  <SmartLink href={routes.events} className="font-semibold text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep">
                    events page
                  </SmartLink>{" "}
                  as soon as they’re confirmed.
                </p>
              </>
            )}
            {site.contactEmail ? (
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep"
              >
                {site.contactEmail}
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col">
          {faqs.map((f, i) => (
            <details key={f.question} name="faq" open={i === 0} className="accordion group border-t border-sand-line last:border-b">
              <summary className="flex min-h-18 cursor-pointer list-none items-center gap-5 py-5 text-left text-[1.05rem] font-semibold text-navy transition-colors hover:text-teal-deep [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="display w-7 shrink-0 text-lg text-champagne-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{f.question}</span>
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-sand-line bg-ivory-bright text-navy transition-[transform,background-color,color,border-color] duration-(--duration-settle) ease-flow group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-champagne"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </summary>
              <div className="max-w-2xl pb-7 pl-12 pr-4 leading-relaxed text-slate sm:pr-16">
                <p>{f.answer}</p>
                {f.link ? (
                  <SmartLink
                    href={f.link.href}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep"
                  >
                    {f.link.label}
                    <span aria-hidden="true">→</span>
                  </SmartLink>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
