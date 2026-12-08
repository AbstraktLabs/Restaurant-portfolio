import type { CSSProperties } from "react";
import Image from "next/image";
import { photos } from "@/data/photos";

// Dark band about the place itself, with the restaurant's own photo of the hut.
export function Courtyard() {
  return (
    <section id="courtyard" className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
        <div>
          <p data-reveal className="label">
            The courtyard
          </p>
          <h2
            data-reveal
            style={{ "--d": 80 } as CSSProperties}
            className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]"
          >
            A garden strung with light
          </h2>
          <p
            data-reveal
            style={{ "--d": 150 } as CSSProperties}
            className="mt-6 max-w-sm leading-relaxed text-cream/70"
          >
            Tables follow a terraced path between an old brick wall and a bamboo fence. At the far
            end sits a raised bamboo hut, the best seat for birthdays and office dinners.
          </p>
          <p
            data-reveal
            style={{ "--d": 200 } as CSSProperties}
            className="mt-4 max-w-sm leading-relaxed text-cream/70"
          >
            The bulbs come on at dusk. Most evenings, so does the music.
          </p>
          <a
            data-reveal
            style={{ "--d": 260 } as CSSProperties}
            href="#book"
            className="link-line mt-9 text-gold hover:text-cream"
          >
            Book the hut
          </a>
        </div>

        <div data-reveal="fade" style={{ "--d": 120 } as CSSProperties} className="relative">
          <div className="relative aspect-[4/3]">
            <Image
              src={photos.courtyardHut}
              alt="The raised bamboo hut at the end of the garden, lit up at night."
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="photo object-cover"
            />
          </div>
          {/* Red seal with ९९ (99 in Nepali numerals), stamped on the corner. */}
          <span
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 grid h-14 w-14 place-items-center bg-brick font-deva text-xl font-bold text-white outline outline-1 -outline-offset-[5px] outline-white/45"
          >
            ९९
          </span>
          <p className="mt-4 pl-14 text-right text-xs tracking-[0.14em] text-cream/45 uppercase">
            The bamboo hut, after dark
          </p>
        </div>
      </div>
    </section>
  );
}
