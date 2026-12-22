import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { routes } from "@/content/site";
import { WaveDivider } from "@/components/art/WaveDivider";
import { Waveform } from "@/components/ui/Waveform";

const stagger = (i: number) => ({ ["--i" as string]: i });

interface PageHeroProps {
  /** Page name, shown as the current breadcrumb. */
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Atmosphere photograph. Decorative — the page's own sections carry the meaning. */
  image?: StaticImageData;
  /** CSS object-position keeping faces clear of the feathered edges. */
  imagePosition?: string;
  /** Background colour of the section that follows, so the wave edge flows into it. */
  next: string;
  children?: ReactNode;
}

/**
 * Opening band for every inner page — the same night scene as the home hero, scaled down.
 * Mobile: the photograph sits behind the type as a soft, darkened wash.
 * Desktop: it becomes a panel on the right, feathered into midnight on its left and lower edges.
 */
export function PageHero({ label, title, lead, image, imagePosition = "50% 35%", next, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="bg-cinematic grain relative isolate overflow-hidden">
      {image ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-35 [mask-image:linear-gradient(180deg,#000_20%,transparent_95%)] lg:left-auto lg:w-[54%] lg:opacity-100 lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(90deg,transparent,#000_45%),linear-gradient(0deg,transparent,#000_40%)]"
        >
          <Image
            src={image}
            alt=""
            fill
            preload
            placeholder="blur"
            quality={70}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="hero-settle object-cover"
            style={{ objectPosition: imagePosition }}
          />
          {/* Grade: cool the shadows toward navy, a breath of teal light from above. */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_14_36/0.5),rgb(7_14_36/0.1)_45%,transparent)] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(46_196_182/0.28),transparent_55%)] mix-blend-soft-light" />
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-midnight/80 to-transparent" />
        </div>
      ) : null}

      {/* Atmosphere behind the type */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div className="absolute -left-1/4 top-0 aspect-square w-[110%] rounded-full bg-[radial-gradient(circle,rgb(18_48_122/0.5),transparent_62%)] lg:-left-[14%] lg:-top-[20%] lg:w-[60%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[22%] -z-10 overflow-hidden opacity-70 lg:right-[40%]">
        <Waveform amplitude={34} wavelength={640} stroke="#5FE0D3" opacity={0.16} motion="animate-flow-slow" />
      </div>

      <div className="wrap relative z-[1] pb-[calc(clamp(3.5rem,8vw,6rem)+clamp(2.5rem,6vw,5rem))] pt-[calc(var(--header-h)+env(safe-area-inset-top)+clamp(3rem,8vw,6rem))]">
        <div className="flex max-w-[44rem] flex-col gap-6 lg:max-w-[min(44rem,50vw)]">
          <nav aria-label="Breadcrumb" className="enter" style={stagger(0)}>
            <ol className="eyebrow flex items-center gap-3 text-[0.68rem]">
              <li>
                <Link href={routes.home} className="text-mist-dim transition-colors hover:text-ivory">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="h-px w-8 bg-champagne/60" />
              <li aria-current="page" className="text-champagne">
                {label}
              </li>
            </ol>
          </nav>

          <h1 id="page-title" className="display-2 enter text-ivory-bright lg:text-[clamp(3.5rem,5.6vw,5.25rem)]" style={stagger(1)}>
            {title}
          </h1>

          {lead ? (
            <p className="enter lead max-w-[34rem] text-mist" style={stagger(2)}>
              {lead}
            </p>
          ) : null}

          {children ? (
            <div className="enter mt-1" style={stagger(3)}>
              {children}
            </div>
          ) : null}
        </div>
      </div>

      <WaveDivider fill={next} />
    </section>
  );
}
