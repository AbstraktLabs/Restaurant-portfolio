"use client";

import { type CSSProperties, useRef, useState } from "react";
import Image from "next/image";
import { photos } from "@/data/photos";
import { formatPrice, signatureDishes } from "@/data/site";
import { ArrowIcon } from "./Icons";

export function Dishes() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  };

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 20), behavior: "smooth" });
  };

  return (
    <section id="dishes" className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-16">
        <figure data-reveal="fade" className="hidden lg:block">
          <div className="arch relative h-full min-h-[540px] overflow-hidden">
            <Image
              src={photos.courtyardGarden}
              alt="Tables along the garden path, under strings of bulbs."
              fill
              sizes="330px"
              className="photo object-cover"
            />
          </div>
        </figure>

        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal className="label">
                From the kitchen
              </p>
              <h2
                data-reveal
                style={{ "--d": 80 } as CSSProperties}
                className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]"
              >
                Signature dishes
              </h2>
              <p
                data-reveal
                style={{ "--d": 140 } as CSSProperties}
                className="mt-2 font-serif text-xl text-muted italic"
              >
                Order these first, then work through the menu.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edge.start}
                aria-label="Previous dishes"
                className="grid h-11 w-11 place-items-center border border-ink/20 transition-colors hover:border-ink disabled:opacity-35 disabled:hover:border-ink/20"
              >
                <ArrowIcon width={17} height={17} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edge.end}
                aria-label="Next dishes"
                className="grid h-11 w-11 place-items-center border border-ink/20 transition-colors hover:border-ink disabled:opacity-35 disabled:hover:border-ink/20"
              >
                <ArrowIcon width={17} height={17} />
              </button>
            </div>
          </div>

          <ul
            ref={rail}
            onScroll={onScroll}
            className="rail -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 sm:mx-0 sm:scroll-px-0 sm:px-0"
          >
            {signatureDishes.map((dish, i) => (
              <li
                key={dish.name}
                data-reveal
                style={{ "--d": 120 + i * 90 } as CSSProperties}
                className="dish w-[80%] shrink-0 snap-start border border-line bg-card sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photos[dish.photo]}
                    alt={dish.name}
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 80vw"
                    className="dish-photo photo object-cover"
                  />
                </div>
                <div className="p-6">
                  <p lang="ne" className="font-deva text-sm font-medium text-brick">
                    {dish.nepali}
                  </p>
                  <h3 className="mt-1 font-serif text-[1.65rem] leading-tight font-semibold">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{dish.description}</p>
                  <p className="mt-5 border-t border-line pt-4 text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
                    {formatPrice(dish.price)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
