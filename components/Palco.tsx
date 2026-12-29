"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Cena } from "./cena";
import { Close, Cta, PauseButton, pilula, Play, Tecla } from "./icons";
import { useCalm } from "./useCalm";
import { usePorcento } from "./usePorcento";

// Opening: the H of the logo with real works in orbit. Scrolling flies the camera through one of
// its film perforations and lands on the demoreel.
export default function Palco() {
  const root = useRef<HTMLElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const orbita = useRef<HTMLVideoElement>(null);
  const previa = useRef<HTMLVideoElement>(null);
  const reel = useRef<HTMLDialogElement>(null);
  const cena = useRef<Cena>(null);
  const calm = useCalm();
  const [choice, setChoice] = useState<boolean | null>(null); // null: follow the system
  const paused = choice ?? calm;
  const [plano, setPlano] = useState(false); // no WebGL: the page opens flat
  const [ato, setAto] = useState(0); // 0 headline, 1 flight, 2 demoreel

  const rolar = useCallback((p: number) => {
    root.current!.style.setProperty("--p", p.toFixed(4));
    cena.current?.rolar(p);
    setAto(p < 0.16 ? 0 : p < 0.8 ? 1 : 2);
  }, []);
  usePorcento(root, rolar);

  useEffect(() => {
    let viva = true;
    let io: IntersectionObserver | undefined;
    // three.js comes after the page is readable
    import("./cena")
      .then(({ montar }) => {
        if (!viva) return;
        const c = montar(tela.current!, orbita.current!, previa.current!);
        cena.current = c;
        c.rolar(Number(root.current!.style.getPropertyValue("--p")) || 0);
        tela.current!.dataset.pronta = "";
        io = new IntersectionObserver(([e]) => c.ligar(e.isIntersecting));
        io.observe(root.current!);
      })
      .catch(() => setPlano(true));
    return () => {
      viva = false;
      io?.disconnect();
      cena.current?.fim();
      cena.current = null;
    };
  }, []);

  // each video plays only in its act
  useEffect(() => {
    const o = orbita.current!;
    const r = previa.current!;
    cena.current?.pausar(paused);
    const io = new IntersectionObserver(([e]) => {
      const vai = e.isIntersecting && !paused;
      const toca = (v: HTMLVideoElement, sim: boolean) =>
        sim ? void v.play().catch(() => {}) : v.pause();
      toca(o, vai && ato < 2);
      toca(r, vai && ato > 0);
    });
    io.observe(root.current!);
    return () => io.disconnect();
  }, [paused, ato]);

  const player = () => reel.current!.querySelector("video")!;

  return (
    <section
      ref={root}
      id="topo"
      data-plano={plano ? "sem3d" : calm || undefined}
      className="palco"
    >
      <span id="trabalhos" className="palco-ancora" />
      <div className="palco-fixo">
        <div className="palco-luz" aria-hidden />
        <canvas
          ref={tela}
          className="palco-tela"
          role="img"
          aria-label="O H da marca Handle em três dimensões, com vídeos e artes de clientes girando ao redor"
        />
        <div className="palco-topo" inert={ato > 0 && !calm && !plano}>
          <h1 className="titulo-1">
            Você grava.
            <br />A gente finaliza.
          </h1>
          <p className="mt-5 max-w-[25rem] text-lg text-pretty text-white/85 md:text-xl">
            Edição, motion e design para quem já aparece na câmera.
          </p>
          <Cta className="mt-8 max-sm:w-full">
            Quero meu diagnóstico gratuito
          </Cta>
          <p className="mt-4 text-white/75">
            + 3 roteiros prontos para o seu nicho
          </p>
        </div>

        <div className="palco-reel" inert={ato < 2 && !calm && !plano}>
          <div>
            <h2 className="titulo-2">Já passaram pela nossa ilha.</h2>
            <p className="mt-3 text-lg text-white/85">
              Ilha de edição, em Florianópolis.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              reel.current!.showModal();
              player()
                .play()
                .catch(() => {});
            }}
            className={`${pilula} ouro max-sm:w-full`}
          >
            Ver o demoreel com som
            <Tecla>
              <Play />
            </Tecla>
          </button>
        </div>
        <PauseButton
          paused={paused}
          className="absolute right-5 bottom-5 z-10 md:right-8 md:bottom-8"
          onClick={() => setChoice(!paused)}
        />
      </div>

      <video
        ref={orbita}
        className="fonte"
        src="/cena/orbita.mp4"
        poster="/cena/orbita.webp"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
      />
      <video
        ref={previa}
        className="fonte"
        src="/cena/reel-previa.mp4"
        poster="/cena/reel-previa.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        tabIndex={-1}
      />

      <dialog
        ref={reel}
        aria-label="Demoreel da Handle"
        onClose={() => player().pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="janela m-auto max-h-none max-w-none"
      >
        <video
          controls
          playsInline
          preload="none"
          className="block max-h-[calc(100dvh-7rem)] max-w-[94vw] rounded-3xl bg-black"
        >
          <source
            media="(orientation: portrait)"
            src="/trabalhos/demoreel-9x16.mp4"
          />
          <source src="/trabalhos/demoreel-16x9.mp4" />
        </video>
        <form method="dialog" className="mt-4 flex justify-center">
          <button className="vidro inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-white">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </section>
  );
}
