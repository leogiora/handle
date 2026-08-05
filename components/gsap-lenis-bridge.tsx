"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";

// Lenis drives scroll on its own RAF loop; without this bridge,
// ScrollTrigger's cached trigger positions never resync to it and
// every scroll-linked trigger silently stops firing.
export default function GsapLenisBridge() {
  useLenis(() => {
    ScrollTrigger.update();
  });

  // Fraunces loads async and can shift section heights after
  // ScrollTrigger's first measurement — refresh once type settles.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}
