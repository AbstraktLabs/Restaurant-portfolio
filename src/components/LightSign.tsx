"use client";

import { useState } from "react";

// On phones the sign stacks onto two lines so the bulbs stay big enough to read.
const WORD = (
  <>
    99<br className="sm:hidden" />
    <span className="hidden sm:inline"> </span>FOODIES
  </>
);

// A carnival-style bulb sign. The letters are drawn as a grid of bulbs:
// unlit bulbs underneath, lit bulbs on top, and a bright band that chases across.
// The pull cord switches the sign off and on.
export function LightSign() {
  const [lit, setLit] = useState(true);
  const [pulls, setPulls] = useState(0);

  return (
    <div data-reveal="fade" data-lit={lit} className="sign relative">
      <div className="flex items-end justify-between gap-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-cream/40 uppercase">
          Hub · Kalanki · Kathmandu
        </p>

        <button
          type="button"
          aria-pressed={lit}
          onClick={() => {
            setLit((v) => !v);
            setPulls((n) => n + 1);
          }}
          className="group relative -mb-2 flex flex-col items-center pr-1 text-cream/50 transition-colors hover:text-amber"
        >
          <span className="sr-only">{lit ? "Switch the sign lights off" : "Switch the sign lights on"}</span>
          <span
            key={pulls}
            aria-hidden="true"
            className={`flex flex-col items-center ${pulls > 0 ? "cord-pulled" : ""}`}
          >
            <span className="h-14 w-px bg-cream/30 transition-colors group-hover:bg-amber/60" />
            <span className="cord-knob h-3.5 w-2.5 rounded-full bg-current" />
          </span>
          <span
            aria-hidden="true"
            className="absolute top-3 right-5 text-[0.65rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase opacity-80"
          >
            {lit ? "Pull for lights off" : "Pull for lights on"}
          </span>
        </button>
      </div>

      <p aria-label="99 Foodies" className="bulb-sign mt-4">
        <span aria-hidden="true" className="bulb-layer bulb-off">
          {WORD}
        </span>
        <span aria-hidden="true" className="bulb-layer bulb-on">
          {WORD}
        </span>
        <span aria-hidden="true" className="bulb-layer bulb-chase">
          {WORD}
        </span>
      </p>
    </div>
  );
}
