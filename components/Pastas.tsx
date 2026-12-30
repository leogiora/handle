/* eslint-disable @next/next/no-img-element */
// The tools, filed in two folders: the programs fan out of each one and tint the glass in front.
// file in /ferramentas, name, the light it throws on the glass
const pastas = [
  [
    "Edição, motion e design",
    [
      ["pr", "Premiere", "#5a50ff"],
      ["ai", "Illustrator", "#ff9a00"],
      ["ps", "Photoshop", "#1f97ff"],
      ["ae", "After Effects", "#5a50ff"],
    ],
  ],
  [
    "Inteligência artificial",
    [
      ["claude", "Claude", "#f07a50"],
      ["chatgpt", "ChatGPT", "#8f8f88"],
      ["mais", "e outras", "#55554f"],
    ],
  ],
] as const;

const frente =
  "M.5 22A21.500 21.500 0 0 1 22 .5H172c16 0 24 5 33 14 8 8 16 11 29 11H398A21.500 21.500 0 0 1 419.500 47V158A21.500 21.500 0 0 1 398 179.500H22A21.500 21.500 0 0 1 .5 158Z";
const forma = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 180'><path d='${frente}'/></svg>`,
)}")`;

export default function Pastas() {
  return (
    <ul className="pastas">
      {pastas.map(([nome, programas], p) => {
        const meio = (programas.length - 1) / 2;
        const icones = programas.map(([id], i) => {
          const o = i - meio; // place in the fan, 0 in the middle
          return (
            <img
              key={id}
              src={`/ferramentas/${id}.svg`}
              alt=""
              style={{ "--o": o, "--y": o * o - 0.25 } as React.CSSProperties}
            />
          );
        });
        // each program lights the glass right below itself
        const luz = programas.map(
          ([, , cor], i) =>
            `radial-gradient(20% 46% at ${50 + (i - meio) * 18}% 13%, color-mix(in srgb, ${cor} 34%, transparent), transparent)`,
        );
        return (
          <li key={nome} className="pasta">
            <svg viewBox="0 0 420 272" aria-hidden className="pasta-costas">
              <path d="M.5 46A21.500 21.500 0 0 1 22 24.500H206c13 0 21-3 29-11 9-9 17-13 33-13H398A21.500 21.500 0 0 1 419.500 22V250A21.500 21.500 0 0 1 398 271.500H22A21.500 21.500 0 0 1 .5 250Z" />
            </svg>
            <span className="pasta-programas" aria-hidden>
              {icones}
            </span>
            <div className="pasta-frente">
              <span
                className="pasta-vidro"
                style={{
                  maskImage: forma,
                  WebkitMaskImage: forma,
                  backgroundImage: [
                    ...luz,
                    "linear-gradient(#1d1d1b, #11110f 80%)",
                  ].join(),
                }}
              />
              <svg viewBox="0 0 420 180" fill="none" aria-hidden>
                <linearGradient id={`fio-${p}`} x2="0" y2="1">
                  <stop stopColor="#fff" stopOpacity=".5" />
                  <stop offset=".3" stopColor="#fff" stopOpacity=".2" />
                  <stop offset=".85" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <path d={frente} stroke={`url(#fio-${p})`} />
              </svg>
              <div className="pasta-texto">
                <h4>{nome}</h4>
                <ul>
                  {programas.map(([id, nome]) => (
                    <li key={id}>{nome}</li>
                  ))}
                </ul>
              </div>
              <span className="pasta-minis" aria-hidden>
                {icones}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
