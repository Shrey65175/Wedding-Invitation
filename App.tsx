import { useEffect, useState } from "react";
import { Countdown } from "./components/Countdown";
import { Footer } from "./components/Footer";
import { Gate } from "./components/Gate";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Interlude } from "./components/Interlude";
import { Invitation } from "./components/Invitation";
import { MusicButton } from "./components/MusicButton";
import { Petals } from "./components/Petals";
import { Rsvp } from "./components/Rsvp";
import { Schedule } from "./components/Schedule";
import { Venue } from "./components/Venue";

export default function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !entered);
    return () => document.body.classList.remove("is-locked");
  }, [entered]);

  const enterInvitation = () => {
    setEntered(true);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  return (
    <>
      {!entered ? <Gate onEnter={enterInvitation} /> : null}

      <div className="page-bg relative min-h-screen overflow-x-clip" inert={!entered}>
        <div className="grain-overlay" aria-hidden="true" />
        <div className="page-frame" aria-hidden="true" />

        <a
          href="#invitation"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:border focus:border-gold-400 focus:bg-maroon-950 focus:px-5 focus:py-3 focus:font-caps focus:text-[10px] focus:uppercase focus:tracking-[0.18em] focus:text-gold-200"
        >
          Skip to the invitation
        </a>

        <Header />

        <main>
          <Hero />
          <Invitation />
          <Countdown />
          <Schedule />
          <Venue />
          <Interlude />
          <Rsvp />
        </main>

        <Footer />

        <Petals active={entered} />
        <MusicButton visible={entered} />
      </div>
    </>
  );
}
