"use client";
import { useEffect, useRef } from "react";
import { Mark } from "./icons";
import { useCalm } from "./useCalm";

// alca.mp4 carries both takes side by side (608px each): left = bruto, right = editado.
// One file, one clock, so the two halves can never drift apart.
const VW = 608;
const VH = 1080;

export default function Alca({ ativa }: { ativa: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const grip = useRef<HTMLButtonElement>(null);
  const calm = useCalm();

  useEffect(() => {
    const el = root.current!;
    const canvas = film.current!;
    const v = video.current!;
    const knob = grip.current!;
    const ctx = canvas.getContext("2d")!;
    const off = new AbortController();
    const on = { signal: off.signal };
    let x = 0.5;
    let vf = 0;

    const draw = () => {
      if (v.readyState < 2) return;
      const { width: W, height: H } = canvas;
      ctx.drawImage(v, 0, 0, VW, VH, 0, 0, W, H);
      ctx.drawImage(
        v,
        VW + VW * x,
        0,
        VW * (1 - x),
        VH,
        W * x,
        0,
        W * (1 - x),
        H,
      );
    };
    const set = (n: number) => {
      x = Math.min(1, Math.max(0, n));
      el.style.setProperty("--x", `${x * 100}%`);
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
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      set((e.clientX - r.left) / r.width);
    };
    el.addEventListener(
      "pointerdown",
      (e) => {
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
    knob.addEventListener(
      "keydown",
      (e) => {
        const d = { ArrowLeft: -0.05, ArrowRight: 0.05, Home: -1, End: 1 }[
          e.key
        ];
        if (!d) return;
        e.preventDefault();
        set(x + d);
      },
      on,
    );
    v.addEventListener("loadeddata", draw, on);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    vf = v.requestVideoFrameCallback(tick);
    return () => {
      off.abort();
      ro.disconnect();
      v.cancelVideoFrameCallback(vf);
    };
  }, []);

  useEffect(() => {
    const v = video.current!;
    if (!ativa || calm) return;
    const io = new IntersectionObserver(([e]) =>
      e.isIntersecting ? void v.play().catch(() => {}) : v.pause(),
    );
    io.observe(root.current!);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [ativa, calm]);

  return (
    <div ref={root} className="alca" data-ativa={ativa} inert={!ativa}>
      <canvas
        ref={film}
        className="size-full"
        role="img"
        aria-label="O mesmo vídeo em duas versões: o material bruto à esquerda e o editado, com legendas e animações, à direita"
      />
      <span className="alca-nome left-3">Bruto</span>
      <span className="alca-nome right-3">Editado</span>
      <button
        ref={grip}
        type="button"
        className="alca-pega"
        role="slider"
        aria-label="Arraste para comparar o vídeo bruto com o editado"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
      >
        <span>
          <Mark />
        </span>
      </button>
      <video
        ref={video}
        className="fonte"
        src="/trabalhos/alca.mp4"
        muted
        loop
        playsInline
        preload={ativa ? "auto" : "metadata"}
        aria-hidden
        tabIndex={-1}
      />
    </div>
  );
}
