window.AliceApp = window.AliceApp || {};

window.AliceApp.DATA = {
  STAGE_W: 1376,
  STAGE_H: 768,

  lampColors: [
    { pt: "Luz: Âmbar Quente 💡", en: "Light: Warm Amber 💡", tint: "transparent" },
    { pt: "Luz: Rosa Neon 🌸", en: "Light: Neon Pink 🌸", tint: "rgba(255, 118, 192, 0.42)" },
    { pt: "Luz: Lavanda Mágica 💜", en: "Light: Magic Lavender 💜", tint: "rgba(182, 134, 255, 0.40)" },
    { pt: "Luz: Azul Cyber 💎", en: "Light: Cyber Blue 💎", tint: "rgba(110, 210, 255, 0.36)" }
  ],

  cherryThemes: [
    { pt: "Cerejeiras: Dourado & Sakura ✨", en: "Cherry Lights: Gold & Sakura ✨", color: "#FFE39E", glow: "rgba(255, 224, 150, 0.75)", tinted: false },
    { pt: "Cerejeiras: Rosa Neon 🌸", en: "Cherry Lights: Neon Sakura 🌸", color: "#FF8FC8", glow: "rgba(255, 130, 196, 0.95)", tinted: true },
    { pt: "Cerejeiras: Lavanda Y2K 💜", en: "Cherry Lights: Y2K Lavender 💜", color: "#CFA3FF", glow: "rgba(200, 150, 255, 0.95)", tinted: true },
    { pt: "Cerejeiras: Branco Estelar ❄️", en: "Cherry Lights: Starlight White ❄️", color: "#FFF8FC", glow: "rgba(255, 250, 255, 0.95)", tinted: true }
  ],

  cherryCoords: [
    [2.5, 9.0], [15.4, 11.8], [24.2, 9.5], [29.7, 6.5], [35.6, 6.5],
    [41.0, 10.0], [50.0, 11.8], [59.2, 9.6], [64.8, 6.0], [70.8, 6.5],
    [84.2, 11.8], [97.3, 9.2]
  ],

  tracks: [
    { title: "Cherry Code Lo-Fi", sub: "Ambient Lo-Fi Synth", freqs: [261.63, 329.63, 392.0, 493.88] },
    { title: "Midnight API Dreams", sub: "Soft Rhodes Chords", freqs: [220.0, 261.63, 329.63, 392.0] },
    { title: "Blush Architecture", sub: "Warm Lo-Fi Pad", freqs: [293.66, 349.23, 440.0, 523.25] }
  ],

  experiences: [
    {
      date: "SET/2026 — DEZ/2026",
      role: "Estagiária de Desenvolvimento de Software — CDS Solutions",
      pt: "Desenvolvimento full-stack com TypeScript e código limpo, integrações via APIs REST, Pull Requests e Code Reviews em equipe ágil, e testes funcionais ponta a ponta.",
      en: "Full-stack development with TypeScript and clean code, REST API integrations, Pull Requests & Code Reviews in agile teams, and end-to-end functional testing."
    },
    {
      date: "NOV/2025 — FEV/2026",
      role: "Estagiária em Operações e Qualidade de Dados — SoloAgro",
      pt: "Auditoria, digitalização e estruturação de dados operacionais de campo e sistema ERP, assegurando integridade das informações e documentação técnica padronizada.",
      en: "Auditing, digitization, and structuring of field and ERP operational data, ensuring data integrity and standardized technical documentation."
    },
    {
      date: "JUL/2024 — DEZ/2025",
      role: "Desenvolvedora Front-end e Back-end (Residência) — Porto Digital",
      pt: "Interfaces web responsivas e APIs em Node.js (CRUD) integradas a bancos relacionais (projetos com Portal de Compras Públicas e Extreme Group), validação de rotas (Postman/Insomnia) e padronização com Docker.",
      en: "Responsive web interfaces and Node.js (CRUD) APIs integrated with relational databases (projects with Portal de Compras Públicas & Extreme Group), route validation (Postman/Insomnia), and Docker standardization."
    },
    {
      date: "ABR/2024 — JUL/2024",
      role: "Monitora Voluntária de Informática Básica para a Terceira Idade — UCB",
      pt: "Instrutora voluntária em projeto de inclusão digital para idosos da comunidade, com colegas da UCB: uso do computador, navegação segura na web e pacote Office (Word, Excel e PowerPoint), traduzindo conceitos técnicos de forma acessível.",
      en: "Volunteer instructor in a digital inclusion project for seniors in the community, alongside UCB classmates: computer basics, safe web browsing, and the Office suite (Word, Excel, and PowerPoint), translating technical concepts in an accessible way."
    }
  ],

  projects: [
    {
      tag: "Jogo Web · React & TypeScript",
      title: "Tinta & Neblina — Jogo de Investigação",
      image: "Componetes/projetos/tinta-neblina.svg",
      pt: "Jogo de investigação para navegador na Londres de 1889: o jogador examina documentos da polícia sobre uma mesa, recorta trechos, liga pistas num quadro e acusa quem, como e por quê. Casos em JSON validados com Zod, pontuação como função pura com testes unitários, testes de ponta a ponta com Playwright e CI.",
      en: "Browser detective game set in 1889 London: the player examines police documents on a desk, clips excerpts, links clues on a board and accuses who, how and why. Cases are JSON validated with Zod, scoring is a unit-tested pure function, with Playwright end-to-end tests and CI.",
      stack: ["React", "TypeScript", "Vite", "Zod", "Vitest", "Playwright"],
      url: "https://github.com/AlicextDev/tinta-neblina",
      arcade: true
    },
    {
      tag: "Mobile Full-Stack · IA",
      title: "ClosetMe — Guarda-roupa Digital",
      image: "Componetes/projetos/closetme.svg",
      pt: "App mobile de guarda-roupa inteligente: cadastro de peças com remoção de fundo e atributos preenchidos por IA (Gemini), sugestões de looks, provador virtual e combinações salvas. Back-end em Supabase com Auth, Postgres com regras de acesso (RLS), Storage e Edge Functions que guardam as chaves de API.",
      en: "Smart wardrobe mobile app: add garments with background removal and AI-filled attributes (Gemini), outfit suggestions, virtual try-on and saved combinations. Supabase back-end with Auth, Postgres with row-level security (RLS), Storage and Edge Functions that keep API keys server-side.",
      stack: ["React Native", "Expo", "TypeScript", "Supabase", "Gemini"],
      url: "https://github.com/AlicextDev/ClosetMe"
    },
    {
      tag: "SaaS Full-Stack",
      title: "Marqê — Agendamento para Beleza",
      image: "Componetes/projetos/marqe.svg",
      pt: "Plataforma SaaS de agendamento automático para profissionais de beleza. O cliente agenda pelo link da profissional, sem login e sem senha, e um robô do WhatsApp envia esse link. Painel com serviços, horários e regras, onboarding guiado, regras de agenda validadas no banco e proteção contra robôs.",
      en: "Automated booking SaaS for beauty professionals. Clients book through the professional's link with no login or password, and a WhatsApp bot sends that link. Dashboard for services, hours and rules, guided onboarding, booking rules enforced in the database and bot protection.",
      stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Cloudflare"],
      url: null,
      note: { pt: "🔒 Repositório privado · em desenvolvimento", en: "🔒 Private repository · in progress" }
    },
    {
      tag: "Liderança Técnica · Back-end",
      title: "FarmáciaSUS (Porto Digital / Extreme Group)",
      image: "Componetes/projetos/farmaciasus.svg",
      pt: "Liderança técnica de aplicação em ServiceNow para gestão de estoque de medicamentos na saúde pública com validação de receitas via OCR, APIs REST e Flow Designer — selecionado entre os melhores para o evento final Coday.",
      en: "Technical leadership of a ServiceNow public-health medication stock app with OCR prescription validation, REST APIs, and Flow Designer — selected among top projects for Coday.",
      stack: ["ServiceNow", "OCR", "Flow Designer", "APIs REST"],
      url: null
    },
    {
      tag: "Dados & Python",
      title: "Análise de Churn Rate",
      image: "Componetes/projetos/churn.svg",
      pt: "Análise exploratória em Python e Pandas diagnosticando taxa de churn de 56% com plano estruturado de redução para 18%.",
      en: "Exploratory data analysis in Python & Pandas diagnosing a 56% churn rate with an action plan to reduce it to 18%.",
      stack: ["Python", "Pandas", "Análise de Dados"],
      url: "https://github.com/AlicextDev/Python-Insights-Analisando-Dados-com-Python"
    },
    {
      tag: "Automação RPA",
      title: "Automação de Processos & Relatórios",
      image: "Componetes/projetos/automacao.svg",
      pt: "Scripts RPA com PyAutoGUI e Pandas para automatizar relatórios de faturamento, reduzindo trabalho manual repetitivo e erros operacionais.",
      en: "RPA scripts using PyAutoGUI and Pandas to automate billing reports, cutting repetitive manual work and operational errors.",
      stack: ["Python", "RPA", "PyAutoGUI", "Pandas"],
      url: "https://github.com/AlicextDev/Python-Power-Up-Automa-o-de-Tarefas"
    },
    {
      tag: "Inteligência Artificial",
      title: "IA & Previsão de Credit Scoring",
      image: "Componetes/projetos/credit-scoring.svg",
      pt: "Modelagem preditiva de risco de crédito com Machine Learning utilizando RandomForest e KNN.",
      en: "Predictive credit risk modeling with Machine Learning using RandomForest and KNN.",
      stack: ["Python", "Scikit-learn", "RandomForest", "KNN"],
      url: "https://github.com/AlicextDev/Python-IA-Intelig-ncia-Artificial-e-Previs-es"
    },
    {
      tag: "Web Full-Stack",
      title: "Estudo da Raposa",
      image: "Componetes/projetos/fox-study.svg",
      pt: "Plataforma de estudos full-stack com Pomodoro, flashcards e gestão de matérias, construída com foco em usabilidade e estrutura limpa.",
      en: "Full-stack study platform with Pomodoro, flashcards and subject management, built with focus on usability and clean structure.",
      stack: ["JavaScript", "Node.js", "SQL", "HTML5", "CSS3"],
      url: "https://github.com/AlicextDev/Fox-Study"
    }
  ],

  galleryItems: [
    { src: "Componetes/foto.jpeg", pt: "Alice Xavier — Engenharia de Software", en: "Alice Xavier — Software Engineering" },
    { src: "Componetes/Campus party.jpeg", pt: "Campus Party — Inovação & Comunidade", en: "Campus Party — Innovation & Community" },
    { src: "Componetes/campus paty.jpeg", pt: "Campus Party — Bastidores Tech", en: "Campus Party — Tech Highlights" },
    { src: "Componetes/grupo do coday.jpeg", pt: "Coday — Equipe FarmáciaSUS", en: "Coday — FarmáciaSUS Team" },
    { src: "Componetes/coday com representantes da extreme group.jpeg", pt: "Coday com Extreme Group", en: "Coday with Extreme Group" },
    { src: "Componetes/informatica terceira idade.jpeg", pt: "Monitoria — Informática Básica para a Terceira Idade", en: "Volunteering — Basic Computing for Seniors" },
    { src: "Componetes/bsides.jpeg", pt: "BSides — Segurança & Comunidade", en: "BSides — Security & Community" },
    { src: "Componetes/estudos1.jpeg", pt: "Rotina de Estudos & Arquitetura", en: "Study & Architecture Routine" }
  ],


  winMeta: {
    sobre: { pt: "Sobre mim", en: "About me" },
    projetos: { pt: "Projetos", en: "Projects" },
    stack: { pt: "Stack Técnica", en: "Tech Stack" },
    terminal: { pt: "Terminal", en: "Terminal" },
    galeria: { pt: "Vivências", en: "Gallery" },
    musica: { pt: "Música", en: "Music" },
    curriculo: { pt: "Currículo", en: "Resume" },
    jogos: { pt: "Jogos", en: "Games" },
    contato: { pt: "Contato", en: "Contact" }
  },

  keyboardRows: [
    [
      { label: "Esc", code: "Escape", cls: "accent", flex: 1.1 },
      { label: "1", code: "1" }, { label: "2", code: "2" }, { label: "3", code: "3" },
      { label: "4", code: "4" }, { label: "5", code: "5" }, { label: "6", code: "6" },
      { label: "7", code: "7" }, { label: "8", code: "8" }, { label: "9", code: "9" },
      { label: "0", code: "0" }, { label: "-", code: "-" }, { label: "=", code: "=" },
      { label: "⌫", code: "Backspace", cls: "mod", flex: 1.7 }
    ],
    [
      { label: "Tab", code: "Tab", cls: "mod", flex: 1.4 },
      { label: "Q", code: "q" }, { label: "W", code: "w" }, { label: "E", code: "e" },
      { label: "R", code: "r" }, { label: "T", code: "t" }, { label: "Y", code: "y" },
      { label: "U", code: "u" }, { label: "I", code: "i" }, { label: "O", code: "o" },
      { label: "P", code: "p" }, { label: "[", code: "[" }, { label: "]", code: "]" },
      { label: "Del", code: "Delete", cls: "mod", flex: 1.4 }
    ],
    [
      { label: "Caps", code: "CapsLock", cls: "mod", flex: 1.65 },
      { label: "A", code: "a" }, { label: "S", code: "s" }, { label: "D", code: "d" },
      { label: "F", code: "f" }, { label: "G", code: "g" }, { label: "H", code: "h" },
      { label: "J", code: "j" }, { label: "K", code: "k" }, { label: "L", code: "l" },
      { label: ";", code: ";" }, { label: "'", code: "'" },
      { label: "Enter", code: "Enter", cls: "accent", flex: 2.15 }
    ],
    [
      { label: "Shift", code: "Shift", cls: "mod", flex: 2.1 },
      { label: "Z", code: "z" }, { label: "X", code: "x" }, { label: "C", code: "c" },
      { label: "V", code: "v" }, { label: "B", code: "b" }, { label: "N", code: "n" },
      { label: "M", code: "m" }, { label: ",", code: "," }, { label: ".", code: "." },
      { label: "/", code: "/" },
      { label: "Shift", code: "Shift", cls: "mod", flex: 1.4 },
      { label: "↑", code: "ArrowUp", cls: "mod", flex: 1 }
    ],
    [
      { label: "Ctrl", code: "Control", cls: "mod", flex: 1.2 },
      { label: "Win", code: "Meta", cls: "mod", flex: 1.1 },
      { label: "Alt", code: "Alt", cls: "mod", flex: 1.1 },
      { label: "", code: " ", flex: 5.4 },
      { label: "Alt", code: "Alt", cls: "mod", flex: 1.1 },
      { label: "Fn", code: "Fn", cls: "mod", flex: 1.1 },
      { label: "←", code: "ArrowLeft", cls: "mod", flex: 1 },
      { label: "↓", code: "ArrowDown", cls: "mod", flex: 1 },
      { label: "→", code: "ArrowRight", cls: "mod", flex: 1 }
    ]
  ]
};
