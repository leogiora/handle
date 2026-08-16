import Reveal from "@/components/reveal";

export default function Manifesto() {
  return (
    <section className="section-accent mx-auto max-w-[1000px] px-5 py-[clamp(90px,13vw,200px)] sm:px-14">
      <Reveal>
        <p className="font-[family-name:var(--font-display)] text-[clamp(24px,3.6vw,46px)] leading-[1.28] [text-indent:-0.4em]">
          “O que a landing promete, o produto entrega — e o vídeo faz querer. Um acabamento só é
          possível quando é a mesma mão do começo ao fim.”
        </p>
      </Reveal>
    </section>
  );
}
