import Image from "next/image";
import tealWaves from "@/assets/textures/teal-waves.jpg";
import { outreachArms } from "@/content/outreach";
import { site } from "@/content/site";
import { majorContributions } from "@/content/support";
import { GivingPanel } from "@/components/forms/GivingPanel";
import { WaveDivider } from "@/components/art/WaveDivider";
import { CrownIcon, HandsIcon, HeartIcon, PeopleIcon, PersonIcon } from "@/components/ui/Icons";
import { getTransferDetails } from "@/server/giving";

/** What giving makes possible — drawn only from what the site already states. */
const impact = [
  { Icon: HandsIcon, title: "Worship gatherings", body: "Meaningful spaces for intimate worship, like Worship Therapy." },
  { Icon: PeopleIcon, title: `${outreachArms.length} outreach arms`, body: "From homes and campuses to correctional institutions." },
  { Icon: HeartIcon, title: "Connection & service", body: "A family of worshipers, creatives, and kingdom stewards." },
];

/**
 * Support the vision — voluntary giving.
 * Bank transfer is the only live method (details come from verified server env; see src/server/giving.ts).
 * Online card giving is not offered here because the Flutterwave integration is not implemented yet.
 */
export function Support() {
  const transfer = getTransferDetails();
  return (
    <section id="support" aria-labelledby="support-title" className="bg-ocean grain section relative overflow-hidden py-[calc(var(--section-y)+2.5rem)]">
      <WaveDivider fill="var(--color-sand)" position="top" />
      <WaveDivider fill="var(--color-ivory)" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(240_184_92/0.12),transparent_50%)]" />
      <div aria-hidden="true" className="contours absolute inset-x-0 top-0 h-1/2 opacity-30" />

      <div className="wrap relative z-[1] flex flex-col gap-10 lg:gap-14">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          {/* Intro + impact */}
          <div className="flex flex-col gap-10">
            <div className="reveal flex flex-col gap-5">
              <p className="eyebrow flex items-center gap-3 text-cyan">
                <span aria-hidden="true" className="h-px w-8 bg-cyan/70" />
                Support the vision
              </p>
              <h2 id="support-title" className="display-2 text-ivory-bright">
                Be part of what
                <br />
                <em className="text-champagne">makes this possible.</em>
              </h2>
              <p className="lead max-w-xl text-mist">
                Your support helps us create meaningful spaces for worship, connection, and service. Join us in supporting the vision
                and its outreach.
              </p>
              <p className="font-semibold text-ivory">Giving is entirely voluntary and separate from registration.</p>
            </div>

            <ul className="reveal grid gap-px overflow-hidden rounded-card border border-ivory/10 bg-ivory/10">
              {impact.map(({ Icon, title, body }) => (
                <li key={title} className="flex items-start gap-4 bg-navy/90 px-5 py-4">
                  <Icon className="mt-0.5 size-6 text-champagne" />
                  <div>
                    <p className="font-semibold text-ivory-bright">{title}</p>
                    <p className="mt-0.5 text-[0.9rem] leading-relaxed text-mist">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bank transfer */}
          <div className="reveal rounded-[1.75rem] bg-ivory-bright p-6 text-ink shadow-lift ring-1 ring-champagne/30 scheme-light sm:p-9 lg:self-start">
            <GivingPanel transfer={transfer} surface="light" />
          </div>
        </div>

        {/* Major contributions — deliberately separate from the everyday giving form */}
        <aside
          aria-labelledby="major-title"
          className="reveal relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(115deg,#071330,#0b2a3c_55%,#0d4a4a)] p-6 shadow-float sm:p-9 lg:px-12"
        >
          {/* Teal light-waves: rests mostly in the lower right, behind the team contact note, darkened under the figure. */}
          <div aria-hidden="true" className="absolute inset-0">
            <Image src={tealWaves} alt="" fill placeholder="blur" quality={65} sizes="(min-width: 1216px) 1168px, 100vw" className="object-cover object-[60%_70%] opacity-70" />
            <div className="absolute inset-0 bg-linear-to-r from-[#071330] via-[#071330]/70 to-transparent" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-champagne/35" />
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(228_200_143/0.18),transparent_65%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-14">
            <div className="flex items-start gap-5">
              <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-champagne text-navy shadow-[0_10px_30px_-10px_rgb(228_200_143/0.7)]">
                <CrownIcon className="size-6" />
              </span>
              <div>
                <h3 id="major-title" className="flex flex-col">
                  <span className="eyebrow text-[0.7rem] text-champagne">{majorContributions.eyebrow}</span>
                  <span className="display mt-1 text-[clamp(2.6rem,7vw,3.75rem)] leading-none text-champagne">
                    {majorContributions.threshold}
                  </span>
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ivory">{majorContributions.appreciation}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-champagne/20 pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <PersonIcon className="mt-0.5 size-7 text-champagne" />
              <div>
                <p className="leading-relaxed text-ivory-bright">{majorContributions.instruction}</p>
                {site.contactEmail ? (
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="mt-4 inline-flex min-h-11 flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl border border-champagne/30 px-4 py-2 text-[0.8rem] transition-colors hover:border-champagne/60 hover:bg-champagne/5 sm:rounded-pill sm:py-1.5"
                  >
                    <span className="font-semibold text-champagne">{majorContributions.contactLabel}</span>
                    <span aria-hidden="true" className="text-champagne max-sm:hidden">
                      ·
                    </span>
                    <span className="break-all text-mist underline decoration-mist/30 underline-offset-4">{site.contactEmail}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
