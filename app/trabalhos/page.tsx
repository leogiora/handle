import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Obras from "@/components/Obras";
import Rodape from "@/components/Rodape";

export const metadata: Metadata = {
  title: "Trabalhos | Handle",
  description:
    "Vídeos para redes, YouTube, curtas-metragens e design gráfico finalizados pela Handle.",
};

export default function Trabalhos() {
  return (
    <>
      <Nav aqui="/trabalhos" />
      <main className="quadro pagina">
        <div className="cabeca">
          <h1 className="t2">Trabalhos</h1>
          <p>
            Vídeos para redes, YouTube, cinema e peças impressas. Clique para
            assistir com som.
          </p>
        </div>
        <Obras />
      </main>
      <div className="bloco bloco-amarelo">
        <Rodape />
      </div>
    </>
  );
}
