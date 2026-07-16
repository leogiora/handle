"use client";

import { ReactLenis } from "lenis/react";

// ponytail: Lenis já traz o wrapper React; sem hook manual de rAF.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: true }}>
      {children}
    </ReactLenis>
  );
}
