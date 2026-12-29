"use client";
import { useEffect, useRef, useState } from "react";
import { PauseButton } from "./icons";
import { ANDLE, H } from "./marca";

const molde = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='36 32 184 192'><path fill-rule='evenodd' d='${H}'/></svg>`,
)}")`;

// Closing scene, uncovered as the page slides up. The H of the logo is a strip of film, so the
// demoreel plays inside it and stands in for the first letter of the name
export default function Rodape() {
  const video = useRef<HTMLVideoElement>(null);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    const v = video.current!;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calmo || parado) return v.pause();
    const olho = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    olho.observe(v);
    return () => olho.disconnect();
  }, [parado]);

  return (
    <footer className="rodape">
      <div className="rodape-alto">
        <p>
          Você grava.
          <br />A gente finaliza.
        </p>
        <nav aria-label="Rodapé">
          <a href="#trabalhos">Trabalhos</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#duvidas">Dúvidas</a>
          <a href="#contato">Diagnóstico gratuito</a>
        </nav>
      </div>
      <a
        href="#topo"
        aria-label="Handle, voltar ao topo"
        className="assinatura"
      >
        <span style={{ maskImage: molde }}>
          <video
            ref={video}
            src="/cena/reel-previa.mp4"
            poster="/cena/reel-previa.webp"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
          />
        </span>
        <svg viewBox="102 0 456 100" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d={ANDLE} />
        </svg>
      </a>
      <div className="rodape-pe">
        <span>Edição, motion e design. Florianópolis/SC</span>
        <span className="flex items-center gap-4">
          © {new Date().getFullYear()} Handle
          <PauseButton
            paused={parado}
            className="motion-reduce:hidden"
            onClick={() => setParado(!parado)}
          />
        </span>
      </div>
    </footer>
  );
}
