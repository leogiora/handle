import Camadas from "@/components/Camadas";
import Folder from "@/components/Folder";
import LeadForm from "@/components/LeadForm";
import Letreiro from "@/components/Letreiro";
import Mural from "@/components/Mural";
import Nav from "@/components/Nav";
import Palco from "@/components/Palco";
import Reels from "@/components/Reels";
import Rodape from "@/components/Rodape";
import Stepper from "@/components/Stepper";
import { Plus } from "@/components/icons";

const faq = [
  [
    "Gravei no celular. Serve?",
    "Serve. Cortes, legendas, trilha e tratamento de cor entram na edição.",
  ],
  [
    "Em quanto tempo recebo os vídeos?",
    "Os primeiros vídeos editados chegam em até 7 dias depois que você envia o material.",
  ],
  [
    "Ainda não tenho nada gravado. E agora?",
    "A gente grava com você, no seu espaço ou em locações por Florianópolis. Levamos luz e áudio, e dirigimos você na frente da câmera.",
  ],
  [
    "Vocês também postam?",
    "Se você quiser. Nos planos mensais, nós cuidamos da postagem e você só aprova.",
  ],
  [
    "Vocês filmam eventos?",
    "Sim: casamentos, 15 anos e aniversários. Conte o que você precisa pelo formulário.",
  ],
];

export default function Home() {
  return (
    <>
      <a
        href="#trabalhos"
        className="ouro fixed top-2 left-2 z-50 -translate-y-20 rounded-full px-5 py-3 focus:translate-y-0"
      >
        Pular para os trabalhos
      </a>
      <Nav />
      <main>
        <Palco />
        <Letreiro />
        <Camadas />

        <section id="videos" className="overflow-x-clip py-24 md:py-36">
          <div className="sobe mx-auto max-w-[46rem] px-5 text-center">
            <h2 className="titulo-1">Corte bom se vê inteiro.</h2>
            <p className="mt-5 text-lg text-white/80 md:text-xl">
              Sete vídeos completos, com som. Do gancho até a chamada final.
            </p>
          </div>
          <Reels />
        </section>

        <section aria-labelledby="mural" className="pb-28 md:pb-44" id="telas">
          <div className="sobe mx-auto max-w-[46rem] px-5 text-center">
            <h2 id="mural" className="titulo-1">
              Do YouTube ao cinema.
            </h2>
            <p className="mt-5 text-lg text-white/80 md:text-xl">
              Canal, show, curta-metragem e espaço corporativo. Escolha um para
              assistir.
            </p>
          </div>
          <Mural />
        </section>

        <section aria-labelledby="design" className="pb-28 md:pb-44">
          <div className="sobe mx-auto max-w-[46rem] px-5 text-center">
            <h2 id="design" className="titulo-1">
              E tem design que sai da tela.
            </h2>
            <p className="mt-5 text-lg text-white/80 md:text-xl">
              Abra a pasta de cada cliente para ver as peças.
            </p>
          </div>
          <Folder />
        </section>

        <Stepper />

        <section
          id="duvidas"
          className="mx-auto max-w-[54rem] px-5 py-24 md:py-40"
        >
          <h2 className="titulo-1 sobe text-center">
            Antes de você perguntar.
          </h2>
          <div className="mt-12 grid gap-3">
            {faq.map(([q, a]) => (
              <details key={q} name="faq" className="duvida sobe group">
                <summary>
                  {q}
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-gold transition-[background-color,color] duration-500 group-open:bg-gold group-open:text-ink">
                    <Plus className="transition-transform duration-500 group-open:rotate-45" />
                  </span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contato" className="contato">
          <div className="contato-grade">
            <div className="contato-texto">
              <h2 className="titulo-1">Comece pelo diagnóstico.</h2>
              <p className="mt-5 max-w-[30rem] text-lg text-pretty text-white/85 md:text-xl">
                É gratuito. Em até 3 dias úteis você recebe a análise do seu
                perfil e 3 roteiros prontos para o seu nicho.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <Rodape />
      <span aria-hidden className="grao" />
    </>
  );
}
