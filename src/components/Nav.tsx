"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { navLinks, site } from "@/data/site";
import { PhoneIcon } from "./Icons";
import { Logo } from "./Logo";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function Nav() {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 48,
    () => false,
  );
  const pastHero = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > window.innerHeight * 0.8,
    () => false,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "bg-ink/85 py-2.5 shadow-[0_1px_0_rgb(244_232_212/0.08)] backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
        >
          <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <Logo
              className={`transition-all duration-500 group-hover:rotate-[-8deg] ${
                scrolled ? "h-11 w-11" : "h-14 w-14"
              }`}
            />
            <span className="sr-only">{site.name}, back to top</span>
          </a>

          <ul className="hidden items-center gap-8 text-sm font-medium text-cream/80 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-amber after:transition-transform after:duration-300 hover:text-amber hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className="btn btn-primary hidden px-5 py-2.5 sm:inline-flex">
              <PhoneIcon width={16} height={16} />
              Call to order
            </a>
            <button
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-cream/25 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                className={`absolute h-px w-5 bg-cream transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-cream transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-cream transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-ink px-6 pt-28 pb-10 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              className={`transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display block py-2 text-4xl text-cream transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-4 border-t border-cream/10 pt-6 text-cream/70">
          <p>
            {site.area}, {site.city}
          </p>
          <a href={site.phoneHref} className="btn btn-primary">
            <PhoneIcon width={16} height={16} />
            {site.phone}
          </a>
        </div>
      </div>

      <a
        href={site.phoneHref}
        aria-label={`Call ${site.name} on ${site.phone}`}
        className={`fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-amber text-ink shadow-[0_10px_40px_-6px_rgb(255_181_71/0.6)] transition-all duration-500 sm:hidden ${
          pastHero && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <PhoneIcon width={22} height={22} />
      </a>
    </>
  );
}
