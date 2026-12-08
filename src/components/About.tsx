import type { CSSProperties } from "react";
import Image from "next/image";
import garden from "@/assets/courtyard-garden.jpg";
import hut from "@/assets/courtyard-hut.jpg";
import { HutIcon, LeafIcon, MusicIcon, ScooterIcon } from "./Icons";

const features = [
  {
    icon: LeafIcon,
    title: "Garden seating",
    text: "Open-air tables along a terraced path, under the lights.",
  },
  {
    icon: HutIcon,
    title: "The bamboo hut",
    text: "Raised seating at the far end, made for groups and birthdays.",
  },
  {
    icon: ScooterIcon,
    title: "Home delivery",
    text: "Call, order, and the same kitchen sends it to your door.",
  },
  {
    icon: MusicIcon,
    title: "Live music nights",
    text: "Open mic and live sets, announced first on Facebook.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden pt-10 pb-28 sm:pb-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <p data-reveal className="eyebrow text-amber">
            The place
          </p>
          <h2
            data-reveal
            style={{ "--d": 100 } as CSSProperties}
            className="font-display mt-6 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em]"
          >
            A garden courtyard, <span className="font-display-italic text-amber">strung with light.</span>
          </h2>
          <div
            data-reveal
            style={{ "--d": 200 } as CSSProperties}
            className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-cream/75"
          >
            <p>
              99 Foodies Hub is a garden restaurant in Khasi Bazar, Kalanki. Tables follow a terraced
              path between an old brick wall and a bamboo fence, down to a raised bamboo hut at the
              far end.
            </p>
            <p>
              The kitchen cooks Newari khaja, momo and quick fast food. Come for a plate of choila
              after work, stay for one more round of chiya.
            </p>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--d": 250 + i * 90 } as CSSProperties}
                className="group bg-ink p-6 transition-colors duration-300 hover:bg-ink-2"
              >
                <Icon
                  width={26}
                  height={26}
                  className="text-amber transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]"
                />
                <h3 className="font-display mt-4 text-xl text-cream">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/60">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <figure data-reveal="right" className="photo-frame relative z-10 ml-auto w-[88%] rotate-[2deg]">
            <Image
              src={garden}
              alt="The terraced garden at night, strings of bulbs hanging over the tables beside a tall bamboo fence."
              sizes="(min-width: 1024px) 40vw, 88vw"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="font-hand absolute bottom-2.5 left-4 text-2xl text-brown">
              the terrace, after 7 pm
            </figcaption>
          </figure>

          <figure
            data-reveal="left"
            style={{ "--d": 250 } as CSSProperties}
            className="photo-frame absolute -bottom-14 -left-2 z-20 w-[52%] -rotate-[5deg] sm:-left-8"
          >
            <Image
              src={hut}
              alt="The raised bamboo hut, its roof outlined in small lights."
              sizes="(min-width: 1024px) 22vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="font-hand absolute bottom-2 left-3.5 text-xl text-brown">
              the bamboo hut
            </figcaption>
          </figure>

          <span
            aria-hidden="true"
            className="font-script absolute -top-10 right-0 z-30 text-5xl text-chili sm:-right-4 sm:text-6xl"
          >
            99
          </span>
        </div>
      </div>
    </section>
  );
}
