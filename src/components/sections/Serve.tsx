import Image from "next/image";
import embrace from "@/assets/photos/embrace.jpeg";
import { MAX_OUTREACH_ARMS, outreachArms } from "@/content/outreach";
import { MemberRegistrationForm } from "@/components/forms/MemberRegistrationForm";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { WaveDivider } from "@/components/art/WaveDivider";

/**
 * Member registration & outreach deployment.
 * embrace.jpeg (736×1270, warm monochrome) — two people holding one another in worship;
 * faces at ~24–52% height, x ~27–60%. Framed as a sanctuary arch beside the intro.
 */
export function Serve() {
  return (
    <section id="serve" aria-labelledby="serve-title" className="grain grain-light section relative overflow-hidden bg-sand pb-[calc(var(--section-y)+2rem)] text-ink scheme-light">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgb(255_255_255/0.55),transparent_55%)]" />
      <div className="wrap relative z-[1] flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionIntro
              id="serve-title"
              tone="light"
              eyebrow="Member Registration & Outreach"
              title={
                <>
                  Your gifts have
                  <br />
                  <em className="text-teal-deep">a place here.</em>
                </>
              }
            >
              <p>
                As Adore grows, every member is called to be an active participant in ministry and service. Share your details and
                tell us where you feel called to contribute.
              </p>
            </SectionIntro>

            {/* The outreach arms at a glance */}
            <div className="reveal flex flex-col gap-3">
              <p className="eyebrow text-[0.66rem] text-champagne-deep">
                {outreachArms.length} outreach arms · choose up to {MAX_OUTREACH_ARMS}
              </p>
              <ul className="flex flex-wrap gap-2">
                {outreachArms.map((a) => (
                  <li key={a.id} className="rounded-pill border border-navy/12 bg-ivory-bright/80 px-3.5 py-1.5 text-[0.82rem] font-semibold text-navy">
                    {a.name}
                  </li>
                ))}
              </ul>
            </div>

            <p className="reveal max-w-xl rounded-field border border-navy/10 bg-ivory-bright/70 px-5 py-4 text-[0.92rem] leading-relaxed text-slate">
              This is separate from event registration — you don’t need this form to attend Worship Therapy.
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[22rem] max-lg:hidden">
            <div aria-hidden="true" className="absolute inset-x-[7%] -top-4 bottom-6 rounded-t-full border border-teal-deep/30" />
            <div className="photo-reveal relative aspect-[3/4.2] overflow-hidden rounded-t-full rounded-b-[1.75rem] bg-navy shadow-soft">
              <Image
                src={embrace}
                alt="Two young men holding each other closely in an embrace during worship, one with his eyes closed"
                fill
                placeholder="blur"
                sizes="352px"
                className="object-cover object-[44%_36%]"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy/60 to-transparent" />
            </div>
          </figure>
        </div>

        <div className="rounded-[1.75rem] bg-ivory-bright p-5 shadow-card ring-1 ring-navy/5 sm:p-10 lg:p-12">
          <MemberRegistrationForm />
        </div>
      </div>
      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
