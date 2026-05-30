"use client";

/*
  Landing overlay rearranged into a muted cinematic loading screen.
  The existing full-bleed video, palette, and font system stay intact while
  the foreground is now HUD-led: top status, left portfolio load block,
  corner brackets, keyboard entry, and bottom archive links.
*/

import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import ParticleField from "./ParticleField";
import FogLayer from "./FogLayer";
import ArchiveFrame from "./ArchiveFrame";

const SYSTEM_LINKS = [
  {
    label: "ARCHIVES   /  SPATIAL RECORDS",
    href: "/#archives",
    target: "projects"
  },
  {
    label: "PROFILE    /  ENTITY RECORD",
    href: "/#profile",
    target: "profile"
  },
  {
    label: "SKILLS     /  ABILITIES",
    href: "/#skills",
    target: "skills"
  }
];

function formatTimestamp(date) {
  const pad = (value) => String(value).padStart(2, "0");

  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(
    date.getDate()
  )}  ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
}

export default function Landing({ onEnter }) {
  const reduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState(false);
  const [timestamp, setTimestamp] = useState(null);
  const moveScheduledRef = useRef(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 24, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 45, damping: 24, mass: 0.7 });
  const heroX = useTransform(sx, [-1, 1], [10, -10]);
  const heroY = useTransform(sy, [-1, 1], [7, -7]);
  const airX = useTransform(sx, [-1, 1], [22, -22]);
  const airY = useTransform(sy, [-1, 1], [15, -15]);
  const contentX = useTransform(sx, [-1, 1], [-4, 4]);

  const enterArchive = useCallback(
    (target = null) => {
      onEnter?.(target);
    },
    [onEnter]
  );

  // Whole landing surface is tap/click-to-enter. Footer archive links and
  // the explicit control handle their own clicks, so ignore those here to
  // avoid overriding their intended destination.
  const handleSurfaceClick = useCallback(
    (event) => {
      if (event.target.closest?.("a, button")) return;
      enterArchive();
    },
    [enterArchive]
  );

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setParallax(fine && !reduced);
  }, []);

  useEffect(() => {
    let timer = 0;
    const tick = () => setTimestamp(formatTimestamp(new Date()));
    const start = () => {
      if (timer) return;
      tick();
      timer = window.setInterval(tick, 1000);
    };
    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key.toLowerCase() === "e") {
        event.preventDefault();
        enterArchive();
      }
    };

    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKeyDown, { capture: true });
  }, [enterArchive]);

  const onMove = (event) => {
    if (!parallax) return;
    // rAF-coalesce: reading getBoundingClientRect + setting two motion values
    // per native mousemove (which can fire >120Hz on high-refresh trackpads)
    // was triggering layout reads on every event.
    if (moveScheduledRef.current) return;
    moveScheduledRef.current = true;
    const target = event.currentTarget;
    const clientX = event.clientX;
    const clientY = event.clientY;
    requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      mx.set(((clientX - rect.left) / rect.width) * 2 - 1);
      my.set(((clientY - rect.top) / rect.height) * 2 - 1);
      moveScheduledRef.current = false;
    });
  };

  return (
    <section
      onMouseMove={onMove}
      onClick={handleSurfaceClick}
      className="relative flex h-[100dvh] w-full cursor-pointer overflow-hidden bg-void-900 p-6 text-moss-50 md:p-8"
    >
      <motion.div
        style={parallax ? { x: heroX, y: heroY } : undefined}
        className="absolute -inset-[2.5%] z-0"
      >
        <Image
          src="/entity-hero-fallback.svg"
          alt=""
          aria-hidden="true"
          fill
          priority
          unoptimized
          className="scale-[1.03] object-cover object-center"
        />
        <video
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-[58%_28%] brightness-[0.92] contrast-[1.03] saturate-[0.8] sepia-[0.05] sm:object-[56%_24%] lg:object-[54%_22%]"
          src="/entity-hero.mp4"
          poster="/entity-hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-void-900/22 mix-blend-multiply" />
        <div className="absolute inset-0 bg-moss-800/24 mix-blend-color" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.25)_50%,rgba(0,0,0,0.65)_100%)]" />
      </motion.div>

      <motion.div
        style={parallax ? { x: airX, y: airY } : undefined}
        className="pointer-events-none absolute -inset-[4%] z-10"
      >
        <div className="absolute inset-0 overflow-hidden">
          <span
            className="beam"
            style={{ left: "46%", transform: "rotate(8deg)", opacity: 0.32 }}
          />
          <span
            className="beam"
            style={{ left: "60%", transform: "rotate(-5deg)", opacity: 0.22 }}
          />
        </div>
        <FogLayer rays={2} intensity={0.22} />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.018] [background-image:radial-gradient(circle_at_center,rgba(238,244,238,0.9)_0_1px,transparent_1px)] [background-size:3px_3px]" />

      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <ParticleField density={0.000035} speed={0.06} />
      </div>

      <ArchiveFrame />
      <HudCorners />

      <div className="relative z-30 flex min-h-full w-full flex-col">
        <header className="font-mono text-[11px] uppercase leading-none tracking-[0.25em] text-moss-50/78">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <p>SYED ALI FATHIMA / INTERIOR DESIGNER</p>
            <time
              className="hidden whitespace-pre text-center text-moss-100/62 md:block"
              suppressHydrationWarning
            >
              {timestamp ?? "----.--.--  --:--:--"}
            </time>
            <p className="flex items-center gap-2 md:justify-end">
              <span className="h-1.5 w-1.5 animate-flicker rounded-full bg-signal-glow" />
              SYSTEM ONLINE
            </p>
          </div>
          <div className="mt-5 h-px w-full bg-moss-100/30" />
        </header>

        <motion.div
          style={parallax ? { x: contentX } : undefined}
          className="flex flex-1 items-center pt-14 md:pt-0"
        >
          <div className="w-full max-w-[min(60vw,760px)] md:w-[55vw]">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-signal-warm/70"
            >
              SECTOR X-17 /{" "}
              <span className="inline-block max-w-[18ch] animate-[type-reveal_600ms_steps(15,end)_both] overflow-hidden whitespace-nowrap align-bottom">
                LOADING ARCHIVE
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.1,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="font-display mt-5 max-w-[60vw] text-[clamp(56px,14vw,80px)] font-light uppercase leading-[0.9] tracking-[-0.02em] text-moss-50/92 md:text-[clamp(80px,9vw,140px)]"
            >
              PORTFOLIO
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65 }}
              className="font-display mt-5 max-w-[480px] text-[clamp(20px,2vw,28px)] italic leading-tight text-moss-50/84"
            >
              Translating emotion into spatial form.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-8 h-px w-[240px] max-w-full bg-moss-50/25"
              aria-hidden="true"
            >
              <span className="block h-px animate-[loading-fill_2s_linear_infinite] bg-moss-50" />
            </motion.div>

            <motion.button
              type="button"
              aria-label="PRESS ANYWHERE TO ENTER"
              onClick={() => enterArchive()}
              initial={{ opacity: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 0.5, 1] }}
              transition={
                reduceMotion
                  ? { duration: 0.4, delay: 1 }
                  : {
                      opacity: {
                        duration: 1.8,
                        ease: "easeInOut",
                        repeat: Infinity
                      },
                      default: { delay: 1 }
                    }
              }
              className="mt-9 inline-flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.3em] text-moss-50/88 transition hover:text-moss-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-moss-50/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900"
            >
              <span>PRESS ANYWHERE TO ENTER</span>
            </motion.button>
          </div>
        </motion.div>

        <footer className="grid gap-8 pb-1 md:grid-cols-[1fr_auto] md:items-end">
          <nav aria-label="Archive routes">
            <ul className="space-y-2 font-mono text-[10px] uppercase leading-none tracking-[0.24em] text-moss-50/64">
              {SYSTEM_LINKS.map((item) => (
                <li key={item.target}>
                  <Link
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      enterArchive(item.target);
                    }}
                    className="group inline-flex items-center gap-3 transition hover:text-moss-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-moss-50/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900"
                  >
                    <span className="text-moss-100/52 transition group-hover:text-signal-warm/80">
                      ◇
                    </span>
                    <span className="whitespace-pre">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="whitespace-pre font-mono text-[10px] uppercase leading-none tracking-[0.24em] text-moss-50/54 md:text-right">
            COIMBATORE, IN  /  EST. 2026  /  30 RECORDS
          </p>
        </footer>
      </div>
    </section>
  );
}

function HudCorners() {
  return (
    <div className="pointer-events-none absolute inset-5 z-30 hidden md:block">
      <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-moss-50/50" />
      <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-moss-50/50" />
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-moss-50/50" />
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-moss-50/50" />
    </div>
  );
}
