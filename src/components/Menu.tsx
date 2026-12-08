"use client";

import { type CSSProperties, type KeyboardEvent, useRef, useState } from "react";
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
    <section id="menu" className="relative pt-12 pb-28 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-[2rem] border border-paper-line bg-paper-2 p-6 shadow-[0_40px_80px_-60px_rgb(58_36_22/0.6)] sm:p-10 lg:grid-cols-[300px_1fr] lg:gap-16 lg:p-14">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p data-reveal className="eyebrow text-chili">
              The menu
            </p>
            <h2
              data-reveal
              style={{ "--d": 100 } as CSSProperties}
              className="heading mt-5 text-[clamp(2rem,4vw,3rem)] text-ink"
            >
              Eat in or take it home.
            </h2>
            <p data-reveal style={{ "--d": 160 } as CSSProperties} className="mt-4 text-sm leading-relaxed text-brown/65">
              Prices in NPR. Call{" "}
              <a href={site.phoneHref} className="font-semibold text-ink underline-offset-4 hover:underline">
                {site.phone}
              </a>{" "}
              to order for delivery.
            </p>

            <div
              role="tablist"
              aria-label="Menu categories"
              data-reveal
              style={{ "--d": 220 } as CSSProperties}
              className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:gap-1 lg:overflow-visible"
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
                    className={`group flex shrink-0 items-center justify-between gap-6 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-300 lg:rounded-xl lg:px-4 lg:py-3 ${
                      selected
                        ? "bg-ink text-amber"
                        : "bg-paper text-brown hover:bg-paper-line/60 lg:bg-transparent"
                    }`}
                  >
                    {c.label}
                    <span
                      className={`hidden text-xs tabular-nums lg:inline ${
                        selected ? "text-amber/70" : "text-brown/40"
                      }`}
                    >
                      {c.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={category.id}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            className="min-w-0"
          >
            <div className="menu-row flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-paper-line pb-5">
              <p className="text-2xl font-bold tracking-tight text-ink">
                {category.label}{" "}
                <span lang="ne" className="font-deva ml-1 font-bold text-chili">
                  {category.nepali}
                </span>
              </p>
              <p className="text-sm text-brown/60">{category.blurb}</p>
            </div>

            <ul>
              {category.items.map((item, i) => (
                <li
                  key={item.name}
                  className="menu-row border-b border-paper-line/70 py-4 last:border-b-0"
                  style={{ "--i": i + 1 } as CSSProperties}
                >
                  <div className="flex items-baseline gap-3">
                    <h3 className="flex items-center gap-2 font-semibold tracking-tight text-ink">
                      {item.name}
                      {item.veg && (
                        <span className="veg-mark" title="Vegetarian">
                          <span className="sr-only">Vegetarian</span>
                        </span>
                      )}
                    </h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="font-semibold whitespace-nowrap text-chili-deep tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  {item.note && <p className="mt-0.5 text-sm text-brown/55">{item.note}</p>}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center gap-2 text-xs text-brown/55">
              <span className="veg-mark" aria-hidden="true" /> Vegetarian
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
