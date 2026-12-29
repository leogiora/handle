"use client";
import { useEffect, useRef, useState } from "react";
import { Close, PauseButton, Play } from "./icons";
import { useCalm } from "./useCalm";

// [função, nome, arquivo] — o nome é o cliente ou a obra; o arquivo é o fundo em /trabalhos
const trabalhos = [
  ["Edição e motion", "AndroClinic", "andro"],
  ["Design gráfico", "Avery, A-pro e Armis", "design"],
  ["Edição e motion", "Menopausa Cancelada", "meno"],
  ["Edição e efeitos visuais", "Pedra Branca", "pedra"],
] as const;

export default function Credits() {
  const [now, setNow] = useState(0);
  const calm = useCalm();
  const [choice, setChoice] = useState<boolean | null>(null); // null: follow the system
  const paused = choice ?? calm;
  const root = useRef<HTMLElement>(null);
  const reel = useRef<HTMLDialogElement>(null);

  // only the current clip plays, and only while the section is on screen
  useEffect(() => {
    if (paused) return;
    const v =
      root.current!.querySelectorAll<HTMLVideoElement>("[data-fundo]")[now];
    if (v.ended) v.currentTime = 0;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 },
    );
    io.observe(root.current!);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [now, paused]);

  const player = () => reel.current!.querySelector("video")!;

  return (
    <section
      ref={root}
      id="trabalhos"
      className="on-dark relative flex flex-col bg-ink text-white lg:min-h-[calc(100svh-4rem)]"
    >
      <div
        aria-hidden
        className="relative h-[46svh] overflow-clip lg:absolute lg:inset-0 lg:h-auto"
      >
        <div className="fundo-parallax absolute inset-0">
          {trabalhos.map(([, nome, src], i) => (
            <video
              key={nome}
              data-fundo
              src={`/trabalhos/${src}.mp4`}
              poster={`/trabalhos/${src}.jpg`}
              muted
              playsInline
              preload="none"
              tabIndex={-1}
              onEnded={() => setNow((i + 1) % trabalhos.length)}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-200 ${i === now ? "" : "opacity-0"}`}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-35% lg:bg-linear-to-r lg:from-ink lg:via-ink/90 lg:via-38% lg:to-72%" />
      </div>

      <div className="relative -mt-12 flex flex-1 flex-col justify-between gap-7 px-5 pb-16 md:px-[clamp(1.5rem,3.2vw,3.5rem)] lg:mt-0 lg:max-w-[62%] lg:gap-[2.5svh] lg:py-[4svh]">
        <div>
          <h2 className="titulo lg:max-w-[8em] lg:text-[clamp(2.25rem,min(4.6vw,7svh),4.5rem)]">
            Já passaram pela nossa ilha.
          </h2>
          <p className="mt-3 max-w-[34rem] text-lg text-white/85">
            Ilha de edição, em Florianópolis. Escolha um nome para ver o
            trabalho ao fundo.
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
          className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 self-stretch bg-gold px-6 font-display text-xl text-ink uppercase transition-transform active:scale-[0.98] sm:self-start"
        >
          <Play />
          Ver o demoreel com som
        </button>

        <ol>
          {trabalhos.map(([papel, nome], i) => (
            <li key={nome}>
              <button
                type="button"
                aria-pressed={i === now}
                onClick={() => setNow(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setNow(i)}
                className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-5 py-2 text-left lg:grid-cols-[13rem_1fr] lg:py-[0.25svh]"
              >
                <span className="order-2 text-sm text-white/75 group-aria-pressed:text-white lg:order-none lg:text-right lg:text-base">
                  {papel}
                </span>
                <span className="origin-left font-display text-[1.375rem] leading-tight uppercase transition group-hover:text-gold group-aria-pressed:text-gold lg:text-[clamp(1.375rem,min(2.5vw,4svh),2.25rem)] lg:group-aria-pressed:scale-[1.18]">
                  {nome}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <PauseButton
        paused={paused}
        className="top-4"
        onClick={() => setChoice(!paused)}
      />

      <dialog
        ref={reel}
        aria-label="Demoreel da Handle"
        onClose={() => player().pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="on-dark m-auto max-h-none max-w-none bg-transparent"
      >
        <video
          controls
          playsInline
          preload="none"
          className="block max-h-[calc(100dvh-7rem)] max-w-[94vw] bg-ink"
        >
          <source
            media="(orientation: portrait)"
            src="/trabalhos/demoreel-9x16.mp4"
          />
          <source src="/trabalhos/demoreel-16x9.mp4" />
        </video>
        <form method="dialog" className="mt-3 flex justify-center">
          <button className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 font-semibold text-white">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </section>
  );
}
