"use client";
import { useEffect, useRef, useState } from "react";
import { Cta, Logo, Mark, PauseButton } from "./icons";
import Orbit from "./Orbit";
import s from "./Hero.module.css";
import { useCalm } from "./useCalm";

// alca.mp4 carries both takes side by side (608px each): left = bruto, right = editado.
// One file, one clock, so the two halves can never drift apart.
const VW = 608;
const VH = 1080;

const Offer = () => (
  <>
    <p className="max-w-[23rem] text-lg text-pretty">
      Edição, motion e design para quem já aparece na câmera.
    </p>
    <div className={s.cta}>
      <Cta className="w-full bg-ink text-gold">
        Quero meu diagnóstico gratuito
      </Cta>
      <p className="mt-3 text-sm">+ 3 roteiros prontos para o seu nicho</p>
    </div>
  </>
);

export default function Hero() {
  const stage = useRef<HTMLElement>(null);
  const film = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const grip = useRef<HTMLButtonElement>(null);
  const at = useRef(0.5); // where the handle is, shared with the orbit
  const calm = useCalm();
  const [choice, setChoice] = useState<boolean | null>(null); // null: follow the system
  const paused = choice ?? calm;

  useEffect(() => {
    const root = stage.current!;
    const canvas = film.current!;
    const v = video.current!;
    const knob = grip.current!;
    const ctx = canvas.getContext("2d")!;
    const off = new AbortController();
    const on = { signal: off.signal };
    let x = 0.5;
    let touched = false;
    let raf = 0;
    let vf = 0;

    const draw = () => {
      if (v.readyState < 2) return; // the poster is the canvas background
      const c = canvas.getBoundingClientRect();
      const r = root.getBoundingClientRect();
      const { width: W, height: H } = canvas;
      const k = Math.max(c.width / VW, c.height / VH);
      const sw = c.width / k;
      const sh = c.height / k;
      const sx = (VW - sw) / 2;
      const sy = (VH - sh) * 0.42;
      const f = Math.min(
        1,
        Math.max(0, (x * r.width - (c.left - r.left)) / c.width),
      );
      ctx.drawImage(v, sx, sy, sw, sh, 0, 0, W, H);
      if (f < 1)
        ctx.drawImage(
          v,
          VW + sx + sw * f,
          sy,
          sw * (1 - f),
          sh,
          W * f,
          0,
          W * (1 - f),
          H,
        );
    };
    const set = (n: number) => {
      x = at.current = Math.min(1, Math.max(0, n));
      root.style.setProperty("--x", `${x * 100}%`);
      knob.setAttribute("aria-valuenow", String(Math.round(x * 100)));
      draw();
    };
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * d;
      canvas.height = canvas.clientHeight * d;
      draw();
    };
    const tick = () => {
      draw();
      vf = v.requestVideoFrameCallback(tick);
    };

    for (const el of [knob, canvas] as HTMLElement[]) {
      const move = (e: PointerEvent) => {
        const r = root.getBoundingClientRect();
        set((e.clientX - r.left) / r.width);
      };
      el.addEventListener(
        "pointerdown",
        (e) => {
          touched = true;
          root.classList.add(s.drag);
          el.setPointerCapture(e.pointerId);
          move(e);
        },
        on,
      );
      el.addEventListener(
        "pointermove",
        (e) => {
          if (el.hasPointerCapture(e.pointerId)) move(e);
        },
        on,
      );
      el.addEventListener(
        "lostpointercapture",
        () => root.classList.remove(s.drag),
        on,
      );
    }
    knob.addEventListener(
      "keydown",
      (e) => {
        const d = { ArrowLeft: -0.05, ArrowRight: 0.05, Home: -1, End: 1 }[
          e.key
        ];
        if (!d) return;
        e.preventDefault();
        touched = true;
        set(x + d);
      },
      on,
    );
    v.addEventListener("loadeddata", draw, on);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    vf = v.requestVideoFrameCallback(tick);

    // opening move, once: the handle slides out over the raw take, then cuts back to the middle
    if (!calm) {
      const t0 = performance.now() + 700;
      // no further than the film's edge, so it never cuts through the headline
      const reach = Math.min(0.34, canvas.clientWidth / root.clientWidth / 2);
      const step = (now: number) => {
        if (touched) return;
        const t = Math.max(0, now - t0);
        const back = Math.min(1, Math.max(0, (t - 800) / 1500));
        const out = 1 - Math.pow(1 - Math.min(1, t / 800), 3);
        set(0.5 + reach * out * Math.pow(1 - back, 4));
        if (back < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    return () => {
      off.abort();
      ro.disconnect();
      cancelAnimationFrame(raf);
      v.cancelVideoFrameCallback(vf);
    };
  }, [calm]);

  // plays only while on screen and not paused
  useEffect(() => {
    if (paused) return;
    const v = video.current!;
    const io = new IntersectionObserver(([e]) =>
      e.isIntersecting ? void v.play().catch(() => {}) : v.pause(),
    );
    io.observe(stage.current!);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [paused]);

  return (
    <section ref={stage} id="topo" className={s.stage}>
      {/* the raw world repeats the copy underneath, so it is hidden from assistive tech and focus */}
      <div className={`${s.side} ${s.raw}`} aria-hidden inert>
        <div className={s.say}>
          <p className={s.plain}>
            Você
            <br />
            grava.
          </p>
        </div>
        <div className={s.say}>
          <p className={s.h}>
            A gente
            <br />
            finaliza.
          </p>
          <Offer />
        </div>
      </div>
      <div className={`${s.side} ${s.cut}`}>
        <div className={s.say}>
          <h1 className={s.h}>
            Você <br />
            grava.<span className="sr-only"> A gente finaliza.</span>
          </h1>
        </div>
        <div className={s.say}>
          <p className={s.h} aria-hidden>
            A gente <br />
            finaliza.
          </p>
          <Offer />
        </div>
      </div>
      <Orbit handle={at} paused={paused} />
      <canvas
        ref={film}
        className={s.film}
        role="img"
        aria-label="O mesmo vídeo em duas versões: o material bruto à esquerda e o editado, com legendas e animações, à direita"
      />
      <button
        ref={grip}
        type="button"
        className={s.grip}
        role="slider"
        aria-label="Arraste para comparar o vídeo bruto com o editado"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
      >
        <span className={s.knob}>
          <span className={s.raws}>Bruto</span>
          <Mark />
          Arraste
          <span className={s.cuts}>Editado</span>
        </span>
      </button>
      <Logo className={`${s.logo} h-7 w-auto`} />
      <PauseButton
        paused={paused}
        className="top-[max(1rem,env(safe-area-inset-top))]"
        onClick={() => setChoice(!paused)}
      />
      <video
        ref={video}
        className={s.source}
        src="/trabalhos/alca.mp4"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
      />
    </section>
  );
}
