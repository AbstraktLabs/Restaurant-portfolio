import { marqueeWords } from "@/data/site";

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeWords.map(([nepali, english]) => (
        <span key={english} className="flex items-center gap-4 px-6">
          <span lang="ne" className="font-deva text-2xl font-bold text-amber sm:text-3xl">
            {nepali}
          </span>
          <span className="text-2xl font-semibold tracking-tight text-cream/90 sm:text-3xl">{english}</span>
          <span className="ml-6 h-1.5 w-1.5 rounded-full bg-chili" />
        </span>
      ))}
    </div>
  );
}

// Dish names in Nepali and English, scrolling sideways. Decorative only.
export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-y border-cream/10 bg-ink-2 py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
