# Órbita — motion & polish refactor

Date: 2026-08-05
Branch: `polish/brand-consistency`

## Purpose

Deepen the existing luxury-minimalist direction (porcelain/bronze/ink, Fraunces + Inter) rather than replace it. Elevate execution — richer scroll motion, accessibility, consistency — without changing identity, copy, or section structure.

## Motion lens

**Polish** (choreographed, deliberate easing) — the stated default for premium brand/landing work. Applied consistently across all new motion; existing Framer Motion reveals already match this lens and are untouched.

## Palette

No visual change. Reformalize existing hex tokens in `app/globals.css` as OKLCH for consistency (same colors, more predictable lightness/chroma math for any future contrast work).

## Per-section plan

| Section | Change |
|---|---|
| Hero | No structural change. Add subtle scroll-linked depth via Framer Motion `useScroll`/`useTransform` (no GSAP — no pinning needed here). |
| Services | Add GSAP ScrollTrigger so each list item's progress/underline responds to scroll position, not just hover — currently silent on touch devices. |
| Manifesto | No structural change. Verify/adjust spacing to Work section. |
| Work | No content change (placeholder projects stay, per prior decision). UI-only review of the card component. |
| Process | Add a short GSAP ScrollTrigger pin so the 4 steps hold in view while their number "counts in" — reinforces that this is a real sequence. |
| Cta | No change beyond the already-shipped badge re-theme. |
| Global | Accessibility pass (contrast, ≥44px touch targets, visible focus, `prefers-reduced-motion`), verified in-browser at 320/768/1280/1920. |

## Explicitly out of scope

- No new sections (testimonials/social proof) — would require real client data, which doesn't exist yet.
- No palette, typography, or layout redesign.
- No changes to Work section content/copy.

## Dependencies

Add `gsap` (with `ScrollTrigger`) as a new dependency alongside the existing `framer-motion` + `lenis`. Each lib stays scoped to what it does best: Framer Motion for component-level motion/reveals, GSAP for scroll-pinned sequences.
