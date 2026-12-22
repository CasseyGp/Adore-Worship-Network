import Image from "next/image";
import Link from "next/link";
import praise from "@/assets/photos/praise-golden.jpg";
import { series } from "@/content/events";
import { nav, routes, site } from "@/content/site";
import { getEventTimeline, placeText, timeText } from "@/lib/events";
import { ButtonLink } from "@/components/ui/Button";
import { EventCta } from "@/components/ui/EventCta";
import { Logo, TheragistMark } from "@/components/ui/Logo";
import { Waveform } from "@/components/ui/Waveform";

export async function SiteFooter() {
  const { next, featured } = await getEventTimeline();
  return (
    <footer className="bg-cinematic grain relative overflow-hidden pb-[max(2rem,env(safe-area-inset-bottom))]">
      {/* Closing invitation — bookends the hero: worshipper in golden light, type on the night side.
          praise-golden.jpg (1242×860): face x ~55–75%, y ~20–50%; raised hands left of centre. */}
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="relative h-[max(18rem,min(48svh,26rem))] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(90deg,transparent,#000_42%),linear-gradient(0deg,transparent,#000_35%)]"
        >
          <Image
            src={praise}
            alt=""
            fill
            placeholder="blur"
            quality={70}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="photo-drift object-cover object-[66%_32%] lg:object-[60%_35%]"
          />
          {/* Grade: deepen the amber toward Adore's champagne and cool the shadows. */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_14_36/0.55),rgb(7_14_36/0.15)_40%,transparent)] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_100%,rgb(18_48_122/0.55),transparent_60%)] mix-blend-multiply" />
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-linear-to-t from-midnight via-midnight/70 to-transparent lg:h-1/3 lg:via-midnight/30" />
          <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-midnight/70 to-transparent" />
        </div>

        <div className="wrap section relative z-[1] -mt-32 flex flex-col items-start gap-8 pt-0 sm:-mt-36 lg:mt-0 lg:pt-(--section-y)">
          <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -z-0 -translate-y-1/2 overflow-hidden opacity-70 lg:right-[44%]">
            <Waveform amplitude={40} wavelength={720} stroke="#5FE0D3" opacity={0.18} motion="animate-flow-slow" />
          </div>
          <h2 className="display reveal relative max-w-3xl text-[clamp(2.6rem,9vw,5.25rem)] leading-[0.98] text-ivory-bright lg:max-w-[min(40rem,48vw)]">
            Make room for a <em className="text-champagne">different kind of evening.</em>
          </h2>
          <p className="reveal relative max-w-xl text-[1.0625rem] leading-relaxed text-mist">
            {next
              ? `Join Adore Worship Movement for ${series.name} — an intimate experience of music, worship, reflection, and renewal.`
              : `The next ${series.name} gathering is being prepared — an intimate experience of music, worship, reflection, and renewal.`}
          </p>
          {next ? (
            <div className="reveal relative flex flex-col gap-2">
              <p className="eyebrow text-amber-soft">
                <time dateTime={next.startsAt}>
                  <span className="whitespace-nowrap">{next.dateLabel}</span> ·{" "}
                  <span className="whitespace-nowrap">{timeText(next)}</span>
                </time>
              </p>
              <p className="text-[0.95rem] text-mist">{placeText(next).replace(", ", " · ")}</p>
            </div>
          ) : (
            <p className="eyebrow reveal relative text-amber-soft">Next date · to be announced</p>
          )}
          <div className="reveal relative flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <EventCta />
            <ButtonLink href={routes.support} variant="ghost-dark">
              Support the Vision
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="wrap relative z-[1]">
        <div className="grid gap-12 border-t border-champagne/15 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="max-w-sm text-[0.92rem] leading-relaxed text-mist-dim">{site.description}</p>
            <p className="flex flex-wrap items-center gap-2 text-[0.85rem] text-mist-dim">
              {series.name} is presented in collaboration with <TheragistMark className="text-ivory" />
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-mist-dim">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {[{ label: "Home", href: routes.home }, ...nav, { label: "Register", href: routes.register }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center text-[0.95rem] text-mist transition-colors hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-mist-dim">Contact</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[0.95rem] text-mist">
              {site.contactEmail ? (
                <li>
                  <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                </li>
              ) : (
                <li className="text-mist-dim">Contact details coming soon.</li>
              )}
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a className="underline-offset-4 hover:underline" href={s.href} rel="noopener noreferrer" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-champagne/15 pt-6 text-[0.8rem] text-mist-dim">
          © {new Date(featured?.startsAt ?? "2026-01-01").getFullYear()} {site.name}. All rights reserved. · {site.tagline}
        </p>
      </div>
    </footer>
  );
}
