"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Single registration point — importing gsap directly in multiple
// components and re-registering ScrollTrigger each time is a common
// GSAP gotcha (duplicate plugin instances, stale triggers on HMR).
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
