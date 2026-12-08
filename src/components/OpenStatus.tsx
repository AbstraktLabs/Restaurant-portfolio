"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const kathmanduTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const kathmanduClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kathmandu",
  hour: "numeric",
  minute: "2-digit",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

// Returns "open|3:42 PM" or "closed|11:05 PM". A string, so React can compare snapshots.
function readStatus() {
  const now = new Date();
  const parts = kathmanduTime.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  const minute = Number(parts.find((p) => p.type === "minute")?.value);
  const minutes = hour * 60 + minute;
  const opens = site.opens.hour * 60 + site.opens.minute;
  const closes = site.closes.hour * 60 + site.closes.minute;
  const open = minutes >= opens && minutes < closes;
  return `${open ? "open" : "closed"}|${kathmanduClock.format(now)}`;
}

// Live "open now / closed now" badge, worked out in Kathmandu time in the visitor's browser.
export function OpenStatus() {
  const snapshot = useSyncExternalStore(subscribe, readStatus, () => "");

  if (!snapshot) {
    return (
      <span className="inline-flex items-center gap-2.5 text-sm text-cream/60">
        <span className="h-2 w-2 rounded-full bg-cream/30" />
        {site.hoursShort}
      </span>
    );
  }

  const [state, clock] = snapshot.split("|");
  const open = state === "open";

  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-cream/70">
      <span
        data-open={open}
        className={`status-dot h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-brick"}`}
      />
      <span className="font-semibold text-cream">{open ? "Open now" : "Closed now"}</span>
      <span>
        · {open ? `until ${site.closes.label}` : `opens ${site.opens.label}`} · {clock} in Kalanki
      </span>
    </span>
  );
}
