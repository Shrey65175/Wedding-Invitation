import { useEffect, useRef, useState } from "react";
import { Mandala, Lotus } from "./Ornaments";

export function Gate({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );

  const open = () => {
    if (opening) return;
    setOpening(true);
    timer.current = window.setTimeout(onEnter, 1780);
  };

  return (
    <div
      className={`gate ${opening ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      aria-describedby="gate-description"
    >
      <div className="gate-glow" aria-hidden="true" />

      <div className="gate-door gate-door--left" aria-hidden="true">
        <Mandala className="door-emblem" />
        <span className="absolute left-1/2 top-[8%] hidden -translate-x-1/2 whitespace-nowrap font-caps text-[8px] uppercase tracking-[0.3em] text-gold-400/45 sm:block">
          The Wedding Celebration
        </span>
        <span className="absolute bottom-[9%] left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-caps text-[8px] uppercase tracking-[0.28em] text-gold-400/35 sm:block">
          Satara · Maharashtra
        </span>
        <span className="door-rule door-rule--left" />
      </div>

      <div className="gate-door gate-door--right" aria-hidden="true">
        <Mandala className="door-emblem" />
        <span className="absolute left-1/2 top-[8%] hidden -translate-x-1/2 whitespace-nowrap font-caps text-[8px] uppercase tracking-[0.3em] text-gold-400/45 sm:block">
          Save The Date · 04.01.2027
        </span>
        <span className="absolute bottom-[9%] left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-caps text-[8px] uppercase tracking-[0.28em] text-gold-400/35 sm:block">
          A new beginning
        </span>
        <span className="door-rule door-rule--right" />
      </div>

      <div className="gate-center">
        <p className="eyebrow text-gold-300/85">With the blessings of Lord Ganesha</p>

        <div className="mt-2.5 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400/50 sm:w-16" />
          <span className="font-hindi text-[24px] leading-none text-gold-300">ॐ</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400/50 sm:w-16" />
        </div>

        <h1
          id="gate-title"
          className="hero-name gold-text mt-2 flex flex-col items-center text-[clamp(2.65rem,7.5vw,5.1rem)] sm:mt-3"
        >
          <span>Ashutosh</span>
          <span className="my-1 flex items-center justify-center gap-4 sm:my-2">
            <span className="h-px w-9 bg-gold-400/45 sm:w-14" />
            <span className="font-display text-[clamp(1.1rem,2.5vw,1.65rem)] text-gold-300">&amp;</span>
            <span className="h-px w-9 bg-gold-400/45 sm:w-14" />
          </span>
          <span>Akanksha</span>
        </h1>

        <p className="hindi mt-2 text-[clamp(0.88rem,1.7vw,1.06rem)] tracking-[0.06em] text-gold-200/80">
          ॥ शुभ विवाह ॥
        </p>

        <p
          id="gate-description"
          className="gate-tagline mx-auto mt-2 max-w-md text-[clamp(0.94rem,1.8vw,1.06rem)] italic leading-relaxed text-cream-100/64"
        >
          Two families, one beautiful beginning.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-caps text-[10px] uppercase tracking-[0.2em] text-gold-300/85 sm:mt-6 sm:text-[11px]">
          <span>Monday</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/70" aria-hidden="true" />
          <span>4 January 2027</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/70" aria-hidden="true" />
          <span>Satara</span>
        </div>

        <div className="mt-4 flex flex-col items-center sm:mt-5">
          <button type="button" className="seal-button" onClick={open} disabled={opening}>
            <span className="relative z-10 flex flex-col items-center text-[#430c17]">
              <span className="font-caps text-[8px] font-semibold uppercase tracking-[0.24em]">
                Tap to
              </span>
              <span className="mt-0.5 font-display text-[15px] font-bold leading-none">Open</span>
              <Lotus className="my-1 h-4 w-6 opacity-80" />
              <span className="font-script text-[21px] leading-none">Invitation</span>
            </span>
            <span className="sr-only">Open the wedding invitation</span>
          </button>
          <div className="gate-note mt-5 flex items-center gap-2 text-gold-300/55">
            <span className="h-px w-6 bg-current opacity-50" />
            <span className="font-caps text-[8px] uppercase tracking-[0.26em]">
              A celebration of love, family &amp; forever
            </span>
            <span className="h-px w-6 bg-current opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
}
