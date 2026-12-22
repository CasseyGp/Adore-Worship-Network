import worship from "@/assets/photos/worship-hero.jpeg";
import { site } from "@/content/site";
import { PageHero } from "@/components/layout/PageHero";
import { About } from "@/components/sections/About";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.description} ${site.tagline}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title={
          <>
            One hunger,
            <br />
            <em className="text-champagne">for close to a decade.</em>
          </>
        }
        lead={site.description}
        image={worship}
        imagePosition="46% 36%"
        next="var(--color-ivory)"
      />
      <About />
    </>
  );
}
