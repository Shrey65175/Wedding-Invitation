import { wedding } from "../data/wedding";
import { Icon } from "./Icons";
import { CornerFlourish, Crest, Divider, Lotus } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Invitation() {
  return (
    <section id="invitation" className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <article className="paper relative px-5 pb-11 pt-12 sm:px-12 sm:pb-14 sm:pt-16 lg:px-16">
            <CornerFlourish className="pointer-events-none absolute left-4 top-4 h-12 w-12 text-gold-600/55 sm:left-5 sm:top-5 sm:h-16 sm:w-16" />
            <CornerFlourish
              flip
              className="pointer-events-none absolute right-4 top-4 h-12 w-12 text-gold-600/55 sm:right-5 sm:top-5 sm:h-16 sm:w-16"
            />
            <CornerFlourish className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 rotate-[-90deg] text-gold-600/40 sm:bottom-5 sm:left-5 sm:h-16 sm:w-16" />
            <CornerFlourish
              flip
              className="pointer-events-none absolute bottom-4 right-4 h-12 w-12 rotate-90 text-gold-600/40 sm:bottom-5 sm:right-5 sm:h-16 sm:w-16"
            />

            <div className="relative z-10 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-gold-600/45" />
                <Lotus className="h-6 w-8 text-gold-600" />
                <span className="h-px w-8 bg-gold-600/45" />
              </div>

              <p className="eyebrow mt-5 text-gold-600">A note from our hearts</p>

              <h2 className="mt-4 font-display text-[clamp(1.55rem,4.4vw,2.6rem)] leading-[1.35] text-ink-900">
                Together With Our Families
              </h2>

              <Divider className="mt-5 text-gold-600" />

              <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.05rem,2.1vw,1.25rem)] italic leading-[1.75] text-ink-900/78">
                {wedding.invitation}
              </p>
              <p className="mt-3 font-serif text-[clamp(0.92rem,1.8vw,1rem)] text-ink-900/58">
                We request the honour of your presence to bless the union of our beloved children.
              </p>

              <Divider motif="diamond" className="mt-9 text-gold-600" />

              <div className="mt-8 grid items-center gap-8 sm:grid-cols-[1fr_auto_1fr] sm:gap-4 lg:gap-8">
                {wedding.families.map((family, index) => (
                  <div
                    key={family.id}
                    className={`flex flex-col items-center ${
                      index === 1 ? "sm:order-3" : "sm:order-1"
                    }`}
                  >
                    <Crest letter={family.surname[0]} className="text-gold-600" />
                    <p className="eyebrow mt-4 text-[0.58rem] text-gold-600/85">{family.side}</p>
                    <h3 className="mt-2 font-display text-[clamp(1.05rem,2.2vw,1.28rem)] text-ink-900">
                      The {family.surname} Family
                    </h3>
                    <p className="mt-3 font-script text-[clamp(2.1rem,4vw,2.75rem)] leading-none text-maroon-800">
                      {index === 0 ? wedding.groom : wedding.bride}
                    </p>
                    <p className="mt-3 max-w-[15rem] text-[0.93rem] leading-snug text-ink-900/58">
                      {index === 0 ? "Beloved son of" : "Beloved daughter of"}
                      <span className="mt-1 block font-medium not-italic text-ink-900/80">
                        {family.parents}
                      </span>
                    </p>
                  </div>
                ))}

                <div className="order-2 flex flex-col items-center justify-center self-center sm:order-2">
                  <span className="hidden h-14 w-px bg-gradient-to-b from-transparent to-gold-600/45 sm:block" />
                  <span className="font-display text-[clamp(1.4rem,3vw,1.85rem)] text-gold-600 sm:my-2">
                    &amp;
                  </span>
                  <span className="hidden h-14 w-px bg-gradient-to-t from-transparent to-gold-600/45 sm:block" />
                </div>
              </div>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-gold-600/22 pt-7">
                <p className="hindi text-[0.92rem] text-gold-600/85">॥ सर्वे भवन्तु सुखिनः ॥</p>
                <a
                  href="#schedule"
                  className="group inline-flex items-center gap-2 font-caps text-[9px] uppercase tracking-[0.22em] text-ink-900/58 transition-colors hover:text-ink-900"
                >
                  Join us for the celebrations
                  <Icon
                    name="arrow"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
