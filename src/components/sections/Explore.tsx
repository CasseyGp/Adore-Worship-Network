import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import prayer from "@/assets/photos/prayer-evening.jpeg";
import hands from "@/assets/photos/hands-joined.jpeg";
import heldInTears from "@/assets/photos/held-in-tears.jpeg";
import embrace from "@/assets/photos/embrace.jpeg";
import tealWaves from "@/assets/textures/teal-waves.jpg";
import { routes, site } from "@/content/site";
import { GoldLinesTexture } from "@/components/art/GoldLinesTexture";
import { WaveDivider } from "@/components/art/WaveDivider";
import { Arrow } from "@/components/ui/Button";
import { EventCta } from "@/components/ui/EventCta";
import { SectionIntro } from "@/components/ui/SectionIntro";

interface Pathway {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  image?: StaticImageData;
  /** object-position keeping faces in the upper, unscrimmed part of the card */
  position?: string;
  grayscale?: boolean;
}

const pathways: Pathway[] = [
  {
    href: routes.about,
    eyebrow: "Who we are",
    title: "About Adore",
    body: "A global family of worshipers, creatives, and kingdom stewards.",
    image: prayer,
    position: "50% 18%",
  },
  {
    href: routes.experience,
    eyebrow: "The evening",
    title: "The Experience",
    body: "Deep worship, reflection and renewal, and therapeutic support — held together in one space.",
    image: hands,
    position: "70% 40%",
    grayscale: true,
  },
  {
    href: routes.theragist,
    eyebrow: "Care partner",
    title: "Theragist",
    body: "Worship and well-being, thoughtfully brought together.",
    image: heldInTears,
    position: "54% 24%",
  },
  {
    href: routes.outreach,
    eyebrow: "Serve",
    title: "Outreach",
    body: "Member registration and outreach deployment — your gifts have a place here.",
    image: embrace,
    position: "44% 32%",
  },
  {
    href: routes.support,
    eyebrow: "Give",
    title: "Support the Vision",
    body: "Voluntary giving that makes worship gatherings and outreach possible.",
    image: tealWaves,
    position: "60% 70%",
  },
  {
    href: routes.events,
    eyebrow: "Gatherings",
    title: "Events",
    body: "What’s coming next, and every Worship Therapy evening so far.",
  },
];

/**
 * The home page's doorway into the rest of the site: one card per page, each lit by the
 * photograph that page is built around. Sits on ivory between the event card and the footer.
 */
export function Explore() {
  return (
    <section
      aria-labelledby="explore-title"
      className="bg-paper grain grain-light section relative overflow-hidden pb-[calc(var(--section-y)+2rem)] text-ink scheme-light"
    >
      <GoldLinesTexture className="inset-0 z-0 opacity-40" mask="radial-gradient(ellipse 50% 60% at 100% 0%, #000 20%, transparent 75%)" />

      <div className="wrap relative z-[1] flex flex-col gap-12 lg:gap-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <SectionIntro
            id="explore-title"
            tone="light"
            eyebrow="Explore Adore"
            title={
              <>
                Find your place
                <br />
                <em className="text-teal-deep">in the vision.</em>
              </>
            }
          >
            <p>{site.description}</p>
          </SectionIntro>
          <EventCta variant="navy" className="reveal self-start lg:self-end" />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {pathways.map((p, i) => (
            <li key={p.href} className="reveal">
              <Link
                href={p.href}
                className="group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-[linear-gradient(120deg,#0b1a3f,#0a1d3a_45%,#0c3a43)] p-6 text-ivory shadow-card ring-1 ring-navy/5 transition-[box-shadow,transform] duration-(--duration-settle) ease-flow hover:-translate-y-1 hover:shadow-soft sm:min-h-[22rem] sm:p-7"
              >
                {p.image ? (
                  <div aria-hidden="true" className="absolute inset-0 -z-10">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      placeholder="blur"
                      quality={70}
                      sizes="(min-width: 1216px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      className={`object-cover transition-transform duration-[1.2s] ease-flow group-hover:scale-[1.04] ${p.grayscale ? "grayscale" : ""}`}
                      style={{ objectPosition: p.position }}
                    />
                    {p.grayscale ? <div className="absolute inset-0 bg-teal-deep/45 mix-blend-color" /> : null}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(46_196_182/0.22),transparent_60%)] mix-blend-soft-light" />
                    <div className="absolute inset-0 bg-linear-to-t from-midnight via-midnight/70 to-midnight/5" />
                  </div>
                ) : (
                  <div aria-hidden="true" className="contours absolute inset-0 -z-10 opacity-40" />
                )}

                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-ivory/25 bg-midnight/30 text-ivory backdrop-blur-sm transition-colors duration-(--duration-settle) group-hover:border-champagne group-hover:bg-champagne group-hover:text-navy"
                >
                  <Arrow />
                </span>

                <span aria-hidden="true" className="display absolute left-6 top-5 text-lg italic text-champagne/80 sm:left-7">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="eyebrow text-[0.64rem] text-champagne">{p.eyebrow}</span>
                <span className="display mt-2 text-[2rem] leading-none text-ivory-bright">{p.title}</span>
                <span className="mt-3 max-w-xs text-[0.92rem] leading-relaxed text-mist">{p.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
