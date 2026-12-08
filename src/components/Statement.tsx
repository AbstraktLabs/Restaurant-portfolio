import type { CSSProperties } from "react";
import Image from "next/image";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { FacebookIcon } from "./Icons";

// Brick-red band: one line about evenings at the restaurant, with a photo.
export function Statement() {
  return (
    <section id="evenings" className="bg-brick text-white">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <p data-reveal className="label text-white/80">
            Under the lights
          </p>
          <h2
            data-reveal
            style={{ "--d": 80 } as CSSProperties}
            className="mt-6 font-serif text-[clamp(2.6rem,5vw,4.2rem)] leading-[1.02] font-medium italic"
          >
            Good food,
            <br />
            warm company.
          </h2>
          <p
            data-reveal
            style={{ "--d": 160 } as CSSProperties}
            className="mt-7 max-w-md leading-relaxed text-white/80"
          >
            Open mic, acoustic sets and live music under the string lights. Every event goes up on
            our Facebook page first, with the date and the line-up.
          </p>
          <a
            data-reveal
            style={{ "--d": 220 } as CSSProperties}
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line mt-9 text-white"
          >
            <FacebookIcon width={15} height={15} />
            Follow for the next one
          </a>
        </div>

        <div data-reveal="fade" className="relative min-h-[360px] lg:min-h-full">
          <Image
            src={photos.chiyaCheers}
            alt="Friends raising clay cups of chiya."
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="photo object-cover object-[50%_35%]"
          />
        </div>
      </div>
    </section>
  );
}
