/* eslint-disable @next/next/no-img-element */
// [nome, função, imagem]: two rows that slide against each other as the page scrolls
const filas = [
  [
    ["AndroClinic", "Edição e motion", "/trabalhos/andro-mito.webp"],
    ["Menopausa Cancelada", "Edição e motion", "/cena/camada-cor.webp"],
    ["Pedra Branca", "Edição e efeitos visuais", "/trabalhos/pedra.jpg"],
  ],
  [
    ["Avery Dennison", "Design gráfico", "/trabalhos/avery-2.webp"],
    ["A-pro", "Design gráfico", "/trabalhos/apro-2.webp"],
    ["Armis", "Design gráfico", "/trabalhos/armis-gloss.webp"],
  ],
] as const;

export default function Letreiro() {
  return (
    <section aria-label="Clientes" className="letreiro">
      {filas.map((fila, i) => (
        <ul key={i} className={i ? "volta" : ""}>
          {fila.map(([nome, papel, img]) => (
            <li key={nome}>
              <img src={img} alt="" loading="lazy" />
              <span>
                {nome}
                <small>{papel}</small>
              </span>
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
