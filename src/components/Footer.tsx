import { navLinks, site } from "@/data/site";
import { FacebookIcon, PhoneIcon } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-[#0c0704] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex items-start gap-6">
            <Logo className="h-24 w-24 shrink-0" />
            <div>
              <p className="font-display text-2xl leading-snug">
                Come hungry.
                <br />
                <span className="font-display-italic text-amber">Stay for the lights.</span>
              </p>
              <p className="mt-3 text-sm text-cream/55">
                {site.area}, {site.city}
              </p>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.18em] text-cream/45 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/75 transition-colors hover:text-amber">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cream/45 uppercase">Say hello</p>
            <ul className="mt-4 space-y-2.5 text-cream/75">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-amber">
                  <PhoneIcon width={16} height={16} /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-amber"
                >
                  <FacebookIcon width={16} height={16} /> Facebook
                </a>
              </li>
              <li className="text-cream/55">{site.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#top" className="hover:text-amber">
            Back to top ↑
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="font-script pointer-events-none absolute -right-6 -bottom-16 text-[14rem] leading-none text-cream/[0.03] select-none sm:text-[20rem]"
      >
        Foodies
      </p>
    </footer>
  );
}
