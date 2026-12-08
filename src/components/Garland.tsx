import type { CSSProperties } from "react";

type GarlandProps = {
  /** Number of sagging spans across the width. */
  swags?: number;
  /** Bulbs per span. Every second bulb is hidden on small screens. */
  bulbsPerSwag?: number;
  className?: string;
};

const TOP = 8; // wire anchor height, in % of the garland's height
const SAG = 52; // extra drop at the middle of each span, in %

// A string of festoon lights, like the ones over the courtyard.
// Bulbs switch on one by one when the garland scrolls into view.
export function Garland({ swags = 2, bulbsPerSwag = 7, className = "" }: GarlandProps) {
  const bulbs: { x: number; y: number; i: number; minor: boolean }[] = [];
  let paths = "";

  for (let s = 0; s < swags; s++) {
    const x0 = (s / swags) * 100;
    const x1 = ((s + 1) / swags) * 100;
    // Quadratic curve whose control point sits at TOP + 2*SAG traces y = TOP + 4*SAG*t*(1-t).
    paths += `M${x0} ${TOP} Q${(x0 + x1) / 2} ${TOP + 2 * SAG} ${x1} ${TOP} `;
    for (let b = 0; b < bulbsPerSwag; b++) {
      const t = (b + 0.5) / bulbsPerSwag;
      bulbs.push({
        x: x0 + t * (x1 - x0),
        y: TOP + 4 * SAG * t * (1 - t),
        i: bulbs.length,
        minor: b % 2 === 1,
      });
    }
  }

  return (
    <div
      data-reveal="fade"
      aria-hidden="true"
      className={`pointer-events-none relative h-24 w-full sm:h-28 ${className}`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={paths} fill="none" stroke="#3b2a1c" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b) => (
        <span
          key={b.i}
          className={`garland-bulb ${b.minor ? "max-sm:hidden" : ""}`}
          style={{ left: `${b.x}%`, top: `${b.y}%`, "--i": b.i } as CSSProperties}
        >
          <span className="garland-socket" />
          <span className="garland-glass" />
        </span>
      ))}
    </div>
  );
}
