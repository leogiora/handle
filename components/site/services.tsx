"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import Reveal from "@/components/reveal";
import { ScrollTrigger } from "@/lib/gsap";

type Service = {
  name: string;
  desc: string;
  lead: string;
  items: string[];
};

const SERVICES: Service[] = [
  {
    name: "Landing pages",
    desc: "Páginas de alta conversão, do conceito ao deploy.",
    lead: "Uma página com um objetivo: transformar visitante em cliente. Copy, design e código tratados como uma coisa só.",
    items: ["Estratégia de mensagem e estrutura", "Design responsivo e acessível", "Animações e microinterações", "Deploy + medição de conversão"],
  },
  {
    name: "Frontend dev",
    desc: "Interfaces rápidas, acessíveis e pixel-perfect.",
    lead: "Do protótipo ao produto: React, Next ou vanilla quando é o certo. Performance e acessibilidade não são opcionais.",
    items: ["React / Next.js / HTML puro", "Design system e componentes", "Core Web Vitals no verde", "Acessibilidade WCAG"],
  },
  {
    name: "Backend dev",
    desc: "APIs, banco e integrações que aguentam o tranco.",
    lead: "A parte invisível que não pode falhar: dados, autenticação, pagamentos e integrações bem feitas.",
    items: ["APIs REST / serverless", "Banco de dados e modelagem", "Auth, pagamentos, webhooks", "Deploy e observabilidade"],
  },
  {
    name: "UI/UX design",
    desc: "Identidade e fluxos pensados pra quem usa.",
    lead: "Design que resolve o problema antes de decorar. Pesquisa, protótipo e sistema visual coerente.",
    items: ["Wireframe e protótipo (Figma)", "Identidade visual e tokens", "Arquitetura de informação", "Handoff pronto pra dev"],
  },
  {
    name: "Edição de vídeo",
    desc: "Cortes, motion e som que prendem a atenção.",
    lead: "Do bruto ao publicável: ritmo, legendas, motion graphics e color para social, ads e institucional.",
    items: ["Reels, Shorts e YouTube", "Motion graphics e legendas", "Color e mixagem de áudio", "Versões por plataforma"],
  },
  {
    name: "Captação",
    desc: "Filmagem e foto com propósito de venda.",
    lead: "Imagem que combina com a marca e o funil — planejada pra render conteúdo por semanas, não por um post.",
    items: ["Roteiro e direção", "Filmagem e fotografia", "Iluminação e áudio", "Banco de conteúdo reaproveitável"],
  },
  {
    name: "Marketing digital",
    desc: "Tráfego, funil e mensagem que converte.",
    lead: "A landing e o vídeo prontos, falta levar gente certa até eles. Estratégia guiada por dado, não por achismo.",
    items: ["Tráfego pago (Meta / Google)", "Funil e páginas de captura", "SEO e conteúdo", "Dashboards e otimização"],
  },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const [scrollActive, setScrollActive] = useState<number | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const svc = open !== null ? SERVICES[open] : null;

  const openService = (i: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement;
    setOpen(i);
  };

  // Escape fecha, Tab fica preso no diálogo enquanto aberto, e o foco
  // volta pro botão que abriu ao fechar — por qualquer caminho (Escape,
  // clique no fundo, botão fechar ou o CTA lá dentro).
  useEffect(() => {
    if (open === null) return;

    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [open]);

  // Scroll-driven equivalent of the hover affordance below, so touch
  // devices (no hover) get the same "which service is this" signal
  // as the item crosses the center of the viewport. Skipped entirely
  // under prefers-reduced-motion — hover/click still fully work.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const triggers = itemRefs.current.map((el, i) => {
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 35%",
        onToggle: (self) => {
          if (self.isActive) setScrollActive(i);
        },
      });
    });

    return () => {
      triggers.forEach((t) => t?.kill());
    };
  }, []);

  return (
    <section id="servicos" className="section-invert">
      <div className="mx-auto max-w-[1240px] px-5 py-[clamp(90px,13vw,200px)] sm:px-14">
      <div className="mb-[clamp(48px,7vw,96px)]">
        <Reveal as="span" className="mb-6 block text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          001 — Serviços
        </Reveal>
        <Reveal>
          <h2 className="text-[clamp(30px,5.4vw,72px)] leading-[1.05] tracking-[-0.02em]">
            Sete disciplinas,
            <br />
            uma só responsabilidade.
          </h2>
        </Reveal>
      </div>

      <ul className="border-t border-border">
        {SERVICES.map((s, i) => {
          const isActive = scrollActive === i;
          return (
            <li key={s.name} ref={(el) => { itemRefs.current[i] = el; }}>
              <button
                onClick={() => openService(i)}
                className={clsx(
                  "group grid w-full grid-cols-[56px_1fr] items-baseline gap-6 border-b border-border py-[clamp(24px,3vw,40px)] text-left transition-[padding] duration-[400ms] ease-[var(--ease-lux)] hover:pl-6 sm:grid-cols-[80px_1fr_auto]",
                  isActive && "pl-6"
                )}
              >
                <span className="font-[family-name:var(--font-display)] text-[clamp(20px,3vw,32px)] leading-none tracking-[-0.01em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="col-start-2">
                  <span
                    className={clsx(
                      "block font-[family-name:var(--font-display)] text-[clamp(26px,4.4vw,54px)] leading-none tracking-[-0.02em] transition-colors duration-300",
                      isActive && "text-accent"
                    )}
                  >
                    {s.name}
                  </span>
                  <span className="mt-3 block max-w-[34ch] text-[15px] text-muted-foreground">{s.desc}</span>
                </span>
                <span className="col-start-3 hidden items-center gap-2 whitespace-nowrap text-[13px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:text-accent sm:inline-flex">
                  Ver
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      </div>

      <AnimatePresence>
        {svc && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(null)}
          >
            <div className="absolute inset-0 bg-foreground/30 backdrop-blur-[3px]" />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={svc.name}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ type: "spring", duration: 0.55, bounce: 0.12 }}
              className="relative w-full max-w-[620px] rounded-t-2xl border border-border bg-background p-[clamp(28px,5vw,48px)] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.4)] sm:rounded-2xl"
            >
              <button
                onClick={() => setOpen(null)}
                aria-label="Fechar"
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-border text-xl leading-none transition-colors hover:border-foreground"
              >
                ×
              </button>
              <span className="text-[13px] tracking-[0.12em] text-accent">
                {String(SERVICES.indexOf(svc) + 1).padStart(2, "0")} — Serviço
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(28px,5vw,44px)] tracking-[-0.02em]">
                {svc.name}
              </h3>
              <p className="mb-7 mt-4 text-[17px] text-[color:var(--color-ink-soft)]">{svc.lead}</p>
              <ul className="mb-8 border-t border-border">
                {svc.items.map((it) => (
                  <li key={it} className="flex items-baseline gap-3.5 border-b border-border py-3 text-[15px]">
                    <span className="text-accent">—</span>
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                onClick={() => setOpen(null)}
                className="group inline-flex items-center gap-2.5 border-b border-foreground pb-1 text-base"
              >
                Quero isso no meu projeto
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
