import type { CSSProperties } from "react";
import { formatPrice, signatureDishes } from "@/data/site";

export function Dishes() {
  return (
    <section id="dishes" className="relative pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p data-reveal className="eyebrow text-chili">
              From the kitchen
            </p>
            <h2
              data-reveal
              style={{ "--d": 100 } as CSSProperties}
              className="font-display mt-6 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em] text-ink"
            >
              Four plates to <span className="font-display-italic text-chili">start with.</span>
            </h2>
          </div>
          <p data-reveal style={{ "--d": 200 } as CSSProperties} className="max-w-sm text-lg text-brown/80">
            Order these first. Then work your way through the menu.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, i) => (
            <article
              key={dish.name}
              data-reveal
              style={{ "--d": 120 * i } as CSSProperties}
              className="dish-card relative flex min-h-[22rem] flex-col rounded-[1.25rem] border border-paper-line bg-paper-2 p-7"
            >
              <span className="font-display text-sm text-brown/50">0{i + 1}</span>
              <p lang="ne" className="dish-deva font-deva mt-8 text-5xl leading-none text-chili">
                {dish.nepali}
              </p>
              <h3 className="font-display mt-6 text-2xl font-medium text-ink">{dish.name}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-brown/75">{dish.description}</p>
              <p className="mt-auto flex items-center justify-between border-t border-dashed border-paper-line pt-5">
                <span className="text-xs font-semibold tracking-[0.18em] text-brown/50 uppercase">
                  Price
                </span>
                <span className="font-display text-xl text-ink">{formatPrice(dish.price)}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
