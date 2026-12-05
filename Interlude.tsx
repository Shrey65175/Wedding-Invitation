import { wedding } from "../data/wedding";
import { Divider, Lotus } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Interlude() {
  return (
    <section className="relative overflow-hidden border-y border-gold-500/30 py-20 sm:py-24" aria-label="A blessing">
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: "url('/images/celebration.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-maroon-950/84" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-950 via-transparent to-maroon-950" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" aria-hidden="true" />

      <Reveal>
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <Lotus className="mx-auto h-9 w-12 text-gold-300/80" />
          <p className="hindi mt-4 text-[clamp(1rem,2.2vw,1.2rem)] tracking-[0.06em] text-gold-200/90">
            सदा सुखी रहो
          </p>
          <p className="mt-3 font-script text-[clamp(2rem,5.2vw,3.3rem)] leading-[1.15] text-gold-200">
            Two families, one beautiful promise.
          </p>
          <Divider className="mt-5 text-gold-300/80" />
          <p className="mx-auto mt-5 max-w-lg text-[clamp(1rem,2vw,1.12rem)] italic leading-relaxed text-cream-100/70">
            And so, with the blessings of our elders and the love of everyone here, our forever
            begins — {wedding.bride} &amp; {wedding.groom}.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
