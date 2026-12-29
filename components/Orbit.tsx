"use client";
import { useEffect, useRef } from "react";
import s from "./Hero.module.css";

// Each file holds the same instant twice: raw on the left half, finished on the right half
// (reel/orbita.py). The handle decides which half of a card you see.
const cards = [
  "mapa",
  "sala1",
  "pergunta",
  "avery",
  "tempo",
  "sala2",
  "corpo",
  "apro",
  "academia",
  "sala3",
  "garante",
  "armis",
];
const LAP = 70; // seconds per turn

// The works orbit whoever is on film: raw footage comes in from the left, crosses the handle
// in front of the person and leaves finished; the way back is hidden behind the film.
export default function Orbit({
  handle,
  paused,
}: {
  handle: React.RefObject<number>; // 0..1 across the stage
  paused: boolean;
}) {
  const ring = useRef<HTMLDivElement>(null);
  const turn = useRef(0.2);

  useEffect(() => {
    const el = ring.current!;
    const items = [...el.children] as HTMLElement[];
    const scroller = document.getElementById("scroller")!;
    const stacked = matchMedia(
      "(max-width: 56.25rem), (max-aspect-ratio: 1/1)",
    );
    let raf = 0;
    let last = 0;
    let top = scroller.scrollTop;
    let seen = "";

    const place = (now: number) => {
      raf = requestAnimationFrame(place);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!paused) turn.current += (dt * 2 * Math.PI) / LAP;
      turn.current += (scroller.scrollTop - top) * 0.0009; // scrolling spins it too
      top = scroller.scrollTop;

      const W = el.clientWidth;
      const H = el.clientHeight;
      const key = `${turn.current}|${handle.current}|${W}|${H}`;
      if (key === seen) return;
      seen = key;

      const cw = items[0].offsetWidth;
      const ch = items[0].offsetHeight;
      const mob = stacked.matches;
      const R = W * (mob ? 0.78 : 0.53); // wide enough that the turn happens off screen
      const front = mob ? H - ch * 0.12 : H - ch * 0.42;
      const back = ch * 0.3 + 28;
      const hx = handle.current * W;

      items.forEach((it, i) => {
        const a = turn.current + (i / items.length) * 2 * Math.PI;
        const depth = Math.cos(a);
        const near = depth > 0;
        const size = 0.8 + depth * 0.2;
        const x = W / 2 + R * Math.sin(a);
        // hugs the top and bottom edges, so the copy in the middle stays clear
        const y =
          H / 2 + ((near ? front : back) - H / 2) * Math.abs(depth) ** 0.35;
        const w = Math.max(1, cw * size * Math.abs(depth)); // width as seen, turned
        const cut = Math.min(1, Math.max(0, (hx - (x - w / 2)) / w));
        const tilt = near ? Math.sin(a) : -Math.sin(a);
        it.style.transform = `translate(${x - cw / 2}px, ${y - ch / 2}px) perspective(${cw * 5}px) rotateY(${Math.asin(tilt)}rad) scale(${size})`;
        it.style.zIndex = near ? "3" : "1";
        it.style.visibility = mob && !near ? "hidden" : "visible";
        it.style.setProperty("--c", `${cut * 100}%`);
      });
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(place);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [handle, paused]);

  return (
    <div ref={ring} className={s.orbit} aria-hidden>
      {cards.map((c) => (
        <div
          key={c}
          className={s.card}
          style={{ "--img": `url(/orbita/${c}.webp)` } as React.CSSProperties}
        >
          <i />
        </div>
      ))}
    </div>
  );
}
