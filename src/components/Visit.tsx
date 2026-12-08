import type { CSSProperties } from "react";
import { directionsUrl, mapEmbedUrl, site } from "@/data/site";
import { ArrowIcon, ClockIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";

export function Visit() {
  return (
    <section id="visit" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <p data-reveal className="eyebrow text-amber">
            Visit
          </p>
          <h2
            data-reveal
            style={{ "--d": 100 } as CSSProperties}
            className="font-display mt-6 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em]"
          >
            Find us in <span className="font-display-italic text-amber">Kalanki.</span>
          </h2>

          <dl className="mt-12 divide-y divide-cream/10 border-y border-cream/10">
            <div data-reveal style={{ "--d": 150 } as CSSProperties} className="flex gap-5 py-6">
              <PinIcon width={22} height={22} className="mt-0.5 shrink-0 text-amber" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.18em] text-cream/50 uppercase">Address</dt>
                <dd className="font-display mt-1.5 text-xl">
                  {site.area}
                  <br />
                  {site.city}
                </dd>
                <dd>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline"
                  >
                    Get directions <ArrowIcon width={15} height={15} />
                  </a>
                </dd>
              </div>
            </div>

            <div data-reveal style={{ "--d": 220 } as CSSProperties} className="flex gap-5 py-6">
              <ClockIcon width={22} height={22} className="mt-0.5 shrink-0 text-amber" />
              <div className="w-full">
                <dt className="text-xs font-semibold tracking-[0.18em] text-cream/50 uppercase">Hours</dt>
                {site.hours.map((h) => (
                  <dd key={h.days} className="mt-1.5 flex justify-between gap-4 text-lg">
                    <span className="text-cream/70">{h.days}</span>
                    <span className="font-display">{h.time}</span>
                  </dd>
                ))}
              </div>
            </div>

            <div data-reveal style={{ "--d": 290 } as CSSProperties} className="flex gap-5 py-6">
              <PhoneIcon width={22} height={22} className="mt-0.5 shrink-0 text-amber" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.18em] text-cream/50 uppercase">
                  Orders & bookings
                </dt>
                <dd className="mt-1.5">
                  <a href={site.phoneHref} className="font-display text-2xl transition-colors hover:text-amber">
                    {site.phone}
                  </a>
                </dd>
              </div>
            </div>

            <div data-reveal style={{ "--d": 360 } as CSSProperties} className="flex flex-wrap gap-x-10 gap-y-4 py-6">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 text-cream/80 transition-colors hover:text-amber"
              >
                <MailIcon width={20} height={20} className="text-amber" />
                {site.email}
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/80 transition-colors hover:text-amber"
              >
                <FacebookIcon width={20} height={20} className="text-amber" />
                99foodieshub99
              </a>
            </div>
          </dl>
        </div>

        <div
          data-reveal="fade"
          style={{ "--d": 200 } as CSSProperties}
          className="map-frame relative min-h-[420px] overflow-hidden rounded-[1.75rem] border border-cream/10 bg-ink-2"
        >
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_45%,rgb(242_200_75/0.12),transparent_60%)] text-center">
            <div>
              <PinIcon width={36} height={36} className="mx-auto text-amber" />
              <p className="font-display mt-3 text-xl">{site.area}</p>
              <p className="text-sm text-cream/60">{site.city}</p>
            </div>
          </div>
          <iframe
            src={mapEmbedUrl}
            title="Map showing 99 Foodies Hub in Khasi Bazar, Kalanki, Kathmandu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
          <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-amber/20 ring-inset" />
        </div>
      </div>
    </section>
  );
}
