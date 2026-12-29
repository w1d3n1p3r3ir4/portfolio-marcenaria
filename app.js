/* ==========================================================================
   WM Marcenaria — Interactive Portfolio Engine
   Edite SITE_CONFIG e PROJECTS abaixo para personalizar seu portfólio.
   ========================================================================== */

const SITE_CONFIG = {
  brand: "WM Marcenaria",
  role: "Marcenaria Sob Medida & Design de Interiores",
  location: "Brasil · Projetos Residenciais e Comerciais",
  email: "contato@wmmarcenaria.com.br",
  whatsapp: "(88) 98879-5704",
  whatsappNumber: "5588988795704", // Somente números com DDI (55) + DDD + número
  whatsappMessage: "Olá! Vim pelo portfólio da WM Marcenaria e gostaria de solicitar um orçamento de móveis sob medida.",
  instagram: "@wmmarcenaria",
  bioLead:
    "Transformamos espaços residenciais e comerciais através de marcenaria arquitetônica de precisão, materiais selecionados e acabamento impecável.",
  bioBody:
    "Cada projeto nasce da leitura cuidadosa do ambiente: aproveitamento milimétrico, ferragens de alto desempenho, encaixes limpos e harmonização entre pedras naturais, MDFs de alta densidade e iluminação integrada."
};

const ASSET_MAP = window.__EMBEDDED_ASSETS__ || {
  p1_hero: "assets/p1_hero.jpg",
  p1_02: "assets/p1_02.jpg",
  p1_03: "assets/p1_03.jpg",
  p1_04: "assets/p1_04.jpg",
  p2_hero: "assets/p2_hero.jpg",
  p2_02: "assets/p2_02.jpg",
  p2_03: "assets/p2_03.jpg",
  p2_04: "assets/p2_04.jpg",
  p3_hero: "assets/p3_hero.jpg",
  p3_02: "assets/p3_02.jpg",
  p3_03: "assets/p3_03.jpg",
  p5_hero: "assets/p5_hero.jpg",
  p5_02: "assets/p5_02.jpg",
  p5_03: "assets/p5_03.jpg",
  p5_04: "assets/p5_04.jpg",
  p6_hero: "assets/p6_hero.jpg",
  p6_02: "assets/p6_02.jpg",
  p6_03: "assets/p6_03.jpg",
  p6_04: "assets/p6_04.jpg",
  p7_hero: "assets/p7_hero.jpg",
  p7_02: "assets/p7_02.jpg",
  p7_03: "assets/p7_03.jpg",
  p7_04: "assets/p7_04.jpg",
  p8_hero: "assets/p8_hero.jpg",
  p8_02: "assets/p8_02.jpg",
  p8_03: "assets/p8_03.jpg"
};

const PROJECTS = [
  {
    id: "cozinha-ilha-torre-ripada",
    index: "01",
    title: "Cozinha Ilha & Ripado",
    subtitle: "Fendi Acetinado, Torre Ripada & Ilha em Pedra",
    category: "Cozinhas",
    tags: ["Cozinhas", "Minimalista", "Sob Medida"],
    year: "2026",
    client: "Residência Alto Padrão",
    scope: "Ilha Gourmet, Torre Quente Ripada & Armários com LED",
    hero: ASSET_MAP.p5_hero,
    summary:
      "Cozinha contemporânea de alto padrão que combina frentes superiores lisas em MDF fendi acetinado com fita de LED quente embutida, torre quente totalmente revestida em ripado vertical sob medida integrando micro-ondas e geladeira, e marcenaria da ilha central com gavetões em cava 45° sob bancada cascata em pedra natural.",
    gallery: [
      { src: ASSET_MAP.p5_hero, caption: "Vista geral da ilha em cascata, pendente dourado e torre quente ripada piso-teto" },
      { src: ASSET_MAP.p5_02, caption: "Armários aéreos minimalistas com iluminação LED contínua e coluna ripada" },
      { src: ASSET_MAP.p5_03, caption: "Marcenaria interna da ilha com gavetões profundos em cava 45° e cooktop" },
      { src: ASSET_MAP.p5_04, caption: "Detalhe do alinhamento milimétrico das gavetas junto à cascata em pedra" }
    ],
    materials: [
      { name: "Fendi Acetinado", spec: "MDF 18mm · Armários aéreos e torre ripada", color: "#b6ada4" },
      { name: "Off-White Fosco", spec: "MDF 18mm · Gaveteiros da ilha com cava 45°", color: "#ebe7df" },
      { name: "Pedra Natural Polida", spec: "Ilha central em cascata e bancada da pia", color: "#c9bba7" }
    ],
    specs: [
      { label: "Destaque", value: "Torre Quente Ripada" },
      { label: "Iluminação", value: "Perfil LED Linear 3000K" },
      { label: "Puxadores", value: "Cava Usinada 45° Oculta" },
      { label: "Ilha Central", value: "Gavetões + Porta-Condimentos" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Residencial · Cozinha com Ilha"],
      ["Acabamento Principal", "MDF Fendi Ripado & Off-White Fosco"],
      ["Diferencial", "Volumetria ripada piso-teto e iluminação LED integrada"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "escritorio-executivo-pedra",
    index: "02",
    title: "Escritório Executivo",
    subtitle: "MDF Amadeirado, Padrão Pedra & Metal Dourado",
    category: "Corporativo",
    tags: ["Corporativo", "Comercial", "Sob Medida"],
    year: "2026",
    client: "Sede Corporativa",
    scope: "Mesa Diretiva Diagonal, Sala de Reunião & Estantes Aéreas",
    hero: ASSET_MAP.p6_hero,
    summary:
      "Projeto autoral para diretoria e sala de reuniões unindo a nobreza do MDF amadeirado claro à expressividade do MDF padrão pedra marmorizada cinza. A mesa executiva exibe painel frontal geométrico com faixas diagonais intercaladas, acompanhada de mesa de reunião com faixa central em pedra, credenza sob medida e estantes suspensas em serralheria dourada.",
    gallery: [
      { src: ASSET_MAP.p6_hero, caption: "Mesa diretiva com painel geométrico diagonal em madeira e padrão pedra" },
      { src: ASSET_MAP.p6_02, caption: "Mesa de reunião bipartida com faixa central em pedra e estante dourada iluminada" },
      { src: ASSET_MAP.p6_03, caption: "Credenza lateral com portas em MDF padrão pedra rústica de veios marcantes" },
      { src: ASSET_MAP.p6_04, caption: "Detalhe do tampo engrossado amadeirado e encontro preciso com as frentes em pedra" }
    ],
    materials: [
      { name: "Carvalho Natural", spec: "MDF 18/36mm engrossado · Tampos e ripas", color: "#d4b898" },
      { name: "Pedra Cinza Rústica", spec: "MDF melamínico · Portas e faixas decorativas", color: "#7f8481" },
      { name: "Serralheria Dourada", spec: "Estrutura metálica aérea com pintura automotiva", color: "#bfa054" }
    ],
    specs: [
      { label: "Ambiente", value: "Diretoria & Reuniões" },
      { label: "Design Frontal", value: "Composição Diagonal" },
      { label: "Tampos", value: "Engrossados 36mm" },
      { label: "Serralheria", value: "Estante Suspensa Dourada" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Corporativo · Diretoria & Sala de Reunião"],
      ["Acabamento Principal", "MDF Carvalho Claro + MDF Padrão Pedra"],
      ["Diferencial", "Paginação geométrica sob medida e integração com serralheria"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "mobiliario-industrial-corporativo",
    index: "03",
    title: "Linha Industrial",
    subtitle: "Serralheria Grafite & Marcenaria Corporativa",
    category: "Corporativo",
    tags: ["Corporativo", "Comercial", "Sob Medida"],
    year: "2026",
    client: "Espaço Corporativo",
    scope: "Aparador de Copa, Estações de Trabalho & Bancadas",
    hero: ASSET_MAP.p7_hero,
    summary:
      "Linha de mobiliário corporativo em estilo industrial contemporâneo, combinando quadros estruturais em metalon grafite fosco com tampos e prateleiras em MDF amadeirado claro. Inclui aparador multiuso para copa com três níveis e aparadores traseiros, além de bancadas ergonômicas de alta resistência para múltiplas estações de trabalho.",
    gallery: [
      { src: ASSET_MAP.p7_hero, caption: "Aparador industrial para copa corporativa em metalon grafite e madeira clara" },
      { src: ASSET_MAP.p7_02, caption: "Bancada corporativa multi-monitores com tampo amadeirado e estrutura metálica" },
      { src: ASSET_MAP.p7_03, caption: "Perspectiva superior evidenciando os três níveis de prateleiras e acabamento limpo" },
      { src: ASSET_MAP.p7_04, caption: "Detalhe de encaixe entre o quadro metálico soldado e o tampo com rodabanca" }
    ],
    materials: [
      { name: "Amadeirado Claro", spec: "MDF 18/25mm · Fita de borda PVC 2mm", color: "#d7be9e" },
      { name: "Metalon Grafite", spec: "Aço carbono com pintura epóxi fosca", color: "#3d4247" },
      { name: "Pés Niveladores", spec: "Regulagem fina de piso para estabilidade total", color: "#1c1e21" }
    ],
    specs: [
      { label: "Estrutura", value: "Metalon Soldado & Pintado" },
      { label: "Aplicação", value: "Copa & Workstations" },
      { label: "Bordas", value: "Fita PVC Alta Resistência" },
      { label: "Ergonomia", value: "Norma Corporativa NR-17" }
    ],
    credits: [
      ["Marcenaria & Serralheria", SITE_CONFIG.brand],
      ["Tipologia", "Corporativo · Copa & Estações de Trabalho"],
      ["Acabamento Principal", "MDF Amadeirado + Aço Grafite Fosco"],
      ["Diferencial", "Alta durabilidade estrutural e encaixe milimétrico madeira-metal"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "recepcao-paineis-ripados",
    index: "04",
    title: "Recepção Ripada",
    subtitle: "Painéis Amadeirados & Balcão Comercial",
    category: "Comercial",
    tags: ["Comercial", "Corporativo", "Sob Medida"],
    year: "2026",
    client: "Clínica & Espaço Corporativo",
    scope: "Balcão de Recepção, Painéis Ripados & Painel de TV",
    hero: ASSET_MAP.p3_hero,
    summary:
      "Ambientação comercial acolhedora projetada para elevar a primeira impressão do cliente. O projeto combina painéis ripados verticais em amadeirado carvalho claro do piso ao teto, testeira ripada com arandela sobre o vidro da sala de espera, balcão de atendimento com nicho embutido e painel de TV com fiação oculta.",
    gallery: [
      { src: ASSET_MAP.p3_hero, caption: "Painel ripado piso-teto integrado ao balcão de recepção" },
      { src: ASSET_MAP.p3_02, caption: "Testeira ripada com iluminação quente sobre a vitrine de vidro" },
      { src: ASSET_MAP.p3_03, caption: "Painel de TV amadeirado com ripado lateral e passa-fios" }
    ],
    materials: [
      { name: "Carvalho Claro", spec: "MDF amadeirado · Ripas sob medida", color: "#c9ad8d" },
      { name: "Areia Suave", spec: "Balcão de recepção com nicho embutido", color: "#d7d0c2" },
      { name: "Luz Quente 3000K", spec: "Integração de arandelas e pendente", color: "#f3d5a5" }
    ],
    specs: [
      { label: "Ambiente", value: "Recepção & Espera" },
      { label: "Ripado", value: "Usinado Piso-Teto" },
      { label: "Elétrica", value: "Passa-fios & Interruptores" },
      { label: "Uso", value: "Alto Tráfego Comercial" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Comercial · Clínica / Escritório"],
      ["Acabamento Principal", "MDF Amadeirado Carvalho Claro"],
      ["Diferencial", "Integração de iluminação, vidro e elétrica embutida"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "cozinha-contraste-bronze",
    index: "05",
    title: "Cozinha Contraste",
    subtitle: "MDF Branco Acetinado & Perfil Bronze",
    category: "Cozinhas",
    tags: ["Cozinhas", "Sob Medida"],
    year: "2026",
    client: "Residência Privada",
    scope: "Cozinha em U, Portas de Correr, Gaveteiros & Gabinete",
    hero: ASSET_MAP.p1_hero,
    summary:
      "Projeto de marcenaria sob medida em layout em U, desenhado para dialogar com a bancada em granito preto e o revestimento marmorizado. As frentes em MDF branco acetinado são emolduradas por perfis metálicos escuros em tom bronze, unindo contraste arquitetônico, portas de correr que economizam circulação e organização interna otimizada.",
    gallery: [
      { src: ASSET_MAP.p1_hero, caption: "Integração de canto entre cooktop, pia e armário inferior" },
      { src: ASSET_MAP.p1_02, caption: "Portas de correr em perfil escuro e gaveteiro de canto" },
      { src: ASSET_MAP.p1_03, caption: "Alinhamento contínuo sob bancada de granito preto" },
      { src: ASSET_MAP.p1_04, caption: "Detalhe interno do gabinete com prateleira e dobradiças" }
    ],
    materials: [
      { name: "Branco Acetinado", spec: "MDF 18mm · Fosco de alta resistência", color: "#f1efe9" },
      { name: "Perfil Bronze Escuro", spec: "Alumínio anodizado · Puxador integrado", color: "#2d2621" },
      { name: "Granito Preto", spec: "Bancada existente integrada à marcenaria", color: "#151618" }
    ],
    specs: [
      { label: "Layout", value: "Cozinha em U / L" },
      { label: "Sistema de Portas", value: "Correr + Giro" },
      { label: "Ferragens", value: "Amortecimento Soft-Close" },
      { label: "Estrutura", value: "MDF 18mm Naval / Ultra" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Residencial · Cozinha Planejada"],
      ["Acabamento Frontal", "MDF Branco com Perfil Metálico Bronze"],
      ["Diferencial", "Aproveitamento total de canto e portas deslizantes"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "cozinha-areia-minimalista",
    index: "06",
    title: "Cozinha Areia",
    subtitle: "Fendi Fosco & Cava Usinada 45°",
    category: "Minimalista",
    tags: ["Cozinhas", "Minimalista", "Sob Medida"],
    year: "2026",
    client: "Apartamento Residencial",
    scope: "Gabinete em L, Gaveteiro 45° & Divisão Interna",
    hero: ASSET_MAP.p2_hero,
    summary:
      "Leveza visual e linhas puras definem esta cozinha em L. Executada em MDF tom areia/fendi acetinado sem puxadores aparentes — utilizando cava usinada a 45° — a marcenaria cria uma superfície monolítica contínua sob a bancada em quartzo branco, com interior todo em branco para máxima amplitude e limpeza.",
    gallery: [
      { src: ASSET_MAP.p2_hero, caption: "Perspectiva completa da cozinha em L integrada à geladeira" },
      { src: ASSET_MAP.p2_02, caption: "Frente contínua sem puxadores aparentes sob a cuba" },
      { src: ASSET_MAP.p2_03, caption: "Detalhe do gaveteiro com cava usinada a 45°" },
      { src: ASSET_MAP.p2_04, caption: "Interior modular em MDF branco com prateleiras duplas" }
    ],
    materials: [
      { name: "Areia / Fendi Fosco", spec: "MDF 18mm · Toque aveludado", color: "#b7a99a" },
      { name: "Branco Interno", spec: "MDF 15/18mm · Alta luminosidade interna", color: "#f6f5f0" },
      { name: "Quartzo Branco", spec: "Bancada clara com frontão reto", color: "#e9e6de" }
    ],
    specs: [
      { label: "Puxadores", value: "Cava Usinada 45°" },
      { label: "Modulação", value: "4 Portas + 3 Gavetas" },
      { label: "Corrediças", value: "Telescópicas Reforçadas" },
      { label: "Estética", value: "Monolítica Minimalista" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Residencial · Cozinha Minimalista"],
      ["Acabamento Frontal", "MDF Areia / Fendi Fosco"],
      ["Diferencial", "Abertura em cava 45° e alinhamento milimétrico"],
      ["Ano", "2026"]
    ]
  },
  {
    id: "lojas-vitrines-comerciais",
    index: "07",
    title: "Lojas & Vitrines",
    subtitle: "Balcões Expositores, Estantes Colmeia & Caixa",
    category: "Comercial",
    tags: ["Comercial", "Sob Medida"],
    year: "2026",
    client: "Varejo & Lojas Especializadas",
    scope: "Balcões de Atendimento, Vitrines em Vidro & Painéis Expositores",
    hero: ASSET_MAP.p8_hero,
    summary:
      "Soluções completas de marcenaria comercial para lojas de varejo, projetadas para destacar produtos, organizar estoque e agilizar o atendimento. Reúne balcões modulares em MDF preto com puxadores perfil bronze e estrutura metálica elevada, painéis expositores brancos com nichos iluminados, estantes colmeia piso-teto, vitrines em vidro temperado e balcão-caixa ergonômico.",
    gallery: [
      { src: ASSET_MAP.p8_hero, caption: "Balcão triplo em MDF preto com perfil bronze e painel expositor branco" },
      { src: ASSET_MAP.p8_02, caption: "Estante colmeia piso-teto e balcões vitrine com tampos em vidro temperado" },
      { src: ASSET_MAP.p8_03, caption: "Balcão de atendimento e checkout em estrutura metálica preta e MDF branco" }
    ],
    materials: [
      { name: "Preto TX Fosco", spec: "MDF 18mm · Alta resistência a risco para varejo", color: "#191a1d" },
      { name: "Branco TX & Vidro", spec: "Expositores claros e vitrines em vidro temperado", color: "#f2f1ed" },
      { name: "Perfil Bronze & Aço", spec: "Puxadores lineares anodizados e pés metálicos", color: "#8c6f48" }
    ],
    specs: [
      { label: "Segmento", value: "Lojas & Varejo" },
      { label: "Exposição", value: "Vitrines + Painel Nichos" },
      { label: "Base", value: "Pés Metálicos Niveladores" },
      { label: "Armazenamento", value: "Gaveteiros + Estoque Interno" }
    ],
    credits: [
      ["Marcenaria & Execução", SITE_CONFIG.brand],
      ["Tipologia", "Comercial · Mobiliário para Lojas"],
      ["Acabamento Principal", "MDF Preto TX, Branco Fosco & Perfil Bronze"],
      ["Diferencial", "Exposição estratégica de produtos com estoque integrado"],
      ["Ano", "2026"]
    ]
  }
];

const CATEGORIES = ["Todos os Projetos", "Cozinhas", "Corporativo", "Comercial", "Minimalista", "Sob Medida"];

/* ==========================================================================
   App State
   ========================================================================== */
const state = {
  view: "grid", // 'grid' | 'carousel' | 'case' | 'about'
  filter: "Todos os Projetos",
  carouselIndex: 0,
  activeProjectId: null,
  menuOpen: false,
  lightboxPhotos: [],
  lightboxIndex: 0,
  audioOn: false,
  catalogBrand: "Todas",
  catalogSearch: "",
  catalogGroupBy: "alpha" // 'alpha' | 'brand'
};

/* ==========================================================================
   DOM References
   ========================================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

const els = {
  preloader: $("#preloader"),
  preloaderBar: $("#preloader-bar"),
  preloaderPct: $("#preloader-pct"),
  bgCanvas: $("#bg-canvas"),
  crystalCanvas: $("#crystal-canvas"),
  cursorRing: $("#cursor-ring"),
  cursorLabel: $("#cursor-label"),
  brandBtn: $("#brand-btn"),
  backBtn: $("#back-to-work-btn"),
  filterWrap: $("#filter-wrap"),
  filterToggle: $("#filter-toggle"),
  filterCurrent: $("#filter-current"),
  filterMenu: $("#filter-menu"),
  catalogNavBtn: $("#catalog-nav-btn"),
  viewToggleBtn: $("#view-toggle-btn"),
  viewToggleText: $("#view-toggle-text"),
  menuToggleBtn: $("#menu-toggle-btn"),
  fullscreenMenu: $("#fullscreen-menu"),
  viewGrid: $("#view-grid"),
  viewCarousel: $("#view-carousel"),
  viewCase: $("#view-case"),
  viewCatalog: $("#view-catalog"),
  viewAbout: $("#view-about"),
  projectsGrid: $("#projects-grid"),
  galleryHeading: $("#gallery-heading"),
  galleryCount: $("#gallery-count"),
  carouselTrack: $("#carousel-track"),
  carouselIndex: $("#carousel-index"),
  carouselTitle: $("#carousel-title"),
  carouselSub: $("#carousel-sub"),
  carouselPrev: $("#carousel-prev"),
  carouselNext: $("#carousel-next"),
  carouselOpenBtn: $("#carousel-open-btn"),
  scrollUpBtn: $("#scroll-up-btn"),
  scrollDownBtn: $("#scroll-down-btn"),
  scrollProgressFill: $("#scroll-progress-fill"),
  scrollProgressLabel: $("#scroll-progress-label"),
  audioToggleBtn: $("#audio-toggle-btn"),
  audioWave: $("#audio-wave"),
  lightbox: $("#lightbox"),
  lightboxImg: $("#lightbox-img"),
  lightboxTitle: $("#lightbox-title"),
  lightboxEyebrow: $("#lightbox-eyebrow"),
  lightboxCounter: $("#lightbox-counter"),
  lightboxConceptWrap: $("#lightbox-concept-wrap"),
  lightboxConcept: $("#lightbox-concept"),
  lightboxCaption: $("#lightbox-caption"),
  lightboxSwatchToggle: $("#lightbox-swatch-toggle"),
  lightboxSwatchImg: $("#lightbox-swatch-img"),
  lightboxSwatchHint: $("#lightbox-swatch-hint"),
  lightboxClose: $("#lightbox-close"),
  lightboxPrev: $("#lightbox-prev"),
  lightboxNext: $("#lightbox-next")
};

/* ==========================================================================
   Preloader (000 / 100)
   ========================================================================== */
function runPreloader() {
  let pct = 0;
  const step = () => {
    pct = Math.min(100, pct + Math.floor(Math.random() * 14 + 9));
    els.preloaderBar.style.width = `${pct}%`;
    els.preloaderPct.textContent = `${String(pct).padStart(3, "0")} / 100`;
    if (pct < 100) {
      setTimeout(step, 38);
    } else {
      setTimeout(() => {
        els.preloader.classList.add("is-done");
      }, 220);
    }
  };
  step();
}

/* ==========================================================================
   Faceted 3D-Style Background Mesh (Resn-inspired)
   ========================================================================== */
const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

function initFacetedBackground() {
  const canvas = els.bgCanvas;
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let pts = [];
  let cols = 10;
  let rows = 6;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = width < 700 ? 6 : 11;
    rows = width < 700 ? 5 : 7;
    pts = [];
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const bx = (c / cols) * (width + 160) - 80;
        const by = (r / rows) * (height + 160) - 80;
        pts.push({
          bx,
          by,
          ox: (Math.random() - 0.5) * 46,
          oy: (Math.random() - 0.5) * 46,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.5
        });
      }
    }
  }

  resize();
  window.addEventListener("resize", resize);

  function draw(t) {
    requestAnimationFrame(draw);
    if (document.body.classList.contains("mode-light")) return;

    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    const lx = pointer.x * width;
    const ly = pointer.y * height;
    const scrollOffset = (window.scrollY || 0) * 0.05;
    const time = t * 0.0007;

    ctx.fillStyle = "#0c0c0e";
    ctx.fillRect(0, 0, width, height);

    const coords = pts.map((p) => ({
      x: p.bx + p.ox + Math.sin(time * p.speed + p.phase) * 14,
      y: p.by + p.oy + Math.cos(time * p.speed + p.phase) * 14 - (scrollOffset % 60)
    }));

    const stride = cols + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i0 = r * stride + c;
        const i1 = i0 + 1;
        const i2 = i0 + stride;
        const i3 = i2 + 1;
        drawTri(coords[i0], coords[i1], coords[i2], lx, ly);
        drawTri(coords[i1], coords[i3], coords[i2], lx, ly);
      }
    }
  }

  function drawTri(a, b, c, lx, ly) {
    const cx = (a.x + b.x + c.x) / 3;
    const cy = (a.y + b.y + c.y) / 3;
    const dist = Math.hypot(cx - lx, cy - ly);
    const glow = Math.max(0, 1 - dist / Math.max(width * 0.55, 420));
    const facetHash = ((a.x * 0.013 + b.y * 0.017) % 1 + 1) % 1;
    const base = 13 + facetHash * 7 + glow * 16;
    const warmR = Math.round(base + glow * 14);
    const warmG = Math.round(base + glow * 9);
    const warmB = Math.round(base + glow * 4);

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(c.x, c.y);
    ctx.closePath();
    ctx.fillStyle = `rgb(${warmR},${warmG},${warmB})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(200,169,126,${0.03 + glow * 0.09})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3D Rotating Crystal in Fullscreen Menu (Resn Drop Homage)
   ========================================================================== */
function initCrystalCanvas() {
  const canvas = els.crystalCanvas;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;

  // Faceted octahedron / elongated diamond vertices
  const verts = [
    [0, -1.55, 0],
    [0.95, -0.2, 0.55],
    [0.95, -0.2, -0.55],
    [0, -0.2, -1.1],
    [-0.95, -0.2, -0.55],
    [-0.95, -0.2, 0.55],
    [0, -0.2, 1.1],
    [0.65, 0.75, 0.38],
    [-0.65, 0.75, 0.38],
    [0, 0.75, -0.76],
    [0, 1.55, 0]
  ];

  const edges = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
    [1,2],[2,3],[3,4],[4,5],[5,6],[6,1],
    [1,7],[6,7],[5,8],[4,8],[2,9],[3,9],
    [7,8],[8,9],[9,7],
    [7,10],[8,10],[9,10]
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  function render(t) {
    requestAnimationFrame(render);
    if (!state.menuOpen) return;

    ctx.clearRect(0, 0, w, h);
    const angleY = t * 0.00045 + (pointer.x - 0.5) * 1.4;
    const angleX = 0.25 + (pointer.y - 0.5) * 0.8;
    const scale = Math.min(w, h) * 0.22;

    const proj = verts.map(([x, y, z]) => {
      // Rotate Y
      const x1 = x * Math.cos(angleY) - z * Math.sin(angleY);
      const z1 = x * Math.sin(angleY) + z * Math.cos(angleY);
      // Rotate X
      const y2 = y * Math.cos(angleX) - z1 * Math.sin(angleX);
      const z2 = y * Math.sin(angleX) + z1 * Math.cos(angleX);
      const fov = 4.2 / (4.2 + z2);
      return {
        x: w / 2 + x1 * scale * fov,
        y: h / 2 + y2 * scale * fov,
        z: z2
      };
    });

    // Subtle radial halo
    const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, scale * 1.8);
    grad.addColorStop(0, "rgba(200, 169, 126, 0.14)");
    grad.addColorStop(1, "rgba(200, 169, 126, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    edges.forEach(([i, j]) => {
      const a = proj[i];
      const b = proj[j];
      const depth = 1 - ((a.z + b.z) * 0.5 + 1.5) / 3.5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(200, 169, 126, ${Math.max(0.12, Math.min(0.65, depth * 0.7))})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });
  }

  requestAnimationFrame(render);
}

/* ==========================================================================
   Ambient Audio + Animated Sine Wave (Resn-inspired)
   ========================================================================== */
let audioCtx = null;
let masterGain = null;

function toggleAudio() {
  state.audioOn = !state.audioOn;
  els.audioToggleBtn.setAttribute("aria-pressed", String(state.audioOn));

  if (state.audioOn) {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      // Warm subtle architectural ambient chord (A2 + E3 + B3)
      [110, 164.81, 246.94].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const g = audioCtx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = 420;
        g.gain.value = idx === 0 ? 0.25 : 0.09;
        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start();
      });
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.6);
  } else if (audioCtx && masterGain) {
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
  }
}

function initAudioWave() {
  const canvas = els.audioWave;
  const ctx = canvas.getContext("2d");
  let amp = 0;

  function draw(t) {
    requestAnimationFrame(draw);
    const target = state.audioOn ? 5.5 : 0;
    amp += (target - amp) * 0.1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    const mid = canvas.height / 2;
    for (let x = 0; x <= canvas.width; x++) {
      const y = mid + Math.sin(x * 0.28 + t * 0.008) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = document.body.classList.contains("mode-light") ? "#141412" : "#c8a97e";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  requestAnimationFrame(draw);
}

/* ==========================================================================
   Custom Cursor
   ========================================================================== */
function initCursor() {
  let cx = -100;
  let cy = -100;
  let tx = -100;
  let ty = -100;

  window.addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    pointer.tx = e.clientX / window.innerWidth;
    pointer.ty = e.clientY / window.innerHeight;
    els.cursorRing.classList.add("is-visible");
  });

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-cursor], button, a");
    if (target) {
      els.cursorRing.classList.add("is-hover");
      const label = target.getAttribute("data-cursor");
      if (label) {
        els.cursorLabel.textContent = label;
        els.cursorRing.classList.add("has-label");
      } else {
        els.cursorLabel.textContent = "";
        els.cursorRing.classList.remove("has-label");
      }
    } else {
      els.cursorRing.classList.remove("is-hover", "has-label");
      els.cursorLabel.textContent = "";
    }
  });

  function loop() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    els.cursorRing.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ==========================================================================
   Rendering Views
   ========================================================================== */
function getFilteredProjects() {
  if (state.filter === "Todos os Projetos") return PROJECTS;
  return PROJECTS.filter((p) => p.tags.includes(state.filter));
}

function renderFilters() {
  els.filterMenu.innerHTML = CATEGORIES.map((cat) => {
    const active = cat === state.filter ? "is-active" : "";
    return `<button class="filter-option ${active}" role="menuitem" type="button" data-filter="${cat}">${cat}</button>`;
  }).join("");

  $$(".filter-option", els.filterMenu).forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      els.filterCurrent.textContent = state.filter;
      els.filterWrap.classList.remove("is-open");
      els.filterToggle.setAttribute("aria-expanded", "false");
      renderFilters();
      renderGrid();
      renderCarousel();
    });
  });
}

function renderGrid() {
  const list = getFilteredProjects();
  els.galleryHeading.textContent =
    state.filter === "Todos os Projetos" ? "Projetos Selecionados" : state.filter;
  els.galleryCount.textContent = String(list.length).padStart(2, "0");

  els.projectsGrid.innerHTML = list
    .map(
      (p, idx) => `
      <article class="project-card" style="animation-delay: ${idx * 90}ms" data-open-case="${p.id}" data-cursor="VER" tabindex="0" role="button" aria-label="Abrir projeto ${p.title}">
        <div class="project-card__frame">
          <img class="project-card__img" src="${p.hero}" alt="${p.title} — ${p.subtitle}" loading="lazy" />
          <div class="project-card__sheen"></div>
          <span class="project-card__badge mono">${p.index} · ${p.category}</span>
        </div>
        <div class="project-card__meta">
          <div>
            <h2 class="project-card__title">${p.title}</h2>
            <p class="project-card__sub">${p.subtitle}</p>
          </div>
          <span class="project-card__year mono">${p.year}</span>
        </div>
      </article>
    `
    )
    .join("");

  // 3D tilt interaction on cards
  $$(".project-card", els.projectsGrid).forEach((card) => {
    const frame = $(".project-card__frame", card);
    card.addEventListener("mousemove", (e) => {
      const rect = frame.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateZ(8px)`;
    });
    card.addEventListener("mouseleave", () => {
      frame.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px)";
    });
    card.addEventListener("click", () => navigate(`#!/project/${card.dataset.openCase}`));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate(`#!/project/${card.dataset.openCase}`);
      }
    });
  });
}

function renderCarousel() {
  const list = getFilteredProjects();
  if (state.carouselIndex >= list.length) state.carouselIndex = 0;

  els.carouselTrack.innerHTML = list
    .map(
      (p, i) => `
      <div class="carousel-item" data-idx="${i}" data-cursor="${i === state.carouselIndex ? "ABRIR" : "FOCAR"}">
        <img src="${p.hero}" alt="${p.title}" />
      </div>
    `
    )
    .join("");

  $$(".carousel-item", els.carouselTrack).forEach((item) => {
    item.addEventListener("click", () => {
      const i = Number(item.dataset.idx);
      if (i === state.carouselIndex) {
        navigate(`#!/project/${list[i].id}`);
      } else {
        state.carouselIndex = i;
        updateCarouselPositions();
      }
    });
  });

  updateCarouselPositions();
}

function updateCarouselPositions() {
  const list = getFilteredProjects();
  if (!list.length) return;
  const active = list[state.carouselIndex];

  els.carouselIndex.textContent = `${String(state.carouselIndex + 1).padStart(2, "0")} / ${String(
    list.length
  ).padStart(2, "0")}`;
  els.carouselTitle.textContent = active.title;
  els.carouselSub.textContent = `${active.subtitle} · ${active.year}`;
  els.carouselOpenBtn.onclick = () => navigate(`#!/project/${active.id}`);

  $$(".carousel-item", els.carouselTrack).forEach((item, i) => {
    let diff = i - state.carouselIndex;
    if (diff > list.length / 2) diff -= list.length;
    if (diff < -list.length / 2) diff += list.length;

    const abs = Math.abs(diff);
    const tx = diff * 310;
    const tz = -abs * 180;
    const ry = diff * -24;
    const opacity = abs > 2 ? 0 : 1 - abs * 0.34;
    item.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${1 - abs * 0.1})`;
    item.style.opacity = String(opacity);
    item.style.zIndex = String(20 - abs);
    item.style.filter = abs === 0 ? "brightness(1)" : "brightness(0.55)";
    item.setAttribute("data-cursor", abs === 0 ? "ABRIR" : "FOCAR");
  });
}

function renderCaseStudy(projectId) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  const project = PROJECTS[idx >= 0 ? idx : 0];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  state.activeProjectId = project.id;

  const secondaryPhotos = project.gallery.slice(1);

  els.viewCase.innerHTML = `
    <!-- Hero Editorial (Martin Ehrlich) -->
    <header class="case-hero">
      <div class="case-hero__stage">
        <div class="case-hero__frame" data-lightbox-idx="0" data-cursor="ZOOM">
          <img src="${project.hero}" alt="${project.title}" />
        </div>
        <h1 class="case-hero__title">${project.title}</h1>
      </div>
      <button id="case-scroll-down" class="case-hero__scroll" type="button" aria-label="Rolar para detalhes do projeto">⌄</button>
    </header>

    <!-- Seção PROJETO -->
    <section id="case-overview-sec" class="case-section">
      <div class="case-overview">
        <div>
          <h2 class="case-label">PROJETO</h2>
          <ul class="case-meta-list">
            <li>${project.scope}</li>
            <li>${project.year}</li>
            <li>${project.client}</li>
          </ul>
        </div>
        <div>
          <p class="case-lead">${project.summary}</p>
          <button class="case-cta" type="button" data-go-contact>Solicitar orçamento similar →</button>
        </div>
      </div>
    </section>

    <!-- Faixa Escura Editorial (Colagem de Fotografias) -->
    <section class="case-dark-band">
      <div class="case-dark-band__inner">
        <div class="case-band-head">
          <div>
            <span>DETALHES DE EXECUÇÃO</span>
            <h2>${project.subtitle}</h2>
          </div>
          <span class="mono">${String(project.gallery.length).padStart(2, "0")} FOTOGRAFIAS</span>
        </div>

        <div class="case-collage">
          ${secondaryPhotos
            .map(
              (photo, i) => `
              <figure class="case-photo-card ${i % 2 === 1 ? "is-offset" : ""}" data-lightbox-idx="${i + 1}" data-cursor="ZOOM">
                <div class="case-photo-card__wrap">
                  <img src="${photo.src}" alt="${photo.caption}" />
                </div>
                <figcaption>
                  <span>${photo.caption}</span>
                  <span class="mono">0${i + 2}</span>
                </figcaption>
              </figure>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Sistema de Materiais & Especificações (Pebble Life Design System) -->
    <section class="case-section">
      <h2 class="case-label">MATERIAIS &amp; ACABAMENTOS</h2>
      <div class="materials-grid">
        ${project.materials
          .map(
            (m) => `
            <div class="swatch-card">
              <div class="swatch-card__tone" style="background:${m.color}"></div>
              <div class="swatch-card__body">
                <h3 class="swatch-card__name">${m.name}</h3>
                <p class="swatch-card__spec">${m.spec}</p>
              </div>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="specs-grid">
        ${project.specs
          .map(
            (s) => `
            <div class="spec-box">
              <span class="spec-box__kicker">${s.label}</span>
              <span class="spec-box__value">${s.value}</span>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- Ficha Técnica (Credits) -->
    <section class="case-section" style="padding-top: 0;">
      <div class="credits-layout">
        <h2 class="case-label">FICHA TÉCNICA</h2>
        <ul class="credits-list">
          ${project.credits
            .map(([role, val]) => `<li><span>${role}</span><span>${val}</span></li>`)
            .join("")}
        </ul>
      </div>
    </section>

    <!-- Rodapé Próximo Projeto -->
    <footer class="next-project" id="next-project-trigger" data-cursor="PRÓXIMO" tabindex="0" role="button" aria-label="Ir para o próximo projeto: ${nextProject.title}">
      <span class="next-project__kicker">PRÓXIMO PROJETO</span>
      <h2 class="next-project__title">${nextProject.title}</h2>
      <div class="next-project__thumb">
        <img src="${nextProject.hero}" alt="${nextProject.title}" />
      </div>
    </footer>
  `;

  // Bind case interactions
  $("#case-scroll-down", els.viewCase).addEventListener("click", () => {
    $("#case-overview-sec", els.viewCase).scrollIntoView({ behavior: "smooth" });
  });

  $("[data-go-contact]", els.viewCase).addEventListener("click", () => {
    navigate("#!/about");
  });

  $$("[data-lightbox-idx]", els.viewCase).forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(project.gallery, Number(el.dataset.lightboxIdx));
    });
  });

  const nextEl = $("#next-project-trigger", els.viewCase);
  nextEl.addEventListener("click", () => navigate(`#!/project/${nextProject.id}`));
  nextEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(`#!/project/${nextProject.id}`);
    }
  });
}

/* ==========================================================================
   VIEW 4: Catálogo de Madeiras (Separado somente por Fabricante + Modelo de Móvel)
   ========================================================================== */
function getWoodCatalog() {
  const raw = window.__CATALOG_WOODS__ || [];
  const embeddedWoods = window.__EMBEDDED_WOODS__ || null;
  const embeddedFurn = window.__EMBEDDED_FURNITURE__ || null;
  return raw.map((item) => ({
    ...item,
    swatchSrc: embeddedWoods && embeddedWoods[item.swatchKey] ? embeddedWoods[item.swatchKey] : item.img,
    furnSrc: embeddedFurn && embeddedFurn[item.furnKey] ? embeddedFurn[item.furnKey] : item.furnImg
  }));
}

function normalizeStr(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderCatalog() {
  const allWoods = getWoodCatalog();
  const brandOrder = ["Todos", "Guararapes", "Berneck", "Arauco", "Eucatex MDF", "Ripado Eucatex"];
  const brandCounts = { Todos: allWoods.length };
  allWoods.forEach((w) => {
    brandCounts[w.brand] = (brandCounts[w.brand] || 0) + 1;
  });

  if (state.catalogBrand === "Todas") state.catalogBrand = "Todos";

  if (!els.viewCatalog.dataset.mounted) {
    els.viewCatalog.dataset.mounted = "true";
    els.viewCatalog.innerHTML = `
      <div class="catalog-wrap">
        <div class="catalog-head">
          <div>
            <p class="eyebrow">CATÁLOGO DE MADEIRAS POR FABRICANTE</p>
            <h1 class="gallery-title">
              <span>Madeiras &amp; Móveis Aplicados</span>
              <sup id="catalog-total-count" class="gallery-count mono">${allWoods.length}</sup>
            </h1>
            <p class="catalog-sub">
              Selecione o fabricante abaixo para explorar cada padrão de madeira acompanhado de um modelo específico de móvel aplicado e da amostra real da textura.
            </p>
          </div>
        </div>

        <div class="catalog-controls">
          <div class="catalog-top-row">
            <label class="catalog-search">
              <span aria-hidden="true" style="color:var(--accent)">⌕</span>
              <input id="catalog-search-input" type="search" placeholder="Buscar por nome da madeira ou modelo de móvel (ex: Freijó, Cozinha, Closet, Ripado)..." autocomplete="off" />
            </label>
          </div>
          <div id="catalog-brands-bar" class="catalog-brands"></div>
        </div>

        <div id="catalog-groups"></div>
      </div>
    `;

    const searchInput = $("#catalog-search-input", els.viewCatalog);
    searchInput.addEventListener("input", (e) => {
      state.catalogSearch = e.target.value;
      updateCatalogList();
    });
  }

  // Render manufacturer filter chips
  const brandsBar = $("#catalog-brands-bar", els.viewCatalog);
  brandsBar.innerHTML = brandOrder
    .filter((b) => brandCounts[b] > 0)
    .map(
      (b) => `
      <button class="brand-chip ${state.catalogBrand === b ? "is-active" : ""}" data-brand="${b}" type="button">
        <span>${b === "Todos" ? "Todos os Fabricantes" : b}</span>
        <span class="brand-chip__cnt mono">${brandCounts[b]}</span>
      </button>
    `
    )
    .join("");

  $$(".brand-chip", brandsBar).forEach((btn) => {
    btn.addEventListener("click", () => {
      state.catalogBrand = btn.dataset.brand;
      renderCatalog();
    });
  });

  updateCatalogList();
}

function updateCatalogList() {
  const allWoods = getWoodCatalog();
  const q = normalizeStr(state.catalogSearch.trim());
  const filtered = allWoods.filter((w) => {
    const matchBrand = state.catalogBrand === "Todos" || w.brand === state.catalogBrand;
    if (!matchBrand) return false;
    if (!q) return true;
    const hay = normalizeStr(`${w.name} ${w.brand} ${w.line} ${w.finish} ${w.furnitureModel || ""}`);
    return hay.includes(q);
  });

  const countEl = $("#catalog-total-count", els.viewCatalog);
  if (countEl) countEl.textContent = String(filtered.length).padStart(2, "0");

  const groupsContainer = $("#catalog-groups", els.viewCatalog);

  if (!filtered.length) {
    groupsContainer.innerHTML = `
      <div class="catalog-empty">
        Nenhum padrão encontrado para "<strong>${state.catalogSearch}</strong>". Tente outro termo ou selecione outro fabricante.
      </div>
    `;
    return;
  }

  // Group strictly by manufacturer
  const brandOrder = ["Guararapes", "Berneck", "Arauco", "Eucatex MDF", "Ripado Eucatex"];
  const groups = new Map();
  brandOrder.forEach((b) => groups.set(b, []));
  filtered.forEach((w) => {
    if (!groups.has(w.brand)) groups.set(w.brand, []);
    groups.get(w.brand).push(w);
  });

  const activeBrands = Array.from(groups.keys()).filter((b) => groups.get(b).length > 0);

  // Lightbox items show the furniture photo on top, and material name + concept below
  const lightboxItems = filtered.map((w) => ({
    src: w.furnSrc,
    swatchSrc: w.swatchSrc,
    title: w.name,
    eyebrow: `${w.brand} · ${w.line} · ${w.finish}`,
    caption: `Modelo aplicado: ${w.furnitureModel}`,
    concept: w.concept || ""
  }));
  const indexMap = new Map();
  filtered.forEach((w, idx) => indexMap.set(w.id, idx));

  groupsContainer.innerHTML = activeBrands
    .map((brand) => {
      const items = groups.get(brand);
      const safeId = brand.replace(/[^a-zA-Z0-9]/g, "");
      return `
        <div class="catalog-group" id="cat-brand-${safeId}">
          <div class="catalog-group__head">
            <h2 class="catalog-group__title">${brand}</h2>
            <span class="catalog-group__count mono">${items.length} ${items.length === 1 ? "PADRÃO" : "PADRÕES"}</span>
          </div>
          <div class="wood-grid">
            ${items
              .map(
                (w) => `
                <article class="wood-card" data-wood-idx="${indexMap.get(w.id)}" data-cursor="VER" tabindex="0" role="button" aria-label="${w.name} — ${w.furnitureModel} (${w.brand})">
                  <div class="wood-card__visual">
                    <img class="wood-card__furn" src="${w.furnSrc}" alt="${w.furnitureModel} em ${w.name} (${w.brand})" />
                    <span class="wood-card__model-tag">${w.furnitureModel}</span>
                    <div class="wood-card__swatch-pip" title="Amostra da madeira ${w.name}">
                      <img src="${w.swatchSrc}" alt="Textura ${w.name}" />
                    </div>
                  </div>
                  <div class="wood-card__body">
                    <h3 class="wood-card__name">${w.name}</h3>
                    <p class="wood-card__meta">${w.line} · ${w.finish}</p>
                    <p class="wood-card__model-line">
                      <span>Modelo aplicado</span>
                      <strong>${w.furnitureModel}</strong>
                    </p>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  $$(".wood-card", groupsContainer).forEach((card) => {
    const open = () => openLightbox(lightboxItems, Number(card.dataset.woodIdx));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderAbout() {
  els.viewAbout.innerHTML = `
    <div class="about-wrap">
      <p class="eyebrow">SOBRE O ESTÚDIO</p>
      <h1 class="gallery-title">${SITE_CONFIG.brand}</h1>
      <div class="about-grid">
        <div>
          <p class="about-lead">${SITE_CONFIG.bioLead}</p>
          <p class="about-body">${SITE_CONFIG.bioBody}</p>
          <button class="btn-outline-light" type="button" id="about-back-work">← Ver Todos os Projetos</button>
        </div>
        <div class="contact-card">
          <div class="contact-row">
            <span>Especialidade</span>
            <strong>${SITE_CONFIG.role}</strong>
          </div>
          <div class="contact-row">
            <span>Atendimento</span>
            <strong>${SITE_CONFIG.location}</strong>
          </div>
          <div class="contact-row">
            <span>WhatsApp / Orçamentos</span>
            <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">${SITE_CONFIG.whatsapp} ↗</a>
          </div>
          <div class="contact-row">
            <span>E-mail</span>
            <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
          </div>
          <div class="contact-row">
            <span>Instagram</span>
            <strong>${SITE_CONFIG.instagram}</strong>
          </div>
        </div>
      </div>
    </div>
  `;

  $("#about-back-work", els.viewAbout).addEventListener("click", () => navigate("#!/work/all"));
}

function getWhatsAppUrl(customMsg) {
  const num = (SITE_CONFIG.whatsappNumber || SITE_CONFIG.whatsapp || "").replace(/\D/g, "");
  const text = customMsg || SITE_CONFIG.whatsappMessage || "Olá! Gostaria de solicitar um orçamento.";
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

function updateWhatsAppLink(customMsg) {
  const btn = $("#whatsapp-float");
  if (!btn) return;
  let msg = customMsg || SITE_CONFIG.whatsappMessage;
  if (!customMsg && state.view === "case" && state.activeProjectId) {
    const p = PROJECTS.find((item) => item.id === state.activeProjectId);
    if (p) msg = `Olá! Vi o projeto "${p.title}" no portfólio e gostaria de solicitar um orçamento similar.`;
  } else if (!customMsg && state.view === "catalog") {
    msg = "Olá! Estava vendo o catálogo de madeiras no site e gostaria de solicitar um orçamento sob medida.";
  }
  btn.href = getWhatsAppUrl(msg);
}

/* ==========================================================================
   Lightbox / Detalhe do Material
   ========================================================================== */
let lightboxShowingSwatch = false;

function openLightbox(photos, idx) {
  state.lightboxPhotos = photos;
  state.lightboxIndex = idx;
  lightboxShowingSwatch = false;
  updateLightbox();
  els.lightbox.classList.remove("hidden");
  document.body.classList.add("no-scroll");
}

function updateLightbox() {
  const item = state.lightboxPhotos[state.lightboxIndex];
  if (!item) return;
  lightboxShowingSwatch = false;

  els.lightboxImg.src = item.src;
  els.lightboxImg.alt = item.title || item.caption || "";
  els.lightboxCounter.textContent = `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(
    state.lightboxPhotos.length
  ).padStart(2, "0")}`;

  if (item.title) {
    els.lightboxEyebrow.textContent = item.eyebrow || "";
    els.lightboxTitle.textContent = item.title;
    els.lightboxTitle.classList.remove("hidden");
  } else {
    els.lightboxEyebrow.textContent = "DETALHE DO PROJETO";
    els.lightboxTitle.textContent = "";
    els.lightboxTitle.classList.add("hidden");
  }

  if (item.concept) {
    els.lightboxConcept.textContent = item.concept;
    els.lightboxConceptWrap.classList.remove("hidden");
  } else {
    els.lightboxConcept.textContent = "";
    els.lightboxConceptWrap.classList.add("hidden");
  }

  els.lightboxCaption.textContent = item.caption || "";

  if (item.swatchSrc) {
    els.lightboxSwatchImg.src = item.swatchSrc;
    els.lightboxSwatchHint.textContent = "Ver textura";
    els.lightboxSwatchToggle.classList.remove("hidden");
    els.lightboxSwatchToggle.onclick = (e) => {
      e.stopPropagation();
      lightboxShowingSwatch = !lightboxShowingSwatch;
      els.lightboxImg.src = lightboxShowingSwatch ? item.swatchSrc : item.src;
      els.lightboxSwatchImg.src = lightboxShowingSwatch ? item.src : item.swatchSrc;
      els.lightboxSwatchHint.textContent = lightboxShowingSwatch ? "Ver móvel" : "Ver textura";
    };
  } else {
    els.lightboxSwatchToggle.classList.add("hidden");
  }
}

function closeLightbox() {
  els.lightbox.classList.add("hidden");
  document.body.classList.remove("no-scroll");
}

/* ==========================================================================
   SPA Hashbang Routing (#!/work/all, #!/work/, #!/project/<id>, #!/catalog, #!/about)
   ========================================================================== */
function setMenuOpen(open) {
  state.menuOpen = open;
  els.fullscreenMenu.classList.toggle("hidden", !open);
  els.menuToggleBtn.classList.toggle("is-open", open);
  els.menuToggleBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("no-scroll", open);
}

function navigate(hash) {
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  } else {
    applyRoute();
  }
}

function applyRoute() {
  const hash = window.location.hash || "#!/work/all";
  setMenuOpen(false);

  els.viewGrid.classList.add("hidden");
  els.viewCarousel.classList.add("hidden");
  els.viewCase.classList.add("hidden");
  els.viewCatalog.classList.add("hidden");
  els.viewAbout.classList.add("hidden");
  els.catalogNavBtn.classList.remove("is-active");

  if (hash.startsWith("#!/project/")) {
    const slug = hash.replace("#!/project/", "").replace(/\/$/, "");
    state.view = "case";
    document.body.classList.remove("mode-dark");
    document.body.classList.add("mode-light");
    els.filterWrap.classList.add("hidden");
    els.viewToggleBtn.classList.add("hidden");
    els.backBtn.classList.remove("hidden");
    renderCaseStudy(slug);
    els.viewCase.classList.remove("hidden");
  } else if (hash === "#!/catalog") {
    state.view = "catalog";
    document.body.classList.remove("mode-light");
    document.body.classList.add("mode-dark");
    els.filterWrap.classList.add("hidden");
    els.viewToggleBtn.classList.add("hidden");
    els.backBtn.classList.remove("hidden");
    els.catalogNavBtn.classList.add("is-active");
    renderCatalog();
    els.viewCatalog.classList.remove("hidden");
  } else if (hash === "#!/work/" || hash === "#!/carousel") {
    state.view = "carousel";
    document.body.classList.remove("mode-light");
    document.body.classList.add("mode-dark");
    els.filterWrap.classList.remove("hidden");
    els.viewToggleBtn.classList.remove("hidden");
    els.viewToggleText.textContent = "Ver Grade";
    els.backBtn.classList.add("hidden");
    renderCarousel();
    els.viewCarousel.classList.remove("hidden");
  } else if (hash === "#!/about") {
    state.view = "about";
    document.body.classList.remove("mode-light");
    document.body.classList.add("mode-dark");
    els.filterWrap.classList.add("hidden");
    els.viewToggleBtn.classList.add("hidden");
    els.backBtn.classList.remove("hidden");
    renderAbout();
    els.viewAbout.classList.remove("hidden");
  } else {
    state.view = "grid";
    document.body.classList.remove("mode-light");
    document.body.classList.add("mode-dark");
    els.filterWrap.classList.remove("hidden");
    els.viewToggleBtn.classList.remove("hidden");
    els.viewToggleText.textContent = "Carrossel 3D";
    els.backBtn.classList.add("hidden");
    renderGrid();
    els.viewGrid.classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  updateScrollProgress();
  updateWhatsAppLink();
}

function updateScrollProgress() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
  els.scrollProgressFill.style.width = `${pct}%`;
  els.scrollProgressLabel.textContent = `${String(pct).padStart(2, "0")}%`;
}

/* ==========================================================================
   Events & Bootstrap
   ========================================================================== */
function bindEvents() {
  els.brandBtn.addEventListener("click", () => navigate("#!/work/all"));
  els.backBtn.addEventListener("click", () => navigate("#!/work/all"));
  els.catalogNavBtn.addEventListener("click", () => {
    navigate(state.view === "catalog" ? "#!/work/all" : "#!/catalog");
  });

  els.filterToggle.addEventListener("click", () => {
    const open = els.filterWrap.classList.toggle("is-open");
    els.filterToggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (e) => {
    if (!els.filterWrap.contains(e.target)) {
      els.filterWrap.classList.remove("is-open");
      els.filterToggle.setAttribute("aria-expanded", "false");
    }
  });

  els.viewToggleBtn.addEventListener("click", () => {
    navigate(state.view === "carousel" ? "#!/work/all" : "#!/work/");
  });

  els.menuToggleBtn.addEventListener("click", () => setMenuOpen(!state.menuOpen));

  $$(".fs-link", els.fullscreenMenu).forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.nav;
      if (target === "work") navigate("#!/work/all");
      if (target === "carousel") navigate("#!/work/");
      if (target === "catalog") navigate("#!/catalog");
      if (target === "about") navigate("#!/about");
    });
  });

  els.carouselPrev.addEventListener("click", () => {
    const len = getFilteredProjects().length;
    state.carouselIndex = (state.carouselIndex - 1 + len) % len;
    updateCarouselPositions();
  });

  els.carouselNext.addEventListener("click", () => {
    const len = getFilteredProjects().length;
    state.carouselIndex = (state.carouselIndex + 1) % len;
    updateCarouselPositions();
  });

  els.scrollUpBtn.addEventListener("click", () => {
    window.scrollBy({ top: -window.innerHeight * 0.75, behavior: "smooth" });
  });

  els.scrollDownBtn.addEventListener("click", () => {
    window.scrollBy({ top: window.innerHeight * 0.75, behavior: "smooth" });
  });

  els.audioToggleBtn.addEventListener("click", toggleAudio);

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxPrev.addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxPhotos.length) % state.lightboxPhotos.length;
    updateLightbox();
  });
  els.lightboxNext.addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxPhotos.length;
    updateLightbox();
  });
  els.lightbox.addEventListener("click", (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.lightbox.classList.contains("hidden")) closeLightbox();
      else if (state.menuOpen) setMenuOpen(false);
    }
    if (!els.lightbox.classList.contains("hidden")) {
      if (e.key === "ArrowRight") els.lightboxNext.click();
      if (e.key === "ArrowLeft") els.lightboxPrev.click();
    } else if (state.view === "carousel") {
      if (e.key === "ArrowRight") els.carouselNext.click();
      if (e.key === "ArrowLeft") els.carouselPrev.click();
    }
  });

  window.addEventListener("hashchange", applyRoute);
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  bindEvents();
  initFacetedBackground();
  initCrystalCanvas();
  initAudioWave();
  initCursor();
  applyRoute();
  runPreloader();
});
