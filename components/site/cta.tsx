import Reveal from "@/components/reveal";

export default function Cta() {
  return (
    <section
      id="contato"
      className="mx-auto flex max-w-[1240px] flex-col items-center px-5 py-[clamp(90px,13vw,200px)] text-center sm:px-14"
    >
      <Reveal as="span" className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
        004 — Contato
      </Reveal>
      <Reveal>
        <h2 className="my-6 text-[clamp(38px,8vw,104px)] font-light leading-[1.02] tracking-[-0.03em]">
          Vamos tirar
          <br />
          sua ideia do papel?
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mb-11 max-w-[44ch] text-[clamp(16px,1.4vw,19px)] text-[color:var(--color-ink-soft)]">
          Conte o objetivo em duas linhas. Respondo com um caminho e um prazo.
        </p>
      </Reveal>
      <Reveal delay={0.14}>
        <a
          href="mailto:leogiora@hotmail.com?subject=Novo%20projeto%20—%20ÓRBITA"
          className="group inline-flex items-center gap-3 border-b border-foreground pb-2 font-[family-name:var(--font-display)] text-[clamp(22px,3vw,34px)] font-light"
        >
          Enviar e-mail
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-2">→</span>
        </a>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-10 text-xs text-muted-foreground">
          Contato é placeholder — troco por WhatsApp, formulário ou Calendly quando você decidir.
        </p>
      </Reveal>
    </section>
  );
}
