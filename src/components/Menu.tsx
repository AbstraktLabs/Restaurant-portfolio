"use client";

import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";
import Image from "next/image";
import { photos } from "@/data/photos";
import { formatPrice, menu, site } from "@/data/site";

const KEY_STEP: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

export function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = menu.find((c) => c.id === active) ?? menu[0];

  // Arrow keys move between tabs, as in a standard ARIA tablist.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = KEY_STEP[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + menu.length) % menu.length;
    setActive(menu[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="menu" className="border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p data-reveal className="label label-center">
            The menu
          </p>
          <h2
            data-reveal
            style={{ "--d": 80 } as CSSProperties}
            className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]"
          >
            Eat in or take it home
          </h2>
          <p
            data-reveal
            style={{ "--d": 140 } as CSSProperties}
            className="mt-2 font-serif text-xl text-muted italic"
          >
            Prices in NPR. Call{" "}
            <a href={site.phoneHref} className="text-ink not-italic underline-offset-4 hover:underline">
              {site.phone}
            </a>{" "}
            for delivery.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          data-reveal
          style={{ "--d": 200 } as CSSProperties}
          className="rail -mx-5 mt-12 flex gap-8 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:justify-center sm:gap-10 sm:px-0"
        >
          {menu.map((c, i) => {
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={selected}
                aria-controls={`panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(c.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`-mb-px shrink-0 border-b py-4 text-[0.72rem] font-semibold tracking-[0.18em] whitespace-nowrap uppercase transition-colors duration-300 ${
                  selected ? "border-brick text-brick" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div
          key={category.id}
          role="tabpanel"
          id={`panel-${category.id}`}
          aria-labelledby={`tab-${category.id}`}
          className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
        >
          <div className="menu-row relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[460px]">
            <Image
              src={photos[category.photo]}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="photo object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="menu-row border-b border-line pb-5">
              <p className="font-serif text-3xl font-semibold">
                {category.label}{" "}
                <span lang="ne" className="font-deva ml-1 text-xl font-medium text-brick">
                  {category.nepali}
                </span>
              </p>
              <p className="mt-1 text-[0.88rem] text-muted">{category.blurb}</p>
            </div>

            <ul>
              {category.items.map((item, i) => (
                <li
                  key={item.name}
                  className="menu-row border-b border-line/70 py-4"
                  style={{ "--i": i + 1 } as CSSProperties}
                >
                  <div className="flex items-baseline gap-3">
                    <h3 className="flex items-center gap-2 font-serif text-[1.2rem] font-semibold">
                      {item.name}
                      {item.veg && (
                        <span className="veg-mark" title="Vegetarian">
                          <span className="sr-only">Vegetarian</span>
                        </span>
                      )}
                    </h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="text-[0.9rem] font-semibold whitespace-nowrap tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  {item.note && <p className="mt-0.5 text-[0.82rem] text-muted">{item.note}</p>}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center gap-2 text-xs text-muted">
              <span className="veg-mark" aria-hidden="true" /> Vegetarian
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
