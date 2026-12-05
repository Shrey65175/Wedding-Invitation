import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import { Icon } from "./Icons";
import { CornerFlourish, Divider, Lotus } from "./Ornaments";
import { Reveal } from "./Reveal";

const ADDRESS = `${wedding.venueName}, ${wedding.venueAddress}`;

export function Venue() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
    } catch {
      const area = document.createElement("textarea");
      area.value = ADDRESS;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        setCopied(false);
      }
      area.remove();
    }
  };

  return (
    <section id="venue" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <div className="venue-image-frame relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden bg-maroon-800">
                <img
                  src="/images/venue.jpg"
                  alt="A flower-decked wedding mandap overlooking the sea at sunset"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/78 via-maroon-950/5 to-maroon-950/20" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
                  <span className="font-caps text-[7.5px] uppercase tracking-[0.26em] text-gold-200/85">
                    The celebration awaits
                  </span>
                  <Lotus className="h-5 w-7 text-gold-200/75" />
                </div>
                <div className="absolute inset-x-0 bottom-0 px-6 pb-7 text-center">
                  <p className="font-script text-[clamp(1.85rem,4vw,2.4rem)] leading-none text-gold-200">
                    Satara, Maharashtra
                  </p>
                  <p className="mt-2 font-caps text-[8px] uppercase tracking-[0.24em] text-cream-100/62">
                    4 January 2027 · 4:09 PM
                  </p>
                </div>
              </div>
              <CornerFlourish className="pointer-events-none absolute -bottom-5 -right-4 h-16 w-16 rotate-180 text-gold-400/45" />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="text-center lg:text-left">
              <p className="eyebrow text-gold-300/80">Where we begin forever</p>

              <h2 className="mt-4 font-display text-[clamp(1.7rem,4.2vw,2.7rem)] leading-[1.25] gold-text">
                {wedding.venueName}
              </h2>

              <div className="mt-4 flex items-center justify-center gap-3 text-gold-400/75 lg:justify-start">
                <span className="h-px w-8 bg-current" />
                <Icon name="map" className="h-4 w-4" />
                <span className="font-caps text-[8.5px] uppercase tracking-[0.22em]">
                  Koregaon · Satara
                </span>
              </div>

              <p className="mx-auto mt-5 max-w-md text-[clamp(1.02rem,1.9vw,1.14rem)] leading-relaxed text-cream-100/72 lg:mx-0">
                {wedding.venueAddress}
              </p>
              <p className="mx-auto mt-2 max-w-md text-[0.95rem] italic text-cream-100/48 lg:mx-0">
                {wedding.venueNote}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  { icon: "calendar" as const, label: "The date", value: "Mon, 4 Jan 2027" },
                  { icon: "clock" as const, label: "The ceremony", value: "4:09 PM onwards" },
                  { icon: "sparkle" as const, label: "Followed by", value: "Dinner & blessings" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[3px] border border-gold-500/22 bg-white/[0.025] px-3 py-3 text-left"
                  >
                    <Icon name={item.icon} className="h-3.5 w-3.5 text-gold-400/75" />
                    <p className="mt-2 font-caps text-[7px] uppercase tracking-[0.18em] text-gold-300/48">
                      {item.label}
                    </p>
                    <p className="mt-1 font-serif text-[0.9rem] leading-snug text-cream-100/85">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-2.5 min-[420px]:flex-row">
                <a
                  href={wedding.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  <Icon name="map" className="h-3.5 w-3.5" />
                  Get directions
                  <Icon name="external" className="h-3 w-3 opacity-60" />
                </a>
                <button type="button" onClick={copyAddress} className="btn btn-outline">
                  <Icon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
                  {copied ? "Address copied" : "Copy address"}
                </button>
              </div>

              <Divider className="mt-8 text-gold-400/55 lg:justify-start" motif="diamond" />

              <p className="mt-4 text-sm italic text-cream-100/45">
                Kindly plan to arrive a little early — the celebrations begin at 10:15 AM.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
