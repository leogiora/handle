/* eslint-disable @next/next/no-img-element */
import Abertura from "@/components/Abertura";
import Alca from "@/components/Alca";
import Demoreel from "@/components/Demoreel";
import Duvidas from "@/components/Duvidas";
import LeadForm from "@/components/LeadForm";
import Nav from "@/components/Nav";
import Obras from "@/components/Obras";
import Pastas from "@/components/Pastas";
import Rodape from "@/components/Rodape";
import { Cta, Seta } from "@/components/icons";
import { clientes, escolhidas } from "@/components/dados";

const servicos = [
  {
    nome: "Edição de vídeo",
    texto:
      "Do material bruto ao vídeo pronto: corte, legenda, trilha, cenas de apoio e cor.",
    itens: "Reels, Shorts, YouTube, curtas-metragens",
    img: "andro-roma",
    foco: "50% 62%",
    ver: "/trabalhos#redes",
  },
  {
    nome: "Motion",
    texto:
      "Números, listas e mapas que entram junto com a fala e seguram a atenção.",
    itens: "Legendas animadas, gráficos, mapas, tela dividida",
    img: "andro-cidade",
    foco: "50% 42%",
    ver: "/trabalhos#redes",
  },
  {
    nome: "Design",
    texto: "Peças com a cara da sua marca, no arquivo que a gráfica pede.",
    itens: "Expositores, boletins técnicos",
    img: "design-avery",
    foco: "50% 20%",
    ver: "/trabalhos#design",
  },
];

const etapas = [
  [
    "Diagnóstico e 3 roteiros",
    "Você preenche o formulário em 30 segundos. Em até 3 dias úteis, recebe de graça a análise do seu perfil e 3 roteiros para o seu nicho.",
  ],
  [
    "Você envia o bruto",
    "Por link. Gravado no celular também serve. Se ainda não gravou, a gente grava com você.",
  ],
  [
    "Corte, legenda e motion",
    "Os primeiros vídeos chegam em até 7 dias depois que você envia o material.",
  ],
  [
    "Você aprova, a gente entrega",
    "Nada sai sem o seu ok. Cada peça vai no formato certo, pronta para postar.",
  ],
];

const todos = "/trabalhos";

export default function Home() {
  return (
    <>
      <Abertura />
      <a href="#conteudo" className="btn pular">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <div className="topo" id="topo">
          <section className="quadro topo-grade">
            <div className="topo-texto">
              <h1 className="t1">
                Você grava. <br />A gente finaliza.
              </h1>
              <div>
                <p>
                  A Handle é uma agência de edição, motion e design em
                  Florianópolis. Você manda o material e recebe pronto para
                  publicar.
                </p>
                <div className="acoes">
                  <Cta>Quero meu diagnóstico gratuito</Cta>
                  <a href={todos} className="elo">
                    Ver trabalhos
                  </a>
                </div>
              </div>
            </div>
            <Demoreel />
          </section>
          <section aria-label="Clientes" className="quadro">
            <ul className="clientes">
              {clientes.map(([id, nome, w, h, largura]) => (
                <li key={id} style={{ "--l": largura } as React.CSSProperties}>
                  <img
                    src={`/clientes/${id}.webp`}
                    alt={nome}
                    width={w}
                    height={h}
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="trabalhos" className="quadro secao">
          <div className="cabeca">
            <h2 className="t2">Trabalhos escolhidos</h2>
            <a href={todos} className="elo">
              Ver todos os trabalhos
              <Seta />
            </a>
          </div>
          <Obras lista={escolhidas} />
        </section>

        <section id="servicos" className="bloco bloco-tinta">
          <div className="quadro secao">
            <div className="cabeca">
              <h2 className="t2">O que a gente faz</h2>
              <p>
                Uma peça só ou todo mês. Você escolhe o serviço, ou combina os
                três.
              </p>
            </div>
            <ul className="servicos">
              {servicos.map((s) => (
                <li key={s.nome}>
                  <a href={s.ver}>
                    <h3>{s.nome}</h3>
                    <span className="servico-texto">
                      {s.texto}
                      <small>{s.itens}</small>
                    </span>
                    <span className="servico-img">
                      <img
                        src={`/trabalhos/${s.img}.webp`}
                        alt=""
                        loading="lazy"
                        style={{ objectPosition: s.foco }}
                      />
                    </span>
                    <span className="servico-ver">
                      <span className="sr-only">Ver exemplos</span>
                      <Seta />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="servicos-extra">
              <b>Ainda não tem nada gravado?</b> A gente grava com você, no seu
              espaço ou em locações por Florianópolis, com luz, áudio e direção.
            </p>
            <div className="ferramentas">
              <div>
                <h3 className="t3">Com o que a gente trabalha</h3>
                <p>
                  Programas profissionais para editar, animar e desenhar, com
                  inteligência artificial de apoio.
                </p>
              </div>
              <Pastas />
            </div>
          </div>
        </section>

        <section id="como-funciona" className="quadro secao processo">
          <div className="processo-alca">
            <Alca />
          </div>
          <div>
            <h2 className="t2">Como funciona</h2>
            <p className="processo-nota">
              Arraste o vídeo para ver o antes e o depois.
            </p>
            <ol className="etapas">
              {etapas.map(([nome, texto], i) => (
                <li key={nome}>
                  <span aria-hidden>{i + 1}</span>
                  <h3>{nome}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="duvidas" className="quadro secao duvidas">
          <h2 className="t2">Dúvidas</h2>
          <Duvidas />
        </section>
      </main>

      <div className="bloco bloco-amarelo">
        <section id="contato" className="quadro secao contato">
          <div className="contato-texto">
            <h2 className="t2">Comece pelo diagnóstico gratuito.</h2>
            <p>
              Em até 3 dias úteis você recebe a análise do seu perfil e 3
              roteiros prontos para o seu nicho.
            </p>
          </div>
          <LeadForm />
        </section>
        <Rodape />
      </div>
    </>
  );
}
