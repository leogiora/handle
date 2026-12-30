"use client";
import { useEffect, useRef } from "react";
import { molde } from "./icons";

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

// The loading screen: works flick by inside the H of the logo until the page is ready, then the H
// opens up and becomes the reel of the hero. The script in layout.tsx shows it (html[data-abre])
// once per visit, and CSS takes it away on its own if this never runs.
export default function Abertura() {
  const fundo = useRef<HTMLDivElement>(null);
  const h = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raiz = document.documentElement;
    let vivo = true;
    const abre = async () => {
      if (!("abre" in raiz.dataset)) return;
      const reel = document.getElementById("demoreel")!;
      const video = reel.querySelector("video")!;
      const capa = new Image();
      capa.src = video.poster;
      await Promise.race([
        Promise.all([
          espera(1300),
          document.fonts.ready,
          capa.decode().catch(() => {}),
        ]),
        espera(3500),
      ]);
      if (!vivo) return;

      const de = h.current!.getBoundingClientRect();
      const para = reel.getBoundingClientRect();
      const el = h.current!;
      // solid part of the H around its centre, as a share of its height: 100/192 wide, 40/192 tall
      const cheio = Math.max((para.width * 192) / 96, (para.height * 192) / 38);
      el.dataset.solta = "";
      Object.assign(el.style, {
        left: `${para.left}px`,
        top: `${para.top}px`,
        width: `${para.width}px`,
        height: `${para.height}px`,
      });
      const dx = de.left + de.width / 2 - para.left - para.width / 2;
      const dy = de.top + de.height / 2 - para.top - para.height / 2;
      const easing = "cubic-bezier(0.76, 0, 0.18, 1)";
      const both = { fill: "both", easing } as const;
      const voo = el.animate(
        [
          { translate: `${dx}px ${dy}px`, maskSize: `auto ${de.height}px` },
          { translate: "0 0", maskSize: `auto ${cheio}px` },
        ],
        { duration: 1000, ...both },
      );
      el.firstElementChild!.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 260,
        delay: 180,
        ...both,
      });
      fundo.current!.animate(
        [{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 100% 0)" }],
        { duration: 850, delay: 150, ...both },
      );
      document
        .querySelectorAll(".barra-linha, .topo-texto > *, .clientes")
        .forEach((x, i) =>
          x.animate(
            [
              { opacity: 0, translate: "0 1.75rem" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 900,
              delay: 520 + i * 80,
              fill: "backwards",
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            },
          ),
        );
      await voo.finished;
      video.currentTime = 0;
      delete raiz.dataset.abre;
    };
    abre();
    return () => {
      vivo = false;
    };
  }, []);

  return (
    <div className="abertura" aria-hidden>
      <div ref={fundo} className="abertura-fundo" />
      <div ref={h} className="abertura-h" style={{ maskImage: molde }}>
        <div className="abertura-tira" />
      </div>
    </div>
  );
}
