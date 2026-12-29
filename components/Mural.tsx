"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type CSSProperties } from "react";
import { Close, Play, Tecla } from "./icons";

// `yt` plays from the client's own channel, and only loads after the click.
// `foco` is what stays in frame when the still is cropped to the screen
type Trabalho = {
  nome: string;
  papel: string;
  img: string;
  foco?: string;
  yt?: string;
  src?: string;
  alto?: boolean;
};
const telas: Trabalho[][] = [
  [
    {
      nome: "Gato Galáctico",
      papel: "Edição e efeitos visuais",
      img: "gato",
      foco: "82% 30%",
      yt: "kfRtCZJW_8w",
    },
  ],
  [
    {
      nome: "Machado Vivo",
      papel: "Edição de curta-metragem",
      img: "machado",
      foco: "52% 30%",
      yt: "VdGxnlLyI3w",
    },
  ],
  [
    {
      nome: "Capitão Biguá",
      papel: "Edição de curta-metragem",
      img: "bigua",
      foco: "56% 20%",
      yt: "yh8JXKg7rK8",
    },
  ],
  [
    {
      nome: "Elvare",
      papel: "Vídeo para redes",
      img: "elvare",
      yt: "QzabbElTeD0",
      alto: true,
    },
    {
      nome: "Gato Galáctico",
      papel: "Shorts",
      img: "gato-short",
      yt: "R_3C706SCMs",
      alto: true,
    },
  ],
  [
    {
      nome: "Prismágicos",
      papel: "Edição de série para YouTube",
      img: "prisma",
      foco: "40% 20%",
      yt: "Ouq1cpedRfY",
    },
  ],
  [
    {
      nome: "Gato Galáctico Show",
      papel: "Vídeo musical da turnê",
      img: "show",
      foco: "46% 6%",
      yt: "VjCzESI38OQ",
    },
  ],
  [
    {
      nome: "Pedra Branca",
      papel: "Edição e efeitos visuais",
      img: "pedra-sala",
      src: "/trabalhos/pedra.mp4",
    },
  ],
];

// One work per screen: each slides over the last, which sinks back (CSS, .telas)
export default function Mural() {
  const janela = useRef<HTMLDialogElement>(null);
  const [t, setT] = useState<Trabalho>();

  return (
    <>
      <ul className="telas" style={{ "--n": telas.length } as CSSProperties}>
        {telas.map((tela, i) => (
          <li
            key={i}
            style={{ "--i": i } as CSSProperties}
            // a covered screen is still "in view" for the browser: bring it back on keyboard focus
            onFocus={(e) => {
              if (!e.target.matches(":focus-visible")) return;
              const li = e.currentTarget;
              const lista = li.parentElement!.getBoundingClientRect();
              document.getElementById("scroller")!.scrollBy({
                top:
                  lista.top +
                  i * li.offsetHeight -
                  parseFloat(getComputedStyle(li).top),
                behavior: "instant",
              });
            }}
          >
            <div className="telas-corpo">
              {tela.map((obra) => (
                <button
                  key={obra.img}
                  type="button"
                  aria-label={`Assistir: ${obra.nome}, ${obra.papel}`}
                  data-alto={obra.alto}
                  className="obra group"
                  onClick={() => {
                    setT(obra);
                    janela.current!.showModal();
                  }}
                >
                  <img
                    src={`/trabalhos/${obra.img}.webp`}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: obra.foco }}
                  />
                  <span className="obra-pe">
                    <span>
                      {obra.nome}
                      <small>{obra.papel}</small>
                    </span>
                    <span className="obra-play">
                      Assistir
                      <Tecla>
                        <Play />
                      </Tecla>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <dialog
        ref={janela}
        aria-label={t ? `${t.nome}, ${t.papel}` : undefined}
        onClose={() => setT(undefined)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="janela m-auto max-h-none max-w-none"
      >
        <div className="cine" data-alto={t?.alto}>
          {t?.yt && (
            <iframe
              title={`${t.nome}, ${t.papel}`}
              src={`https://www.youtube-nocookie.com/embed/${t.yt}?autoplay=1&rel=0&playsinline=1`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
          {t?.src && <video src={t.src} controls autoPlay playsInline />}
        </div>
        <form method="dialog" className="mt-4 flex justify-center">
          <button className="vidro inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-white">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </>
  );
}
