"use client";
import { useEffect, useState } from "react";
import {
  ChatCircleDots,
  FilmStrip,
  Path,
  Stack,
} from "@phosphor-icons/react/ssr";
import { Logo, Seta } from "./icons";

const links = [
  ["/trabalhos", "Trabalhos", FilmStrip],
  ["/#servicos", "Serviços", Stack],
  ["/#como-funciona", "Processo", Path],
  ["/#duvidas", "Dúvidas", ChatCircleDots],
] as const;

export default function Nav({ aqui }: { aqui?: string }) {
  const [aberto, setAberto] = useState(false);
  const [secao, setSecao] = useState(""); // the one being read, on the home page
  const [sobre, setSobre] = useState(""); // the one under the pointer or the keyboard
  const fecha = () => setAberto(false);
  // one tab always says its name: before any section it is the first, the works
  const lida = aqui ?? secao;
  const aba = sobre || lida || links[0][0];

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        const e = es.find((e) => e.isIntersecting);
        // #trabalhos on this page and /trabalhos are the same tab
        if (e)
          setSecao(
            links.find(
              ([h]) => h.replace("#", "") === `/${e.target.id}`,
            )?.[0] ?? "",
          );
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document
      .querySelectorAll("#topo, main section[id]:not(#contato)")
      .forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <header className="barra" data-aberto={aberto}>
      <div className="quadro barra-linha">
        <a href="/#topo" onClick={fecha} className="barra-logo">
          <Logo />
        </a>
        <nav
          aria-label="Principal"
          className="abas"
          onPointerLeave={() => setSobre("")}
          onBlur={() => setSobre("")}
        >
          {links.map(([href, t, Icone]) => (
            <a
              key={href}
              href={href}
              data-aberta={href === aba}
              aria-label={t}
              aria-current={
                href === aqui ? "page" : href === lida ? "location" : undefined
              }
              onPointerEnter={() => setSobre(href)}
              onFocus={() => setSobre(href)}
            >
              <Icone aria-hidden size={20} weight="bold" />
              <span>{t}</span>
            </a>
          ))}
        </nav>
        <a href="/#contato" onClick={fecha} className="btn btn-p">
          Diagnóstico gratuito
        </a>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto(!aberto)}
          className="riscos"
        >
          <span />
          <span />
        </button>
      </div>
      <nav id="menu" aria-label="Menu" className="menu" inert={!aberto}>
        {links.map(([href, t], i) => (
          <a
            key={href}
            href={href}
            onClick={fecha}
            aria-current={href === aqui ? "page" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          >
            {t}
            <Seta />
          </a>
        ))}
      </nav>
    </header>
  );
}
