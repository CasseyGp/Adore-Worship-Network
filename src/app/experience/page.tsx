import prayer from "@/assets/photos/prayer-evening.jpeg";
import { series } from "@/content/events";
import { PageHero } from "@/components/layout/PageHero";
import { Experience } from "@/components/sections/Experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "The Experience",
  description: `${series.name}: an exclusive evening of deep music, healing, renewal, and therapeutic sessions — deep worship, reflection and renewal, and therapeutic support through ${series.partner}.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        label="The Experience"
        title={
          <>
            Worship that
            <br />
            reaches <em className="text-champagne">deeper.</em>
          </>
        }
        lead="An intimate evening of deep music, worship, reflection, and professional therapeutic support — prepared as a quiet sanctuary away from the noise."
        image={prayer}
        imagePosition="50% 18%"
        next="var(--color-navy)"
      />
      <Experience />
    </>
  );
}
