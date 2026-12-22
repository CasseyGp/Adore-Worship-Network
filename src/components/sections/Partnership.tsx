import Image from "next/image";
import mark from "@/assets/brand/adore-mark.png";
import { series } from "@/content/events";
import { partnership } from "@/content/site";
import { WaveDivider } from "@/components/art/WaveDivider";
import { TheragistMark } from "@/components/ui/Logo";

export function Partnership() {
  return (
    <section id="partnership" aria-labelledby="partnership-title" className="section relative overflow-hidden bg-ivory-bright pb-[calc(var(--section-y)+2rem)] text-ink scheme-light">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div className="flex flex-col gap-10">
          <div className="reveal flex flex-col gap-5">
            <p className="eyebrow flex items-center gap-3 text-teal-deep">
              <span aria-hidden="true" className="h-px w-8 bg-teal-deep/60" />
              In collaboration with Theragist
            </p>
            <h2 id="partnership-title" className="display-2 text-navy">
              Worship and well-being,
              <br />
              <em className="text-teal-deep">thoughtfully brought together.</em>
            </h2>
            <p className="lead max-w-xl text-slate">{partnership.summary}</p>
          </div>

          <dl className="reveal grid gap-4 sm:grid-cols-2">
            {partnership.roles.map((r, i) => (
              <div key={r.who} className="relative rounded-card border border-sand-line bg-white p-6 shadow-card">
                <span aria-hidden="true" className={`absolute inset-x-6 top-0 h-px ${i === 0 ? "bg-champagne" : "bg-teal"}`} />
                <dt className="flex items-center gap-3">
                  {i === 0 ? (
                    <Image src={mark} alt="" sizes="28px" className="size-7" />
                  ) : (
                    <TheragistMark label={false} logoClassName="h-6" />
                  )}
                  <span className="eyebrow text-[0.68rem] text-teal-deep">{r.who}</span>
                </dt>
                <dd className="mt-3 leading-relaxed text-slate">{r.what}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Co-brand lockup */}
        <div className="reveal relative flex flex-col gap-5">
          <div className="grain relative flex aspect-[5/4] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-midnight px-5 text-ivory shadow-float">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_28%_38%,rgb(18_48_122/0.9),transparent_60%),radial-gradient(circle_at_76%_66%,rgb(15_106_99/0.75),transparent_55%)]" />
            <div aria-hidden="true" className="contours absolute inset-0 opacity-50" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/15" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/12" />

            <div className="relative z-[1] flex items-center justify-center gap-5 sm:gap-10">
              <div className="flex flex-col items-center gap-3">
                <Image src={mark} alt="" sizes="96px" className="size-14 sm:size-22" />
                <span className="text-[0.68rem] font-bold tracking-[0.24em] text-mist">ADORE</span>
              </div>
              <span aria-hidden="true" className="display text-4xl italic text-champagne">
                ×
              </span>
              <div className="flex flex-col items-center gap-3">
                {/* Official logo at its native 66px height (never upscaled), on midnight for contrast. */}
                <TheragistMark label={false} logoClassName="h-14 sm:h-[66px]" />
                <span aria-hidden="true" className="text-[0.68rem] font-bold tracking-[0.24em] text-mist">
                  THERAGIST
                </span>
              </div>
            </div>
            <p className="relative z-[1] mt-8 text-center text-[0.78rem] tracking-[0.06em] text-on-dark-secondary">
              Professional care partner for {series.name}
            </p>
          </div>

          <p className="flex gap-3.5 rounded-field border border-amber-deep/20 bg-sand/60 px-5 py-4 text-[0.92rem] leading-relaxed text-slate" role="note">
            <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-amber-deep" fill="currentColor" aria-hidden="true">
              <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM7.25 4.75h1.5v4.5h-1.5v-4.5Zm0 6h1.5v1.5h-1.5v-1.5Z" />
            </svg>
            <span>
              <strong className="font-semibold text-navy">Need help now?</strong> {partnership.crisisNote}
            </span>
          </p>
        </div>
      </div>
      <WaveDivider fill="var(--color-midnight)" />
    </section>
  );
}
