import Reveal from "@/components/reveal";

const STEPS = [
  ["01", "Descoberta", "Objetivo, público e a métrica que importa. Sem isso, design é chute."],
  ["02", "Direção", "Protótipo, identidade e copy alinhados antes da primeira linha de código."],
  ["03", "Construção", "Frontend, backend, vídeo e integrações. Feito com calma para durar."],
  ["04", "No ar & ajuste", "Deploy, medição e iteração com base em dado real — não em opinião."],
];

export default function Process() {
  return (
    <section id="processo" className="mx-auto max-w-[1240px] px-5 py-[clamp(90px,13vw,200px)] sm:px-14">
      <div className="mb-[clamp(48px,7vw,96px)]">
        <Reveal as="span" className="mb-6 block text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          003 — Processo
        </Reveal>
        <Reveal>
          <h2 className="text-[clamp(30px,5.4vw,72px)] font-light leading-[1.05] tracking-[-0.02em]">
            Do briefing ao no ar,
            <br />
            sem ruído.
          </h2>
        </Reveal>
      </div>

      <ol className="grid grid-cols-1 gap-[clamp(24px,3vw,48px)] sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([n, title, desc], i) => (
          <Reveal as="li" key={n} delay={i * 0.08} className="border-t border-foreground pt-5">
            <span className="text-[13px] tracking-[0.1em] text-accent">{n}</span>
            <h3 className="mb-2.5 mt-4 text-[clamp(20px,2.2vw,26px)] font-normal">{title}</h3>
            <p className="text-[15px] text-[color:var(--color-ink-soft)]">{desc}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
