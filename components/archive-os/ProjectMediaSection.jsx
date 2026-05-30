"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function ProjectMediaSection({
  gridClassName = "grid gap-3 md:grid-cols-3",
  items,
  title
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const handleCloseClick = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      close();
    },
    [close]
  );
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + items.length) % items.length
      ),
    [items.length]
  );
  const next = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i + 1) % items.length
      ),
    [items.length]
  );
  const handlePrevClick = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      prev();
    },
    [prev]
  );
  const handleNextClick = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      next();
    },
    [next]
  );

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") prev();
      else if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, next, prev]);

  if (!items?.length) return null;

  const active = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section className="border border-[rgba(216,226,203,0.16)] bg-[rgba(19,36,29,0.5)] p-5">
      <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C0A66A]">
        {title}
      </h2>
      <div className={`mt-4 ${gridClassName}`}>
        {items.map((item, index) => (
          <button
            aria-label={`Open ${item.title ?? "media record"} in focus view`}
            className="project-media-card"
            data-media-type={item.type ?? "image"}
            key={item.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <span className="project-media-card__frame">
              {item.type === "video" ? (
                <video
                  className="project-media-card__video"
                  muted
                  playsInline
                  preload="metadata"
                  src={item.src}
                />
              ) : (
                <Image
                  alt={item.alt ?? item.title ?? ""}
                  className={
                    item.type === "board"
                      ? "object-contain"
                      : "object-cover opacity-95"
                  }
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 92vw"
                  src={item.src}
                />
              )}
            </span>
            <span className="project-media-focus-hint">Press to focus</span>
            {item.title ? (
              <span className="project-media-card__label">{item.title}</span>
            ) : null}
          </button>
        ))}
      </div>

      {active ? (
        <div
          aria-label={active.title ?? "Focused media"}
          aria-modal="true"
          className="project-focus-modal"
          onClick={close}
          role="dialog"
        >
          <div
            className="project-focus-modal-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close focus view"
              className="project-focus-close"
              onClick={handleCloseClick}
              type="button"
            >
              Close
            </button>

            {active.type === "video" ? (
              <video
                className="focused-media-video"
                controls
                key={active.src}
                muted
                playsInline
                preload="metadata"
                src={active.src}
              />
            ) : (
              <span className="focused-media-image-frame">
                <Image
                  alt={active.alt ?? active.title ?? ""}
                  className="focused-media-image"
                  fill
                  sizes="94vw"
                  src={active.src}
                />
              </span>
            )}

            {items.length > 1 ? (
              <>
                <button
                  aria-label="Previous record"
                  className="project-focus-nav project-focus-nav--prev"
                  onClick={handlePrevClick}
                  type="button"
                >
                  ‹
                </button>
                <button
                  aria-label="Next record"
                  className="project-focus-nav project-focus-nav--next"
                  onClick={handleNextClick}
                  type="button"
                >
                  ›
                </button>
              </>
            ) : null}

            {active.title ? (
              <p className="project-focus-caption">{active.title}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
