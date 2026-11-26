import Image from "next/image";
import hands from "@/assets/photos/hands-joined.jpeg";
import { partnership, pillars } from "@/content/site";
import { WaveDivider } from "@/components/art/WaveDivider";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { LeafIcon, RingsIcon, WaveIcon } from "@/components/ui/Icons";
import { TheragistMark } from "@/components/ui/Logo";

/** resonance → stillness → care */
const pillarIcons = [WaveIcon, RingsIcon, LeafIcon];

/**
 * The experience — three movements of one evening.
 *
 * hands-joined.jpeg (736×414; hands right of centre, x ~57–82%) is graded into a teal duotone
 * (luminosity over a teal field) so it becomes atmosphere rather than a literal picture: light
 * rising through raised hands. The pillars are joined by a single thread so they read as one
 * journey, not three separate products.
 */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-ocean grain section relative isolate overflow-hidden pb-[calc(var(--section-y)+2rem)]">
      {/* Duotone photograph — atmosphere behind the copy */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_75%_at_55%_45%,#000_35%,transparent_80%)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,#0f6a63,#0b1a3f_70%)]" />
        <div className="photo-drift absolute inset-0 opacity-55 mix-blend-luminosity">
          <Image src={hands} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[70%_40%] grayscale" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_62%_30%,rgb(95_224_211/0.35),transparent_45%)] mix-blend-screen" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/30 to-navy" />
        <div className="absolute inset-0 bg-linear-to-b from-navy/70 via-transparent to-navy" />
      </div>

      <div className="wrap relative z-[1] grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-20">
        <div className="reveal flex flex-col gap-6">
          <p className="eyebrow flex items-center gap-3 text-cyan">
            <span aria-hidden="true" className="h-px w-8 bg-cyan/70" />
            The experience
          </p>
          <h2 id="experience-title" className="display-2 text-ivory-bright">
            Come as you are.
            <br />
            <em className="text-cyan-soft">Make room for renewal.</em>
          </h2>
          <p className="lead max-w-xl text-mist">
            An exclusive evening of deep music, healing, renewal, and therapeutic sessions. Three movements, held together in one
            space — each making room for the others.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#register" variant="ghost-dark" className="border-champagne/60! text-champagne hover:border-champagne! hover:bg-champagne/10">
              Reserve Your Place <Arrow />
            </ButtonLink>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <ol className="relative flex flex-col gap-3">
            {/* The thread joining the three movements */}
            <span aria-hidden="true" className="absolute bottom-10 left-[2.15rem] top-10 w-px bg-linear-to-b from-cyan/50 via-champagne/50 to-cyan/30" />
            {pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <li
                  key={p.title}
                  className="reveal group relative grid grid-cols-[3rem_1fr] items-start gap-4 rounded-[1.1rem] border border-ivory/10 bg-midnight/55 p-4 pr-5 backdrop-blur-sm transition-[border-color,background-color] duration-(--duration-settle) ease-flow hover:border-cyan/35 hover:bg-midnight/75 sm:gap-5 sm:p-5"
                >
                  <span className="relative flex size-12 items-center justify-center rounded-full border border-cyan/30 bg-navy text-cyan transition-colors group-hover:border-cyan/60">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="display text-[1.65rem] italic leading-none text-ivory-bright">{p.title}</h3>
                      <span aria-hidden="true" className="display text-lg italic text-champagne/80">
                        {p.numeral}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">
                      {p.body}
                      {i === 2 ? (
                        <span className="sr-only"> In collaboration with Theragist.</span>
                      ) : null}
                    </p>
                    {i === 2 ? (
                      <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-[0.8rem] text-mist-dim">
                        In collaboration with <TheragistMark className="text-[0.85rem] text-ivory" />
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="reveal border-l-2 border-champagne/60 pl-5 text-[0.92rem] leading-relaxed text-mist">{partnership.careNote}</p>
        </div>
      </div>

      <WaveDivider fill="var(--color-ivory-bright)" />
    </section>
  );
}
