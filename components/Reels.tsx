"use client";

const reels = [
  {
    src: "andro-cidade",
    nome: "AndroClinic",
    feito:
      "A mensagem do paciente, a contagem e o mapa do Brasil entram junto com a fala.",
  },
  {
    src: "meno-ano-novo",
    nome: "Menopausa Cancelada",
    feito:
      "Legenda que acende na palavra, tela dividida e etiquetas no ritmo de quem fala.",
  },
  {
    src: "andro-tempo",
    nome: "AndroClinic",
    feito: "Barras e listas que se completam conforme o médico explica.",
  },
];

export default function Reels() {
  return (
    <ul
      className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:mx-0 md:grid md:grid-cols-[repeat(3,minmax(0,27rem))] md:justify-between md:gap-8 md:overflow-visible md:p-0"
      // one soundtrack at a time
      onPlayCapture={(e) => {
        for (const v of e.currentTarget.querySelectorAll("video"))
          if (v !== e.target) v.pause();
      }}
    >
      {reels.map(({ src, nome, feito }, i) => (
        <li
          key={src}
          // the middle column travels further than its neighbours
          style={
            { "--d": ["1.5rem", "6rem", "3rem"][i] } as React.CSSProperties
          }
          className="pista w-[74vw] shrink-0 snap-start sm:w-[44vw] md:w-auto"
        >
          <video
            controls
            playsInline
            preload="none"
            poster={`/trabalhos/${src}.webp`}
            src={`/trabalhos/${src}.mp4`}
            aria-label={`Vídeo completo: ${nome}`}
            className="aspect-9/16 w-full bg-ink object-cover"
          />
          <h3 className="mt-4 font-display text-2xl uppercase">{nome}</h3>
          <p className="mt-1 max-w-[30ch] text-pretty">{feito}</p>
        </li>
      ))}
    </ul>
  );
}
