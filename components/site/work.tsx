import Reveal from "@/components/reveal";
import AnimatedCardStack from "@/components/ui/animate-card-animation";

export default function Work() {
  return (
    <section id="trabalho" className="mx-auto max-w-[1240px] px-5 py-[clamp(90px,13vw,200px)] sm:px-14">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal as="span" className="mb-6 block text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            002 — Trabalho
          </Reveal>
          <Reveal>
            <h2 className="text-[clamp(30px,5.4vw,72px)] font-light leading-[1.05] tracking-[-0.02em]">
              Uma amostra
              <br />
              do que sai daqui.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[40ch] text-[color:var(--color-ink-soft)]">
              Cada projeto passa pela mesma mão — do design ao código à imagem. Passe pelos
              cartões para ver alguns formatos.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <AnimatedCardStack />
        </Reveal>
      </div>
    </section>
  );
}
