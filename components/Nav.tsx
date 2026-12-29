"use client";
import { useEffect, useState } from "react";
import { Arrow, Logo } from "./icons";

const links = [
  ["#trabalhos", "Trabalhos"],
  ["#como-funciona", "Como funciona"],
  ["#duvidas", "Dúvidas"],
] as const;

// A glass island floating over the page. On a phone it opens a full-screen menu
export default function Nav() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <header>
      <nav aria-label="Principal" className="ilha vidro" data-aberto={aberto}>
        <a
          href="#topo"
          onClick={() => setAberto(false)}
          aria-label="Handle, voltar ao topo"
          className="py-3"
        >
          <Logo className="h-5 w-auto md:h-6" />
        </a>
        <div className="hidden items-center md:flex">
          {links.map(([href, t]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {t}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <a
            href="#contato"
            onClick={() => setAberto(false)}
            className="ouro inline-flex min-h-11 items-center rounded-full px-5 font-medium max-[24.4rem]:px-3.5 max-[24.4rem]:text-[0.9375rem] whitespace-nowrap transition-[scale] duration-500 active:scale-[0.97]"
          >
            Diagnóstico gratuito
          </a>
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls="menu"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto(!aberto)}
            className="riscos grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 md:hidden"
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div
        id="menu"
        className="menu md:hidden"
        data-aberto={aberto}
        inert={!aberto}
      >
        {links.map(([href, t], i) => (
          <a
            key={href}
            href={href}
            onClick={() => setAberto(false)}
            style={{ "--i": i } as React.CSSProperties}
            className="titulo-2 flex items-center justify-between py-4"
          >
            {t}
            <Arrow />
          </a>
        ))}
      </div>
    </header>
  );
}
