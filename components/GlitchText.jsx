"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function GlitchText({
  children,
  className = "",
  as: Tag = "span",
  intensity = "soft"
}) {
  const offsets =
    intensity === "hard"
      ? { x1: 2.5, x2: -2.5 }
      : { x1: 1.2, x2: -1.2 };

  return (
    <motion.span
      className={clsx("relative inline-block", className)}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <Tag className="relative z-10">{children}</Tag>
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 select-none text-moss-200 mix-blend-screen"
        variants={{
          rest: { x: 0, opacity: 0 },
          hover: {
            x: [0, offsets.x1, -offsets.x1, 0],
            opacity: [0, 0.7, 0.4, 0],
            transition: { duration: 0.45, times: [0, 0.3, 0.6, 1] }
          }
        }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 select-none text-signal-warm mix-blend-screen"
        variants={{
          rest: { x: 0, opacity: 0 },
          hover: {
            x: [0, offsets.x2, -offsets.x2, 0],
            opacity: [0, 0.5, 0.3, 0],
            transition: { duration: 0.45, times: [0, 0.3, 0.6, 1], delay: 0.05 }
          }
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
