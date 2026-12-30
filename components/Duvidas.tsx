"use client";
import { useState } from "react";
import {
  CalendarCheck,
  Clock,
  Confetti,
  DeviceMobile,
  VideoCamera,
} from "@phosphor-icons/react/ssr";
import { Mark } from "./icons";

const faq = [
  [
    DeviceMobile,
    "Gravei no celular. Serve?",
    "Serve. Cortes, legendas, trilha e tratamento de cor entram na edição.",
  ],
  [
    Clock,
    "Em quanto tempo recebo os vídeos?",
    "Os primeiros vídeos editados chegam em até 7 dias depois que você envia o material.",
  ],
  [
    VideoCamera,
    "Ainda não tenho nada gravado. E agora?",
    "A gente grava com você, no seu espaço ou em locações por Florianópolis. Levamos luz e áudio, e dirigimos você na frente da câmera.",
  ],
  [
    CalendarCheck,
    "Vocês também postam?",
    "Se você quiser. No trabalho mensal, nós cuidamos da postagem e você só aprova.",
  ],
  [
    Confetti,
    "Vocês filmam eventos?",
    "Sim: casamentos, 15 anos e aniversários. Conte o que você precisa pelo formulário.",
  ],
] as const;

// the wires, in px at 16px/rem: rows of 52 with gaps of 10 (same numbers in .fios, globals.css)
const L = 176;
const fio = (i: number) => `M0 ${i * 62 + 26}Q${L * 0.5} 150 ${L} 150`;

const Luz = ({
  d,
  tipo = "",
  atraso = 0,
}: {
  d: string;
  tipo?: string;
  atraso?: number;
}) =>
  ["luz-rastro", ""].map((c) => (
    <path
      key={c}
      className={`luz ${tipo} ${c}`}
      d={d}
      pathLength={100}
      style={{ animationDelay: `${atraso}s` }}
    />
  ));

// Every question is wired to the handle; the chosen one sends its light through to the answer
export default function Duvidas() {
  const [ativa, setAtiva] = useState(0);
  const troca = (i: number) =>
    // side by side there is always an answer on show; as an accordion the open one can close
    setAtiva(
      i === ativa && matchMedia("(max-width: 67.99rem)").matches ? -1 : i,
    );

  return (
    <div className="fios">
      <span className="fios-h" aria-hidden>
        <Mark />
      </span>
      <svg
        className="fios-entrada"
        viewBox={`0 0 ${L} 300`}
        fill="none"
        aria-hidden
      >
        {faq.map(([, q], i) => (
          <g key={q}>
            <path className="fio" d={fio(i)} />
            <Luz d={fio(i)} atraso={i * -2.3} />
          </g>
        ))}
        {ativa >= 0 && (
          <g key={ativa}>
            <path className="fio-aceso" d={fio(ativa)} pathLength={100} />
            <Luz d={fio(ativa)} tipo="luz-entra" />
          </g>
        )}
      </svg>
      <svg className="fios-saida" viewBox="0 0 72 8" fill="none" aria-hidden>
        <path className="fio-aceso" d="M0 4H72" pathLength={100} />
        <Luz key={ativa} d="M0 4H72" tipo="luz-sai" />
      </svg>
      <ul>
        {faq.map(([Icone, q, a], i) => (
          <li key={q} data-ativa={i === ativa}>
            <h3>
              <button
                type="button"
                aria-expanded={i === ativa}
                aria-controls={`resposta-${i}`}
                onClick={() => troca(i)}
              >
                <span className="no">
                  <Icone aria-hidden size={20} weight="bold" />
                </span>
                {q}
              </button>
            </h3>
            <div id={`resposta-${i}`} className="resposta">
              <p>{a}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
