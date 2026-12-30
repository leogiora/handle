// Paper thrown from both bottom corners. Each piece is a pure function of time (throw, air drag,
// fall), so a dropped frame never bends its path. The canvas removes itself at the end.
const cores = ["#11110f", "#fff", "#ff4d2e", "#2f6bff", "#7a3cff", "#00a86b"];
const DURA = 3.4;
const AR = 2.4; // drag, 1/s
const entre = (a: number, b: number) => a + Math.random() * (b - a);

export function confete() {
  const c = document.createElement("canvas");
  const L = innerWidth;
  const A = innerHeight;
  const dpr = Math.min(2, devicePixelRatio);
  c.width = L * dpr;
  c.height = A * dpr;
  c.ariaHidden = "true";
  c.className = "confete";
  document.body.append(c);
  const x = c.getContext("2d")!;

  const pecas = Array.from({ length: L < 700 ? 90 : 160 }, (_, i) => ({
    x0: i % 2 ? L + 10 : -10,
    vx: (i % 2 ? -1 : 1) * entre(0.04, 0.62) * L * AR,
    vy: -entre(0.45, 1.05) * A * AR,
    queda: entre(130, 260),
    w: entre(6, 11),
    h: entre(9, 16),
    giro: entre(-6, 6),
    vira: entre(5, 13),
    fase: entre(0, 6.3),
    redonda: i % 5 === 0,
    cor: cores[(i >> 1) % cores.length],
  }));

  let t0 = 0;
  const quadro = (agora: number) => {
    t0 ||= agora;
    const t = (agora - t0) / 1000;
    if (t > DURA) return c.remove();
    const freio = (1 - Math.exp(-AR * t)) / AR;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, L, A);
    x.globalAlpha = Math.min(1, (DURA - t) / 0.7);
    for (const p of pecas) {
      const a = p.fase + t * p.giro;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.translate(
        p.x0 + p.vx * freio + Math.sin(p.fase + t * 3) * 10,
        A + p.queda * t + (p.vy - p.queda) * freio,
      );
      x.rotate(a);
      x.scale(1, Math.cos(p.fase + t * p.vira)); // tumbling
      x.fillStyle = p.cor;
      x.beginPath();
      if (p.redonda) x.arc(0, 0, p.w / 2, 0, 7);
      else x.rect(-p.w / 2, -p.h / 2, p.w, p.h);
      x.fill();
    }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}
