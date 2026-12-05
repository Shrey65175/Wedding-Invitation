import { wedding } from "../data/wedding";
import { Icon } from "./Icons";
import { Lotus, Mandala, SectionHeading } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Schedule() {
  return (
    <section id="schedule" className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
      <Mandala className="mandala-spin pointer-events-none absolute right-[-230px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 text-gold-400/[0.055]" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Monday · 04 January 2027"
            title="The Wedding Celebrations"
            description="One joyful day, three beautiful moments. Come for the rituals, stay for the laughter — and of course, the dinner."
          />
        </Reveal>

        <div className="mt-11 grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
          {wedding.events.map((event, index) => (
            <Reveal key={event.id} delay={index * 110}>
              <article
                className={`event-card group flex h-full flex-col px-6 pb-8 pt-9 text-center ${
                  event.featured ? "event-card--featured" : ""
                }`}
              >
                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-6 bg-gold-400/35" />
                  <span className="font-caps text-[8px] uppercase tracking-[0.3em] text-gold-300/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-gold-400/35" />
                </div>

                <div className="event-icon mt-5 transition-transform duration-500 group-hover:-translate-y-1">
                  <Icon name={event.icon} className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-display text-[clamp(1.2rem,2.4vw,1.45rem)] text-gold-200">
                  {event.name}
                </h3>

                {event.featured ? (
                  <p className="mx-auto mt-2 flex items-center gap-2 font-caps text-[7.5px] uppercase tracking-[0.25em] text-gold-300/65">
                    <Lotus className="h-3.5 w-5" />
                    The main ceremony
                    <Lotus className="h-3.5 w-5" />
                  </p>
                ) : (
                  <p className="mt-2 font-caps text-[8px] uppercase tracking-[0.25em] text-gold-300/45">
                    {event.date}
                  </p>
                )}

                <p className="mt-4 font-display text-[clamp(1.15rem,2.3vw,1.35rem)] tracking-[0.09em] text-gold-400">
                  {event.time}
                </p>

                <div className="mx-auto mt-4 flex items-center gap-2 text-gold-400/45">
                  <span className="h-px w-7 bg-current" />
                  <span className="h-1 w-1 rotate-45 border border-current" />
                  <span className="h-px w-7 bg-current" />
                </div>

                <p className="mx-auto mt-4 max-w-[17rem] text-[1rem] leading-relaxed text-cream-100/66">
                  {event.note}
                </p>

                <p className="mt-auto pt-6 font-caps text-[7.5px] uppercase tracking-[0.19em] text-gold-300/40">
                  {wedding.venueName} · Satara
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
            <p className="flex items-center gap-2.5 text-sm italic text-cream-100/55">
              <Icon name="clock" className="h-4 w-4 text-gold-400/70" />
              All celebrations take place at one venue.
            </p>
            <a
              href="#venue"
              className="group inline-flex items-center gap-2 font-caps text-[8.5px] uppercase tracking-[0.2em] text-gold-300/80 transition-colors hover:text-gold-200"
            >
              Find the venue
              <Icon
                name="arrow"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
