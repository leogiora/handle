"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { Close, Tecla } from "./icons";

type Peca = readonly [src: string, alt: string, w: number, h: number];

// Artes finais aprovadas, uma pasta por cliente
const pastas: { nome: string; nota: string; tom: string; pecas: Peca[] }[] = [
  {
    nome: "Avery Dennison",
    nota: "Três expositores de 1,80 m para a linha AD PRO.",
    tom: "claro",
    pecas: [
      ["avery-1", "Expositor AD PRO New Generation", 343, 1200],
      ["avery-2", "Expositor AD PRO Neo Metallic", 343, 1200],
      ["avery-3", "Expositor AD PRO Ceramic Studio", 343, 1200],
    ],
  },
  {
    nome: "A-pro",
    nota: "Quatro expositores de 1,80 m para as linhas de película.",
    tom: "amarelo",
    pecas: [
      ["apro-1", "Expositor da linha Pro", 344, 1200],
      ["apro-2", "Expositor da linha Nano Carbon", 344, 1200],
      ["apro-3", "Expositor da linha Nano Ceramic", 344, 1200],
      ["apro-4", "Expositor da linha HP Metallic", 344, 1200],
    ],
  },
  {
    nome: "Armis",
    nota: "Boletins técnicos da linha Elite.",
    tom: "grafite",
    pecas: [
      ["armis-gloss", "Boletim técnico Elite Gloss", 777, 1100],
      ["armis-colors", "Boletim técnico Elite Colors", 777, 1100],
      ["armis-black", "Boletim técnico Elite Black", 777, 1100],
    ],
  },
];

// Three folders on the table. The pieces rise as they come into view; a click spreads them out
export default function Folder() {
  const [qual, setQual] = useState(0);
  const mesa = useRef<HTMLDialogElement>(null);
  const { nome, nota, pecas } = pastas[qual];

  return (
    <>
      <ul className="pastas">
        {pastas.map((p, i) => (
          <li key={p.nome} style={{ "--i": i } as React.CSSProperties}>
            <button
              type="button"
              aria-label={`Abrir a pasta ${p.nome}: ${p.pecas.length} peças`}
              onClick={() => {
                setQual(i);
                mesa.current!.showModal();
              }}
              className={`pasta pasta-${p.tom} group`}
            >
              <span className="pasta-tras" />
              {p.pecas.map((x, k) => (
                <img
                  key={x[0]}
                  src={`/trabalhos/${x[0]}.webp`}
                  alt=""
                  width={x[2]}
                  height={x[3]}
                  loading="lazy"
                  className="pasta-peca"
                  style={
                    {
                      "--n": k - (p.pecas.length - 1) / 2,
                      "--w": x[2] / x[3] > 0.5 ? "31%" : "21%",
                    } as React.CSSProperties
                  }
                />
              ))}
              <span className="pasta-frente">
                <span className="grid gap-1 text-left">
                  <b className="font-display text-[1.75rem] leading-tight font-semibold tracking-tight">
                    {p.nome}
                  </b>
                  <span className="text-pretty">{p.nota}</span>
                </span>
                <Tecla className="pasta-tecla" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={mesa}
        aria-label={`Pasta ${nome}`}
        onClick={(e) =>
          !(e.target as HTMLElement).closest("img, button") &&
          e.currentTarget.close()
        }
        className="janela mesa"
      >
        <div className="flex items-center justify-between gap-5 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] md:px-10">
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-tight lg:text-2xl xl:text-4xl">
              {nome}
            </h3>
            <p className="mt-1 text-white/80">{nota}</p>
          </div>
          <form method="dialog">
            <button
              aria-label="Fechar a pasta"
              className="vidro grid size-12 cursor-pointer place-items-center rounded-full"
            >
              <Close />
            </button>
          </form>
        </div>
        <ul key={qual} className="mesa-fila">
          {pecas.map((x, k) => (
            <li key={x[0]} style={{ "--i": k } as React.CSSProperties}>
              <img
                src={`/trabalhos/${x[0]}.webp`}
                alt={x[1]}
                width={x[2]}
                height={x[3]}
              />
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
