"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Scroll-triggered reveal. Honours prefers-reduced-motion via <MotionConfig reducedMotion="user"> in the layout. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string; as?: "div" | "li" | "section" | "article" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, margin: "-12% 0px" }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </M>
  );
}

/** Wavy divider that carries the eye from one scene to the next. `from` is the colour above, `to` the colour below. */
export function Wave({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <div aria-hidden className="relative -mb-px w-full leading-[0]" style={{ background: from }}>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block h-[44px] w-full md:h-[80px] ${flip ? "scale-y-[-1]" : ""}`}>
        <path d="M0 40C120 85 240 90 360 60S600 0 720 25 960 85 1080 70 1320 20 1440 45V90H0Z" fill={to} />
      </svg>
    </div>
  );
}
