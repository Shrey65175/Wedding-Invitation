import { useCallback, useEffect, useRef, useState } from "react";

interface AmbientScene {
  context: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  chimeTimer: number | null;
}

const CHIME_NOTES = [587.33, 659.25, 880, 739.99, 493.88, 659.25];

export function useAmbientMusic() {
  const sceneRef = useRef<AmbientScene | null>(null);
  const chimeIndex = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const AudioContextCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    setSupported(Boolean(AudioContextCtor));

    return () => {
      const scene = sceneRef.current;
      if (!scene) return;
      if (scene.chimeTimer) window.clearInterval(scene.chimeTimer);
      void scene.context.close().catch(() => undefined);
      sceneRef.current = null;
    };
  }, []);

  const startChimes = useCallback((scene: AmbientScene) => {
    if (scene.chimeTimer) window.clearInterval(scene.chimeTimer);

    const playChime = () => {
      if (scene.context.state !== "running") return;
      const now = scene.context.currentTime;
      const oscillator = scene.context.createOscillator();
      const gain = scene.context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(
        CHIME_NOTES[chimeIndex.current % CHIME_NOTES.length],
        now
      );
      chimeIndex.current += 1;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

      oscillator.connect(gain);
      gain.connect(scene.master);
      oscillator.start(now);
      oscillator.stop(now + 4.4);
    };

    playChime();
    scene.chimeTimer = window.setInterval(playChime, 7200);
  }, []);

  const start = useCallback(async () => {
    let scene = sceneRef.current;

    if (!scene) {
      const AudioContextCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) {
        setSupported(false);
        return;
      }

      const context = new AudioContextCtor();
      const master = context.createGain();
      const filter = context.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.value = 950;
      filter.Q.value = 0.5;
      master.gain.value = 0.0001;

      filter.connect(master);
      master.connect(context.destination);

      [146.83, 220, 293.66].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const voiceGain = context.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        oscillator.detune.value = index === 1 ? 4 : index === 2 ? -4 : 0;
        voiceGain.gain.value = index === 0 ? 0.2 : index === 1 ? 0.105 : 0.055;
        oscillator.connect(voiceGain);
        voiceGain.connect(filter);
        oscillator.start();
      });

      const lfo = context.createOscillator();
      const lfoGain = context.createGain();
      lfo.frequency.value = 0.055;
      lfoGain.gain.value = 150;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      scene = { context, master, filter, chimeTimer: null };
      sceneRef.current = scene;
    }

    await scene.context.resume().catch(() => undefined);
    const now = scene.context.currentTime;
    scene.master.gain.cancelScheduledValues(now);
    scene.master.gain.setValueAtTime(Math.max(scene.master.gain.value, 0.0001), now);
    scene.master.gain.exponentialRampToValueAtTime(0.12, now + 2.2);
    startChimes(scene);
    setPlaying(true);
  }, [startChimes]);

  const stop = useCallback(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (scene.chimeTimer) {
      window.clearInterval(scene.chimeTimer);
      scene.chimeTimer = null;
    }

    const now = scene.context.currentTime;
    scene.master.gain.cancelScheduledValues(now);
    scene.master.gain.setValueAtTime(Math.max(scene.master.gain.value, 0.0001), now);
    scene.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    window.setTimeout(() => {
      if (sceneRef.current === scene) void scene.context.suspend().catch(() => undefined);
    }, 900);

    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) stop();
    else void start();
  }, [playing, start, stop]);

  return { playing, toggle, supported };
}
