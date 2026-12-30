"use client";
import { useEffect, useRef, useState } from "react";
import { Close, Pausa, Play } from "./icons";
import { useCalm } from "./useCalm";

// The reel in the hero: a silent loop in place, the whole thing with sound in a dialog
export default function Demoreel() {
  const laco = useRef<HTMLVideoElement>(null);
  const janela = useRef<HTMLDialogElement>(null);
  const calmo = useCalm();
  const [escolha, setEscolha] = useState<boolean>();
  const parado = escolha ?? calmo;

  useEffect(() => {
    const v = laco.current!;
    if (parado) return v.pause();
    const olho = new IntersectionObserver(([e]) =>
      e.isIntersecting ? void v.play().catch(() => {}) : v.pause(),
    );
    olho.observe(v);
    return () => olho.disconnect();
  }, [parado]);

  const inteiro = () => janela.current!.querySelector("video")!;

  return (
    <div id="demoreel" className="reel">
      <video
        ref={laco}
        src="/cena/topo.mp4"
        poster="/cena/topo.webp"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
      />
      <div className="reel-acoes">
        <button
          type="button"
          className="btn btn-claro reel-ver"
          onClick={() => {
            janela.current!.showModal();
            inteiro()
              .play()
              .catch(() => {});
          }}
        >
          <Play />
          Demoreel com som
        </button>
        <button
          type="button"
          className="redondo"
          aria-label={parado ? "Tocar a prévia" : "Pausar a prévia"}
          onClick={() => setEscolha(!parado)}
        >
          {parado ? <Play /> : <Pausa />}
        </button>
      </div>

      <dialog
        ref={janela}
        aria-label="Demoreel da Handle"
        onClose={() => inteiro().pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="janela"
      >
        <video controls playsInline preload="none" className="janela-filme">
          <source
            media="(orientation: portrait)"
            src="/trabalhos/demoreel-9x16.mp4"
          />
          <source src="/trabalhos/demoreel-16x9.mp4" />
        </video>
        <form method="dialog">
          <button className="btn btn-claro">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </div>
  );
}
