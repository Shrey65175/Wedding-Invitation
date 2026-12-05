import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import {
  buildGoogleCalendarUrl,
  downloadWeddingCalendar,
  weddingDate,
} from "../lib/wedding";
import { Icon } from "./Icons";
import { Lotus } from "./Ornaments";
import { Reveal } from "./Reveal";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (): TimeLeft => {
  const distance = Math.max(0, weddingDate().getTime() - Date.now());
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1_000),
  };
};

const formatPart = (value: number) => String(value).padStart(2, "0");

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = [
    { value: formatPart(timeLeft.days), label: "Days" },
    { value: formatPart(timeLeft.hours), label: "Hours" },
    { value: formatPart(timeLeft.minutes), label: "Minutes" },
    { value: formatPart(timeLeft.seconds), label: "Seconds" },
  ];

  return (
    <section id="countdown" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="relative border-y border-gold-500/20 py-12 sm:py-14">
            <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold-400/80" />
            <span className="absolute -bottom-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold-400/80" />

            <div className="text-center">
              <p className="eyebrow text-gold-300/80">Save the date</p>
              <h2 className="mt-4 font-display text-[clamp(1.55rem,4.2vw,2.45rem)] leading-tight text-gold-200">
                Counting Down To Our Big Day
              </h2>
              <div className="mx-auto mt-4 flex max-w-sm items-center justify-center gap-3 text-gold-400">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/45" />
                <Lotus className="h-5 w-7" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/45" />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-4">
              {parts.map((part) => (
                <div
                  key={part.label}
                  className="count-cell flex flex-col items-center rounded-[3px] px-1 py-4 sm:py-6"
                >
                  <span className="font-display text-[clamp(1.55rem,5vw,2.8rem)] leading-none tabular-nums text-gold-200">
                    {part.value}
                  </span>
                  <span className="mt-2.5 font-caps text-[7px] uppercase tracking-[0.16em] text-gold-300/55 sm:text-[9px] sm:tracking-[0.24em]">
                    {part.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-5 sm:mt-8 sm:flex-row">
              <div className="flex items-center gap-3 text-left">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full border border-gold-400/28 text-gold-300">
                  <Icon name="calendar" className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-caps text-[10px] uppercase tracking-[0.18em] text-gold-200">
                    {wedding.day}, {wedding.displayDate}
                  </p>
                  <p className="mt-0.5 text-sm italic text-cream-100/52">
                    Ceremony begins at 4:09 PM · Dinner to follow
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 min-[420px]:flex-row sm:w-auto">
                <a
                  href={buildGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold !min-h-0 !py-2.5 !text-[8.5px]"
                >
                  <Icon name="calendar" className="h-3.5 w-3.5" />
                  Add to calendar
                </a>
                <button
                  type="button"
                  onClick={downloadWeddingCalendar}
                  className="btn btn-outline !min-h-0 !py-2.5 !text-[8.5px]"
                >
                  <Icon name="download" className="h-3.5 w-3.5" />
                  Apple / Outlook
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
