import { marqueeWords } from "@/data/site";

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeWords.map(([nepali, english]) => (
        <span key={english} className="flex items-center gap-5 px-5">
          <span className="font-deva text-3xl text-amber sm:text-4xl">{nepali}</span>
          <span className="font-display-italic text-3xl text-cream sm:text-4xl">{english}</span>
          <span className="ml-5 h-2 w-2 rotate-45 bg-ink/60" />
        </span>
      ))}
    </div>
  );
}

// Dish names in Nepali and English, scrolling sideways. Decorative only.
export function Marquee() {
  return (
    <div aria-hidden="true" className="relative z-10 -mb-10 overflow-x-clip">
      <div className="marquee relative left-1/2 w-[112vw] -translate-x-1/2 -rotate-[1.4deg] overflow-hidden border-y border-chili-deep bg-chili py-5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)]">
        <div className="marquee-track flex w-max">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
