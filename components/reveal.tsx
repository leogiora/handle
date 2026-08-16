"use client";

import { motion } from "framer-motion";

// Reveal na entrada em viewport. Respeita prefers-reduced-motion via
// MotionConfig (reducedMotion="user") em smooth-scroll.tsx.
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span" | "li";
}) {
  const MotionTag = motion[as] as React.ElementType;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number], delay }}
    >
      {children}
    </MotionTag>
  );
}
