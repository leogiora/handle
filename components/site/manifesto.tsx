import Reveal from "@/components/reveal";

export default function Manifesto() {
  return (
    <section className="section-accent">
      <div className="relative mx-auto max-w-[1000px] px-5 py-[clamp(90px,13vw,200px)] sm:px-14">
        <Reveal>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[clamp(18px,4vw,44px)] left-3 select-none font-[family-name:var(--font-display)] text-[clamp(90px,16vw,220px)] leading-none text-foreground/15 sm:left-10"
          >
            “
          </span>
          <p className="relative font-[family-name:var(--font-display)] text-[clamp(24px,3.6vw,46px)] leading-[1.28]">
            O que a landing promete, o produto entrega — e o vídeo faz querer. Um acabamento só é
            possível quando é a mesma mão do começo ao fim.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
