import type { CSSProperties } from "react";
import Image from "next/image";
import courtyard from "@/assets/courtyard.jpg";
import { heroBulbs } from "@/data/bulbs";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="hero relative isolate flex overflow-hidden bg-ink text-cream">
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
      <div className="absolute inset-0 -z-10 bg-ink/35 sm:hidden" />

      <div className="mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pt-32 pb-16 sm:justify-center sm:px-8 sm:pb-20">
        <p
          className="hero-in label text-cream/85 after:bg-brick"
          style={{ "--d": "0.3s" } as CSSProperties}
        >
          Garden restaurant · Kalanki
        </p>

        <h1 className="display mt-6 text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.02]">
          <span className="hero-in block" style={{ "--d": "0.42s" } as CSSProperties}>
            Come hungry.
          </span>
          <span className="hero-in block" style={{ "--d": "0.54s" } as CSSProperties}>
            Stay for the lights.
          </span>
        </h1>

        <p
          className="hero-in mt-6 max-w-md text-[0.95rem] leading-relaxed text-cream/75"
          style={{ "--d": "0.7s" } as CSSProperties}
        >
          Newari khaja, momo and fast food in a string-lit garden courtyard at {site.area}. Eat in
          under the bulbs, or call and we deliver.
        </p>

        <div
          className="hero-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-5"
          style={{ "--d": "0.85s" } as CSSProperties}
        >
          <a href="#menu" className="btn btn-brick">
            View the menu
          </a>
          <a href={site.phoneHref} className="link-line text-cream/90 hover:text-cream">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
