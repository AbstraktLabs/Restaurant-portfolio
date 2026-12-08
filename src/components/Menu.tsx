"use client";

import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";
import { formatPrice, menu, site } from "@/data/site";

export function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = menu.find((c) => c.id === active) ?? menu[0];

  // Arrow keys move between tabs, as in a standard ARIA tablist.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + menu.length) % menu.length;
    setActive(menu[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="menu" className="relative pt-16 pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative rounded-[1.75rem] border border-paper-line bg-paper-2 px-5 py-12 shadow-[0_40px_80px_-50px_rgb(58_36_22/0.5)] sm:px-12 sm:py-16">
          {/* double rule, like a printed menu card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[1.35rem] border border-paper-line/80 sm:inset-3.5"
          />

          <div className="relative text-center">
            <p data-reveal className="eyebrow justify-center text-chili before:hidden">
              The menu
            </p>
            <h2
              data-reveal
              style={{ "--d": 100 } as CSSProperties}
              className="font-display mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-medium text-ink"
            >
              Eat in or take it home
            </h2>
            <p data-reveal style={{ "--d": 180 } as CSSProperties} className="mt-4 text-brown/70">
              Prices in NPR. Call {site.phone} to order for delivery.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            data-reveal
            style={{ "--d": 240 } as CSSProperties}
            className="relative mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible"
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
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    selected
                      ? "border-ink bg-ink text-amber"
                      : "border-paper-line text-brown hover:border-brown/50 hover:bg-paper"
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
            className="menu-panel relative mt-12"
          >
            <div className="mb-10 flex flex-col items-center gap-2 text-center">
              <p lang="ne" className="font-deva text-4xl text-chili">
                {category.nepali}
              </p>
              <p className="max-w-md text-brown/70">{category.blurb}</p>
            </div>

            <ul className="grid gap-x-14 gap-y-7 md:grid-cols-2">
              {category.items.map((item, i) => (
                <li key={item.name} className="menu-row" style={{ "--i": i } as CSSProperties}>
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display flex items-center gap-2 text-xl text-ink">
                      {item.name}
                      {item.veg && (
                        <span className="veg-mark" title="Vegetarian">
                          <span className="sr-only">Vegetarian</span>
                        </span>
                      )}
                    </h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="font-display text-lg whitespace-nowrap text-chili-deep">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  {item.note && <p className="mt-1 text-sm text-brown/65">{item.note}</p>}
                </li>
              ))}
            </ul>

            <p className="mt-12 flex items-center justify-center gap-2 text-xs text-brown/60">
              <span className="veg-mark" aria-hidden="true" /> Vegetarian
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
