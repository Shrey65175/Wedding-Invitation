import { navigation, wedding } from "../data/wedding";
import { Icon } from "./Icons";
import { Divider, Lotus } from "./Ornaments";

export function Footer() {
  return (
    <footer className="relative px-5 pb-16 pt-8 sm:px-8 sm:pb-20">
      <div className="mx-auto max-w-5xl border-t border-gold-500/25 pt-12 text-center sm:pt-14">
        <div className="relative mx-auto grid h-[84px] w-[84px] place-items-center">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full text-gold-400/35"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r="57" stroke="currentColor" strokeWidth="0.9" />
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="1.5 4"
            />
          </svg>
          <span className="font-script text-[33px] leading-none text-gold-300">A&amp;A</span>
        </div>

        <p className="eyebrow mt-5 text-gold-300/65">With love and gratitude</p>

        <p className="hero-name gold-text mt-4 text-[clamp(2.5rem,7vw,4.2rem)] leading-none">
          Ashutosh <span className="font-display text-[0.35em] align-middle text-gold-300">&amp;</span>{" "}
          Akanksha
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-caps text-[8.5px] uppercase tracking-[0.22em] text-gold-200/72">
          <span>{wedding.day}, {wedding.displayDate}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/60" aria-hidden="true" />
          <span>{wedding.venueName}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/60" aria-hidden="true" />
          <span>Satara</span>
        </div>

        <Divider className="mt-7 text-gold-400/60" />

        <p className="hindi mt-6 text-[clamp(0.98rem,2vw,1.1rem)] tracking-[0.04em] text-gold-200/82">
          सदा सुखी रहो <span className="mx-2 text-gold-400/55">•</span> Forever blessed
        </p>
        <p className="mx-auto mt-2 max-w-md text-[0.95rem] italic leading-relaxed text-cream-100/45">
          Thank you for being a part of our story. We look forward to celebrating with you.
        </p>

        <a
          href="#rsvp"
          className="mt-6 inline-flex items-center gap-2 border-b border-gold-400/35 pb-1 font-caps text-[9px] uppercase tracking-[0.22em] text-gold-200 transition-colors hover:border-gold-300 hover:text-gold-200"
        >
          <Lotus className="h-4 w-6" />
          #{wedding.hashtag}
          <Lotus className="h-4 w-6" />
        </a>

        <nav
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          aria-label="Footer navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-caps text-[8px] uppercase tracking-[0.2em] text-cream-100/45 transition-colors hover:text-gold-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:+${wedding.phoneRaw}`}
            className="font-caps text-[8px] uppercase tracking-[0.2em] text-cream-100/45 transition-colors hover:text-gold-200"
          >
            Contact
          </a>
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gold-500/12 pt-6 sm:flex-row">
          <p className="text-[0.82rem] italic text-cream-100/35">
            Made with love by the Shinde &amp; Deshmukh families
          </p>
          <div className="flex items-center gap-3">
            <span className="font-caps text-[7.5px] uppercase tracking-[0.18em] text-gold-300/35">
              {wedding.city}
            </span>
            <a
              href="#home"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold-400/30 text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-400/10"
              aria-label="Back to the top"
            >
              <Icon name="up" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
