import { wedding } from "../data/wedding";
import { Icon } from "./Icons";
import { CornerFlourish, Lotus, Mandala } from "./Ornaments";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32"
      aria-label="Wedding announcement"
    >
      <div className="hero-arch" aria-hidden="true" />
      <Mandala className="mandala-spin pointer-events-none absolute left-1/2 top-[51%] h-auto w-[min(94vw,740px)] -translate-x-1/2 -translate-y-1/2 text-gold-400/[0.16]" />

      <CornerFlourish className="pointer-events-none absolute left-5 top-24 hidden h-20 w-20 text-gold-400/30 sm:block lg:left-9 lg:top-28" />
      <CornerFlourish
        flip
        className="pointer-events-none absolute right-5 top-24 hidden h-20 w-20 text-gold-400/30 sm:block lg:right-9 lg:top-28"
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <span className="h-px w-7 bg-gradient-to-r from-transparent to-gold-400/60 sm:w-12" />
          <p className="eyebrow text-gold-300/88">The wedding celebration of</p>
          <span className="h-px w-7 bg-gradient-to-l from-transparent to-gold-400/60 sm:w-12" />
        </div>

        <div className="mt-5 flex flex-col items-center">
          <div className="relative grid h-11 w-11 place-items-center rounded-full border border-gold-400/35 text-gold-300 sm:h-12 sm:w-12">
            <span className="absolute inset-[4px] rounded-full border border-gold-400/15" />
            <span className="hindi text-[22px] leading-none">ॐ</span>
          </div>
          <p className="hindi mt-3 max-w-[28rem] whitespace-pre-line text-[clamp(0.7rem,1.5vw,0.88rem)] leading-[1.85] tracking-[0.015em] text-gold-200/62">
            {wedding.shloka}
          </p>
          <p className="mt-1.5 font-caps text-[8px] uppercase tracking-[0.28em] text-gold-300/48 sm:text-[9px]">
            With the blessings of Lord Ganesha
          </p>
        </div>

        <h1 className="hero-name gold-text mt-5 flex w-full flex-col items-center text-[clamp(3.3rem,10.4vw,6.1rem)] sm:mt-6">
          <span className="block whitespace-nowrap">Ashutosh</span>
          <span className="my-0.5 flex items-center justify-center gap-4 sm:my-1.5">
            <span className="h-px w-10 bg-gold-400/45 sm:w-14" />
            <span className="font-display text-[clamp(1.05rem,2vw,1.6rem)] text-gold-300">&amp;</span>
            <span className="h-px w-10 bg-gold-400/45 sm:w-14" />
          </span>
          <span className="block whitespace-nowrap">Akanksha</span>
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y border-gold-400/24 px-3 py-2.5 font-caps text-[9px] uppercase tracking-[0.2em] text-gold-200/85 sm:mt-6 sm:px-7 sm:py-3 sm:text-[10px] sm:tracking-[0.24em]">
          <span>{wedding.day}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/70" aria-hidden="true" />
          <span>{wedding.displayDate}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400/70" aria-hidden="true" />
          <span>{wedding.city}</span>
        </div>

        <p className="mt-5 max-w-lg text-[clamp(1rem,1.9vw,1.18rem)] italic leading-relaxed text-cream-100/73 sm:mt-6">
          With joyful hearts, we invite you to share in the beginning of our forever.
        </p>

        <div className="mt-6 flex flex-col items-stretch gap-2.5 min-[400px]:flex-row sm:mt-8">
          <a href="#rsvp" className="btn btn-gold">
            RSVP Now
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </a>
          <a href="#schedule" className="btn btn-outline">
            <Icon name="sparkle" className="h-3.5 w-3.5" />
            Explore the day
          </a>
        </div>

        <div className="mt-6 flex items-center gap-3 text-gold-300/52 sm:mt-8">
          <Lotus className="h-5 w-7" />
          <span className="font-caps text-[8px] uppercase tracking-[0.23em]">
            #{wedding.hashtag}
          </span>
          <Lotus className="h-5 w-7" />
        </div>
      </div>

      <a
        href="#invitation"
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-gold-300/55 transition-colors hover:text-gold-200 sm:bottom-9"
        aria-label="Discover the invitation"
      >
        <span className="font-caps text-[7.5px] uppercase tracking-[0.32em]">Scroll to discover</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 transition-colors group-hover:border-gold-400/55">
          <Icon name="down" className="float-soft h-4 w-4" />
        </span>
      </a>
    </section>
  );
}
