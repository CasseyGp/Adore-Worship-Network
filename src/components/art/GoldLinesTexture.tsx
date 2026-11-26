import Image from "next/image";
import goldLines from "@/assets/textures/gold-lines-paper.jpg";

/**
 * Hand-drawn champagne lines on paper, for ivory sections.
 * Multiplied over the section so the paper's white disappears and only the gold threads remain;
 * `mask` decides where the threads are allowed to show. Place inside a `relative` parent, behind content.
 */
export function GoldLinesTexture({ className = "", mask = "radial-gradient(ellipse 80% 70% at 50% 50%, #000 35%, transparent 80%)" }: { className?: string; mask?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute mix-blend-multiply ${className}`} style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <Image src={goldLines} alt="" fill quality={60} sizes="100vw" className="object-cover" />
    </div>
  );
}
