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

function PhotoTag({ children }: { children: string }) {
  return (
    <span className="absolute top-4 left-4 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur-md">
      {children}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative pt-12 pb-28 sm:pb-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <div>
          <p data-reveal className="eyebrow text-amber">
            The place
          </p>
          <h2
            data-reveal
            style={{ "--d": 100 } as CSSProperties}
            className="heading mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)]"
          >
            A garden courtyard, <span className="text-amber">strung with light.</span>
          </h2>
          <div
            data-reveal
            style={{ "--d": 200 } as CSSProperties}
            className="mt-7 max-w-xl space-y-4 text-lg leading-relaxed text-cream/70"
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

          <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--d": 250 + i * 80 } as CSSProperties}
                className="flex gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber/10 text-amber ring-1 ring-amber/20">
                  <Icon width={21} height={21} />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight text-cream">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cream/55">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-16 sm:pb-20">
          <figure
            data-reveal="zoom"
            className="relative ml-auto w-[86%] overflow-hidden rounded-3xl ring-1 ring-cream/10"
          >
            <Image
              src={garden}
              alt="The terraced garden at night, strings of bulbs hanging over the tables beside a tall bamboo fence."
              sizes="(min-width: 1024px) 42vw, 86vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <PhotoTag>The terrace</PhotoTag>
          </figure>

          <figure
            data-reveal
            style={{ "--d": 250 } as CSSProperties}
            className="absolute bottom-0 left-0 w-[52%] overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-8 ring-ink"
          >
            <Image
              src={hut}
              alt="The raised bamboo hut, its roof outlined in small lights."
              sizes="(min-width: 1024px) 24vw, 52vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <PhotoTag>The bamboo hut</PhotoTag>
          </figure>
        </div>
      </div>
    </section>
  );
}
