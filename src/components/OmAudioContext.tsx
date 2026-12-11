"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface OmAudioContextValue {
  isPlaying: boolean;
  toggleOm: () => void;
  stopOm: () => void;
}

const OmAudioContext = createContext<OmAudioContextValue>({
  isPlaying: false,
  toggleOm: () => {},
  stopOm: () => {},
});

export function useOmAudio() {
  return useContext(OmAudioContext);
}

/**
 * Web Audio API resonant Om harmonic synthesizer (136.1 Hz fundamental + warm fifth + sub-octave).
 * Only starts on explicit user interaction and fades smoothly in/out.
 */
export function OmAudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  const cleanupNodes = useCallback(() => {
    nodesRef.current.forEach((node) => {
      if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
        try {
          (node as OscillatorNode).stop();
        } catch {
          // already stopped
        }
      }
      try {
        node.disconnect();
      } catch {
        // already disconnected
      }
    });
    nodesRef.current = [];
  }, []);

  const stopOm = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.7);
      setTimeout(() => {
        cleanupNodes();
      }, 750);
    }
    setIsPlaying(false);
    try {
      localStorage.setItem("pranava_om_sound", "off");
    } catch {
      // ignore storage errors
    }
  }, [cleanupNodes]);

  const startOm = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    cleanupNodes();

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);

    // Slow breath LFO modulating filter warmth
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    lfoGain.gain.setValueAtTime(90, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // 136.1 Hz fundamental (classical Om / Sadja drone)
    const oscFund = ctx.createOscillator();
    const gainFund = ctx.createGain();
    oscFund.type = "sine";
    oscFund.frequency.setValueAtTime(136.1, ctx.currentTime);
    gainFund.gain.setValueAtTime(0.55, ctx.currentTime);
    oscFund.connect(gainFund);
    gainFund.connect(filter);

    // Sub-octave 68.05 Hz grounding warmth
    const oscSub = ctx.createOscillator();
    const gainSub = ctx.createGain();
    oscSub.type = "sine";
    oscSub.frequency.setValueAtTime(68.05, ctx.currentTime);
    gainSub.gain.setValueAtTime(0.32, ctx.currentTime);
    oscSub.connect(gainSub);
    gainSub.connect(filter);

    // Soft fifth overtone 204.15 Hz
    const oscFifth = ctx.createOscillator();
    const gainFifth = ctx.createGain();
    oscFifth.type = "triangle";
    oscFifth.frequency.setValueAtTime(204.15, ctx.currentTime);
    gainFifth.gain.setValueAtTime(0.12, ctx.currentTime);
    oscFifth.connect(gainFifth);
    gainFifth.connect(filter);

    // Gentle octave shimmer 272.2 Hz
    const oscOct = ctx.createOscillator();
    const gainOct = ctx.createGain();
    oscOct.type = "sine";
    oscOct.frequency.setValueAtTime(272.2, ctx.currentTime);
    gainOct.gain.setValueAtTime(0.08, ctx.currentTime);
    oscOct.connect(gainOct);
    gainOct.connect(filter);

    oscFund.start();
    oscSub.start();
    oscFifth.start();
    oscOct.start();
    lfo.start();

    masterGainRef.current = master;
    nodesRef.current = [
      oscFund,
      oscSub,
      oscFifth,
      oscOct,
      lfo,
      gainFund,
      gainSub,
      gainFifth,
      gainOct,
      lfoGain,
      filter,
      master,
    ];

    setIsPlaying(true);
    try {
      localStorage.setItem("pranava_om_sound", "on");
    } catch {
      // ignore
    }
  }, [cleanupNodes]);

  const toggleOm = useCallback(() => {
    if (isPlaying) {
      stopOm();
    } else {
      startOm();
    }
  }, [isPlaying, startOm, stopOm]);

  useEffect(() => {
    return () => {
      cleanupNodes();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, [cleanupNodes]);

  return (
    <OmAudioContext.Provider value={{ isPlaying, toggleOm, stopOm }}>
      {children}
    </OmAudioContext.Provider>
  );
}
