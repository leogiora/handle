"use client";
import { useEffect, type RefObject } from "react";

// Scroll position of a tall pinned block, 0 to 1, eased so it has weight instead of being glued
// to the wheel. Handed to `cada`, outside React's render, or written to --p on the element.
// With `linha`, for blocks that are not pinned, it is how much of the block has gone past that
// height of the screen.
export function usePorcento(
  ref: RefObject<HTMLElement | null>,
  cada?: (p: number) => void,
  linha?: number,
) {
  useEffect(() => {
    const el = ref.current!;
    const scroller = document.getElementById("scroller")!;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)");
    let alvo = 0;
    let p = -1;
    let raf = 0;
    const anda = () => {
      raf = 0;
      p = p < 0 || calmo.matches ? alvo : p + (alvo - p) * 0.16;
      if (Math.abs(alvo - p) < 0.0004) p = alvo;
      if (cada) cada(p);
      else el.style.setProperty("--p", p.toFixed(4));
      if (p !== alvo) raf = requestAnimationFrame(anda);
    };
    const le = () => {
      const r = el.getBoundingClientRect();
      const h = scroller.clientHeight;
      const curso = linha ? r.height : r.height - h;
      const n = ((linha ?? 0) * h - r.top) / curso;
      alvo = curso > 0 ? Math.min(1, Math.max(0, n)) : 0;
      if (alvo !== p) raf ||= requestAnimationFrame(anda);
    };
    le();
    scroller.addEventListener("scroll", le, { passive: true });
    addEventListener("resize", le);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", le);
      removeEventListener("resize", le);
    };
    // `cada` must be stable (useCallback or module scope)
  }, [ref, cada, linha]);
}
