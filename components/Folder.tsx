"use client";
import { useEffect, useRef, useState } from "react";
import { Close, Mark } from "./icons";

type Peca = readonly [src: string, alt: string, w: number, h: number];

// Artes finais aprovadas, uma pasta por cliente
const pastas: { nome: string; nota: string; pecas: Peca[] }[] = [
  {
    nome: "Avery Dennison",
    nota: "Três expositores de 1,80 m para a linha AD PRO.",
    pecas: [
      ["avery-1", "Expositor AD PRO New Generation", 343, 1200],
      ["avery-2", "Expositor AD PRO Neo Metallic", 343, 1200],
      ["avery-3", "Expositor AD PRO Ceramic Studio", 343, 1200],
    ],
  },
  {
    nome: "A-pro",
    nota: "Quatro expositores de 1,80 m para as linhas de película.",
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
    pecas: [
      ["armis-gloss", "Boletim técnico Elite Gloss", 777, 1100],
      ["armis-colors", "Boletim técnico Elite Colors", 777, 1100],
      ["armis-black", "Boletim técnico Elite Black", 777, 1100],
    ],
  },
];

export default function Folder() {
  const [qual, setQual] = useState(0);
  const [aberta, setAberta] = useState(false);
  const [zoom, setZoom] = useState<Peca>(pastas[0].pecas[0]);
  const mesa = useRef<HTMLDivElement>(null);
  const lupa = useRef<HTMLDialogElement>(null);
  const troca = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { nome, nota, pecas } = pastas[qual];

  // opens by itself the first time it is in full view
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setAberta(true);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(mesa.current!);
    return () => {
      io.disconnect();
      clearTimeout(troca.current);
    };
  }, []);

  const pegar = (i: number) => {
    clearTimeout(troca.current);
    if (i === qual) return setAberta(!aberta);
    setAberta(false); // put these back before taking the next folder
    troca.current = setTimeout(
      () => {
        setQual(i);
        troca.current = setTimeout(() => setAberta(true), 60);
      },
      aberta ? 520 : 0,
    );
  };

  // everything is sized from --H, the height of the tallest piece, so the open set always fits
  const alto = pecas[0][2] / pecas[0][3] < 0.5 ? 1 : 0.8;
  const largo = (pecas[0][2] / pecas[0][3]) * alto;
  const passo = largo + (alto === 1 ? 0.07 : 0.03);
  const total = passo * (pecas.length - 1) + largo;

  return (
    <>
      <div className="flex justify-center gap-1.5 px-5">
        {pastas.map((p, i) => (
          <button
            key={p.nome}
            type="button"
            aria-pressed={i === qual}
            onClick={() => pegar(i)}
            className="min-h-12 cursor-pointer bg-ink/10 px-4 font-display text-lg uppercase transition-colors hover:bg-ink/20 aria-pressed:bg-ink aria-pressed:text-gold md:px-7 md:text-xl"
          >
            {p.nome}
          </button>
        ))}
      </div>

      <div
        ref={mesa}
        data-aberta={aberta}
        style={
          {
            "--H": `min(66svh, 42rem, (100vw - 2.5rem) / ${total.toFixed(3)})`,
          } as React.CSSProperties
        }
        className="pasta group relative mt-8 h-[min(74svh,47rem,108vw)] overflow-x-clip"
      >
        <div className="pasta-corpo">
          <span aria-hidden className="pasta-fundo" />
          <span aria-hidden className="pasta-folha" />
          <ul>
            {pecas.map((p, i) => (
              <li
                key={p[0]}
                style={
                  {
                    "--x": `${((i - (pecas.length - 1) / 2) * passo).toFixed(3)}`,
                    "--i": i,
                    "--n": i - (pecas.length - 1) / 2,
                    "--r": `${[-2.2, 1.4, -1, 2.4][i]}deg`,
                    height: `calc(var(--H) * ${alto})`,
                  } as React.CSSProperties
                }
                className="pasta-peca"
              >
                <button
                  type="button"
                  tabIndex={aberta ? 0 : -1}
                  aria-label={`Ampliar: ${p[1]}`}
                  onClick={() => {
                    setZoom(p);
                    lupa.current!.showModal();
                  }}
                  className="block h-full cursor-zoom-in transition-transform hover:-translate-y-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/trabalhos/${p[0]}.webp`}
                    alt={p[1]}
                    width={p[2]}
                    height={p[3]}
                    loading="lazy"
                    className="h-full w-auto max-w-none"
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setAberta(!aberta)}
            aria-expanded={aberta}
            aria-label={`${aberta ? "Fechar" : "Abrir"} a pasta ${nome}`}
            className="pasta-capa"
          >
            <span className="pasta-rotulo">
              <span className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] uppercase">
                {nome}
              </span>
              <span className="mt-2 text-sm">{pecas.length} peças</span>
            </span>
            <span className="pasta-clipe">
              <Mark />
            </span>
          </button>
        </div>
      </div>
      <p role="status" className="mt-6 px-5 text-center text-lg text-balance">
        {nota}
      </p>

      <dialog
        ref={lupa}
        aria-label={zoom[1]}
        onClick={(e) => e.currentTarget.close()}
        className="on-dark m-auto max-h-none max-w-none bg-transparent"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/trabalhos/${zoom[0]}.webp`}
          alt={zoom[1]}
          width={zoom[2]}
          height={zoom[3]}
          className="mx-auto h-auto max-h-[calc(100dvh-7rem)] w-auto max-w-[94vw]"
        />
        <form method="dialog" className="mt-3 flex justify-center">
          <button className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 font-semibold text-white">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </>
  );
}
