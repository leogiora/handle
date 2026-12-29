import Credits from "@/components/Credits";
import Folder from "@/components/Folder";
import Hero from "@/components/Hero";
import LeadForm from "@/components/LeadForm";
import Reels from "@/components/Reels";
import Stepper from "@/components/Stepper";
import { Cta, Logo, Plus } from "@/components/icons";

const wrap = "mx-auto max-w-[120rem] px-5 md:px-[clamp(1.5rem,3.2vw,3.5rem)]";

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
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-ink px-4 py-3 text-gold focus:translate-y-0"
      >
        Pular para os trabalhos
      </a>
      <main>
        <Hero />

        {/* sits under the hero and sticks to the top from there on: no script needed */}
        <nav
          aria-label="Principal"
          className="on-dark sticky top-0 z-20 bg-ink pt-[env(safe-area-inset-top)] text-white"
        >
          <div
            className={`${wrap} flex h-16 items-center justify-between gap-6`}
          >
            <a href="#topo" aria-label="Handle, voltar ao topo">
              <Logo className="h-6 w-auto" />
            </a>
            <div className="flex items-center gap-8">
              {[
                ["#trabalhos", "Trabalhos"],
                ["#como-funciona", "Como funciona"],
                ["#duvidas", "Dúvidas"],
              ].map(([href, t]) => (
                <a
                  key={href}
                  href={href}
                  className="hidden py-3 transition-colors hover:text-gold md:block"
                >
                  {t}
                </a>
              ))}
              <Cta className="-mr-5 h-16 bg-gold text-base text-ink md:mr-0 md:h-12">
                Diagnóstico gratuito
              </Cta>
            </div>
          </div>
        </nav>

        <Credits />

        <section id="videos" className="bg-mist py-20 md:py-32">
          <div className={wrap}>
            <div className="mb-12 grid items-end gap-4 md:mb-16 md:grid-cols-[2fr_1fr] md:gap-8">
              <h2 className="titulo">Corte bom se vê inteiro.</h2>
              <p className="max-w-[34ch] text-lg text-pretty">
                Três vídeos completos, com som. Do gancho até a chamada final.
              </p>
            </div>
            <Reels />
          </div>
        </section>

        <section
          aria-labelledby="design"
          className="overflow-x-clip bg-mist pb-20 md:pb-32"
        >
          <div
            className={`${wrap} mb-10 grid items-end gap-4 md:grid-cols-[2fr_1fr] md:gap-8`}
          >
            <h2 id="design" className="titulo">
              E tem design que sai da tela.
            </h2>
            <p className="max-w-[34ch] text-lg text-pretty">
              Abra a pasta de cada cliente. Toque em uma peça para ver de perto.
            </p>
          </div>
          <Folder />
        </section>

        <Stepper />

        <section
          id="duvidas"
          className="on-dark bg-raw py-20 text-white md:py-32"
        >
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
            <h2 className="titulo max-w-[10ch]">Antes de você perguntar.</h2>
            <div>
              {faq.map(([q, a]) => (
                <details
                  key={q}
                  name="faq"
                  className="group border-b border-white/25"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium md:text-2xl">
                    {q}
                    <Plus className="shrink-0 text-gold transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="-mt-1 mb-6 max-w-[58ch] text-white/85">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-gold py-16 md:py-24">
          <div
            className={`${wrap} grid lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr]`}
          >
            <div className="pb-10 lg:pr-12">
              <h2 className="titulo">Comece pelo diagnóstico.</h2>
              <p className="mt-5 max-w-[36ch] text-lg text-pretty md:text-xl">
                É gratuito. Em até 3 dias úteis você recebe a análise do seu
                perfil e 3 roteiros prontos para o seu nicho.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="on-dark flex flex-col justify-between gap-4 border-t border-white/20 bg-ink px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-white/80 md:flex-row md:items-center md:px-[clamp(1.5rem,3.2vw,3.5rem)]">
        <a href="#topo" aria-label="Handle, voltar ao topo" className="py-2">
          <Logo className="h-7 w-auto text-white" />
        </a>
        <span>Edição, motion e design. Florianópolis/SC</span>
        <span>© {new Date().getFullYear()} Handle</span>
      </footer>
    </>
  );
}
