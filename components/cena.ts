// The stage: the H of the logo in lacquer, eight real works orbiting it, and the demoreel waiting
// behind one of its film perforations. Loaded on demand (Palco.tsx); nothing here touches React.
import * as T from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { H } from "./marca";

const CARTOES = 8;
const RAIO = 2.75;
const LARG = 1.16;
const ALT = 1.45;
const ESC = 2.5 / 192; // the H is 192 units tall in the artwork
// the perforation the camera flies through (upper right of the H), in artwork units
const FURO = new T.Vector2((188 - 128) * ESC, -(64 - 128) * ESC);

const lerp = T.MathUtils.lerp;
const faixa = (p: number, a: number, b: number) =>
  T.MathUtils.smootherstep(p, a, b);

// studio softboxes, baked once into the reflections
function estudio(gl: T.WebGLRenderer) {
  const s = new T.Scene();
  s.background = new T.Color(0x070604);
  const luz = (
    cor: number,
    forca: number,
    [x, y, z]: number[],
    [w, h]: number[],
  ) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        color: new T.Color(cor).multiplyScalar(forca),
        side: T.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  luz(0xffffff, 9, [0, 6, 2], [7, 1.6]); // top strip
  luz(0xffffff, 9, [-6, 1.5, 3], [1.1, 7]); // key, left
  luz(0xffb300, 10, [6, 0, -2], [2.4, 6]); // rim, right
  luz(0xffffff, 4.2, [-3.2, 1.8, 7], [3.4, 5]);
  luz(0xffffff, 1.6, [3.6, -1.6, 7], [2.6, 4]); // big soft front
  luz(0xff9d00, 3, [0, -6, 0], [9, 3]); // bounce from the floor
  const pm = new T.PMREMGenerator(gl);
  const env = pm.fromScene(s, 0.035).texture;
  pm.dispose();
  return env;
}

function alca() {
  const { paths } = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${H}"/></svg>`,
  );
  const g = new T.ExtrudeGeometry(SVGLoader.createShapes(paths[0]), {
    depth: 34,
    bevelEnabled: true,
    bevelThickness: 5,
    bevelSize: 3.2,
    bevelOffset: -3.2,
    bevelSegments: 6,
    curveSegments: 10,
  });
  g.translate(-128, -128, -17);
  g.scale(ESC, -ESC, ESC);
  // the mirror above turns the faces inside out: put the winding back
  const pos = g.getAttribute("position").array as Float32Array;
  for (const a of ["position", "normal", "uv"]) {
    const at = g.getAttribute(a);
    const n = at.itemSize;
    const v = at.array as Float32Array;
    for (let i = 0; i < pos.length / 3; i += 3)
      for (let k = 0; k < n; k++) {
        const t = v[(i + 1) * n + k];
        v[(i + 1) * n + k] = v[(i + 2) * n + k];
        v[(i + 2) * n + k] = t;
      }
  }
  const liso = toCreasedNormals(g, 0.6); // round bevels, crisp corners
  // the big faces stay perfectly flat: the smoothing above would bend the light across them
  const P = liso.getAttribute("position");
  const Nn = liso.getAttribute("normal");
  for (let i = 0; i < P.count; i += 3) {
    const z = P.getZ(i);
    if (Math.abs(z - P.getZ(i + 1)) + Math.abs(z - P.getZ(i + 2)) < 1e-5)
      for (let k = 0; k < 3; k++) Nn.setXYZ(i + k, 0, 0, Math.sign(z));
  }
  return liso;
}

// one work: a rounded, slightly curved screen cut from the shared video
function cartao(
  i: number,
  mapa: { value: T.Texture },
  neblina: { value: T.Vector2 },
) {
  const g = new T.PlaneGeometry(LARG, ALT, 20, 1);
  const p = g.getAttribute("position");
  for (let k = 0; k < p.count; k++) {
    const a = p.getX(k) / RAIO;
    p.setXYZ(k, Math.sin(a) * RAIO, p.getY(k), Math.cos(a) * RAIO);
  }
  const m = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    uniforms: {
      mapa,
      cel: { value: new T.Vector2((i % 4) / 4, i < 4 ? 0.5 : 0) },
      some: { value: 1 },
      neblina, // where the dark begins and ends, from the camera
    },
    vertexShader: `varying vec2 u; varying float z;
      void main(){ u = uv; vec4 v = modelViewMatrix * vec4(position, 1.); z = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `uniform sampler2D mapa; uniform vec2 cel; uniform float some; uniform vec2 neblina; varying vec2 u; varying float z;
      void main(){
        vec2 q = gl_FrontFacing ? u : vec2(1. - u.x, u.y);          // the back plays un-mirrored
        vec2 t = vec2(${LARG.toFixed(3)}, ${ALT.toFixed(3)});
        vec2 d = abs((u - .5) * t) - t * .5 + .13;
        float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - .13; // rounded corner
        float a = 1. - smoothstep(-fwidth(r), fwidth(r) * .2, r);
        if (a < .01) discard;
        vec3 c = texture2D(mapa, cel + clamp(q, .006, .994) * vec2(.25, .5)).rgb;
        c *= gl_FrontFacing ? 1. : .62;
        c *= mix(1., .4, smoothstep(neblina.x, neblina.y, z));                 // the far side falls into the dark
        c += vec3(1., .82, .4) * smoothstep(-.022, 0., r) * (gl_FrontFacing ? .5 : .16); // lit edge
        gl_FragColor = vec4(c, a * some * smoothstep(1.6, 3.4, z));
      }`,
  });
  return new T.Mesh(g, m);
}

function clarao() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(255,200,0,.95)");
  g.addColorStop(0.25, "rgba(255,170,0,.5)");
  g.addColorStop(0.6, "rgba(200,110,0,.13)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

export type Cena = ReturnType<typeof montar>;

export function montar(
  tela: HTMLCanvasElement,
  orbita: HTMLVideoElement,
  reel: HTMLVideoElement,
) {
  const gl = new T.WebGLRenderer({
    canvas: tela,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  gl.toneMapping = T.NeutralToneMapping;
  const cena = new T.Scene();
  cena.environment = estudio(gl);
  const cam = new T.PerspectiveCamera(32, 1, 0.02, 60);

  // posters first; the videos take over when they really play (iPhone in low power never does)
  const carrega = (v: HTMLVideoElement) => {
    const u: { value: T.Texture } = {
      value: new T.TextureLoader().load(v.poster, () => pinta()),
    };
    const troca = () => {
      const t = new T.VideoTexture(v);
      t.minFilter = T.LinearFilter;
      t.anisotropy = 8;
      u.value.dispose();
      u.value = t;
    };
    v.addEventListener("playing", troca, { once: true });
    return u;
  };
  const uOrbita = carrega(orbita);
  const uReel = carrega(reel);

  const mundo = new T.Group();
  cena.add(mundo);

  const marca = new T.Mesh(
    alca(),
    new T.MeshPhysicalMaterial({
      color: 0xffcb00,
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1,
    }),
  );
  mundo.add(marca);
  const chave = new T.DirectionalLight(0xffffff, 2);
  chave.position.set(-4, 5, 7);
  cena.add(chave);

  const neblina = { value: new T.Vector2() };
  const roda = new T.Group();
  mundo.add(roda);
  const cartoes = Array.from({ length: CARTOES }, (_, i) => {
    const m = cartao(i, uOrbita, neblina);
    m.rotation.y = (i / CARTOES) * Math.PI * 2;
    roda.add(m);
    return m;
  });

  const brilho = new T.Sprite(
    new T.SpriteMaterial({
      map: clarao(),
      blending: T.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      toneMapped: false,
    }),
  );
  brilho.renderOrder = -1;
  brilho.position.z = -2.6;
  cena.add(brilho);

  // the demoreel is painted in screen space, full frame from the start: the perforation is only a
  // window that grows until nothing else is left
  const tv = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: {
        mapa: uReel,
        corte: { value: new T.Vector2(1, 1) },
        quadro: { value: new T.Vector2(1, 1) },
        luz: { value: 0 },
      },
      vertexShader: `void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform sampler2D mapa; uniform vec2 corte; uniform vec2 quadro; uniform float luz;
        void main(){ gl_FragColor = vec4(texture2D(mapa, (gl_FragCoord.xy / quadro - .5) * corte + .5).rgb * luz, 1.); }`,
    }),
  );
  tv.position.set(FURO.x, FURO.y, -1.2);
  cena.add(tv);

  let W = 1;
  let A = 1;
  // where the group rests, from the room the headline leaves (medir)
  let longe = 9.4;
  let dx = 0;
  let dy = 0;
  const topo = tela.parentElement!.querySelector<HTMLElement>(".palco-topo")!;
  const titulo = topo.querySelector("h1")!;
  let p = 0;
  let giro = 0.35;
  let mx = 0;
  let my = 0;
  let ax = 0;
  let ay = 0;
  let raf = 0;
  let antes = 0;
  let viva = false;
  let parada = false;
  const FIM = 0.62; // camera distance to the screen at the end of the flight

  const medir = () => {
    const w = tela.clientWidth;
    const h = tela.clientHeight;
    if (!w || !h) return;
    W = w;
    A = w / h;
    gl.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.6 : 1.75));
    gl.setSize(w, h, false);
    cam.aspect = A;
    // at 9.4 away the group is 1.09 screens wide; at 13.2 it is 0.58 tall
    if (A < 0.85) {
      const teto = 76;
      const livre = topo.offsetTop + titulo.offsetTop - teto;
      longe = Math.min(20, Math.max(12.6, (13.2 * 0.58 * h) / livre));
      dx = 0;
      dy = 0.5 - (teto + livre / 2) / h;
    } else {
      const ini =
        topo.offsetLeft + titulo.offsetLeft + titulo.offsetWidth + w * 0.02;
      longe = Math.min(16, Math.max(9.4, (9.4 * 1.09 * h) / (w * 1.08 - ini)));
      const meio = (1.09 * h * 9.4) / longe / 2;
      dx = 0.5 - Math.max(0.7, (ini + meio) / w);
      dy = 0.015;
    }
    gl.getDrawingBufferSize(tv.material.uniforms.quadro.value);
    const video = 16 / 9;
    tv.material.uniforms.corte.value.set(
      Math.min(1, A / video),
      Math.min(1, video / A),
    );
    pinta();
  };

  const pinta = () => {
    const vert = A < 0.85; // phone
    const abre = faixa(p, 0.06, 0.42);
    const entra = faixa(p, 0.34, 0.86);
    // seen slightly from above, leaning, and turning to face us before the flight
    mundo.rotation.set(
      lerp(vert ? 0.34 : 0.27, 0, faixa(p, 0.2, 0.5)) + ay * 0.1 * (1 - entra),
      ax * 0.16 * (1 - entra),
      lerp(-0.13, 0, faixa(p, 0.2, 0.5)),
    );
    marca.rotation.y = lerp(
      -0.42 + Math.sin(giro * 1.7) * 0.2,
      0,
      faixa(p, 0.08, 0.4),
    );
    marca.position.y =
      Math.sin(giro * 2.3) * 0.035 * (1 - entra) + 0.1 * (1 - abre);
    roda.rotation.y = giro + p * 3.4;
    roda.scale.setScalar(lerp(1, 1.9, abre));
    roda.position.y = lerp(-0.26, -0.15, abre);
    const some = 1 - faixa(p, 0.4, 0.54);
    for (const c of cartoes) {
      (c.material as T.ShaderMaterial).uniforms.some.value = some;
      c.visible = some > 0.01;
    }
    marca.visible = p < 0.9;
    tv.visible = p > 0.3;
    tv.material.uniforms.luz.value = faixa(p, 0.36, 0.56);
    brilho.scale.setScalar(lerp(vert ? 7 : 9.5, 13, abre));
    brilho.material.opacity = 1 - entra;

    // even speed to the eye: the distance shrinks by the same ratio at every step
    const z = longe * Math.pow(FIM / longe, entra) + tv.position.z * entra;
    cam.position.set(
      FURO.x * faixa(entra, 0, 0.55),
      FURO.y * faixa(entra, 0, 0.55),
      z,
    );
    neblina.value.set(z - 1, z + RAIO * roda.scale.x);
    // as big as what the perforation lets through, up to the whole frame
    const ate = z - tv.position.z;
    const alto = 2.1 * ate * Math.tan(T.MathUtils.degToRad(16));
    const vao = z > 0.3 ? ate / (z - 0.28) : 99;
    tv.scale.set(Math.min(alto * A, 0.32 * vao), Math.min(alto, 0.44 * vao), 1);
    // the group sits to the right of the headline (above it on a phone) and comes to the middle
    const lado = 1 - faixa(p, 0.1, 0.42);
    const w = 1000;
    const h = w / A;
    cam.setViewOffset(w, h, w * dx * lado, h * dy * lado, w, h);
    gl.render(cena, cam);
  };

  const quadro = (t: number) => {
    raf = requestAnimationFrame(quadro);
    const dt = Math.min(0.05, (t - antes) / 1000);
    antes = t;
    if (!parada) giro += dt * 0.16;
    ax += (mx - ax) * 0.05;
    ay += (my - ay) * 0.05;
    pinta();
  };
  const ponteiro = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx = (e.clientX / W) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", ponteiro, { passive: true });
  const ro = new ResizeObserver(medir);
  ro.observe(tela);
  ro.observe(titulo);
  medir();

  return {
    rolar(n: number) {
      p = n;
      if (!raf) pinta();
    },
    // runs only while on screen
    ligar(sim: boolean) {
      if (sim === viva) return;
      viva = sim;
      if (sim) {
        antes = performance.now();
        raf = requestAnimationFrame(quadro);
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    pausar(sim: boolean) {
      parada = sim;
    },
    fim() {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", ponteiro);
      ro.disconnect();
      cena.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          (o.material as T.Material).dispose();
        }
      });
      cena.environment?.dispose();
      gl.dispose();
    },
  };
}
