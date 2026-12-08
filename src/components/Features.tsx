import type { CSSProperties } from "react";
import { features } from "@/data/site";
import { HutIcon, LeafIcon, MusicIcon, ScooterIcon } from "./Icons";

const icons = { leaf: LeafIcon, hut: HutIcon, scooter: ScooterIcon, music: MusicIcon };

// Four plain facts about the place, in a row with thin dividers.
export function Features() {
  return (
    <section aria-label="At a glance" className="border-b border-line bg-card">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {features.map((f, i) => {
          const Icon = icons[f.icon];
          return (
            <li
              key={f.label}
              data-reveal
              style={{ "--d": i * 90 } as CSSProperties}
              className={`flex flex-col items-center px-4 py-10 text-center sm:py-12 ${
                i % 2 === 1 ? "border-l border-line" : ""
              } ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <Icon width={30} height={30} strokeWidth={1.1} className="text-brick" />
              <p className="mt-4 font-serif text-xl font-semibold">{f.label}</p>
              <p className="mt-1 text-[0.82rem] text-muted">{f.note}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
