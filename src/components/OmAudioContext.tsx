"use client";

import { usePathname } from "next/navigation";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type PranavaAudioMode = "om" | "sloka";

export interface ActiveSlokaAudio {
  id: string;
  sanskrit: string;
}

interface OmAudioContextValue {
  isPlaying: boolean;
  audioMode: PranavaAudioMode;
  toggleOm: () => void;
  stopOm: () => void;
  setActiveSloka: (sloka: ActiveSlokaAudio | null) => void;
}

const OmAudioContext = createContext<OmAudioContextValue>({
  isPlaying: false,
  audioMode: "om",
  toggleOm: () => {},
  stopOm: () => {},
  setActiveSloka: () => {},
});

export function useOmAudio() {
  return useContext(OmAudioContext);
}

const SLOKA_ROUTE_RE = /^\/bhagavad-gita\/chapter-(\d+)\/sloka-(\d+)/;
const STORAGE_KEY = "pranava_om_sound";

// 8-step Kurukshetra war-drum pattern (441ms per step ~ 68 BPM)
const WAR_DRUM_PATTERN: ReadonlyArray<number> = [
  1.0, // Beat 1: massive war-drum slam
  0.0,
  0.72, // Beat 2: heavy pulse
  0.58, // Pick-up double hit
  0.96, // Beat 3: heavy chest slam
  0.0,
  0.76, // Beat 4: deep thud
  0.55, // Turnaround hit
];

function getAudioTrackPath(
  pathname: string,
  activeSloka: ActiveSlokaAudio | null
): { mode: PranavaAudioMode; url: string; key: string } {
  const match = SLOKA_ROUTE_RE.exec(pathname);
  if (match) {
    const ch = match[1];
    const sl = match[2];
    return {
      mode: "sloka",
      url: `/audio/bg-${ch}-${sl}.mp3`,
      key: `sloka-${ch}-${sl}`,
    };
  }
  if (activeSloka) {
    const slug = activeSloka.id
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/\./g, "-");
    return { mode: "sloka", url: `/audio/${slug}.mp3`, key: slug };
  }
  return { mode: "om", url: "/audio/aum.mp3", key: "om" };
}

function createSoftClipCurve(amount = 1.6): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const buffer = new ArrayBuffer(samples * 4);
  const curve = new Float32Array(buffer);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * amount);
  }
  return curve;
}

function createBattlefieldImpulse(
  ctx: AudioContext,
  durationSec = 2.6,
  decay = 2.8
): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const t = i / length;
      const white = Math.random() * 2 - 1;
      // Low-pass the tail so the canyon/hall reverb stays warm and dark
      lp = lp * 0.65 + white * 0.35;
      data[i] = lp * Math.pow(1 - t, decay);
    }
  }
  return impulse;
}

function createNoiseBuffer(ctx: AudioContext, durationSec = 0.35): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Audio provider:
 * - Plays pre-rendered deep Indian male neural voice tracks (`/audio/aum.mp3` & `/audio/bg-X-Y.mp3`).
 * - General pages: deep Indian male "Aum" chant with warm temple reverb and 136.1 Hz drone.
 * - Sloka pages: Indian male Sanskrit recitation layered over heavy Kurukshetra war-ground drums,
 *   sub-bass punches, dark low brass swells, and battlefield reverb.
 */
export function OmAudioProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [activeSloka, setActiveSloka] = useState<ActiveSlokaAudio | null>(null);
  const track = getAudioTrackPath(pathname, activeSloka);
  const audioMode = track.mode;

  const [isPlaying, setIsPlaying] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);
  const voiceSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const timersRef = useRef<number[]>([]);
  const bufferCacheRef = useRef<Map<string, AudioBuffer>>(new Map());
  const abortRef = useRef<AbortController | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const impulseBufferRef = useRef<AudioBuffer | null>(null);

  const sessionIdRef = useRef(0);
  const isPlayingRef = useRef(false);
  const activeKeyRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => {
      window.clearInterval(id);
      window.clearTimeout(id);
    });
    timersRef.current = [];
  }, []);

  const cleanupNodes = useCallback(() => {
    clearTimers();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    voiceSourcesRef.current.forEach((src) => {
      src.onended = null;
      try {
        src.stop();
      } catch {
        // already stopped
      }
      try {
        src.disconnect();
      } catch {
        // ignore
      }
    });
    voiceSourcesRef.current.clear();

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
    masterGainRef.current = null;
  }, [clearTimers]);

  const loadAudioBuffer = useCallback(
    async (
      ctx: AudioContext,
      url: string,
      signal: AbortSignal
    ): Promise<AudioBuffer | null> => {
      const cached = bufferCacheRef.current.get(url);
      if (cached) return cached;

      const res = await fetch(url, { signal });
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      if (signal.aborted) return null;
      const decoded = await ctx.decodeAudioData(arr);
      bufferCacheRef.current.set(url, decoded);
      return decoded;
    },
    []
  );

  const triggerWarPunch = useCallback(
    (
      ctx: AudioContext,
      dryBus: AudioNode,
      wetBus: AudioNode,
      intensity: number
    ) => {
      const t0 = ctx.currentTime + 0.01;

      // 1. Tight chest-thumping sub-bass punch (150 Hz -> 45 Hz -> 38 Hz)
      const subOsc = ctx.createOscillator();
      const subEnv = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(150, t0);
      subOsc.frequency.exponentialRampToValueAtTime(45, t0 + 0.055);
      subOsc.frequency.exponentialRampToValueAtTime(38, t0 + 0.5);

      subEnv.gain.setValueAtTime(0.0001, t0);
      subEnv.gain.linearRampToValueAtTime(0.26 * intensity, t0 + 0.007);
      subEnv.gain.exponentialRampToValueAtTime(0.1 * intensity, t0 + 0.11);
      subEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.52);

      subOsc.connect(subEnv);
      subEnv.connect(dryBus);

      // 2. Mid-bass drumhead punch (220 Hz -> 78 Hz) for speaker presence
      const bodyOsc = ctx.createOscillator();
      const bodyEnv = ctx.createGain();
      bodyOsc.type = "triangle";
      bodyOsc.frequency.setValueAtTime(220, t0);
      bodyOsc.frequency.exponentialRampToValueAtTime(78, t0 + 0.045);
      bodyOsc.frequency.exponentialRampToValueAtTime(55, t0 + 0.26);

      bodyEnv.gain.setValueAtTime(0.0001, t0);
      bodyEnv.gain.linearRampToValueAtTime(0.17 * intensity, t0 + 0.005);
      bodyEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);

      bodyOsc.connect(bodyEnv);
      bodyEnv.connect(dryBus);
      bodyEnv.connect(wetBus);

      // 3. Stick transient snap + battlefield clash echo
      const noiseBuf =
        noiseBufferRef.current || (noiseBufferRef.current = createNoiseBuffer(ctx));
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;

      const snapFilter = ctx.createBiquadFilter();
      snapFilter.type = "bandpass";
      snapFilter.frequency.setValueAtTime(intensity >= 0.9 ? 780 : 560, t0);
      snapFilter.Q.setValueAtTime(1.1, t0);

      const snapEnv = ctx.createGain();
      snapEnv.gain.setValueAtTime(0.0001, t0);
      snapEnv.gain.linearRampToValueAtTime(0.09 * intensity, t0 + 0.004);
      snapEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);

      noise.connect(snapFilter);
      snapFilter.connect(snapEnv);
      snapEnv.connect(dryBus);
      snapEnv.connect(wetBus);

      subOsc.start(t0);
      bodyOsc.start(t0);
      noise.start(t0);
      subOsc.stop(t0 + 0.56);
      bodyOsc.stop(t0 + 0.32);
      noise.stop(t0 + 0.15);

      const timer = window.setTimeout(() => {
        [subOsc, subEnv, bodyOsc, bodyEnv, noise, snapFilter, snapEnv].forEach(
          (n) => {
            try {
              n.disconnect();
            } catch {
              // ignore
            }
          }
        );
      }, 1100);
      timersRef.current.push(timer);
    },
    []
  );

  const triggerWarHornSwell = useCallback(
    (ctx: AudioContext, dryBus: AudioNode, wetBus: AudioNode) => {
      const t0 = ctx.currentTime + 0.02;
      const dur = 4.2;

      const horn1 = ctx.createOscillator();
      const horn2 = ctx.createOscillator();
      horn1.type = "sawtooth";
      horn2.type = "sawtooth";
      horn1.frequency.setValueAtTime(73.42, t0); // D2
      horn2.frequency.setValueAtTime(110.0, t0); // A2

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.setValueAtTime(2.2, t0);
      filter.frequency.setValueAtTime(140, t0);
      filter.frequency.exponentialRampToValueAtTime(520, t0 + 1.45);
      filter.frequency.exponentialRampToValueAtTime(160, t0 + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.035, t0 + 1.1);
      env.gain.setValueAtTime(0.03, t0 + 2.5);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      horn1.connect(filter);
      horn2.connect(filter);
      filter.connect(env);
      env.connect(dryBus);
      env.connect(wetBus);

      horn1.start(t0);
      horn2.start(t0);
      horn1.stop(t0 + dur + 0.08);
      horn2.stop(t0 + dur + 0.08);

      const timer = window.setTimeout(() => {
        [horn1, horn2, filter, env].forEach((n) => {
          try {
            n.disconnect();
          } catch {
            // ignore
          }
        });
      }, (dur + 0.3) * 1000);
      timersRef.current.push(timer);
    },
    []
  );

  const buildMasterGraph = useCallback((ctx: AudioContext) => {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const saturator = ctx.createWaveShaper();
    saturator.curve = createSoftClipCurve(1.2);
    saturator.oversample = "2x";

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.knee.setValueAtTime(10, ctx.currentTime);
    compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
    compressor.attack.setValueAtTime(0.006, ctx.currentTime);
    compressor.release.setValueAtTime(0.18, ctx.currentTime);

    const impulse =
      impulseBufferRef.current ||
      (impulseBufferRef.current = createBattlefieldImpulse(ctx));
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;

    const reverbBus = ctx.createGain();
    reverbBus.gain.setValueAtTime(0.18, ctx.currentTime);

    const musicDryBus = ctx.createGain();
    musicDryBus.gain.setValueAtTime(1.0, ctx.currentTime);

    const voiceDryBus = ctx.createGain();
    voiceDryBus.gain.setValueAtTime(1.0, ctx.currentTime);

    musicDryBus.connect(saturator);
    convolver.connect(reverbBus);
    reverbBus.connect(saturator);

    saturator.connect(masterGain);
    voiceDryBus.connect(masterGain);

    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    masterGainRef.current = masterGain;
    nodesRef.current.push(
      musicDryBus,
      voiceDryBus,
      convolver,
      reverbBus,
      masterGain,
      saturator,
      compressor
    );

    return { masterGain, dryBus: musicDryBus, voiceBus: voiceDryBus, wetBus: convolver };
  }, []);

  const scheduleVoiceLoop = useCallback(
    (
      ctx: AudioContext,
      buffer: AudioBuffer,
      dryBus: AudioNode,
      wetBus: AudioNode,
      pauseMs: number,
      sessionId: number,
      voiceGainLevel: number,
      reverbSendLevel: number,
      playbackRate = 1.0
    ) => {
      const playOnce = () => {
        if (sessionIdRef.current !== sessionId || !isPlayingRef.current) return;

        // Sharp studio vocal chain: clean low-cut + boxiness dip + crisp presence & air
        const voiceHighpass = ctx.createBiquadFilter();
        voiceHighpass.type = "highpass";
        voiceHighpass.frequency.setValueAtTime(150, ctx.currentTime);
        voiceHighpass.Q.setValueAtTime(0.7, ctx.currentTime);

        const boxyDip = ctx.createBiquadFilter();
        boxyDip.type = "peaking";
        boxyDip.frequency.setValueAtTime(320, ctx.currentTime);
        boxyDip.Q.setValueAtTime(1.2, ctx.currentTime);
        boxyDip.gain.setValueAtTime(-2.5, ctx.currentTime);

        const presence = ctx.createBiquadFilter();
        presence.type = "peaking";
        presence.frequency.setValueAtTime(3400, ctx.currentTime);
        presence.Q.setValueAtTime(0.9, ctx.currentTime);
        presence.gain.setValueAtTime(4.5, ctx.currentTime);

        const air = ctx.createBiquadFilter();
        air.type = "highshelf";
        air.frequency.setValueAtTime(5500, ctx.currentTime);
        air.gain.setValueAtTime(2.5, ctx.currentTime);

        const voiceDry = ctx.createGain();
        voiceDry.gain.setValueAtTime(voiceGainLevel, ctx.currentTime);

        const voiceWet = ctx.createGain();
        voiceWet.gain.setValueAtTime(reverbSendLevel, ctx.currentTime);

        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.setValueAtTime(playbackRate, ctx.currentTime);

        src.connect(voiceHighpass);
        voiceHighpass.connect(boxyDip);
        boxyDip.connect(presence);
        presence.connect(air);
        air.connect(voiceDry);
        air.connect(voiceWet);
        voiceDry.connect(dryBus);
        voiceWet.connect(wetBus);

        voiceSourcesRef.current.add(src);

        src.onended = () => {
          voiceSourcesRef.current.delete(src);
          [src, voiceHighpass, boxyDip, presence, air, voiceDry, voiceWet].forEach((n) => {
            try {
              n.disconnect();
            } catch {
              // ignore
            }
          });
          if (sessionIdRef.current !== sessionId || !isPlayingRef.current) return;
          const nextTimer = window.setTimeout(playOnce, pauseMs);
          timersRef.current.push(nextTimer);
        };

        src.start();
      };

      playOnce();
    },
    []
  );

  const startOmEngine = useCallback(
    (
      ctx: AudioContext,
      masterGain: GainNode,
      dryBus: AudioNode,
      voiceBus: AudioNode,
      wetBus: AudioNode,
      sessionId: number,
      signal: AbortSignal
    ) => {
      masterGain.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 0.6);

      // Deep grounding 136.1 Hz / 68.05 Hz sacred tanpura drone
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.setValueAtTime(300, ctx.currentTime);
      droneFilter.connect(dryBus);

      const fundOsc = ctx.createOscillator();
      const fundGain = ctx.createGain();
      fundOsc.type = "sine";
      fundOsc.frequency.setValueAtTime(136.1, ctx.currentTime);
      fundGain.gain.setValueAtTime(0.035, ctx.currentTime);
      fundOsc.connect(fundGain);
      fundGain.connect(droneFilter);

      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(68.05, ctx.currentTime);
      subGain.gain.setValueAtTime(0.02, ctx.currentTime);
      subOsc.connect(subGain);
      subGain.connect(droneFilter);

      fundOsc.start();
      subOsc.start();
      nodesRef.current.push(fundOsc, subOsc, fundGain, subGain, droneFilter);

      void loadAudioBuffer(ctx, "/audio/aum.mp3", signal).then((buf) => {
        if (!buf || sessionIdRef.current !== sessionId) return;
        scheduleVoiceLoop(
          ctx,
          buf,
          voiceBus,
          wetBus,
          2300,
          sessionId,
          1.2,
          0.08,
          1.0
        );
      });
    },
    [loadAudioBuffer, scheduleVoiceLoop]
  );

  const startSlokaEngine = useCallback(
    (
      ctx: AudioContext,
      masterGain: GainNode,
      dryBus: AudioNode,
      voiceBus: AudioNode,
      wetBus: AudioNode,
      audioUrl: string,
      sessionId: number,
      signal: AbortSignal
    ) => {
      masterGain.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.45);

      // 1. Dark Kurukshetra war-ground sub drone (D1 36.71 Hz + D2 73.42 Hz + A2 110 Hz)
      const warDroneFilter = ctx.createBiquadFilter();
      warDroneFilter.type = "lowpass";
      warDroneFilter.frequency.setValueAtTime(220, ctx.currentTime);
      warDroneFilter.connect(dryBus);

      const subD1 = ctx.createOscillator();
      const subD1Gain = ctx.createGain();
      subD1.type = "sine";
      subD1.frequency.setValueAtTime(36.71, ctx.currentTime);
      subD1Gain.gain.setValueAtTime(0.032, ctx.currentTime);
      subD1.connect(subD1Gain);
      subD1Gain.connect(warDroneFilter);

      const droneD2 = ctx.createOscillator();
      const droneD2Gain = ctx.createGain();
      droneD2.type = "sawtooth";
      droneD2.frequency.setValueAtTime(73.42, ctx.currentTime);
      droneD2Gain.gain.setValueAtTime(0.02, ctx.currentTime);
      droneD2.connect(droneD2Gain);
      droneD2Gain.connect(warDroneFilter);

      const droneA2 = ctx.createOscillator();
      const droneA2Gain = ctx.createGain();
      droneA2.type = "triangle";
      droneA2.frequency.setValueAtTime(110.0, ctx.currentTime);
      droneA2Gain.gain.setValueAtTime(0.015, ctx.currentTime);
      droneA2.connect(droneA2Gain);
      droneA2Gain.connect(warDroneFilter);

      subD1.start();
      droneD2.start();
      droneA2.start();
      nodesRef.current.push(
        subD1,
        droneD2,
        droneA2,
        subD1Gain,
        droneD2Gain,
        droneA2Gain,
        warDroneFilter
      );

      // 2. Immediate opening battlefield war-drum punch + war horn swell
      triggerWarPunch(ctx, dryBus, wetBus, 1.0);
      triggerWarHornSwell(ctx, dryBus, wetBus);

      let step = 0;
      const drumTimer = window.setInterval(() => {
        if (!ctxRef.current || sessionIdRef.current !== sessionId) return;
        step = (step + 1) % WAR_DRUM_PATTERN.length;
        const intensity = WAR_DRUM_PATTERN[step];
        if (intensity > 0) {
          triggerWarPunch(ctxRef.current, dryBus, wetBus, intensity);
        }
      }, 441);
      timersRef.current.push(drumTimer);

      const hornTimer = window.setInterval(() => {
        if (!ctxRef.current || sessionIdRef.current !== sessionId) return;
        triggerWarHornSwell(ctxRef.current, dryBus, wetBus);
      }, 14112);
      timersRef.current.push(hornTimer);

      // 3. Load and recite the sharp Indian male sloka voice right after the opening impact
      void loadAudioBuffer(ctx, audioUrl, signal).then((buf) => {
        if (!buf || sessionIdRef.current !== sessionId) return;
        const entryDelay = window.setTimeout(() => {
          scheduleVoiceLoop(ctx, buf, voiceBus, wetBus, 2400, sessionId, 1.3, 0.02);
        }, 550);
        timersRef.current.push(entryDelay);
      });
    },
    [loadAudioBuffer, scheduleVoiceLoop, triggerWarHornSwell, triggerWarPunch]
  );

  const startTrack = useCallback(
    (target: { mode: PranavaAudioMode; url: string; key: string }) => {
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

      const sessionId = ++sessionIdRef.current;
      cleanupNodes();

      const ac = new AbortController();
      abortRef.current = ac;

      const { masterGain, dryBus, voiceBus, wetBus } = buildMasterGraph(ctx);
      activeKeyRef.current = target.key;

      if (target.mode === "sloka") {
        startSlokaEngine(
          ctx,
          masterGain,
          dryBus,
          voiceBus,
          wetBus,
          target.url,
          sessionId,
          ac.signal
        );
      } else {
        startOmEngine(
          ctx,
          masterGain,
          dryBus,
          voiceBus,
          wetBus,
          sessionId,
          ac.signal
        );
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      try {
        localStorage.setItem(STORAGE_KEY, "on");
      } catch {
        // ignore storage errors
      }
    },
    [buildMasterGraph, cleanupNodes, startOmEngine, startSlokaEngine]
  );

  const stopOm = useCallback(() => {
    const currentSession = ++sessionIdRef.current;
    clearTimers();
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      window.setTimeout(() => {
        if (sessionIdRef.current === currentSession) {
          cleanupNodes();
        }
      }, 500);
    } else {
      cleanupNodes();
    }

    activeKeyRef.current = null;
    isPlayingRef.current = false;
    setIsPlaying(false);
    try {
      localStorage.setItem(STORAGE_KEY, "off");
    } catch {
      // ignore storage errors
    }
  }, [cleanupNodes, clearTimers]);

  const toggleOm = useCallback(() => {
    if (isPlayingRef.current) {
      stopOm();
    } else {
      startTrack(track);
    }
  }, [startTrack, stopOm, track]);

  // Automatically switch between "Aum" and the active Sloka track when navigating
  useEffect(() => {
    if (!isPlayingRef.current) return;
    if (activeKeyRef.current !== track.key) {
      startTrack(track);
    }
  }, [startTrack, track]);

  useEffect(() => {
    return () => {
      cleanupNodes();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, [cleanupNodes]);

  return (
    <OmAudioContext.Provider
      value={{ isPlaying, audioMode, toggleOm, stopOm, setActiveSloka }}
    >
      {children}
    </OmAudioContext.Provider>
  );
}
