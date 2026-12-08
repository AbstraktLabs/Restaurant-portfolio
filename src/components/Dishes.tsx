import type { CSSProperties } from "react";
import { formatPrice, signatureDishes } from "@/data/site";

export function Dishes() {
  return (
    <section id="dishes" className="relative pt-28 pb-16 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p data-reveal className="eyebrow text-chili">
              From the kitchen
            </p>
            <h2
              data-reveal
              style={{ "--d": 100 } as CSSProperties}
              className="heading mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)] text-ink"
            >
              Four plates to <span className="text-chili">start with.</span>
            </h2>
          </div>
          <p data-reveal style={{ "--d": 200 } as CSSProperties} className="max-w-xs text-brown/70">
            Order these first. Then work your way through the menu.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, i) => (
            <article
              key={dish.name}
              data-reveal
              style={{ "--d": 100 * i } as CSSProperties}
              className="dish-card group relative flex min-h-[20rem] flex-col rounded-3xl border border-paper-line bg-paper-2 p-7"
            >
              <div className="flex items-start justify-between">
                <p lang="ne" className="font-deva text-4xl leading-none font-bold text-chili">
                  {dish.nepali}
                </p>
                <span className="text-xs font-semibold text-brown/40 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-xl font-bold tracking-tight text-ink">{dish.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown/70">{dish.description}</p>
              <p className="mt-auto pt-6">
                <span className="inline-block rounded-full bg-ink px-3.5 py-1.5 text-sm font-semibold text-amber transition-colors duration-300 group-hover:bg-chili group-hover:text-paper-2">
                  {formatPrice(dish.price)}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
