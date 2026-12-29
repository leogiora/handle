"use client";
import { useRef } from "react";
import { Check, Mark, Warn } from "./icons";
import { usePorcento } from "./usePorcento";

// the same instant, raw on the left half of the file and finished on the right
const Quadro = ({
  lado,
  className = "",
}: {
  lado: "bruto" | "final";
  className?: string;
}) => (
  <div
    className={`bg-[url(/orbita/etapas.webp)] bg-size-[200%_auto] ${lado === "bruto" ? "bg-left" : "bg-right"} ${className}`}
  />
);

// quem faz o quê, na ordem
const etapas = [
  {
    quem: "Você",
    o: "Preenche o formulário",
    t: "30 segundos: seu nome, seu @ e o que você precisa.",
    cena: (
      <div aria-hidden className="grid w-full max-w-80 gap-2.5">
        {["Seu nome", "@seuperfil", "Edição de vídeos"].map((v, i) => (
          <div
            key={v}
            className="campo flex items-center justify-between rounded-full bg-white py-1.5 pr-1.5 pl-5 shadow-[0_12px_24px_-12px_rgb(90_60_0/0.45)]"
            style={{ "--i": i } as React.CSSProperties}
          >
            {v}
            <span className="rounded-full bg-gold p-2">
              <Check />
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    quem: "Handle",
    o: "Diagnóstico e 3 roteiros",
    t: "Em até 3 dias úteis, de graça: a análise do seu perfil e 3 roteiros para o seu nicho.",
    cena: (
      <div className="folhas w-full max-w-[27rem] text-[0.9375rem] text-ink">
        <div className="rounded-3xl bg-white p-5">
          <h4 className="font-semibold">Exemplo para uma dentista</h4>
          <ul className="mt-2 grid gap-1.5">
            {[
              "Bio sem chamada para agendar.",
              "Vídeos sem gancho nos primeiros 3 segundos.",
              "Postagens sem frequência definida.",
            ].map((x) => (
              <li key={x} className="flex items-start gap-2">
                <span className="mt-0.5">
                  <Warn />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-gold p-5">
          <h4 className="font-semibold">Um dos 3 roteiros</h4>
          <p className="mt-1.5 text-pretty">
            “3 sinais de que seu sorriso pede ajuda”: sensibilidade ao frio,
            gengiva que sangra, dor ao mastigar. Fecha com “Agende pelo link da
            bio”.
          </p>
        </div>
      </div>
    ),
  },
  {
    quem: "Você",
    o: "Envia o bruto",
    t: "Por link. Se ainda não gravou, a gente grava com você em Florianópolis.",
    cena: (
      <div aria-hidden className="tela relative w-44">
        <Quadro lado="bruto" className="aspect-9/16" />
        <div className="absolute inset-x-2 bottom-2 rounded-2xl bg-ink/85 p-3 text-sm text-white">
          video-01.mov
          <div className="mt-2 h-1.5 overflow-clip rounded-full bg-white/25">
            <div className="envio h-full origin-left rounded-full bg-gold" />
          </div>
        </div>
      </div>
    ),
  },
  {
    quem: "Handle",
    o: "Corte, legenda e motion",
    t: "Os primeiros vídeos chegam em até 7 dias.",
    cena: (
      <div
        aria-hidden
        className="flex w-full max-w-[27rem] items-center gap-5 max-sm:gap-3"
      >
        <div className="tela relative w-44 shrink-0 max-sm:w-32">
          <Quadro lado="bruto" className="aspect-9/16" />
          <Quadro lado="final" className="corte absolute inset-0" />
        </div>
        {/* video, legenda e trilha na linha do tempo */}
        <div className="grid flex-1 gap-2">
          {[
            ["bg-gold", [3, 5, 2]],
            ["bg-white", [2, 2, 3, 1]],
            ["bg-white/30", [14]],
          ].map(([cor, cortes], f) => (
            <div key={f} className="flex h-9 gap-1">
              {(cortes as number[]).map((n, j) => (
                <span
                  key={j}
                  className={`rounded-lg ${cor}`}
                  style={{ flexGrow: n }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    quem: "Você",
    o: "Aprova",
    t: "Nada sai sem o seu ok.",
    cena: (
      <div aria-hidden className="tela relative w-44">
        <Quadro lado="final" className="aspect-9/16" />
        <span className="selo absolute bottom-6 left-1/2 flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-lg font-semibold whitespace-nowrap">
          <Check />
          Aprovado
        </span>
      </div>
    ),
  },
  {
    quem: "Handle",
    o: "Entrega final",
    t: "Cada peça no formato certo, pronta para postar.",
    cena: (
      <div
        aria-hidden
        className="flex w-full max-w-[27rem] items-end justify-center gap-3 text-sm"
      >
        <div>
          <Quadro lado="final" className="tela aspect-9/16 w-36 max-sm:w-28" />
          <p className="mt-2">Reels, 9:16</p>
        </div>
        <div className="grid gap-4">
          <div>
            <div className="tela aspect-4/5 w-24 bg-[url(/orbita/avery.webp)] bg-size-[auto_100%] bg-position-[82%_0]" />
            <p className="mt-2">Feed, 4:5</p>
          </div>
          <div>
            <div className="tela aspect-video w-44 bg-[url(/orbita/sala2.webp)] bg-size-[200%_auto] bg-position-[100%_40%] max-sm:w-28" />
            <p className="mt-2">YouTube, 16:9</p>
          </div>
        </div>
      </div>
    ),
  },
] as const;
const N = etapas.length;

// The winding path: a sine that swings to the side of each card. The knob in the CSS (.trilho-pega)
// follows the same formula, so both must change together
const curva = Array.from({ length: N * 24 + 1 }, (_, i) => {
  const y = i / (N * 24);
  return `${(50 - 42 * Math.sin(y * Math.PI * N)).toFixed(2)},${(y * 100).toFixed(2)}`;
}).join(" ");

export default function Stepper() {
  // on the line alone, so a frame does not restyle the six cards
  const trilho = useRef<HTMLDivElement>(null);
  usePorcento(trilho, undefined, 0.62);

  return (
    <section id="como-funciona" className="folha-amarela">
      <h2 className="titulo-1 mx-auto px-5 text-center">
        Você faz três coisas. <br className="max-sm:hidden" />O resto é com a
        gente.
      </h2>
      <div className="caminho">
        <div ref={trilho} aria-hidden className="trilho">
          {["trilho-base", "trilho-feito"].map((c) => (
            <svg
              key={c}
              className={c}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline points={curva} vectorEffect="non-scaling-stroke" />
            </svg>
          ))}
          <span className="trilho-pega">
            <Mark />
          </span>
        </div>
        <ol>
          {etapas.map(({ quem, o, t, cena }) => (
            <li key={o} data-quem={quem}>
              <article className="etapa">
                <div>
                  <p className="etapa-quem">{quem}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.625rem,2.4vw,2.25rem)] leading-[1.08] font-semibold tracking-tight text-balance">
                    {o}
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-pretty opacity-85">
                    {t}
                  </p>
                </div>
                <div className="etapa-cena">{cena}</div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
