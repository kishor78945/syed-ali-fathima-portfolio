"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

/**
 * Optional, restrained ambient bed — synthesized (no asset files):
 * a low archive drone + slow filtered "wind". Off by default,
 * master gain is intentionally tiny. Pure opt-in.
 */
export default function AmbientSound() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef(null);
  const nodesRef = useRef([]);

  const stop = () => {
    nodesRef.current.forEach((n) => {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch {}
    });
    nodesRef.current = [];
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  };

  const start = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 4);

    // two detuned low drones
    [55, 55.4].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i ? 0.5 : 0.7;
      o.connect(g).connect(master);
      o.start();
      nodesRef.current.push(o, g);
    });

    // slow breathing LFO on master
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain).connect(master.gain);
    lfo.start();
    nodesRef.current.push(lfo, lfoGain);

    // filtered noise = distant wind
    const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 380;
    const nGain = ctx.createGain();
    nGain.gain.value = 0.5;
    noise.connect(lp).connect(nGain).connect(master);
    noise.start();
    nodesRef.current.push(noise, lp, nGain);
  };

  useEffect(() => () => stop(), []);

  const toggle = () => {
    if (on) {
      stop();
      setOn(false);
    } else {
      start();
      setOn(true);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute ambience" : "Enable ambience"}
      className="flex h-4 items-end gap-[3px] opacity-30 transition-opacity duration-500 hover:opacity-70"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={clsx(
            "w-[2px] rounded-full",
            on ? "bg-signal-warm/80" : "bg-moss-200/60"
          )}
          animate={
            on
              ? { height: ["30%", "100%", "50%", "80%", "30%"] }
              : { height: "30%" }
          }
          transition={
            on
              ? { duration: 1.8 + i * 0.35, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4 }
          }
          style={{ height: "30%" }}
        />
      ))}
    </button>
  );
}
