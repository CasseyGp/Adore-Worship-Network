import Image from "next/image";
import worship from "@/assets/photos/worship-hero.jpeg";
import { series } from "@/content/events";
import { routes } from "@/content/site";
import { LightRibbon } from "@/components/art/LightRibbon";
import { ButtonLink } from "@/components/ui/Button";
import { EventCta } from "@/components/ui/EventCta";
import { TheragistMark } from "@/components/ui/Logo";

const stagger = (i: number) => ({ ["--i" as string]: i });

/**
 * Art direction for worship-hero.jpeg (736×1115 portrait; faces sit at ~29–50% height,
 * left of centre; the top quarter is natural darkness, the lower third is the orange sweater).
 *
 * Mobile/tablet: the photo runs edge to edge near its native ratio, the header floats over its
 * dark top, and the headline rises out of its lower edge — over clothing, never faces.
 * Desktop: a cinematic panel across the right ~58%, feathered into midnight on its left and
 * lower edges and washed with teal light from above, so it reads as one scene with the type.
 * The event card (next section) overlaps the hero's lower edge.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-cinematic grain relative isolate overflow-hidden lg:flex lg:min-h-[max(46rem,100svh)] lg:items-center"
    >
      {/* Photograph */}
      <div className="relative h-[max(22rem,min(62svh,38rem))] w-full overflow-hidden max-lg:[@media(max-height:44rem)]:h-[max(18rem,52svh)] sm:h-[max(24rem,min(66svh,44rem))] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%] lg:[mask-image:linear-gradient(90deg,transparent,#000_38%)]">
        <div className="hero-parallax absolute inset-x-0 -top-[8%] bottom-0">
          <Image
            src={worship}
            alt="Young worshippers standing in warm stage light, eyes closed and hands folded in prayer"
            fill
            preload
            placeholder="blur"
            quality={75}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="hero-settle object-cover object-[38%_34%] max-lg:[@media(max-height:44rem)]:object-[38%_26%] sm:object-[40%_30%] lg:object-[46%_36%]"
          />
        </div>
        {/* Colour grade: cool the shadows toward navy, keep the warm skin and sweater. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_14_36/0.35),transparent_35%)] mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(46_196_182/0.3),transparent_55%)] mix-blend-soft-light" />
        {/* Scrims: only where text, header or the event card need contrast. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-midnight/80 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[60%] bg-linear-to-t from-midnight via-midnight/75 to-transparent lg:h-[42%] lg:via-midnight/40" />
      </div>

      {/* Atmosphere behind the text column */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-1/3 bottom-0 aspect-square w-[130%] rounded-full bg-[radial-gradient(circle,rgb(18_48_122/0.55),transparent_62%)] lg:-left-[18%] lg:top-[12%] lg:w-[62%]" />
        <div className="absolute left-[8%] top-[18%] hidden aspect-square w-[26%] rounded-full bg-[radial-gradient(circle,rgb(228_200_143/0.1),transparent_65%)] lg:block" />
      </div>
      <LightRibbon className="absolute inset-x-0 bottom-[6%] z-[1] h-[22vh] w-full opacity-70 max-lg:hidden" />

      {/* Copy */}
      <div className="wrap relative z-[2] -mt-[8.5rem] pb-28 sm:-mt-44 sm:pb-32 lg:mt-0 lg:pb-[calc(9rem+var(--header-h))] lg:pt-[calc(var(--header-h)+3rem)]">
        <div className="flex max-w-[40rem] flex-col gap-5 sm:gap-6 lg:max-w-[min(38rem,44vw)]">
          <div className="enter flex flex-col gap-2.5" style={stagger(1)}>
            <p className="eyebrow flex items-center gap-4 text-ivory">
              {series.name}
              <span aria-hidden="true" className="h-px w-10 bg-champagne/70" />
            </p>
            <p className="eyebrow text-[0.68rem] text-cyan-soft">An Adore Worship Movement experience</p>
          </div>

          <h1 id="hero-title" className="display-1 enter text-ivory-bright lg:text-[clamp(4rem,6.4vw,6.75rem)]" style={stagger(2)}>
            <span className="block">Worship that</span>
            <span className="block">
              reaches <em className="text-champagne">deeper.</em>
            </span>
            <span className="mt-3 block font-display text-[0.42em] italic leading-[1.05] tracking-normal text-ivory sm:mt-4">
              Make room for renewal.
            </span>
          </h1>

          <p className="enter lead max-w-[32rem] text-mist" style={stagger(3)}>
            An intimate evening of deep music, worship, reflection, and professional therapeutic support — prepared as a quiet
            sanctuary away from the noise.
          </p>

          <div className="enter mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={stagger(4)}>
            <EventCta className="sm:min-w-56" />
            <ButtonLink href={routes.support} variant="ghost-dark" className="whitespace-nowrap bg-midnight/30 backdrop-blur-sm sm:min-w-52">
              Support the Vision
            </ButtonLink>
          </div>

          <p className="enter flex items-center gap-3 text-sm text-mist-dim" style={stagger(5)}>
            In collaboration with
            <TheragistMark className="text-base text-ivory" />
          </p>
        </div>
      </div>

    </section>
  );
}
