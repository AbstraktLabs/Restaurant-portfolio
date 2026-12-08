import type { CSSProperties } from "react";
import { directionsUrl, mapEmbedUrl, site } from "@/data/site";
import { PinIcon } from "./Icons";

export function Visit() {
  return (
    <section id="visit" className="border-t border-line bg-paper-2 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div
          data-reveal="fade"
          className="map-frame relative order-2 min-h-[380px] overflow-hidden border border-line bg-card lg:order-1 lg:min-h-[460px]"
        >
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <PinIcon width={30} height={30} strokeWidth={1.2} className="mx-auto text-brick" />
              <p className="mt-3 font-serif text-xl font-semibold">{site.area}</p>
              <p className="text-sm text-muted">{site.city}</p>
            </div>
          </div>
          <iframe
            src={mapEmbedUrl}
            title="Map showing 99 Foodies Hub in Khasi Bazar, Kalanki, Kathmandu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p data-reveal className="label">
            Visit
          </p>
          <h2
            data-reveal
            style={{ "--d": 80 } as CSSProperties}
            className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]"
          >
            Find us in Kalanki
          </h2>

          <dl
            data-reveal
            style={{ "--d": 150 } as CSSProperties}
            className="mt-10 divide-y divide-line border-y border-line text-[0.92rem]"
          >
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
              <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">Address</dt>
              <dd>
                {site.area}
                <br />
                {site.city}
                <br />
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-3 text-brick hover:text-brick-deep"
                >
                  Get directions
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
              <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">Hours</dt>
              <dd className="space-y-1">
                {site.hours.map((h) => (
                  <p key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="tabular-nums">{h.time}</span>
                  </p>
                ))}
              </dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
              <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">Phone</dt>
              <dd>
                <a href={site.phoneHref} className="hover:text-brick">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
              <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">Online</dt>
              <dd className="space-y-1">
                <a href={`mailto:${site.email}`} className="block break-all hover:text-brick">
                  {site.email}
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-brick"
                >
                  facebook.com/99foodieshub99
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
