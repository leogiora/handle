"use client";

import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 0.61, 0.36, 1] as [number, number, number, number];

const line: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1, ease: EASE, delay: 0.15 + i * 0.12 },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: 0.55 + i * 0.12 },
  }),
};

export default function Hero() {
  return (
    <section className="relative mx-auto flex min-h-svh max-w-[1240px] flex-col justify-center px-5 pb-16 pt-36 sm:px-14">
      <motion.p
        variants={fade}
        custom={0}
        initial="hidden"
        animate="show"
        className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground"
      >
        Estúdio digital independente
      </motion.p>

      <h1 className="mt-6 text-[clamp(38px,8.2vw,118px)] leading-[1.02] tracking-[-0.03em]">
        {["Design, código e imagem", "feitos com  a mesma mão."].map((text, i) => (
          <span key={i} className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
            <motion.span variants={line} custom={i} initial="hidden" animate="show" className="block">
              {i === 1 ? (
                <>
                  feitos com{" "}
                  <em className="relative inline-block">
                    a mesma mão.
                    <svg
                      aria-hidden
                      viewBox="0 0 300 20"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-[0.22em] w-full sm:-bottom-2"
                    >
                      <motion.path
                        d="M2,12 C40,3 70,19 110,10 C150,1 190,17 230,9 C255,4 276,13 298,7"
                        stroke="currentColor"
                        strokeWidth={7}
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}
                      />
                    </svg>
                  </em>
                </>
              ) : (
                text
              )}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-[clamp(40px,6vw,72px)] flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <motion.div
          variants={fade}
          custom={1}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10"
        >
          <p className="max-w-[42ch] text-[clamp(16px,1.4vw,19px)] text-[color:var(--color-ink-soft)]">
            Landing pages, produtos web, identidade, vídeo e marketing — um estúdio só, do
            primeiro traço ao no ar.
          </p>
          <div className="flex shrink-0 items-baseline gap-2.5 border-l border-border pl-6">
            <span className="font-[family-name:var(--font-display)] text-[clamp(30px,3.4vw,42px)] leading-none text-accent">
              5
            </span>
            <span className="max-w-[9ch] text-[11px] uppercase leading-tight tracking-[0.14em] text-muted-foreground">
              anos de estúdio
            </span>
          </div>
        </motion.div>
        <motion.div
          variants={fade}
          custom={2}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-3"
        >
          <a
            href="#contato"
            className="group inline-flex items-center gap-2.5 border-b border-foreground pb-1 text-base"
          >
            Começar um projeto
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
          <a href="#servicos" className="text-[15px] text-muted-foreground transition-colors hover:text-foreground">
            Ver o que faço
          </a>
        </motion.div>
      </div>
    </section>
  );
}
