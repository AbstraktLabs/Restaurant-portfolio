import type { CSSProperties } from "react";
import Image from "next/image";
import courtyard from "@/assets/courtyard.jpg";
import { heroBulbs } from "@/data/bulbs";
import { site } from "@/data/site";
import { ArrowIcon, ClockIcon, MusicIcon, PhoneIcon, ScooterIcon } from "./Icons";
import { Logo } from "./Logo";

const facts = [
  { icon: ClockIcon, label: site.hoursShort },
  { icon: ScooterIcon, label: "Home delivery" },
  { icon: MusicIcon, label: "Live music nights" },
];

export function Hero() {
  return (
    <section id="top" className="hero relative isolate flex flex-col overflow-hidden bg-ink">
      <div className="hero-cover -z-10">
        <Image
          src={courtyard}
          alt="The 99 Foodies Hub garden courtyard at night: a terraced path under strings of warm bulbs, a brick wall on one side, a bamboo fence on the other and a lit bamboo hut at the far end."
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {heroBulbs.map(([x, y], i) => (
          <span
            key={i}
            className="twinkle"
            style={
              {
                left: `${x}%`,
                top: `${y}%`,
                "--dur": `${3 + ((i * 7) % 5) * 0.8}s`,
                "--delay": `${-((i * 13) % 9) * 0.6}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="hero-shade -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/30 sm:hidden" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-28 pb-8 sm:px-8 sm:pb-10">
        <div className="max-w-3xl">
          <div className="relative mb-6 h-24 w-24 sm:mb-7 sm:h-40 sm:w-40">
            <svg
              viewBox="0 0 100 100"
              className="ring-spin absolute -inset-3 text-amber/50"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3.2" />
            </svg>
            <Logo className="logo-in h-full w-full drop-shadow-[0_10px_30px_rgb(0_0_0/0.6)]" />
          </div>

          <p className="eyebrow hero-in text-amber [text-shadow:0_1px_14px_rgb(0_0_0/0.9)]" style={{ "--d": "0.35s" } as CSSProperties}>
            {site.area} · Kathmandu
          </p>

          <h1 className="font-display mt-5 text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.02em] text-cream">
            <span className="hero-in block" style={{ "--d": "0.45s" } as CSSProperties}>
              Come hungry.
            </span>
            <span className="hero-in font-display-italic block text-amber" style={{ "--d": "0.6s" } as CSSProperties}>
              Stay for the lights.
            </span>
          </h1>

          <p
            className="hero-in mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:mt-6 sm:text-lg"
            style={{ "--d": "0.8s" } as CSSProperties}
          >
            Newari khaja, momo and fast food in a string-lit garden courtyard. Eat in under the
            bulbs, or call and we deliver to your door.
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ "--d": "0.95s" } as CSSProperties}>
            <a href="#menu" className="btn btn-primary">
              See the menu
              <ArrowIcon width={18} height={18} />
            </a>
            <a href={site.phoneHref} className="btn btn-ghost">
              <PhoneIcon width={17} height={17} />
              {site.phone}
            </a>
          </div>
        </div>

        <div
          className="hero-in mt-10 flex items-end justify-between gap-6 border-t border-cream/15 pt-5 sm:mt-12"
          style={{ "--d": "1.15s" } as CSSProperties}
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-cream/75">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon width={17} height={17} className="text-amber" />
                {label}
              </li>
            ))}
          </ul>
          <a
            href="#about"
            className="scroll-cue hidden shrink-0 items-center gap-3 text-xs tracking-[0.2em] text-cream/60 uppercase transition-colors hover:text-amber sm:flex"
          >
            Scroll
            <span className="relative block h-9 w-px overflow-hidden bg-cream/20">
              <span className="absolute inset-x-0 top-0 block h-1/3 bg-amber" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
