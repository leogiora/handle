import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 * Serviços — fonte única. Cards, ícones e modais saem daqui.
 * ------------------------------------------------------------------ */
const SERVICES = [
  {
    id: 'landing',
    title: 'Landing pages',
    icon: 'M4 5h16v4H4zM4 11h10v8H4zM16 11h4v8h-4z',
    short: 'Páginas de alta conversão, do conceito ao deploy.',
    lead: 'Uma página com um objetivo: transformar visitante em cliente. Copy, design e código tratados como uma coisa só.',
    items: ['Estratégia de mensagem e estrutura', 'Design responsivo e acessível', 'Animações e microinterações', 'Deploy + medição de conversão'],
  },
  {
    id: 'frontend',
    title: 'Frontend dev',
    icon: 'M8 6l-5 6 5 6M16 6l5 6-5 6',
    short: 'Interfaces rápidas, acessíveis e pixel-perfect.',
    lead: 'Do protótipo ao produto: React, Next ou vanilla quando é o certo. Performance e acessibilidade não são opcionais.',
    items: ['React / Next.js / HTML puro', 'Design system e componentes', 'Core Web Vitals no verde', 'Acessibilidade WCAG'],
  },
  {
    id: 'backend',
    title: 'Backend dev',
    icon: 'M4 7a8 3 0 0016 0 8 3 0 00-16 0zM4 7v10a8 3 0 0016 0V7M4 12a8 3 0 0016 0',
    short: 'APIs, banco e integrações que aguentam o tranco.',
    lead: 'A parte invisível que não pode falhar: dados, autenticação, pagamentos e integrações bem feitas.',
    items: ['APIs REST / serverless', 'Banco de dados e modelagem', 'Auth, pagamentos, webhooks', 'Deploy e observabilidade'],
  },
  {
    id: 'uiux',
    title: 'UI/UX design',
    icon: 'M3 3h18v14H3zM3 21h18M9 21v-4M15 21v-4',
    short: 'Identidade e fluxos pensados pra quem usa.',
    lead: 'Design que resolve o problema antes de decorar. Pesquisa, protótipo e sistema visual coerente.',
    items: ['Wireframe e protótipo (Figma)', 'Identidade visual e tokens', 'Fluxos e arquitetura de informação', 'Handoff pronto pra dev'],
  },
  {
    id: 'video',
    title: 'Edição de vídeo',
    icon: 'M4 5h16v14H4zM4 9h16M9 5v14M4 12h5M4 16h5',
    short: 'Cortes, motion e som que prendem a atenção.',
    lead: 'Do bruto ao publicável: ritmo, legendas, motion graphics e color para social, ads e institucional.',
    items: ['Reels, Shorts e YouTube', 'Motion graphics e legendas', 'Color e mixagem de áudio', 'Versões por plataforma'],
  },
  {
    id: 'captacao',
    title: 'Captação',
    icon: 'M3 7h11v10H3zM14 10l7-3v10l-7-3z',
    short: 'Filmagem e foto com propósito de venda.',
    lead: 'Imagem que combina com a marca e o funil — planejada pra render conteúdo por semanas, não por um post.',
    items: ['Roteiro e direção', 'Filmagem e fotografia', 'Iluminação e áudio', 'Banco de conteúdo reaproveitável'],
  },
  {
    id: 'marketing',
    title: 'Marketing digital',
    icon: 'M4 20V10M10 20V4M16 20v-8M22 20V6',
    short: 'Tráfego, funil e mensagem que converte.',
    lead: 'A landing e o vídeo prontos, falta levar gente certa até eles. Estratégia guiada por dado, não por achismo.',
    items: ['Tráfego pago (Meta / Google)', 'Funil e páginas de captura', 'SEO e conteúdo', 'Dashboards e otimização'],
  },
];

/* ---- Render cards ---- */
const bento = document.querySelector('.bento');
const svgIcon = (d, cls) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

bento.innerHTML = SERVICES.map((s) => `
  <button class="card reveal" data-service="${s.id}" aria-haspopup="dialog">
    ${svgIcon(s.icon, 'card__icon')}
    <h3>${s.title}</h3>
    <p>${s.short}</p>
    <span class="card__more">Ver detalhes →</span>
  </button>
`).join('');

/* ---- Modal (native <dialog>), one reused element ---- */
const dlg = document.createElement('dialog');
document.body.appendChild(dlg);

function openService(id) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return;
  dlg.innerHTML = `
    <button class="modal__close" aria-label="Fechar" data-close>&times;</button>
    <div class="modal">
      ${svgIcon(s.icon, 'modal__icon')}
      <h3 id="dlg-title">${s.title}</h3>
      <p class="modal__lead">${s.lead}</p>
      <ul>${s.items.map((i) => `<li>${i}</li>`).join('')}</ul>
      <a class="btn btn--primary" href="#contato" data-close-nav>Quero isso no meu projeto</a>
    </div>`;
  dlg.setAttribute('aria-labelledby', 'dlg-title');
  dlg.showModal();
}

bento.addEventListener('click', (e) => {
  const card = e.target.closest('[data-service]');
  if (card) openService(card.dataset.service);
});
dlg.addEventListener('click', (e) => {
  // close on backdrop click or close controls
  if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  if (e.target.closest('[data-close-nav]')) dlg.close();
});

/* ---- Reveal on scroll ---- */
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Guarda: se o IntersectionObserver não disparar (não suportado/ambiente sem
// paint), o conteúdo nunca ficaria visível. Depois de 1s sem nenhum reveal,
// mostra tudo — degrada sem animação em vez de página em branco.
setTimeout(() => {
  if (!document.querySelector('.reveal.in')) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
}, 1000);

/* ------------------------------------------------------------------ *
 * Hero 3D — núcleo com nós orbitando (um por serviço).
 * ponytail: sem OrbitControls; rotação autônoma + parallax do mouse.
 * ------------------------------------------------------------------ */
const canvas = document.getElementById('bg');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHero() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    canvas.style.background = 'radial-gradient(60% 60% at 30% 30%, rgba(124,92,255,.35), transparent 70%)';
    return; // WebGL indisponível → fallback CSS, sem quebrar a página
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 6;

  const group = new THREE.Group();
  scene.add(group);

  // núcleo: icosaedro wireframe
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.6, 1),
    new THREE.MeshBasicMaterial({ color: 0x7c5cff, wireframe: true, transparent: true, opacity: 0.55 })
  );
  group.add(core);

  // núcleo interno sólido, leve
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.9, 0),
    new THREE.MeshBasicMaterial({ color: 0x35e0c9, transparent: true, opacity: 0.12 })
  );
  group.add(inner);

  // nós orbitando — um por serviço
  const nodes = [];
  const N = SERVICES.length;
  const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0xff7a5a });
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(nodeGeo, nodeMat.clone());
    m.userData = {
      radius: 2.6 + (i % 3) * 0.5,
      speed: 0.15 + (i % 4) * 0.05,
      phase: (i / N) * Math.PI * 2,
      tilt: (i % 3) * 0.5,
    };
    group.add(m);
    nodes.push(m);
  }

  // estrelas de fundo
  const starGeo = new THREE.BufferGeometry();
  const starCount = 260;
  const pos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) pos[i] = (Math.random() - 0.5) * 40;
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x9a93b4, size: 0.05, transparent: true, opacity: 0.6 }));
  scene.add(stars);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // ponytail: cap DPR, evita GPU fritando em telas retina
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  // parallax do mouse
  const target = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    target.x = (e.clientX / innerWidth - 0.5) * 0.6;
    target.y = (e.clientY / innerHeight - 0.5) * 0.6;
  });

  let raf, t = 0;
  const heroEl = document.querySelector('.hero');
  function frame() {
    t += 0.005;
    group.rotation.y += 0.0016;
    group.rotation.x = target.y * 0.5;
    camera.position.x += (target.x * 2 - camera.position.x) * 0.05;
    camera.position.y += (-target.y * 2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    for (const m of nodes) {
      const u = m.userData;
      const a = t * u.speed + u.phase;
      m.position.set(
        Math.cos(a) * u.radius,
        Math.sin(a) * u.tilt,
        Math.sin(a) * u.radius
      );
    }
    stars.rotation.y += 0.0003;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  if (reduceMotion) {
    renderer.render(scene, camera); // frame estático
  } else {
    frame();
  }

  // pausa quando o hero sai da tela — economiza bateria/GPU
  new IntersectionObserver(([e]) => {
    if (reduceMotion) return;
    if (e.isIntersecting) { if (!raf) frame(); }
    else { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0 }).observe(heroEl);
}

initHero();
