import Nav from "@/components/site/nav";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import Manifesto from "@/components/site/manifesto";
import Work from "@/components/site/work";
import Process from "@/components/site/process";
import Cta from "@/components/site/cta";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative z-[1]">
      <a
        href="#servicos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2.5 focus:text-background"
      >
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="top">
        <Hero />
        <Services />
        <Manifesto />
        <Work />
        <Process />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
