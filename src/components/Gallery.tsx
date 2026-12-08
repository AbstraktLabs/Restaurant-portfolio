import type { CSSProperties } from "react";
import Image from "next/image";
import { type PhotoKey, photos } from "@/data/photos";

const shots: { key: PhotoKey; alt: string }[] = [
  { key: "momoTop", alt: "A plate of steamed momo." },
  { key: "courtyardHut", alt: "The bamboo hut at night." },
  { key: "chiyaSun", alt: "A glass of chiya in the afternoon sun." },
  { key: "skewers", alt: "Sekuwa skewers fresh off the grill." },
  { key: "copperBowl", alt: "A copper bowl of chicken curry." },
];

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="gallery-title" data-reveal className="label">
          Gallery
        </h2>
        <ul className="rail -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-5 sm:px-0">
          {shots.map((s, i) => (
            <li
              key={s.key}
              data-reveal
              style={{ "--d": i * 70 } as CSSProperties}
              className="dish relative aspect-[4/5] w-[62%] shrink-0 snap-start overflow-hidden sm:w-auto"
            >
              <Image
                src={photos[s.key]}
                alt={s.alt}
                fill
                sizes="(min-width: 640px) 20vw, 62vw"
                className="dish-photo photo object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
