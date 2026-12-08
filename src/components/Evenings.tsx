import type { CSSProperties } from "react";
import Image from "next/image";
import hut from "@/assets/courtyard-hut.jpg";
import { site } from "@/data/site";
import { ArrowIcon, FacebookIcon, PhoneIcon } from "./Icons";

export function Evenings() {
  return (
    <section id="evenings" className="relative isolate overflow-hidden py-28 sm:py-36">
      {/* The hut photo, blown up and blurred into warm bokeh. */}
      <Image
        src={hut}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 scale-125 object-cover opacity-95 blur-[48px] saturate-[1.6]"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_75%_45%,rgb(18_11_7/0.15),rgb(18_11_7/0.85))]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink)_0%,transparent_22%,transparent_78%,var(--color-ink)_100%)]" />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p data-reveal className="eyebrow text-amber">
            After dark
          </p>
          <h2
            data-reveal
            style={{ "--d": 100 } as CSSProperties}
            className="font-display mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] font-medium tracking-[-0.02em]"
          >
            Some nights, the courtyard <span className="font-display-italic text-amber">turns into a stage.</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": 200 } as CSSProperties}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream/75"
          >
            Open mic, acoustic sets and live music under the string lights. We post every event on
            Facebook first, with the date, the line-up and whether to book a table.
          </p>
          <a
            data-reveal
            style={{ "--d": 280 } as CSSProperties}
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost mt-9"
          >
            <FacebookIcon width={18} height={18} />
            Follow us for the next one
            <ArrowIcon width={16} height={16} />
          </a>
        </div>

        <div
          data-reveal="right"
          style={{ "--d": 200 } as CSSProperties}
          className="relative rounded-[1.75rem] border border-amber/25 bg-ink/70 p-8 backdrop-blur-md sm:p-10"
        >
          <p className="font-hand text-3xl text-amber">Book the hut</p>
          <h3 className="font-display mt-3 text-3xl leading-tight font-medium sm:text-4xl">
            Birthdays, office dinners and the whole gang.
          </h3>
          <p className="mt-4 leading-relaxed text-cream/70">
            The raised bamboo hut sits at the end of the garden, away from the path. Call a day ahead
            and we&apos;ll set it up for your group, lights on.
          </p>
          <a href={site.phoneHref} className="btn btn-primary mt-8">
            <PhoneIcon width={17} height={17} />
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
