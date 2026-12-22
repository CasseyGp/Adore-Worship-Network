import Image from "next/image";
import prayer from "@/assets/photos/prayer-evening.jpeg";
import heldInTears from "@/assets/photos/held-in-tears.jpeg";
import { about, site } from "@/content/site";
import { GoldLinesTexture } from "@/components/art/GoldLinesTexture";
import { WaveDivider } from "@/components/art/WaveDivider";
import { LayersIcon, PeopleIcon } from "@/components/ui/Icons";

const pointIcons = [PeopleIcon, LayersIcon];

/**
 * The vision — an editorial spread on ivory paper.
 *
 * prayer-evening.jpeg (736×776; face ~6–35% height, hands to ~62%, right of centre) is the lead
 * portrait, framed with an offset champagne hairline. held-in-tears.jpeg (735×490, monochrome;
 * face x ~40–65%) is layered over its lower corner as a smaller, ivory-bordered print — two moments
 * of the same hunger, one inward and one held by community.
 */
export function About() {
  const [who, carry, why] = about.points;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper grain grain-light section relative overflow-hidden pb-[calc(var(--section-y)+2rem)] text-ink scheme-light">
      <GoldLinesTexture className="inset-0 z-0 opacity-40" mask="radial-gradient(ellipse 50% 60% at 100% 0%, #000 20%, transparent 75%)" />
      <div className="wrap relative z-[1] grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-x-20">
        {/* Layered photographs */}
        <figure className="relative mx-auto w-full max-w-[34rem] pb-14 pr-10 sm:pb-20 sm:pr-16 lg:mx-0 lg:max-w-none">
          <div aria-hidden="true" className="absolute left-0 top-6 bottom-20 right-16 -translate-x-4 rounded-[2rem] border border-champagne-deep/40 sm:-translate-x-5" />
          <div className="photo-reveal relative aspect-[4/4.4] overflow-hidden rounded-[1.75rem] bg-navy shadow-soft">
            <Image
              src={prayer}
              alt="A woman in worship, eyes closed and hands clasped beneath her chin, with warm light breaking behind her"
              fill
              placeholder="blur"
              sizes="(min-width: 1216px) 440px, (min-width: 1024px) 36vw, 88vw"
              className="origin-[30%_20%] scale-[1.12] object-cover object-[50%_18%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgb(240_184_92/0.22),transparent_55%)] mix-blend-screen" />
          </div>
          <div className="photo-reveal absolute bottom-0 right-0 w-[56%] overflow-hidden rounded-[1.25rem] border-[5px] border-ivory-bright bg-navy shadow-card">
            <div className="relative aspect-[4/3]">
              <Image
                src={heldInTears}
                alt="A young woman in tears being held closely in an embrace"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 260px, 50vw"
                className="object-cover object-[54%_24%]"
              />
            </div>
          </div>
          <figcaption className="absolute -left-1 top-[58%] flex -translate-x-0 items-center gap-2.5 rounded-pill bg-ivory-bright px-4 py-2 text-sm shadow-card sm:-left-4">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-champagne-deep" />
            <span className="font-semibold tracking-[0.04em] text-navy">{site.tagline}</span>
          </figcaption>
        </figure>

        {/* Vision */}
        <div className="flex flex-col gap-10">
          <div className="reveal flex flex-col gap-6">
            <p className="eyebrow flex items-center gap-3 text-teal-deep">
              <span aria-hidden="true" className="h-px w-8 bg-teal-deep/60" />
              The vision
            </p>
            <h2 id="about-title" className="sr-only">
              About Adore Worship Movement
            </h2>
            <p className="display text-[clamp(2rem,6.4vw,3.25rem)] leading-[1.08] text-navy">
              {about.lead} <em className="text-teal-deep">{about.leadEmphasis}</em>
            </p>
          </div>

          <div className="reveal grid gap-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-sand-line">
            {[who, carry].map((p, i) => {
              const Icon = pointIcons[i];
              return (
                <div key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-4 sm:px-7 sm:first:pl-0 sm:last:pr-0">
                  <Icon className="size-8 text-teal-deep" />
                  <div>
                    <h3 className="text-lg font-bold text-navy">{p.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{p.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {why ? (
            <div className="reveal flex flex-col gap-3 border-t border-sand-line pt-7">
              <h3 className="eyebrow text-[0.68rem] text-champagne-deep">{why.title}</h3>
              <p className="display text-[1.5rem] italic leading-snug text-navy">{why.body}</p>
            </div>
          ) : null}
        </div>
      </div>
      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
