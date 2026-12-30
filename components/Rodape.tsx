"use client";
import { useEffect, useRef } from "react";
import { molde } from "./icons";
import { ANDLE } from "./marca";
import { useCalm } from "./useCalm";

// The closing line of the page: the H of the logo is a strip of film, so the reel plays inside it
// and stands in for the first letter of the name
export default function Rodape() {
  const video = useRef<HTMLVideoElement>(null);
  const calmo = useCalm();

  useEffect(() => {
    const v = video.current!;
    if (calmo) return;
    const olho = new IntersectionObserver(([e]) =>
      e.isIntersecting ? void v.play().catch(() => {}) : v.pause(),
    );
    olho.observe(v);
    return () => olho.disconnect();
  }, [calmo]);

  return (
    <footer className="rodape quadro">
      <div className="rodape-pe">
        <span>Edição, motion e design. Florianópolis/SC</span>
        <nav aria-label="Rodapé">
          <a href="/trabalhos">Trabalhos</a>
          <a href="/#servicos">Serviços</a>
          <a href="/#como-funciona">Como funciona</a>
          <a href="/#duvidas">Dúvidas</a>
          <a href="/#contato">Contato</a>
        </nav>
        <span>© {new Date().getFullYear()} Handle</span>
      </div>
      <a
        href="/#topo"
        aria-label="Handle, voltar ao topo"
        className="assinatura"
      >
        <span style={{ maskImage: molde }}>
          <video
            ref={video}
            src="/cena/topo.mp4"
            poster="/cena/topo.webp"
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
    </footer>
  );
}
