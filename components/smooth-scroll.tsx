"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import GsapLenisBridge from "@/components/gsap-lenis-bridge";

// ponytail: Lenis já traz o wrapper React; sem hook manual de rAF.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: true }}>
        <GsapLenisBridge />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
