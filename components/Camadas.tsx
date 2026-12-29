"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useRef, useState } from "react";
import Alca from "./Alca";
import { usePorcento } from "./usePorcento";

// loudness of the real soundtrack of "meno-ano-novo", 56 slices
const som = [
  47, 31, 33, 48, 13, 51, 27, 25, 42, 41, 56, 45, 52, 46, 61, 40, 18, 100, 36,
  37, 58, 22, 36, 45, 65, 32, 32, 45, 18, 76, 57, 15, 24, 28, 55, 45, 34, 65,
  50, 41, 42, 35, 54, 42, 23, 60, 44, 52, 31, 39, 59, 33, 54, 50, 46, 52,
];

// back to front, all taken from the same finished video
const camadas = [
  ["Bruto", "O vídeo como sai do seu celular.", "bruto"],
  ["Cor", "Pele, luz e fundo no mesmo tom, do começo ao fim.", "cor"],
  ["B-roll", "A imagem que mostra o que a fala está dizendo.", "broll"],
  ["Legenda", "Acende na palavra, junto com a voz.", "legenda"],
  ["Trilha", "Música e efeitos por baixo da fala.", "trilha"],
] as const;

const suave = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const ABRE = 0.16;
const FECHA = 0.72;

// One video taken apart in space and put back together, then handed over with the grip on it
export default function Camadas() {
  const root = useRef<HTMLElement>(null);
  const [qual, setQual] = useState(-1); // -1 assembled, 5 handed over

  const mede = useCallback((p: number) => {
    const e = suave((p - 0.02) / ABRE) - suave((p - FECHA) / 0.13);
    // unchanged through most of the section, and then nothing is restyled
    const novo = e.toFixed(4);
    const estilo = root.current!.style;
    if (estilo.getPropertyValue("--e") !== novo)
      estilo.setProperty("--e", novo);
    const i = Math.floor(
      ((p - ABRE * 0.7) / (FECHA - ABRE * 0.7)) * camadas.length,
    );
    setQual(p < ABRE * 0.7 ? -1 : p > FECHA + 0.11 ? 5 : Math.min(4, i));
  }, []);
  usePorcento(root, mede);

  const textos = [
    [-1, "Um vídeo nosso, por dentro.", "Role e veja as camadas se separarem."],
    ...camadas.map(([n, t], i) => [i, n, t] as const),
    [
      5,
      "Agora arraste.",
      "De um lado, o que você grava. Do outro, o que a gente entrega.",
    ],
  ] as const;

  return (
    <section
      ref={root}
      id="por-dentro"
      aria-label="Um vídeo por dentro"
      className="camadas"
    >
      <div className="camadas-fixo">
        <div className="camadas-luz" aria-hidden />
        <ol className="camadas-textos">
          {textos.map(([i, n, t]) => (
            <li key={n} data-ativa={i === qual} data-passou={i < qual}>
              <h2 className="titulo-1">{n}</h2>
              <p className="mt-4 max-w-[26rem] text-lg text-pretty text-white/85 md:text-xl">
                {t}
              </p>
            </li>
          ))}
        </ol>
        <div className="camadas-cena">
          <div className="camadas-corpo" aria-hidden={qual !== 5}>
            {camadas.map(([n, , src], i) => (
              <div
                key={src}
                className={`camada camada-${src}`}
                data-ativa={i === qual}
                style={{ "--i": i } as React.CSSProperties}
              >
                {src === "trilha" ? (
                  <span className="camada-som">
                    {som
                      .filter((_, k) => k % 2)
                      .map((h, k) => (
                        <i key={k} style={{ height: `${h}%` }} />
                      ))}
                  </span>
                ) : (
                  <img src={`/cena/camada-${src}.webp`} alt="" loading="lazy" />
                )}
                <span className="camada-nome">{n}</span>
              </div>
            ))}
            <Alca ativa={qual === 5} />
          </div>
        </div>
      </div>
    </section>
  );
}
