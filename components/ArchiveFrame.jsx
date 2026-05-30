"use client";

/**
 * Pure atmosphere — a single slow curved sweep of light across the top.
 * No HUD, no separators, no metadata. It reads as moving light, not UI.
 */
export default function ArchiveFrame() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="absolute left-0 h-[24%] w-full animate-sweep opacity-40"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="sweepg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfeae0" stopOpacity="0" />
            <stop offset="50%" stopColor="#dfeae0" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#7a9b8e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,70 C 300,20 900,120 1200,55 L1200,120 L0,120 Z"
          fill="url(#sweepg)"
        />
      </svg>
    </div>
  );
}
