"use client";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
} from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

/* ------------------------------------------------------------------ */
/*  ArchiveCardStack                                                   */
/*  Animation/interaction adapted from a 21st.dev CardStack reference  */
/*  (center active card, fan of side cards, drag/swipe, scroll-slide,  */
/*  keyboard) rebuilt in JSX with motion/react. Cards are solid        */
/*  physical archive files: full-bleed surface + bottom text overlay.  */
/* ------------------------------------------------------------------ */

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function wrapIndex(n, len) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

const ARCHIVE_ACTIVE_INDEX_KEY = "archive-active-index";
const ARCHIVE_ACTIVE_SECTOR_KEY = "archive-active-sector";

function readStoredActiveIndex(items, len, fallbackIndex) {
  if (typeof window === "undefined" || len <= 0) {
    return wrapIndex(fallbackIndex, len);
  }

  try {
    const savedSector = window.sessionStorage.getItem(ARCHIVE_ACTIVE_SECTOR_KEY);
    if (savedSector) {
      const sectorIndex = items.findIndex(
        (item) => item.category === savedSector || item.id === savedSector
      );
      if (sectorIndex >= 0) return sectorIndex;
    }

    const savedIndex = window.sessionStorage.getItem(ARCHIVE_ACTIVE_INDEX_KEY);
    if (savedIndex !== null) {
      const parsedIndex = Number.parseInt(savedIndex, 10);
      if (Number.isInteger(parsedIndex) && parsedIndex >= 0 && parsedIndex < len) {
        return parsedIndex;
      }
    }
  } catch {
    // Storage can be unavailable in strict/privacy modes; default safely.
  }

  return wrapIndex(fallbackIndex, len);
}

function writeStoredActiveIndex(items, index, len) {
  if (typeof window === "undefined" || len <= 0) return;

  const safeIndex = wrapIndex(index, len);
  const item = items[safeIndex];

  try {
    window.sessionStorage.setItem(
      ARCHIVE_ACTIVE_INDEX_KEY,
      String(safeIndex)
    );
    if (item?.category ?? item?.id) {
      window.sessionStorage.setItem(
        ARCHIVE_ACTIVE_SECTOR_KEY,
        item.category ?? item.id
      );
    }
  } catch {
    // Ignore storage failures; carousel interaction should remain unaffected.
  }
}

/** Minimal signed offset from active to i, with wrap (loop fan). */
function signedOffset(i, active, len) {
  const raw = i - active;
  if (len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

/** Track container width so the fan stays usable on every viewport. */
function useContainerWidth(ref) {
  const [width, setWidth] = useState(1024);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const update = () => setWidth(node.clientWidth || 1024);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}

/* Full-card architectural blueprint = the card's visual surface. */
function BlueprintSurface({ variant, className }) {
  const v = variant % 6;
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <rect x="26" y="22" width="348" height="216" strokeOpacity="0.45" />
      <rect x="40" y="36" width="320" height="188" strokeOpacity="0.25" />
      {v === 0 && (
        <>
          <rect x="60" y="58" width="150" height="144" />
          <rect x="210" y="58" width="124" height="70" />
          <rect x="210" y="128" width="124" height="74" />
          <path d="M60 132h150M135 58v144M272 128v74" />
          <circle cx="135" cy="132" r="22" />
          <path d="M113 132a22 22 0 0 1 22-22" />
        </>
      )}
      {v === 1 && (
        <>
          <rect x="60" y="60" width="280" height="140" />
          <path d="M60 130h280M130 60v140M200 60v140M270 60v140M130 130l40 40M270 130l-40-40" />
          <circle cx="200" cy="130" r="18" />
        </>
      )}
      {v === 2 && (
        <>
          <path d="M70 200V96l130-34 130 34v104" />
          <path d="M70 150h260M140 96v104M260 96v104" />
          <circle cx="200" cy="140" r="26" />
          <path d="M200 62v34" />
        </>
      )}
      {v === 3 && (
        <>
          <rect x="62" y="62" width="276" height="138" />
          <path d="M62 200 200 96l138 104M150 200v-58h100v58" />
          <circle cx="200" cy="128" r="14" />
          <path d="M62 130h88M250 130h88" />
        </>
      )}
      {v === 4 && (
        <>
          <circle cx="200" cy="130" r="78" />
          <circle cx="200" cy="130" r="44" />
          <path d="M200 52v156M122 130h156M145 75l110 110M255 75 145 185" />
        </>
      )}
      {v === 5 && (
        <>
          <path d="M60 200c34-78 70-112 140-112s106 34 140 112" />
          <path d="M60 200h280M128 200v-74M200 200v-92M272 200v-74" />
          <circle cx="200" cy="80" r="12" />
        </>
      )}
    </svg>
  );
}

function Bracket({ className }) {
  return <span aria-hidden="true" className={cn("absolute h-6 w-6", className)} />;
}

// Hoisted style objects — keep card identity stable so motion's compositor
// path stays warm and React doesn't see a new object every render.
const CARD_GRID_STYLE = {
  backgroundImage:
    "linear-gradient(0deg,rgba(216,226,203,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(216,226,203,0.05) 1px,transparent 1px)",
  backgroundSize: "30px 30px"
};

const CARD_VIGNETTE_STYLE = {
  backgroundImage:
    "radial-gradient(ellipse at 18% 8%, rgba(243,235,221,0.08), transparent 42%), radial-gradient(ellipse at 50% 120%, rgba(0,0,0,0.5), transparent 60%)"
};

const CARD_BOTTOM_FADE_STYLE = {
  backgroundImage:
    "linear-gradient(to top, #050B07 0%, rgba(5,11,7,0.92) 34%, rgba(5,11,7,0.55) 64%, transparent 100%)"
};

const SURFACE_ACTIVE_STYLE = {
  border: "1px solid rgba(212,175,90,0.45)",
  boxShadow:
    "0 0 0 1px rgba(212,175,90,0.26), 0 28px 64px -22px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.45)"
};

const SURFACE_INACTIVE_STYLE = {
  border: "1px solid rgba(212,175,90,0.18)",
  boxShadow:
    "0 22px 50px -28px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.04)"
};

function ArchiveCardImpl({ item, index, active, onOpen }) {
  const number = String(index + 1).padStart(2, "0");
  const hasRecords = item.count > 0;

  const hasImage = Boolean(item.image);

  return (
    <div
      className={cn(
        "archive-sector-card relative h-full w-full overflow-hidden rounded-[20px]",
        active && "is-active",
        hasImage && "has-image"
      )}
      data-category={item.category}
      style={active ? SURFACE_ACTIVE_STYLE : SURFACE_INACTIVE_STYLE}
    >
      {/* subtle drafting grid sits beneath everything */}
      <div
        aria-hidden="true"
        className="archive-sector-card__grid absolute inset-0 z-[1]"
        style={CARD_GRID_STYLE}
      />
      {hasImage ? null : (
        <>
          <BlueprintSurface
            variant={index}
            className={cn(
              "archive-sector-card__blueprint absolute inset-0 z-[1] h-full w-full",
              active ? "text-[#9FC0A2]" : "text-[#7E9C82]"
            )}
          />
          <div
            aria-hidden="true"
            className="archive-sector-card__vignette absolute inset-0 z-[2]"
            style={CARD_VIGNETTE_STYLE}
          />
        </>
      )}

      {/* cinematic cover image — large right-side bleed */}
      {hasImage ? (
        <>
          <div aria-hidden="true" className="archive-sector-card__cover">
            <Image
              alt=""
              aria-hidden="true"
              className="archive-sector-card__cover-img"
              draggable={false}
              fill
              priority={active}
              sizes="(max-width: 699px) 80vw, 30vw"
              src={item.image}
            />
          </div>
          <div
            aria-hidden="true"
            className="archive-sector-card__cover-fade"
          />
        </>
      ) : null}

      {/* inset brass dossier frame */}
      <div
        aria-hidden="true"
        className="archive-sector-card__chrome"
      />

      {/* corner brackets */}
      <Bracket className="left-3 top-3 z-[5] border-l border-t border-[#F3EBDD]/50" />
      <Bracket className="right-3 top-3 z-[5] border-r border-t border-[#F3EBDD]/40" />
      <Bracket className="bottom-3 left-3 z-[5] border-b border-l border-[#F3EBDD]/40" />
      <Bracket className="bottom-3 right-3 z-[5] border-b border-r border-[#F3EBDD]/50" />

      {/* floating header chips */}
      <div className="absolute inset-x-0 top-0 z-[6] flex items-center justify-between gap-4 p-6 font-mono text-[11px] uppercase tracking-[0.26em] sm:p-7">
        <span className="border border-[rgba(192,166,106,0.45)] bg-[rgba(8,14,10,0.66)] px-2.5 py-1 text-[#C0A66A]">
          Sector {number}
        </span>
        <span
          className={cn(
            "border bg-[rgba(8,14,10,0.66)] px-2.5 py-1",
            hasRecords
              ? "border-[rgba(192,166,106,0.4)] text-[#C0A66A]"
              : "border-[rgba(216,226,203,0.24)] text-[#B9B09D]"
          )}
        >
          {hasRecords
            ? item.countText ??
              `${item.count} record${item.count === 1 ? "" : "s"}`
            : "Pending intake"}
        </span>
      </div>

      {/* bottom gradient text overlay — only for cards without a cover image */}
      {hasImage ? null : (
        <div
          aria-hidden="true"
          className="archive-sector-card__bottom-fade absolute inset-x-0 bottom-0 z-[2] h-[62%]"
          style={CARD_BOTTOM_FADE_STYLE}
        />
      )}

      <div className="archive-sector-card__content absolute bottom-0 left-0 right-0 z-[6] flex flex-col p-6 sm:p-8">
        <h3 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[0.96] text-[#F3EBDD]">
          {item.label}
        </h3>
        <p className="mt-2.5 max-w-[44ch] text-[0.9rem] leading-relaxed text-[#C7BEAC] sm:text-[0.95rem]">
          {item.description}
        </p>

        <div className="mt-5">
          {active ? (
            <Link
              href={item.href}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                onOpen?.();
                event.stopPropagation();
              }}
              className="group/cta inline-flex min-h-[46px] cursor-pointer items-center gap-3 rounded-md border border-[#C0A66A] bg-[#1d3327] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#F3EBDD] shadow-[0_12px_26px_-14px_rgba(192,166,106,0.6)] outline-none transition-colors duration-200 hover:bg-[#27442f] hover:text-[#F8F2E4] focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none"
            >
              Open sector
              <span
                aria-hidden="true"
                className="text-[#C0A66A] transition-transform duration-200 group-hover/cta:translate-x-1 motion-reduce:transition-none"
              >
                {"→"}
              </span>
            </Link>
          ) : (
            <span
              aria-hidden="true"
              className="pointer-events-none inline-flex min-h-[46px] items-center gap-3 rounded-md border border-[rgba(216,226,203,0.2)] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#F3EBDD]/55"
            >
              Open sector
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Memoize so cards that aren't changing active state don't re-render when
// active index moves to a different card in the stack.
const ArchiveCard = memo(ArchiveCardImpl);

export default function ArchiveCardStack({ items = [], initialIndex = 0 }) {
  const reduceMotion = useReducedMotion();
  const len = items.length;
  const labelId = useId();

  const stageRef = useRef(null);
  const restoredActiveRef = useRef(false);
  const containerWidth = useContainerWidth(stageRef);
  const [active, setActive] = useState(() => wrapIndex(initialIndex, len));

  const persistActive = useCallback(
    (index) => {
      writeStoredActiveIndex(items, index, len);
    },
    [items, len]
  );

  useEffect(() => {
    if (!restoredActiveRef.current) return;
    persistActive(active);
  }, [active, persistActive]);

  useEffect(() => {
    if (restoredActiveRef.current || !len) return;
    restoredActiveRef.current = true;
    setActive(readStoredActiveIndex(items, len, initialIndex));
  }, [initialIndex, items, len]);

  useEffect(() => {
    setActive((a) => wrapIndex(a, len));
  }, [len]);

  const isMobile = containerWidth < 700;

  // Derived layout (memoized; cheap but keeps render stable).
  // Cards are intentionally wider and the spacing factor is tight
  // (~22% of card width) so prev/next sit BEHIND the active card,
  // overlapping like physical stacked dossiers rather than floating
  // off to the sides. rotateY is dropped — the fan reads as flat
  // in-plane card tilt (rotateZ only), which is what real cards do.
  const layout = useMemo(() => {
    const cardWidth = isMobile
      ? Math.min(360, Math.round(containerWidth * 0.88))
      : Math.min(760, Math.round(containerWidth * 0.62));
    return {
      cardWidth,
      cardHeight: isMobile ? 440 : 380,
      maxOffset: isMobile ? 1 : 2, // up to 5 visible on desktop
      spacing: Math.round(cardWidth * (isMobile ? 0.34 : 0.22)),
      rotateYUnit: 0,
      rotateZUnit: isMobile ? 3 : 6,
      stageHeight: (isMobile ? 440 : 380) + (isMobile ? 70 : 104)
    };
  }, [containerWidth, isMobile]);

  const prev = useCallback(() => {
    if (len) setActive((a) => wrapIndex(a - 1, len));
  }, [len]);

  const next = useCallback(() => {
    if (len) setActive((a) => wrapIndex(a + 1, len));
  }, [len]);

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  // Wheel / trackpad scroll intentionally does NOT change the active card.
  // The carousel is driven by drag/swipe, dot clicks, and arrow keys only,
  // so normal mouse-wheel and trackpad gestures pass straight through to
  // the page scroll instead of being hijacked.

  if (!len) return null;

  const activeItem = items[active];
  const { cardWidth, cardHeight, maxOffset, spacing, rotateYUnit, rotateZUnit, stageHeight } =
    layout;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Archive sectors"
      className="mt-4 w-full sm:mt-6"
    >
      {/* visually-hidden but screen-reader operable controls */}
      <div className="sr-only">
        <button type="button" onClick={prev}>
          Previous sector
        </button>
        <button type="button" onClick={next}>
          Next sector
        </button>
      </div>

      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        role="group"
        aria-labelledby={labelId}
        className="archive-carousel-stage relative w-full touch-pan-y overflow-hidden px-2 pt-5 outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050807]"
        style={{ height: stageHeight, perspective: "1700px" }}
      >
        <span id={labelId} className="sr-only">
          {`${activeItem.label}, sector ${active + 1} of ${len}. Drag, swipe, or use arrow keys to change sector.`}
        </span>

        {/* faint moss floor — static gradient (no blur filter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto h-24 w-[58%]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(143,175,145,0.12), transparent 70%)"
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]">
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len);
              const abs = Math.abs(off);
              if (abs > maxOffset) return null;

              const isActive = off === 0;
              const isFar = abs >= 2;
              const x = off * spacing;
              const rotateY = -off * rotateYUnit;
              const rotateZ = off * rotateZUnit;
              const scale = isActive ? 1 : isFar ? 0.82 : 0.9;
              const yLift = 0;
              const opacity = isActive ? 1 : isFar ? 0.18 : 0.52;
              const brightness = isActive ? 1 : isFar ? 0.7 : 0.82;
              const zIndex = isActive ? 100 : isFar ? 10 : 30;

              const dragProps =
                isActive && !reduceMotion
                  ? {
                      drag: "x",
                      dragSnapToOrigin: true,
                      dragConstraints: { left: 0, right: 0 },
                      dragElastic: 0.16,
                      onDragEnd: (_e, info) => {
                        const travel = info.offset.x;
                        const velocity = info.velocity.x;
                        const threshold = Math.min(120, cardWidth * 0.2);
                        if (travel > threshold || velocity > 600) prev();
                        else if (travel < -threshold || velocity < -600) next();
                      }
                    }
                  : {};

              return (
                <motion.div
                  key={item.id ?? item.category}
                  className={cn(
                    "absolute select-none [transform-style:preserve-3d]",
                    isActive
                      ? "cursor-grab active:cursor-grabbing"
                      : "cursor-pointer"
                  )}
                  style={{
                    width: cardWidth,
                    height: cardHeight,
                    zIndex,
                    willChange: "transform"
                  }}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x,
                          scale: scale * 0.96,
                          rotateY,
                          rotateZ,
                          filter: `brightness(${brightness})`
                        }
                  }
                  animate={
                    reduceMotion
                      ? {
                          opacity,
                          x,
                          scale,
                          rotateY: 0,
                          rotateZ: 0,
                          y: 0,
                          filter: `brightness(${brightness})`
                        }
                      : {
                          opacity,
                          x,
                          y: yLift,
                          scale,
                          rotateY,
                          rotateZ,
                          filter: `brightness(${brightness})`
                        }
                  }
                  exit={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 200,
                          damping: 26,
                          mass: 0.9
                        }
                  }
                  onClick={() => {
                    if (!isActive) setActive(i);
                  }}
                  {...dragProps}
                >
                  <ArchiveCard
                    item={item}
                    index={i}
                    active={isActive}
                    onOpen={() => persistActive(i)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* sector index dots (kept — quick jump, no large arrows) */}
      <div className="mt-7 flex items-center justify-center">
        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Sectors"
        >
          {items.map((item, idx) => {
            const on = idx === active;
            return (
              <button
                key={item.id ?? item.category}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`Go to ${item.label}`}
                onClick={() => setActive(idx)}
                className="group/dot flex h-11 w-5 cursor-pointer items-center justify-center outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807]"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none",
                    on
                      ? "w-7 bg-[#C0A66A]"
                      : "w-1.5 bg-[#F3EBDD]/25 group-hover/dot:bg-[#F3EBDD]/45"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.26em] text-[#7F8D7B]">
        {String(active + 1).padStart(2, "0")} / {String(len).padStart(2, "0")}
        <span className="mx-3 text-[#F3EBDD]/20">{"—"}</span>
        {isMobile ? "Swipe to select" : "Drag · Swipe to select"}
      </p>
      {!isMobile ? (
        <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.26em] text-[#7F8D7B]/70">
          Arrow keys also supported
        </p>
      ) : null}
    </section>
  );
}
