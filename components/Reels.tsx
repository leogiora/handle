"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, Play } from "./icons";

const reels = [
  {
    src: "andro-tempo",
    nome: "AndroClinic",
    feito: "Barras e listas que se completam conforme o médico explica.",
  },
  {
    src: "meno-live",
    nome: "Menopausa Cancelada",
    feito: "Corte de uma live, com número grande na tela e cenas de apoio.",
  },
  {
    src: "andro-roma",
    nome: "AndroClinic em Roma",
    feito: "O Coliseu vira o gancho do anúncio, em tela dividida.",
  },
  {
    src: "meno-ano-novo",
    nome: "Menopausa Cancelada",
    feito:
      "Legenda que acende na palavra, tela dividida e etiquetas no ritmo de quem fala.",
  },
  {
    src: "andro-milao",
    nome: "AndroClinic em Milão",
    feito: "A catedral abre o anúncio, e as cenas de apoio contam o resto.",
  },
  {
    src: "andro-cidade",
    nome: "AndroClinic",
    feito:
      "A mensagem do paciente, a contagem e o mapa do Brasil entram junto com a fala.",
  },
  {
    src: "andro-lista",
    nome: "AndroClinic",
    feito: "A lista se marca sozinha enquanto o médico conta.",
  },
];
const MEIO = 3;

// A curved row of screens: the one in the middle faces you, the others turn away (CSS, .parede)
export default function Reels() {
  const fila = useRef<HTMLUListElement>(null);
  const [qual, setQual] = useState(MEIO);
  const [tocando, setTocando] = useState("");

  const ir = (i: number, behavior: ScrollBehavior = "smooth") => {
    const ul = fila.current!;
    const li = ul.children[
      Math.min(reels.length - 1, Math.max(0, i))
    ] as HTMLElement;
    ul.scrollTo({
      left: li.offsetLeft + li.offsetWidth / 2 - ul.clientWidth / 2,
      behavior,
    });
  };
  useEffect(() => ir(MEIO, "instant"), []);

  return (
    <>
      <ul
        ref={fila}
        className="parede"
        onScroll={(e) => {
          const ul = e.currentTarget;
          const c = ul.scrollLeft + ul.clientWidth / 2;
          const d = [...ul.children].map((li) =>
            Math.abs(
              (li as HTMLElement).offsetLeft +
                (li as HTMLElement).offsetWidth / 2 -
                c,
            ),
          );
          setQual(d.indexOf(Math.min(...d)));
        }}
        // one soundtrack at a time
        onPlayCapture={(e) => {
          for (const v of e.currentTarget.querySelectorAll("video"))
            if (v !== e.target) v.pause();
        }}
      >
        {reels.map(({ src, nome, feito }, i) => (
          <li key={src}>
            <div className="moldura">
              <div className="relative overflow-clip rounded-[1.375rem]">
                <video
                  controls={tocando === src}
                  playsInline
                  preload="none"
                  poster={`/trabalhos/${src}.webp`}
                  src={`/trabalhos/${src}.mp4`}
                  aria-label={`Vídeo completo: ${nome}`}
                  className="aspect-9/16 w-full bg-ink object-cover"
                />
                {tocando !== src && (
                  <button
                    type="button"
                    aria-label={`Tocar vídeo: ${nome}. ${feito}`}
                    onClick={(e) => {
                      ir(i);
                      setTocando(src);
                      const v = e.currentTarget
                        .previousElementSibling as HTMLVideoElement;
                      v.play().catch(() => {});
                    }}
                    className="group absolute inset-0 grid cursor-pointer place-items-center"
                  >
                    <span className="ouro grid size-16 place-items-center rounded-full transition-[scale] duration-500 group-hover:scale-110 group-active:scale-95">
                      <Play />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-8 flex max-w-[40rem] items-center justify-between gap-5 px-5">
        <button
          type="button"
          aria-label="Vídeo anterior"
          disabled={qual === 0}
          onClick={() => ir(qual - 1)}
          className="vidro grid size-12 shrink-0 cursor-pointer place-items-center rounded-full transition-[scale,opacity] duration-500 active:scale-90 disabled:opacity-35 [&>svg]:rotate-180"
        >
          <Arrow />
        </button>
        <div role="status" className="min-h-24 text-center">
          <h3 className="font-display text-2xl font-semibold tracking-tight">
            {reels[qual].nome}
          </h3>
          <p className="mt-1.5 text-balance text-white/80">
            {reels[qual].feito}
          </p>
        </div>
        <button
          type="button"
          aria-label="Próximo vídeo"
          disabled={qual === reels.length - 1}
          onClick={() => ir(qual + 1)}
          className="vidro grid size-12 shrink-0 cursor-pointer place-items-center rounded-full transition-[scale,opacity] duration-500 active:scale-90 disabled:opacity-35"
        >
          <Arrow />
        </button>
      </div>
    </>
  );
}
