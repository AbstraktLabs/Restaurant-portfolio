"use client";

import type { CSSProperties, FormEvent } from "react";
import { site } from "@/data/site";
import { PhoneIcon } from "./Icons";

// Times on the half hour from opening until an hour before closing.
const times: string[] = [];
for (let m = site.opens.hour * 60 + site.opens.minute; m <= (site.closes.hour - 1) * 60; m += 30) {
  const h = Math.floor(m / 60);
  const label = `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  times.push(label);
}

// A static site has no server to take bookings, so the form writes the booking
// out as a WhatsApp message to the restaurant and opens it for the guest to send.
export function Booking() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Hello ${site.name}, I'd like to book a table.`,
      `Name: ${data.get("name")}`,
      `Date: ${data.get("date")}`,
      `Time: ${data.get("time")}`,
      `Guests: ${data.get("guests")}`,
      `Seating: ${data.get("seating")}`,
    ];
    const note = String(data.get("note") ?? "").trim();
    if (note) lines.push(`Note: ${note}`);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="book" className="border-y border-line bg-card py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <p data-reveal className="label">
            Reservations
          </p>
          <h2
            data-reveal
            style={{ "--d": 80 } as CSSProperties}
            className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]"
          >
            Book a table or the hut
          </h2>
          <p
            data-reveal
            style={{ "--d": 140 } as CSSProperties}
            className="mt-6 max-w-sm leading-relaxed text-muted"
          >
            Tell us when you are coming and how many of you there are. The form opens WhatsApp with
            your booking written out, ready to send.
          </p>

          <dl
            data-reveal
            style={{ "--d": 200 } as CSSProperties}
            className="mt-10 max-w-sm divide-y divide-line border-y border-line text-[0.9rem]"
          >
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-3.5">
                <dt className="text-muted">{h.days}</dt>
                <dd className="font-medium tabular-nums">{h.time}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-muted">Prefer to call?</dt>
              <dd>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium hover:text-brick">
                  <PhoneIcon width={14} height={14} />
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          data-reveal
          style={{ "--d": 120 } as CSSProperties}
          onSubmit={onSubmit}
          className="grid grid-cols-1 gap-x-8 gap-y-2 border border-line bg-paper p-6 sm:grid-cols-2 sm:p-10"
        >
          <label className="block">
            <span className="sr-only">Date</span>
            <input name="date" type="date" required className="field" aria-label="Date" />
          </label>
          <label className="block">
            <span className="sr-only">Time</span>
            <select name="time" required defaultValue="" className="field" aria-label="Time">
              <option value="" disabled>
                Time
              </option>
              {times.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Guests</span>
            <select name="guests" required defaultValue="" className="field" aria-label="Guests">
              <option value="" disabled>
                Guests
              </option>
              {["1", "2", "3", "4", "5", "6", "7", "8", "10", "12", "15+"].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Seating</span>
            <select name="seating" defaultValue="No preference" className="field" aria-label="Seating">
              <option>No preference</option>
              <option>Garden</option>
              <option>Bamboo hut</option>
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="sr-only">Your name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="sr-only">Special requests</span>
            <input name="note" placeholder="Special requests (optional)" className="field" />
          </label>
          <div className="mt-6 sm:col-span-2">
            <button type="submit" className="btn btn-brick w-full">
              Send booking on WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
