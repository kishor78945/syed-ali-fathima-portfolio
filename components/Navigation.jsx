"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";

const EASE = [0.22, 1, 0.36, 1];

const INDEX_ROUTES = [
  {
    id: "entry",
    glyph: "00",
    label: "Entry",
    breadcrumb: "Entry",
    description: "Return to the first signal and opening archive gate."
  },
  {
    id: "profile",
    glyph: "01",
    label: "Profile / Entity Record",
    shortLabel: "Profile",
    breadcrumb: "Profile / Entity Record",
    description: "Read the profile, academic path, and design focus."
  },
  {
    id: "skills",
    glyph: "02",
    label: "Skills / Abilities Manifest",
    shortLabel: "Abilities",
    breadcrumb: "Skills / Abilities Manifest",
    description: "Scan the calibrated tools behind the spatial language."
  },
  {
    id: "archives",
    glyph: "03",
    label: "Projects / Spatial Records",
    shortLabel: "Archives",
    breadcrumb: "Projects / Spatial Records",
    description: "Enter the VR carousel of interior design case files."
  },
  {
    id: "contact",
    glyph: "04",
    label: "Contact / Transmission",
    shortLabel: "Contact",
    breadcrumb: "Contact / Transmission",
    description: "Open the active channels for briefs and transmissions."
  }
];

const TRACK_ROUTES = INDEX_ROUTES.filter((route) => route.id !== "entry");

export default function Navigation({
  visible,
  projectOpen = false,
  onCloseProjects,
  onGoEntry,
  onOpenProjects
}) {
  const [active, setActive] = useState(projectOpen ? "archives" : "profile");
  const [open, setOpen] = useState(false);
  const [topHudHidden, setTopHudHidden] = useState(false);

  const activeRoute = useMemo(
    () => INDEX_ROUTES.find((route) => route.id === active) ?? INDEX_ROUTES[1],
    [active]
  );

  useEffect(() => {
    if (!visible) return;
    setTopHudHidden(false);
  }, [projectOpen, visible]);

  useEffect(() => {
    if (!visible || open || topHudHidden) return;

    const hideTopHud = () => setTopHudHidden(true);
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) > 0 || Math.abs(event.deltaX) > 0) {
        hideTopHud();
      }
    };
    const onScroll = () => {
      if (window.scrollY > 2) hideTopHud();
    };

    window.addEventListener("wheel", onWheel, { capture: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", hideTopHud, {
      capture: true,
      passive: true
    });

    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", hideTopHud, { capture: true });
    };
  }, [open, topHudHidden, visible]);

  useEffect(() => {
    if (!visible) return;
    if (projectOpen) {
      setActive("archives");
      return;
    }

    const observers = [];
    TRACK_ROUTES.forEach((route) => {
      if (route.id === "archives") return;
      const el = document.getElementById(route.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(route.id);
          });
        },
        { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [projectOpen, visible]);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const goTo = useCallback(
    (id) => {
      setOpen(false);

      if (id === "entry") {
        onGoEntry?.();
        return;
      }

      if (id === "archives") {
        setActive("archives");
        onOpenProjects?.();
        return;
      }

      setActive(id);
      if (projectOpen) {
        onCloseProjects?.();
        window.setTimeout(() => scrollToSection(id), 120);
        return;
      }

      scrollToSection(id);
    },
    [onCloseProjects, onGoEntry, onOpenProjects, projectOpen, scrollToSection]
  );

  useEffect(() => {
    if (!visible) return;

    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();

      if (open) {
        if (
          key === "escape" ||
          key === "arrowleft" ||
          key === "arrowright" ||
          key === "arrowup" ||
          key === "arrowdown"
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
          if (key === "escape") setOpen(false);
        }
        return;
      }

      if (key === "i") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [open, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={
              topHudHidden
                ? { y: -28, opacity: 0, pointerEvents: "none" }
                : { y: 0, opacity: 1, pointerEvents: "none" }
            }
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: topHudHidden ? 0.42 : 0.75, ease: EASE }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[70] px-5 py-4 md:px-10 md:py-5"
            aria-hidden={topHudHidden}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-void-900 via-void-900/84 to-transparent" />
            <div className="flex items-start justify-between gap-5 font-mono text-[10px] uppercase tracking-signal text-moss-200/80">
              <div className="pointer-events-auto min-w-0">
                <p className="flex items-center gap-3">
                  <span className="inline-block h-2 w-2 animate-flicker rounded-full bg-signal-glow" />
                  <span className="truncate">
                    SECTOR X-17 / {activeRoute.breadcrumb}
                  </span>
                </p>
                <p className="mt-2 hidden text-[9px] text-moss-200/42 md:block">
                  NAV: I TO OPEN INDEX / ESC TO RETURN
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="pointer-events-auto group inline-flex items-center gap-2 border border-moss-300/30 bg-void-900/45 px-3 py-2 text-[10px] tracking-signal text-moss-100/80 backdrop-blur-md transition duration-300 hover:border-signal-glow/70 hover:text-signal-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-glow focus-visible:ring-offset-2 focus-visible:ring-offset-void-900"
                aria-expanded={open}
                aria-haspopup="dialog"
                aria-label="Open archive index"
              >
                <span className="inline-block h-1 w-1 bg-signal-glow transition group-hover:animate-flicker" />
                INDEX
              </button>
            </div>
          </motion.header>

          <motion.nav
            initial={{ x: 28, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 28, opacity: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="section-nav-rail fixed top-1/2 z-[65] hidden -translate-y-1/2 lg:block"
            aria-label="Section tracker"
          >
            <ul className="flex flex-col items-stretch gap-4 font-mono text-[10px] uppercase tracking-signal">
              {TRACK_ROUTES.map((route) => {
                const isActive = active === route.id;
                return (
                  <li key={route.id}>
                    <button
                      type="button"
                      onClick={() => goTo(route.id)}
                      className={clsx(
                        "group flex w-full items-center justify-end gap-3 text-right transition duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-glow focus-visible:ring-offset-2 focus-visible:ring-offset-void-900",
                        isActive
                          ? "text-signal-glow"
                          : "text-moss-200/55 hover:text-moss-50"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span
                        className={clsx(
                          "transition-opacity",
                          isActive ? "opacity-100" : "opacity-45 group-hover:opacity-85"
                        )}
                      >
                        {route.glyph} {route.shortLabel}
                      </span>
                      <span
                        className={clsx(
                          "block h-px transition-all duration-500",
                          isActive
                            ? "w-11 bg-signal-glow shadow-[0_0_14px_rgba(223,234,224,0.5)]"
                            : "w-5 bg-moss-300/35 group-hover:w-8 group-hover:bg-moss-100/65"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>

          <motion.nav
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-x-3 bottom-3 z-[70] border border-moss-300/18 bg-void-900/94 px-2 py-2 font-mono text-[9px] uppercase tracking-signal text-moss-200/70 md:hidden"
            aria-label="Mobile section dock"
          >
            <div className="grid grid-cols-4 gap-1">
              {TRACK_ROUTES.map((route) => {
                const isActive = active === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => goTo(route.id)}
                    className={clsx(
                      "min-h-10 border border-transparent px-1 transition duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-glow",
                      isActive
                        ? "border-signal-glow/35 bg-moss-900/45 text-signal-glow"
                        : "hover:border-moss-300/25 hover:text-moss-50"
                    )}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={route.label}
                  >
                    {route.glyph}
                  </button>
                );
              })}
            </div>
          </motion.nav>

          <AnimatePresence>
            {open && (
              <motion.div
                key="archive-index"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="fixed inset-0 z-[90] bg-void-900/96 backdrop-blur-sm"
                onClick={() => setOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Archive index"
              >
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_42%,rgba(122,155,142,0.12),transparent_72%)]" />
                  <div className="scanline absolute inset-0 opacity-50" />
                </div>

                <motion.div
                  initial={{ y: -18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
                  className="relative mx-auto flex min-h-full max-w-4xl flex-col justify-center px-6 py-24 md:px-10"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="mb-10 flex items-start justify-between gap-6 border-b border-moss-300/15 pb-5 font-mono uppercase tracking-signal">
                    <div>
                      <p className="text-[10px] text-moss-200/55">
                        // ARCHIVE INDEX
                      </p>
                      <p className="mt-2 text-[9px] text-moss-200/35">
                        SELECT A ROUTE / CURRENT: {activeRoute.breadcrumb}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="text-[10px] text-moss-200/55 transition hover:text-signal-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-glow focus-visible:ring-offset-2 focus-visible:ring-offset-void-900"
                    >
                      CLOSE
                    </button>
                  </div>

                  <ul className="space-y-1">
                    {INDEX_ROUTES.map((route, index) => {
                      const isActive = route.id === active;
                      return (
                        <motion.li
                          key={route.id}
                          initial={{ opacity: 0, x: -18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * index, duration: 0.45 }}
                        >
                          <button
                            type="button"
                            onClick={() => goTo(route.id)}
                            className={clsx(
                              "group relative grid w-full grid-cols-[2.25rem_1fr] gap-4 border-b border-moss-300/12 py-4 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-glow focus-visible:ring-offset-2 focus-visible:ring-offset-void-900 md:grid-cols-[3rem_1fr]",
                              isActive
                                ? "text-signal-glow"
                                : "text-moss-100/82 hover:text-signal-glow"
                            )}
                            aria-current={isActive ? "page" : undefined}
                          >
                            <span className="pt-2 font-mono text-[10px] uppercase tracking-signal text-moss-300/65">
                              {route.glyph}
                            </span>
                            <span>
                              <span className="font-display block text-3xl font-light leading-none tracking-archive text-glow-soft md:text-5xl">
                                {route.label}
                              </span>
                              <span className="mt-2 block max-w-xl font-mono text-[10px] uppercase tracking-[0.18em] text-moss-200/48">
                                {route.description}
                              </span>
                            </span>
                            <span
                              className={clsx(
                                "absolute right-0 top-1/2 hidden h-px -translate-y-1/2 transition-all duration-500 md:block",
                                isActive
                                  ? "w-16 bg-signal-glow"
                                  : "w-6 bg-moss-300/25 group-hover:w-12 group-hover:bg-moss-100/70"
                              )}
                            />
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
