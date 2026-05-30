"use client";

export default function FogLayer({ rays = 5, intensity = 1, className = "" }) {
  const rayElements = Array.from({ length: rays }, (_, i) => {
    const left = (i + 1) * (100 / (rays + 1));
    const rotate = -8 + (i - rays / 2) * 3;
    const delay = i * 1.4;
    const opacity = 0.45 * intensity + ((i % 2) ? 0.1 : 0);
    return (
      <span
        key={i}
        className="light-ray animate-drift"
        style={{
          left: `${left}%`,
          transform: `rotate(${rotate}deg)`,
          animationDelay: `${delay}s`,
          opacity
        }}
      />
    );
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="fog-layer animate-breathe" />
      {rayElements}
    </div>
  );
}
