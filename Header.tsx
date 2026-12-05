import { useEffect, useState } from "react";
import { navigation, wedding } from "../data/wedding";
import { Icon } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = ["home", ...navigation.map((item) => item.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const onSectionScroll = () => {
      const line = window.scrollY + window.innerHeight * 0.34;
      let current = "";
      sections.forEach((section) => {
        if (section.offsetTop <= line) current = section.id;
      });
      setActive(current === "home" ? "" : current);
    };

    onSectionScroll();
    window.addEventListener("scroll", onSectionScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onSectionScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-gold-500/20 bg-maroon-950/92 shadow-[0_10px_35px_rgba(10,0,5,0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:h-[82px] sm:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-3 text-gold-200"
          aria-label="Ashutosh and Akanksha — back to top"
        >
          <span className="relative grid h-10 w-10 place-items-center rounded-full border border-gold-400/45 transition-colors duration-300 group-hover:border-gold-300 sm:h-11 sm:w-11">
            <span className="absolute inset-[3px] rounded-full border border-gold-400/15" />
            <span className="font-script text-[22px] leading-none">A&amp;A</span>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-[12px] tracking-[0.14em] text-gold-200">
              ASHUTOSH &amp; AKANKSHA
            </span>
            <span className="mt-1.5 font-caps text-[8px] uppercase tracking-[0.28em] text-gold-300/50">
              04 January 2027 · Satara
            </span>
          </span>
          <span className="flex flex-col leading-none sm:hidden">
            <span className="font-display text-[11px] tracking-[0.1em] text-gold-200">
              ASHUTOSH &amp; AKANKSHA
            </span>
            <span className="mt-1.5 font-caps text-[7px] uppercase tracking-[0.18em] text-gold-300/50">
              04 · 01 · 2027
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navigation.slice(0, 3).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-2 font-caps text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                active === item.href.slice(1)
                  ? "text-gold-200"
                  : "text-cream-100/62 hover:text-gold-200"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold-400 transition-all duration-300 ${
                  active === item.href.slice(1) ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
          <a href="#rsvp" className="btn btn-gold !min-h-0 !py-2.5 !text-[9px]">
            RSVP
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#rsvp"
            onClick={closeMenu}
            className="btn btn-gold !min-h-0 !px-4 !py-2 !text-[8px]"
          >
            RSVP
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/30 text-gold-200"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-gold-500/15 transition-all duration-500 md:hidden ${
          menuOpen ? "max-h-80 border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-gold-500/10 py-3.5 font-caps text-[11px] uppercase tracking-[0.2em] text-cream-100/75 last:border-none hover:text-gold-200"
            >
              {item.label}
              <Icon name="arrow" className="h-4 w-4 text-gold-400/70" />
            </a>
          ))}
          <p className="py-3 text-center font-serif text-sm italic text-gold-300/55">
            We would love to celebrate with you.
          </p>
        </nav>
      </div>
    </header>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full text-gold-400/45" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="57" stroke="currentColor" strokeWidth="1" />
        <circle cx="60" cy="60" r="51" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1.5 4" />
      </svg>
      <span className="font-script text-[clamp(2.2rem,5vw,3.2rem)] leading-none text-gold-300">
        {wedding.groom[0]}&amp;{wedding.bride[0]}
      </span>
    </div>
  );
}
