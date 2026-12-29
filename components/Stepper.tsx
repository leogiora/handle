"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Mark, Warn } from "./icons";

// quem faz o quê, na ordem
const etapas = [
  {
    quem: "Você",
    o: "Preenche o formulário",
    t: "30 segundos: seu nome, seu @ e o que você precisa.",
  },
  {
    quem: "Handle",
    o: "Diagnóstico e 3 roteiros",
    t: "Em até 3 dias úteis, de graça: a análise do seu perfil e 3 roteiros para o seu nicho.",
  },
  {
    quem: "Você",
    o: "Envia o bruto",
    t: "Por link. Se ainda não gravou, a gente grava com você em Florianópolis.",
  },
  {
    quem: "Handle",
    o: "Corte, legenda e motion",
    t: "Os primeiros vídeos chegam em até 7 dias.",
  },
  { quem: "Você", o: "Aprova", t: "Nada sai sem o seu ok." },
  {
    quem: "Handle",
    o: "Entrega final",
    t: "Cada peça no formato certo, pronta para postar.",
  },
] as const;
const N = etapas.length;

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

const cenas = [
  <div key="form" aria-hidden className="grid w-full max-w-96 gap-3">
    {["Seu nome", "@seuperfil", "Edição de vídeos"].map((v, i) => (
      <div
        key={v}
        className="campo flex items-center justify-between border border-white/35 px-4 py-3 md:text-lg"
        style={{ "--i": i } as React.CSSProperties}
      >
        {v}
        <span className="bg-gold p-1 text-ink">
          <Check />
        </span>
      </div>
    ))}
  </div>,

  <div
    key="exemplo"
    className="w-full max-w-[30rem] text-ink lg:flex lg:max-w-[48rem] lg:items-start"
  >
    <div className="bg-mist p-4 md:p-6 lg:flex-1">
      <h4 className="font-semibold">Exemplo para uma dentista</h4>
      <ul className="mt-2 grid gap-1.5 text-sm md:text-base">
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
    <div className="relative -mt-2 ml-[12%] bg-gold p-4 md:-mt-3 md:p-6 lg:mt-10 lg:-ml-4 lg:flex-1">
      <h4 className="font-semibold">Um dos 3 roteiros</h4>
      <p className="mt-2 text-sm text-pretty md:text-base">
        “3 sinais de que seu sorriso pede ajuda”: sensibilidade ao frio, gengiva
        que sangra, dor ao mastigar. Fecha com “Agende pelo link da bio”.
      </p>
    </div>
  </div>,

  <div key="bruto" aria-hidden className="grid h-full justify-items-center">
    <div className="relative aspect-9/16 h-full max-h-[26rem]">
      <Quadro lado="bruto" className="size-full" />
      <div className="absolute inset-x-0 bottom-0 bg-ink/85 p-3 text-sm">
        video-01.mov
        <div className="mt-2 h-1.5 bg-white/25">
          <div className="envio h-full origin-left bg-gold" />
        </div>
      </div>
    </div>
  </div>,

  <div
    key="corte"
    aria-hidden
    className="flex h-full max-h-[27rem] w-full max-w-[42rem] items-center justify-center gap-4 md:gap-8"
  >
    <div className="relative aspect-9/16 h-full">
      <Quadro lado="bruto" className="size-full" />
      <Quadro lado="final" className="corte absolute inset-0" />
    </div>
    {/* video, legenda e trilha na linha do tempo */}
    <div className="grid flex-1 gap-1.5">
      {[
        ["bg-gold", [3, 5, 2, 4]],
        ["bg-mist", [2, 2, 3, 1, 4, 2]],
        ["bg-white/35", [14]],
      ].map(([cor, cortes], f) => (
        <div key={f} className="flex h-7 gap-1 md:h-10">
          {(cortes as number[]).map((n, j) => (
            <span key={j} className={cor as string} style={{ flexGrow: n }} />
          ))}
        </div>
      ))}
    </div>
  </div>,

  <div key="ok" aria-hidden className="grid h-full justify-items-center">
    <div className="relative aspect-9/16 h-full max-h-[26rem]">
      <Quadro lado="final" className="size-full" />
      <span className="selo absolute top-[58%] left-1/2 flex items-center gap-2 bg-gold px-5 py-3 font-display text-2xl whitespace-nowrap text-ink uppercase md:text-3xl">
        <Check />
        Aprovado
      </span>
    </div>
  </div>,

  // one height drives the three formats, so they always fit the panel
  <div
    key="entrega"
    aria-hidden
    className="@container-size grid size-full place-items-center text-sm"
  >
    <div className="flex gap-3 [--h:min(100cqh-2rem,74cqw,24rem)] md:gap-4">
      <div>
        <Quadro lado="final" className="aspect-9/16 h-(--h)" />
        <p className="mt-1.5">Reels, 9:16</p>
      </div>
      <div className="flex flex-col justify-between">
        <div>
          <div className="aspect-4/5 h-[calc(var(--h)*0.44)] bg-[url(/orbita/avery.webp)] bg-size-[auto_100%] bg-position-[82%_0]" />
          <p className="mt-1.5">Feed, 4:5</p>
        </div>
        <div>
          <div className="aspect-video h-[calc(var(--h)*0.4)] bg-[url(/orbita/sala2.webp)] bg-size-[200%_auto] bg-position-[100%_40%]" />
          <p className="mt-1.5">YouTube, 16:9</p>
        </div>
      </div>
    </div>
  </div>,
];

// The section holds still while the page scrolls through the six steps of an edit timeline
export default function Stepper() {
  const root = useRef<HTMLElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const scroller = document.getElementById("scroller")!;
    const read = () => {
      const r = el.getBoundingClientRect();
      const run = r.height - scroller.clientHeight;
      const p = Math.min(1, Math.max(0, -r.top / run));
      el.style.setProperty("--p", String(p));
      setNow(Math.min(N - 1, Math.floor(p * N)));
    };
    read();
    scroller.addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      scroller.removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, []);

  const go = (i: number) => {
    const el = root.current!;
    const scroller = document.getElementById("scroller")!;
    const run = el.offsetHeight - scroller.clientHeight;
    scroller.scrollTo({
      top:
        scroller.scrollTop +
        el.getBoundingClientRect().top +
        (run * (i + 0.5)) / N,
    });
  };

  return (
    <section
      ref={root}
      id="como-funciona"
      className="bg-gold"
      style={{ height: `${100 + N * 55}svh` }}
    >
      <div className="sticky top-0 mx-auto flex h-svh max-w-[120rem] flex-col gap-5 px-5 pt-[calc(4rem+2.5svh+env(safe-area-inset-top))] pb-[3svh] md:gap-[3.5svh] md:px-[clamp(1.5rem,3.2vw,3.5rem)] md:pt-[calc(4rem+4svh)] md:pb-[5svh]">
        <h2 className="titulo text-[clamp(2rem,min(5vw,7.5svh),4.5rem)] md:leading-[1.15]">
          Você faz três coisas. O resto é com a gente.
        </h2>

        <div className="regua relative mt-6 md:mt-4">
          <ol className="grid grid-cols-6 grid-rows-2 border-y-2 border-ink">
            {etapas.map(({ quem, o }, i) => (
              <li
                key={o}
                style={{ gridColumn: i + 1, gridRow: quem === "Você" ? 1 : 2 }}
              >
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === now ? "step" : undefined}
                  className="flex h-11 w-full cursor-pointer items-center gap-2 bg-ink/12 px-2 text-left leading-tight font-medium transition-colors hover:bg-ink/25 aria-[current=step]:bg-ink aria-[current=step]:text-gold lg:h-[clamp(2.75rem,8svh,4rem)] lg:px-4"
                >
                  {/* above the playhead line */}
                  <span className="relative z-10 font-display text-lg">
                    {i + 1}
                  </span>
                  <span className="sr-only z-10 lg:not-sr-only lg:relative">
                    {o}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <span aria-hidden className="cabeca">
            <Mark />
          </span>
        </div>

        <div className="on-dark grid min-h-0 flex-1 grid-rows-[auto_1fr] bg-ink text-white md:grid-cols-[1fr_1.35fr] md:grid-rows-1">
          <ol className="grid content-start p-5 md:content-end md:p-[clamp(1.5rem,3vw,3rem)]">
            {etapas.map(({ quem, o, t }, i) => (
              <li
                key={o}
                className={`col-start-1 row-start-1 self-start transition-[opacity,translate] md:self-end ${i === now ? "delay-150 duration-500" : `duration-150 ${i < now ? "-translate-y-4" : "translate-y-4"} opacity-0`}`}
              >
                <p className="text-gold">{quem}</p>
                <h3 className="mt-1 font-display text-[clamp(1.75rem,min(3.4vw,6svh),3.5rem)] leading-[1.15] text-balance uppercase">
                  {o}
                </h3>
                <p className="mt-2 max-w-[34ch] text-pretty text-white/85 md:mt-3 md:text-lg">
                  {t}
                </p>
              </li>
            ))}
          </ol>
          <div className="relative min-h-0 overflow-clip bg-raw">
            {cenas.map((cena, i) => (
              <div
                key={i}
                data-ativa={i === now}
                className={`cena absolute inset-0 grid place-items-center p-4 transition-[opacity,translate] md:p-[clamp(1rem,2.5vw,2.5rem)] ${i === now ? "delay-150 duration-500" : `duration-150 ${i < now ? "-translate-y-8" : "translate-y-8"} opacity-0`}`}
              >
                {cena}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
