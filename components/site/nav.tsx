"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  ["Serviços", "#servicos"],
  ["Trabalho", "#trabalho"],
  ["Processo", "#processo"],
  ["Contato", "#contato"],
] as const;

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="flex items-center gap-8 px-5 py-5 sm:px-14">
        <a href="#top" className="font-[family-name:var(--font-display)] text-xl tracking-tight">
          HANDLE<sup className="text-[0.5em] -top-[0.7em] relative">®</sup>
        </a>
        <nav aria-label="Principal" className="ml-auto hidden gap-7 text-sm text-[color:var(--color-ink-soft)] sm:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="group relative">
              {label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-foreground transition-transform duration-300 ease-[var(--ease-lux)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="ml-auto rounded-full border border-border px-4 py-2 text-sm transition-colors duration-300 hover:border-foreground sm:ml-0"
        >
          Iniciar conversa <span aria-hidden>→</span>
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border sm:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute inset-x-0 top-0 h-px bg-foreground transition-transform duration-300 ${mobileOpen ? "translate-y-[6px] rotate-45" : ""}`}
            />
            <span
              className={`absolute inset-x-0 bottom-0 h-px bg-foreground transition-transform duration-300 ${mobileOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="menu-mobile"
            aria-label="Principal (mobile)"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden border-t border-border/60 bg-background sm:hidden"
          >
            <ul className="flex flex-col px-5">
              {LINKS.map(([label, href]) => (
                <li key={href} className="border-b border-border last:border-b-0">
                  <a href={href} onClick={() => setMobileOpen(false)} className="block py-4 text-lg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
