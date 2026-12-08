import { directionsUrl, navLinks, site } from "@/data/site";
import { ArrowIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { LightSign } from "./LightSign";
import { Logo } from "./Logo";
import { OpenStatus } from "./OpenStatus";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0704] pt-20 pb-8">
      {/* warm glow behind the sign */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(60%_60%_at_50%_100%,rgb(255_150_50/0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Call to action */}
        <div className="flex flex-col justify-between gap-8 border-b border-cream/10 pb-14 lg:flex-row lg:items-end">
          <div>
            <OpenStatus />
            <h2 className="heading mt-5 text-[clamp(2.2rem,5vw,4rem)] text-balance">
              Hungry already? <span className="text-amber">Call us.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-primary">
              <PhoneIcon width={17} height={17} />
              {site.phone}
            </a>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Get directions
              <ArrowIcon width={16} height={16} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex items-start gap-4">
            <Logo className="h-16 w-16 shrink-0" />
            <p className="max-w-[14rem] text-sm leading-relaxed text-cream/55">
              A garden restaurant for Newari khaja, momo and fast food. Come hungry, stay for the
              lights.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.14em] text-cream/40 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/70 transition-colors hover:text-amber">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-cream/40 uppercase">Visit</p>
            <p className="mt-4 flex gap-2 text-sm leading-relaxed text-cream/70">
              <PinIcon width={16} height={16} className="mt-0.5 shrink-0 text-amber" />
              <span>
                {site.area}
                <br />
                {site.city}
              </span>
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-cream/55">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: <span className="text-cream/80">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-cream/40 uppercase">Say hello</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 text-cream/70 hover:text-amber">
                  <PhoneIcon width={16} height={16} className="text-amber" /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 break-all text-cream/70 hover:text-amber"
                >
                  <MailIcon width={16} height={16} className="shrink-0 text-amber" /> {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cream/70 hover:text-amber"
                >
                  <FacebookIcon width={16} height={16} className="text-amber" /> Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <LightSign />

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#top" className="transition-colors hover:text-amber">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
