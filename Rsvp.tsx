import { useEffect, useRef, useState, type FormEvent } from "react";
import { wedding } from "../data/wedding";
import { buildWhatsAppUrl, formatRsvpMessage } from "../lib/wedding";
import { Icon } from "./Icons";
import { CornerFlourish, Divider, Lotus, Mandala } from "./Ornaments";
import { Reveal } from "./Reveal";

type Attending = "yes" | "no";

const WHATSAPP_NOTE = "https://wa.me/919324203190?text=";

export function Rsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<Attending>("yes");
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [lastUrl, setLastUrl] = useState("");
  const successRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();

    if (cleanName.length < 2) {
      setError("Please share your name so we know who to thank.");
      return;
    }

    setError("");
    const url = buildWhatsAppUrl(
      formatRsvpMessage({
        name: cleanName,
        attending,
        guests,
        message: message.trim(),
      })
    );
    setLastUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rsvp" className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
      <Mandala className="mandala-spin pointer-events-none absolute -bottom-52 -left-48 h-[480px] w-[480px] text-gold-400/[0.06]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="text-center lg:sticky lg:top-28 lg:text-left">
              <p className="eyebrow text-gold-300/80">With love, we ask</p>
              <h2 className="mt-4 font-display text-[clamp(1.7rem,4.5vw,2.8rem)] leading-[1.25] gold-text">
                Will You Be There?
              </h2>
              <p className="mt-4 font-script text-[clamp(1.8rem,4.4vw,2.5rem)] leading-none text-gold-300">
                Your presence is our gift.
              </p>

              <Divider className="mt-6 text-gold-400/60 lg:justify-start" />

              <p className="mx-auto mt-5 max-w-md text-[clamp(1.02rem,2vw,1.15rem)] leading-relaxed text-cream-100/70 lg:mx-0">
                Every blessing, every smile and every familiar face will make our day complete.
                Kindly let us know if you can join us in Satara.
              </p>

              <div className="mx-auto mt-6 max-w-md border-l border-gold-500/35 pl-4 text-left lg:mx-0">
                <p className="font-caps text-[8px] uppercase tracking-[0.24em] text-gold-300/60">
                  Kindly reply by
                </p>
                <p className="mt-1 font-display text-[1.12rem] text-gold-200">{wedding.rsvpBy}</p>
              </div>

              <div className="mx-auto mt-6 flex max-w-md flex-col gap-2 lg:mx-0">
                <a
                  href={`tel:+${wedding.phoneRaw}`}
                  className="group flex items-center gap-3 rounded-[3px] border border-gold-500/18 bg-white/[0.025] px-4 py-3 text-left transition-colors hover:border-gold-400/45"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-gold-400/25 text-gold-300">
                    <Icon name="phone" className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-caps text-[7px] uppercase tracking-[0.2em] text-gold-300/52">
                      Call the family
                    </span>
                    <span className="mt-0.5 block text-[0.98rem] text-cream-100/82">
                      {wedding.phoneDisplay}
                    </span>
                  </span>
                  <Icon
                    name="arrow"
                    className="ml-auto h-4 w-4 text-gold-400/45 transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={`${WHATSAPP_NOTE}${encodeURIComponent(
                    "Namaste! I have a question about Ashutosh & Akanksha's wedding."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-[3px] border border-gold-500/18 bg-white/[0.025] px-4 py-3 text-left transition-colors hover:border-gold-400/45"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-gold-400/25 text-gold-300">
                    <Icon name="send" className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block font-caps text-[7px] uppercase tracking-[0.2em] text-gold-300/52">
                      A question?
                    </span>
                    <span className="mt-0.5 block text-[0.98rem] text-cream-100/82">
                      Message us on WhatsApp
                    </span>
                  </span>
                  <Icon
                    name="arrow"
                    className="ml-auto h-4 w-4 text-gold-400/45 transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="paper relative px-5 pb-8 pt-8 sm:px-8 sm:pb-9 sm:pt-10">
              <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-11 w-11 text-gold-600/45 sm:h-14 sm:w-14" />
              <CornerFlourish
                flip
                className="pointer-events-none absolute right-3 top-3 h-11 w-11 text-gold-600/45 sm:h-14 sm:w-14"
              />

              <div className="relative z-10">
                {submitted ? (
                  <div className="py-8 text-center" role="status" aria-live="polite">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold-600/45 bg-gold-400/15 text-maroon-800">
                      <Icon name="check" className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <p className="eyebrow mt-5 text-gold-600">With gratitude</p>
                    <h3
                      ref={successRef}
                      tabIndex={-1}
                      className="mt-2 font-display text-[clamp(1.3rem,3vw,1.65rem)] leading-snug text-ink-900 outline-none"
                    >
                      {attending === "yes" ? "We can't wait to celebrate!" : "Thank you for letting us know."}
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-[1rem] leading-relaxed text-ink-900/65">
                      Your reply has been prepared in WhatsApp. If it didn&apos;t open, use the
                      button below to send it to us.
                    </p>

                    <a
                      href={lastUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ink mt-6 w-full"
                    >
                      <Icon name="send" className="h-3.5 w-3.5" />
                      Open WhatsApp again
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 font-caps text-[8px] uppercase tracking-[0.2em] text-ink-900/45 underline decoration-gold-600/40 underline-offset-4 transition-colors hover:text-ink-900"
                    >
                      Change my response
                    </button>
                    <Divider className="mt-6 text-gold-600/60" motif="diamond" />
                    <p className="mt-4 flex items-center justify-center gap-2 text-sm italic text-ink-900/50">
                      <Lotus className="h-4 w-6 text-gold-600" />
                      सदा सुखी रहो
                      <Lotus className="h-4 w-6 text-gold-600" />
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="text-center">
                      <Lotus className="mx-auto h-8 w-11 text-gold-600" />
                      <p className="eyebrow mt-3 text-gold-600">Your reply</p>
                      <h3 className="mt-2 font-display text-[clamp(1.25rem,3vw,1.55rem)] text-ink-900">
                        Join the celebration
                      </h3>
                      <p className="mt-2 text-[0.95rem] italic text-ink-900/52">
                        A few little details, and you&apos;re all set.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                      <div>
                        <label
                          htmlFor="rsvp-name"
                          className="mb-1.5 block font-caps text-[8px] uppercase tracking-[0.2em] text-ink-900/62"
                        >
                          Your full name <span className="text-maroon-700">*</span>
                        </label>
                        <input
                          id="rsvp-name"
                          className="field"
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                            if (error) setError("");
                          }}
                          aria-invalid={Boolean(error)}
                          aria-describedby={error ? "rsvp-name-error" : undefined}
                          required
                        />
                        {error ? (
                          <p id="rsvp-name-error" role="alert" className="mt-1.5 text-sm text-maroon-700">
                            {error}
                          </p>
                        ) : null}
                      </div>

                      <fieldset>
                        <legend className="mb-1.5 block font-caps text-[8px] uppercase tracking-[0.2em] text-ink-900/62">
                          Will you be attending?
                        </legend>
                        <div className="grid gap-2 min-[390px]:grid-cols-2">
                          <label
                            className={`attendance-option ${attending === "yes" ? "is-selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name="attendance"
                              value="yes"
                              checked={attending === "yes"}
                              onChange={() => setAttending("yes")}
                            />
                            <span className="radio-mark" aria-hidden="true" />
                            <span>
                              <span className="block leading-tight">Joyfully accepting</span>
                              <span className="mt-0.5 block text-[0.78rem] italic leading-tight text-ink-900/50">
                                Wouldn&apos;t miss it
                              </span>
                            </span>
                          </label>

                          <label
                            className={`attendance-option ${attending === "no" ? "is-selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name="attendance"
                              value="no"
                              checked={attending === "no"}
                              onChange={() => setAttending("no")}
                            />
                            <span className="radio-mark" aria-hidden="true" />
                            <span>
                              <span className="block leading-tight">Regretfully declining</span>
                              <span className="mt-0.5 block text-[0.78rem] italic leading-tight text-ink-900/50">
                                Sending love from afar
                              </span>
                            </span>
                          </label>
                        </div>
                      </fieldset>

                      {attending === "yes" ? (
                        <div>
                          <p className="mb-1.5 font-caps text-[8px] uppercase tracking-[0.2em] text-ink-900/62">
                            Number of guests
                          </p>
                          <div className="flex items-center justify-between rounded-[8px] border border-gold-600/30 bg-white/40 px-3 py-2">
                            <button
                              type="button"
                              onClick={() => setGuests((value) => Math.max(1, value - 1))}
                              disabled={guests <= 1}
                              className="grid h-9 w-9 place-items-center rounded-full border border-gold-600/35 text-maroon-800 transition-colors hover:bg-gold-400/25 disabled:cursor-not-allowed disabled:opacity-35"
                              aria-label="Remove one guest"
                            >
                              <Icon name="minus" className="h-3.5 w-3.5" />
                            </button>
                            <span className="flex items-baseline gap-2" aria-live="polite">
                              <span className="font-display text-[1.25rem] text-ink-900">{guests}</span>
                              <span className="font-caps text-[8px] uppercase tracking-[0.16em] text-ink-900/50">
                                {guests === 1 ? "guest" : "guests"}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setGuests((value) => Math.min(20, value + 1))}
                              disabled={guests >= 20}
                              className="grid h-9 w-9 place-items-center rounded-full border border-gold-600/35 text-maroon-800 transition-colors hover:bg-gold-400/25 disabled:cursor-not-allowed disabled:opacity-35"
                              aria-label="Add one guest"
                            >
                              <Icon name="plus" className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : null}

                      <div>
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <label
                            htmlFor="rsvp-message"
                            className="block font-caps text-[8px] uppercase tracking-[0.2em] text-ink-900/62"
                          >
                            Blessings or a note
                          </label>
                          <span className="font-serif text-[0.72rem] text-ink-900/35">
                            Optional
                          </span>
                        </div>
                        <textarea
                          id="rsvp-message"
                          name="message"
                          className="field min-h-[88px] resize-y"
                          rows={3}
                          maxLength={280}
                          placeholder="A little wish for the couple..."
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                        />
                        <p className="mt-1 text-right font-serif text-[0.7rem] text-ink-900/32">
                          {message.length}/280
                        </p>
                      </div>

                      <button type="submit" className="btn btn-ink w-full !py-3">
                        <Icon name="send" className="h-3.5 w-3.5" />
                        Send RSVP on WhatsApp
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-center font-serif text-[0.78rem] text-ink-900/42">
                        <Icon name="heart" className="h-3 w-3" />
                        Opens WhatsApp with your reply already written.
                      </p>
                      <p className="text-center font-serif text-[0.76rem] italic text-ink-900/38">
                        We&apos;re gathering replies until {wedding.rsvpBy}.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
