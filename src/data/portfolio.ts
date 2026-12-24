export type ProjectCategory =
  | "SaaS & ERPs"
  | "E-commerce & Negócios"
  | "Web & Institucional"
  | "Apps & Real-Time"
  | "GovTech"
  | "Open Source & Lab";

export type ProjectSource = "github-vercel" | "github" | "vercel";

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: ProjectCategory;
  source: ProjectSource;
  year: string;
  period: string;
  liveUrl?: string;
  customDomain?: boolean;
  githubUrl?: string;
  stack: string[];
  featured?: boolean;
  accent: string;
  badge?: string;
}

export interface GovTechModule {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  scope: string[];
  liveUrl?: string;
  githubUrl?: string;
  privateAccess?: boolean;
  year: string;
  tags: string[];
}

export interface TimelineEntry {
  year: string;
  phase: string;
  title: string;
  summary: string;
  milestones: string[];
  countLabel: string;
}

export interface StackGroup {
  name: string;
  description: string;
  items: {
    name: string;
    detail: string;
    level: "Core" | "Produção" | "Especialidade";
  }[];
}

export const PROFILE = {
  name: "Francisco Junior",
  handle: "junior007x9",
  vercelHandle: "junins21",
  role: "Full-Stack Software Engineer",
  location: "Timon, MA · Brasil (Remoto)",
  availability: "Disponível para vagas remotas & projetos",
  email: "juniordev.sni@gmail.com",
  github: "https://github.com/junior007x9",
  linkedin: "https://www.linkedin.com/in/francisco-junior-dev/",
  avatarUrl: "https://avatars.githubusercontent.com/u/147353899?v=4",
  bio: "Desenvolvedor Full-Stack focado em aplicações web modernas, plataformas SaaS multi-tenant, PWAs e aplicativos mobile — com obsessão por performance, arquitetura limpa e impacto real em produção.",
  stats: [
    { label: "Projetos na Vercel", value: "57", note: "Deploys em produção" },
    { label: "Repos Públicos", value: "36", note: "github.com/junior007x9" },
    { label: "Domínios Próprios", value: "2", note: "Em operação comercial" },
    { label: "Jornada Pública", value: "2023–26", note: "Evolução contínua" },
  ],
};

export const PROJECTS: PortfolioProject[] = [
  // === FLAGSHIP / DESTAQUES ===
  {
    id: "s-paulo-construtora",
    title: "S.Paulo Construtora 3D",
    tagline: "Plataforma Web Cinematográfica 3D & Sistema Administrativo",
    description:
      "Site institucional cinematográfico com animações guiadas por scroll, panorama interativo e maquete 3D em Three.js, integrado a um painel administrativo próprio com banco Turso (libSQL), controle de acesso RBAC multiusuário e trilha de auditoria SHA-256.",
    highlights: [
      "Maquete interativa em Three.js + experiência scroll-driven cinematográfica",
      "Painel administrativo completo com RBAC multiusuário e auditoria SHA-256",
      "Arquitetura serverless com banco distribuído Turso (libSQL) e deploy Vercel",
    ],
    category: "Web & Institucional",
    source: "github-vercel",
    year: "2026",
    period: "Dez 2026",
    liveUrl: "https://spauloconstrutora.vercel.app",
    githubUrl: "https://github.com/junior007x9/s-paulo-construtora",
    stack: ["TypeScript", "Next.js", "Three.js", "Turso", "RBAC", "Tailwind CSS"],
    featured: true,
    accent: "#D9481E",
    badge: "3D + Admin",
  },
  {
    id: "desapego-piaui",
    title: "Desapego Piauí",
    tagline: "Marketplace Regional de Compra, Venda e Troca Local",
    description:
      "Plataforma comercial em produção com domínio próprio projetada para conectar compradores e vendedores no Piauí de forma rápida, intuitiva e focada em liquidez regional.",
    highlights: [
      "Operação real em produção com domínio customizado (.com.br)",
      "Experiência otimizada para busca rápida e publicação de anúncios locais",
      "Interface responsiva mobile-first voltada à conversão de compradores",
    ],
    category: "E-commerce & Negócios",
    source: "vercel",
    year: "2026",
    period: "Fev – Out 2026",
    liveUrl: "https://desapegopiaui.com.br",
    customDomain: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Domínio Próprio"],
    featured: true,
    accent: "#0D7A5F",
    badge: "Domínio Próprio",
  },
  {
    id: "chacara-girassol",
    title: "Chácara Girassol Sunset",
    tagline: "Experiência Digital para Eventos Exclusivos & Casamentos",
    description:
      "Presença digital sob medida com domínio próprio para espaço de eventos de alto padrão, valorizando fotografia editorial, apresentação do espaço e captação direta de casamentos, formaturas e eventos corporativos.",
    highlights: [
      "Domínio próprio (chacaragirassolsunset.com.br) em produção contínua",
      "Direção visual focada em hospitalidade, casamentos e eventos sunset",
      "Performance de carregamento otimizada para conversão via mobile",
    ],
    category: "Web & Institucional",
    source: "vercel",
    year: "2026",
    period: "Mai – Set 2026",
    liveUrl: "https://chacaragirassolsunset.com.br",
    customDomain: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Domínio Próprio"],
    featured: true,
    accent: "#B45309",
    badge: "Domínio Próprio",
  },
  {
    id: "detech-rh-saas",
    title: "Detech RH — SaaS Multiempresa",
    tagline: "Gestão Estratégica de Pessoas, Ponto 5x2 e Folha",
    description:
      "Plataforma SaaS multiempresa desenvolvida para departamento pessoal, controle de jornada e escala 5x2, gestão estratégica de colaboradores e fechamento de folha.",
    highlights: [
      "Arquitetura SaaS multiempresa isolada por organização",
      "Módulos dedicados para Ponto 5x2, Departamento Pessoal e Folha",
      "Interface de alta densidade para operação diária de RH",
    ],
    category: "SaaS & ERPs",
    source: "vercel",
    year: "2026",
    period: "Dez 2026",
    liveUrl: "https://gestao-rh-saas.vercel.app",
    stack: ["Next.js", "TypeScript", "SaaS Multi-Tenant", "Tailwind CSS", "Vercel"],
    featured: true,
    accent: "#1D4ED8",
    badge: "SaaS B2B",
  },
  {
    id: "hub-fiscal-contabil",
    title: "Hub Fiscal Contábil",
    tagline: "Emissor Multi-Empresas SEFAZ (NF-e 55, NFC-e 65, CT-e 57, MDF-e 58)",
    description:
      "Plataforma fiscal e contábil multi-empresas estruturada para gestão tributária e emissão integrada de documentos fiscais eletrônicos junto à SEFAZ.",
    highlights: [
      "Cobertura para NF-e (55), NFC-e (65), CT-e (57) e MDF-e (58)",
      "Gestão multi-empresas centralizada em painel único",
      "Fluxo desenhado para produtividade de escritórios contábeis",
    ],
    category: "SaaS & ERPs",
    source: "vercel",
    year: "2026",
    period: "Nov 2026",
    liveUrl: "https://sistema-fiscal-contabil.vercel.app",
    stack: ["Next.js", "TypeScript", "Fiscal / SEFAZ", "Multi-Empresa", "Vercel"],
    featured: true,
    accent: "#4338CA",
    badge: "Fiscal SEFAZ",
  },
  {
    id: "dehouse-market",
    title: "Dehouse Market (Web + Mobile)",
    tagline: "Ecossistema Multiplataforma de Controle Financeiro & Compras",
    description:
      "Solução completa com versão web publicada na Vercel e aplicativo nativo construído em React Native + Expo Router (v1.0.53) com integração de câmera, persistência em Turso e controle inteligente de listas e gastos.",
    highlights: [
      "App Mobile React Native + Expo Router com leitura via Expo Camera",
      "Aplicação Web complementar hospedada na Vercel",
      "Código-fonte público no GitHub com banco libSQL / Turso",
    ],
    category: "Apps & Real-Time",
    source: "github-vercel",
    year: "2026",
    period: "Mai – Ago 2026",
    liveUrl: "https://dehouse-site.vercel.app",
    githubUrl: "https://github.com/junior007x9/controle-compras",
    stack: ["React Native", "Expo", "TypeScript", "Turso", "HTML/CSS"],
    featured: true,
    accent: "#0F766E",
    badge: "Web + Mobile",
  },

  // === APPS, REAL-TIME & SAAS ===
  {
    id: "radio-airpods",
    title: "Rádio Comunicador Real-Time",
    tagline: "Comunicação de Voz em Tempo Real via LiveKit & Turso",
    description:
      "Aplicação web de rádio comunicador estilo walkie-talkie com transmissão de áudio em baixíssima latência via WebRTC/LiveKit e sincronização de estado com Turso.",
    highlights: [
      "Streaming de áudio em tempo real utilizando LiveKit",
      "Persistência rápida de salas e sessões com Turso",
      "Interface focada em agilidade e uso com fones/dispositivos móveis",
    ],
    category: "Apps & Real-Time",
    source: "vercel",
    year: "2026",
    period: "Nov 2026",
    liveUrl: "https://radio-airpods.vercel.app",
    stack: ["Next.js", "LiveKit", "WebRTC", "Turso", "TypeScript"],
    accent: "#E11D48",
    badge: "Real-Time Audio",
  },
  {
    id: "master-saas",
    title: "Sistemas Master — SaaS Multi-Tenant",
    tagline: "Plataforma de Catálogos Digitais, PDFs e Controle Financeiro",
    description:
      "SaaS multi-tenant para pequenas e médias empresas gerenciarem catálogos de produtos, geração automatizada de PDFs comerciais e controle financeiro integrado.",
    highlights: [
      "Arquitetura multi-tenant pronta para múltiplos clientes",
      "Exportação de catálogos e documentos em PDF",
      "Módulo financeiro unificado ao catálogo comercial",
    ],
    category: "SaaS & ERPs",
    source: "vercel",
    year: "2026",
    period: "Nov 2026",
    liveUrl: "https://master-saas-psi.vercel.app",
    stack: ["Next.js", "TypeScript", "SaaS", "PDF", "Tailwind CSS"],
    accent: "#7C3AED",
  },
  {
    id: "sistema-otica",
    title: "Sistema Ótica & UTI dos Óculos",
    tagline: "Gestão Comercial, Ordens de Serviço e Financeiro",
    description:
      "Plataforma completa de código aberto para óticas com controle de ordens de serviço, histórico de clientes, vendas e fluxo financeiro utilizando Next.js, Drizzle ORM e Turso.",
    highlights: [
      "Gestão ponta a ponta de Ordens de Serviço e receitas ópticas",
      "Modelagem relacional tipada com Drizzle ORM + Turso",
      "Código público no GitHub e versão live na Vercel",
    ],
    category: "SaaS & ERPs",
    source: "github-vercel",
    year: "2026",
    period: "Jul 2026",
    liveUrl: "https://meu-sistema-kappa.vercel.app",
    githubUrl: "https://github.com/junior007x9/meu-sistema",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Turso", "Tailwind CSS"],
    accent: "#0369A1",
  },
  {
    id: "agenda-inteligente",
    title: "Agenda Inteligente",
    tagline: "Ecossistema Exclusivo para Gerenciamento de Demandas",
    description:
      "Aplicação full-stack open source para organização de demandas, prioridades e agendamentos com persistência em Turso e ORM tipado com Drizzle.",
    highlights: [
      "Fluxo ágil de cadastro e acompanhamento de demandas",
      "Backend integrado via Next.js Server Actions + Drizzle ORM",
      "Deploy contínuo na Vercel conectado ao GitHub",
    ],
    category: "Apps & Real-Time",
    source: "github-vercel",
    year: "2026",
    period: "Jun – Jul 2026",
    liveUrl: "https://agenda-inteligente-ecru.vercel.app",
    githubUrl: "https://github.com/junior007x9/agenda-inteligente",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Turso", "Lucide"],
    accent: "#2563EB",
  },
  {
    id: "stream-manager",
    title: "Stream Manager",
    tagline: "Gerenciador de Assinaturas de Streaming",
    description:
      "Painel web em Next.js + Supabase para centralizar assinaturas recorrentes (Netflix, HBO, Disney+ e outros serviços), evitando desperdícios e controlando vencimentos.",
    highlights: [
      "Integração com Supabase para autenticação e persistência",
      "Visão consolidada de custos mensais com assinaturas",
      "Repositório público e demo ativa na Vercel",
    ],
    category: "Apps & Real-Time",
    source: "vercel",
    year: "2026",
    period: "Jan 2026",
    liveUrl: "https://stream-manager-seven.vercel.app",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    accent: "#DC2626",
  },
  {
    id: "volei-squad",
    title: "Vôlei Squad",
    tagline: "Gestão de Partidas, Participantes e Rateio de Vôlei",
    description:
      "App esportivo interativo com animações Framer Motion para organizar peladas de vôlei, confirmar presença, acompanhar rateio de pagamentos e compartilhar convites via link.",
    highlights: [
      "Controle em tempo real de jogadores confirmados e pagamentos",
      "Compartilhamento instantâneo de link da partida",
      "Micro-interações fluidas com Framer Motion + Turso",
    ],
    category: "Apps & Real-Time",
    source: "github-vercel",
    year: "2026",
    period: "Jul 2026",
    liveUrl: "https://volei-squad.vercel.app",
    githubUrl: "https://github.com/junior007x9/volei-squad",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Turso", "Tailwind CSS"],
    accent: "#EA580C",
  },
  {
    id: "sistema-emprestimo",
    title: "Gestão de Empréstimos & Carteira",
    tagline: "Dashboard Analítico Financeiro com Gráficos Recharts",
    description:
      "Sistema web open source para controle de carteira, clientes, juros e recebimentos com visualização de séries temporais em Recharts, Drizzle ORM e Turso.",
    highlights: [
      "Gráficos interativos de capital emprestado vs. juros (Recharts)",
      "Gestão de clientes, contratos e sessões autenticadas",
      "Stack moderna 100% TypeScript full-stack",
    ],
    category: "SaaS & ERPs",
    source: "vercel",
    year: "2026",
    period: "Jun 2026",
    liveUrl: "https://sistema-emprestimo-woad.vercel.app",
    stack: ["Next.js", "TypeScript", "Recharts", "Drizzle ORM", "Turso"],
    accent: "#059669",
  },
  {
    id: "sistema-central",
    title: "Sistema Central",
    tagline: "Portal Administrativo com Autenticação por Sessão Criptografada",
    description:
      "Arquitetura base de portal corporativo em Next.js App Router com gerenciamento seguro de cookies de sessão criptografados, Drizzle ORM e Turso.",
    highlights: [
      "Autenticação server-side com criptografia de sessão em cookies HTTP-only",
      "Estrutura escalável com Drizzle ORM + libSQL",
      "Deploy automatizado na Vercel",
    ],
    category: "SaaS & ERPs",
    source: "github-vercel",
    year: "2026",
    period: "Jun – Jul 2026",
    liveUrl: "https://sistema-central-umber.vercel.app",
    githubUrl: "https://github.com/junior007x9/sistema-central",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Turso", "Auth"],
    accent: "#1E3A8A",
  },

  // === E-COMMERCE, CATÁLOGOS & NEGÓCIOS LOCAIS ===
  {
    id: "cantinho-das-joias",
    title: "Cantinho das Joias",
    tagline: "Catálogo Digital Exclusivo — Ouro 18k & Relógios",
    description:
      "Vitrine digital elegante para joalheria com fabricação própria em ouro 18k, relógios e serviços de conserto, focada em apresentação refinada de peças e conversão direta.",
    highlights: [
      "Design editorial de alta percepção de valor para joalheria",
      "Catálogo navegável pensado para conversão rápida no celular",
      "Hospedagem de alta disponibilidade na Vercel",
    ],
    category: "E-commerce & Negócios",
    source: "vercel",
    year: "2026",
    period: "Dez 2026",
    liveUrl: "https://cantinho-das-joias.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Catálogo Digital"],
    accent: "#A16207",
  },
  {
    id: "essence-store",
    title: "Essence Store",
    tagline: "E-commerce de Perfumes Importados e Cosméticos",
    description:
      "Loja virtual open source de perfumaria importada com vitrine curada, simulação de parcelamento no cartão e descontos no Pix, construída com Next.js e Turso.",
    highlights: [
      "Experiência de e-commerce moderna com cálculo de Pix e parcelamento",
      "Catálogo dinâmico respaldado por banco Turso",
      "Repositório aberto no GitHub + produção na Vercel",
    ],
    category: "E-commerce & Negócios",
    source: "github-vercel",
    year: "2026",
    period: "Abr 2026",
    liveUrl: "https://essence-store-coral.vercel.app",
    githubUrl: "https://github.com/junior007x9/essence-store",
    stack: ["Next.js", "TypeScript", "Turso", "Tailwind CSS"],
    accent: "#BE185D",
  },
  {
    id: "o-mundo-dos-perfumes",
    title: "O Mundo dos Perfumes (Loja + PDV)",
    tagline: "Catálogo Digital & Sistema de Gestão/PDV Integrado",
    description:
      "Ecossistema duplo para perfumaria composto por catálogo digital voltado ao consumidor final e sistema dedicado de gestão comercial e frente de caixa (PDV).",
    highlights: [
      "Catálogo digital voltado a perfumes importados e nacionais",
      "Módulo complementar de PDV e gestão interna em produção",
      "Experiência mobile fluida para atendimento rápido",
    ],
    category: "E-commerce & Negócios",
    source: "vercel",
    year: "2026",
    period: "Mai – Nov 2026",
    liveUrl: "https://omundodosperfumes.vercel.app",
    stack: ["Next.js", "TypeScript", "PDV", "Catálogo Digital"],
    accent: "#9D174D",
  },
  {
    id: "toca-da-raposa-pdv",
    title: "Toca da Raposa PDV",
    tagline: "Sistema de Frente de Caixa para Bar & Restaurante",
    description:
      "PDV web rápido e didático desenvolvido sob medida para o Bar Palhoça da Amizade (A Toca da Raposa), otimizando registro de pedidos, mesas e fechamento diário.",
    highlights: [
      "Operação pensada para velocidade de atendimento em balcão",
      "Interface didática com baixíssima curva de aprendizado",
      "Publicado e acessível instantaneamente via navegador",
    ],
    category: "E-commerce & Negócios",
    source: "vercel",
    year: "2026",
    period: "Nov 2026",
    liveUrl: "https://toca-da-raposa-pdv.vercel.app",
    stack: ["Next.js", "TypeScript", "PDV", "Tailwind CSS"],
    accent: "#B91C1C",
  },
  {
    id: "street-barbearia",
    title: "Street Barbearia",
    tagline: "Gestão Inteligente para Barbearias",
    description:
      "Aplicação web para organização de atendimentos, agenda de profissionais e gestão operacional de barbearia moderna.",
    highlights: [
      "Identidade visual urbana alinhada ao segmento de barbearias",
      "Gestão simplificada de agendamentos e serviços",
      "Pronto para uso em celulares e tablets no balcão",
    ],
    category: "E-commerce & Negócios",
    source: "vercel",
    year: "2026",
    period: "Out 2026",
    liveUrl: "https://street-barbearia.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    accent: "#334155",
  },
  {
    id: "modelo-confeitaria",
    title: "Confeitaria Digital",
    tagline: "Cardápio Interativo e Pedidos Online",
    description:
      "Modelo completo de loja online para confeitarias com carrinho reativo em Zustand, banco Drizzle ORM + Turso e fluxo simplificado de pedidos.",
    highlights: [
      "Gerenciamento de estado do carrinho com Zustand",
      "Persistência completa em Drizzle ORM + Turso",
      "Open source no GitHub e live na Vercel",
    ],
    category: "E-commerce & Negócios",
    source: "github-vercel",
    year: "2026",
    period: "Mar 2026",
    liveUrl: "https://modelo-confeitaria.vercel.app",
    githubUrl: "https://github.com/junior007x9/modelo-confeitaria",
    stack: ["Next.js", "TypeScript", "Zustand", "Drizzle ORM", "Turso"],
    accent: "#DB2777",
  },
  {
    id: "trevo-eventos",
    title: "Trevo Eventos",
    tagline: "Buffet, Casamentos, Formaturas e Assessoria de Festas",
    description:
      "Site institucional e comercial com animações suaves em Framer Motion para empresa de buffet e assessoria de eventos sociais e corporativos.",
    highlights: [
      "Transições e seções animadas com Framer Motion",
      "Apresentação segmentada por tipo de evento (casamentos, 15 anos, corporativo)",
      "Código público no GitHub e publicado na Vercel",
    ],
    category: "Web & Institucional",
    source: "vercel",
    year: "2026",
    period: "Mar 2026",
    liveUrl: "https://trevo-eventos.vercel.app",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Turso", "Tailwind CSS"],
    accent: "#15803D",
  },
  {
    id: "aarti-ecossistema",
    title: "Aarti Estúdio (Site, Portfólio & ERP)",
    tagline: "Branding, Site Institucional em Supabase & ERP Financeiro",
    description:
      "Conjunto completo entregue para estúdio criativo de identidade visual: landing page premium em Next.js + Supabase + Framer Motion, vitrine interativa em Express/HTML e ERP financeiro próprio.",
    highlights: [
      "Site institucional (aarti-site) com Next.js, Supabase e Framer Motion",
      "Vitrine comercial (aarti-studio) + ERP financeiro (aarti-financeiro)",
      "Dois repositórios abertos no GitHub com deploys ativos",
    ],
    category: "Web & Institucional",
    source: "github-vercel",
    year: "2026",
    period: "Jan – Nov 2026",
    liveUrl: "https://aarti-site.vercel.app",
    githubUrl: "https://github.com/junior007x9/aarti-site",
    stack: ["Next.js", "Supabase", "Framer Motion", "Express", "TypeScript"],
    accent: "#6D28D9",
  },
  {
    id: "magic-estudio",
    title: "Magic Estúdio",
    tagline: "Gestão Financeira e Agenda para Estúdio",
    description:
      "Sistema web de controle de agenda e movimentação financeira voltado à rotina operacional de estúdios criativos e de serviços.",
    highlights: [
      "Integração prática entre agenda de atendimentos e controle financeiro",
      "Interface responsiva publicada na Vercel",
    ],
    category: "SaaS & ERPs",
    source: "vercel",
    year: "2026",
    period: "Dez 2026",
    liveUrl: "https://magic-studio-web-junins21s-projects.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    accent: "#9333EA",
  },
  {
    id: "conecta-mais",
    title: "ConectaMais",
    tagline: "Plataforma de Gestão de Eleitores e Mobilização",
    description:
      "Sistema web focado em organização de base, cadastro estruturado e coordenação de ações de mobilização comunitária.",
    highlights: [
      "Organização centralizada de contatos e demandas de campo",
      "Acesso rápido via navegador em qualquer dispositivo",
    ],
    category: "GovTech",
    source: "vercel",
    year: "2026",
    period: "Ago – Out 2026",
    liveUrl: "https://conecta-mais-6niu-lovat.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    accent: "#0284C7",
  },

  // === OPEN SOURCE & LAB ===
  {
    id: "controle-financeiro",
    title: "Controle Financeiro Open Source",
    tagline: "Painel Pessoal de Receitas, Despesas e Gráficos",
    description:
      "Aplicação full-stack em Next.js com Recharts, Drizzle ORM e Turso para monitoramento de fluxo de caixa, categorias e evolução patrimonial.",
    highlights: [
      "Visualização gráfica com Recharts e dados tipados via Drizzle",
      "Código 100% aberto no GitHub para estudo e reutilização",
    ],
    category: "Open Source & Lab",
    source: "github",
    year: "2026",
    period: "Jun 2026",
    githubUrl: "https://github.com/junior007x9/controle-financeiro",
    stack: ["Next.js", "TypeScript", "Recharts", "Drizzle ORM", "Turso"],
    accent: "#0D9488",
  },
  {
    id: "mockup-sistema-contabil",
    title: "Interface Sistema Contábil",
    tagline: "Protótipo Interativo em React + Vite + Tailwind",
    description:
      "Protótipo funcional de sistema contábil construído em React e Vite, servindo como base de exploração de UX para o Hub Fiscal Contábil.",
    highlights: [
      "Build ultrarrápido com Vite + React + Tailwind CSS",
      "Código público no GitHub e demonstração interativa na Vercel",
    ],
    category: "Open Source & Lab",
    source: "github-vercel",
    year: "2026",
    period: "Mar 2026",
    liveUrl: "https://mockup-sistema-contabil.vercel.app",
    githubUrl: "https://github.com/junior007x9/mockup-sistema-contabil",
    stack: ["React", "Vite", "JavaScript", "Tailwind CSS", "Lucide"],
    accent: "#4F46E5",
  },
  {
    id: "memoria-tech",
    title: "Memória Tech",
    tagline: "Jogo Puzzle Educacional com Estética Arcade",
    description:
      "Jogo da memória educacional focado no universo tech com pegada arcade, desenvolvido com HTML5, CSS3 e JavaScript puro.",
    highlights: [
      "Lógica completa de cartas, pontuação e feedback visual sem frameworks",
      "Projeto educacional aberto no GitHub",
    ],
    category: "Open Source & Lab",
    source: "github",
    year: "2025",
    period: "Nov 2025",
    githubUrl: "https://github.com/junior007x9/jogodamemoria",
    stack: ["HTML5", "CSS3", "JavaScript"],
    accent: "#EA580C",
  },
  {
    id: "olx-clone-php",
    title: "OLX Clone Fullstack",
    tagline: "Plataforma de Classificados Fullstack em PHP",
    description:
      "Implementação fullstack inspirada na OLX com back-end em PHP e interface de anúncios, marcando a transição para sistemas completos de classificados.",
    highlights: [
      "Arquitetura back-end tradicional em PHP com fluxo completo de anúncios",
      "Base conceitual que evoluiu posteriormente para o Desapego Piauí",
    ],
    category: "Open Source & Lab",
    source: "github",
    year: "2025",
    period: "Mar 2025",
    githubUrl: "https://github.com/junior007x9/olx",
    stack: ["PHP", "HTML5", "CSS3", "Full-Stack"],
    accent: "#7E22CE",
  },
  {
    id: "cadweb",
    title: "CadWeb",
    tagline: "Sistema Web de Cadastro & Autenticação",
    description:
      "Um dos primeiros sistemas web completos publicados na Vercel, com fluxo de login e cadastro web estruturado.",
    highlights: [
      "Primeiro ciclo completo de publicação contínua GitHub → Vercel (2024–2025)",
      "Demo online preservada na Vercel",
    ],
    category: "Open Source & Lab",
    source: "vercel",
    year: "2024",
    period: "Nov 2024 – Fev 2025",
    liveUrl: "https://cadweb-six.vercel.app",
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    accent: "#475569",
  },
  {
    id: "piloto-python",
    title: "Piloto Admin Dashboard",
    tagline: "Painel Web em Python publicado na Vercel",
    description:
      "Experimento pioneiro de painel administrativo utilizando Python servido na infraestrutura serverless da Vercel.",
    highlights: [
      "Exploração prática de Python em ambiente serverless na Vercel",
      "Repositório aberto e interface acessível ao vivo",
    ],
    category: "Open Source & Lab",
    source: "vercel",
    year: "2024",
    period: "Out – Dez 2024",
    liveUrl: "https://piloto-azure.vercel.app",
    stack: ["Python", "HTML/CSS", "Vercel"],
    accent: "#0369A1",
  },
];

export const GOVTECH_SUITES: {
  id: "fase" | "csiprc";
  label: string;
  org: string;
  confidentialNote?: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string }[];
  modules: GovTechModule[];
}[] = [
  {
    id: "fase",
    label: "FASE-MA & Socioeducativo",
    org: "Fundação de Atendimento Socioeducativo do Maranhão",
    confidentialNote: "Sistemas de uso interno · Links preservados por confidencialidade",
    headline: "Arquitetura modular privada para gestão socioeducativa em escala estadual",
    summary:
      "Conjunto de sistemas internos desenvolvidos sob demanda para digitalizar rotinas críticas da fundação. Por se tratarem de plataformas institucionais com dados sensíveis, abaixo estão alguns exemplos representativos de arquitetura e escopo entregue — sem exposição dos endereços privados.",
    metrics: [
      { label: "Módulos Entregues", value: "7+" },
      { label: "Arquitetura", value: "Hub + Micro-apps" },
      { label: "Acesso", value: "Privado / RBAC" },
    ],
    modules: [
      {
        id: "fase-hub",
        name: "Hub Central de Sistemas",
        subtitle: "Exemplo 01 · Portal Unificado",
        description:
          "Portal centralizador conectando os módulos administrativos e operacionais em uma única experiência de autenticação e governança.",
        scope: [
          "Navegação unificada entre módulos independentes",
          "Controle de perfis e permissões por setor",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Portal", "RBAC", "Next.js"],
      },
      {
        id: "fase-rma-prontuario",
        name: "RMA & Prontuário Digital",
        subtitle: "Exemplo 02 · Indicadores & Relatórios",
        description:
          "Digitalização do Relatório Mensal de Atividades (RMA) e acompanhamento estruturado de prontuários com geração de relatórios gerenciais.",
        scope: [
          "Consolidação automatizada de indicadores mensais",
          "Exportação padronizada para prestação de contas",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["RMA", "Relatórios", "Auditoria"],
      },
      {
        id: "fase-capacidade-prazos",
        name: "Gestão de Vagas & Prazos Legais",
        subtitle: "Exemplo 03 · Monitoramento Crítico",
        description:
          "Painel de capacidade instalada por unidade aliado ao monitoramento proativo de prazos regimentais (controle de 45 dias).",
        scope: [
          "Visão em tempo real de ocupação e capacidade",
          "Alertas visuais para cumprimento de prazos legais",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Capacidade", "Alertas", "Compliance"],
      },
      {
        id: "fase-seletivos-rh",
        name: "Processos Seletivos & RH Interno",
        subtitle: "Exemplo 04 · Gestão de Pessoas",
        description:
          "Fluxos digitais para organização de processos seletivos simplificados, gestão de equipes e rotinas internas de recursos humanos.",
        scope: [
          "Triagem e organização digital de seletivos",
          "Base estruturada para departamento pessoal",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Seletivos", "RH", "TypeScript"],
      },
    ],
  },
  {
    id: "csiprc",
    label: "CSIPRC · Região dos Cocais",
    org: "Gestão Operacional & Portais Regionais",
    confidentialNote: "Sistemas de uso interno · Links preservados por confidencialidade",
    headline: "Portais integrados, escalas automatizadas e rotinas administrativas",
    summary:
      "Soluções web internas desenvolvidas para modernizar a operação administrativa regional — cobrindo portais integrados, escalas de plantão, gestão de diárias e relatórios técnicos. Por serem sistemas internos, os exemplos abaixo apresentam o escopo sem expor links privados.",
    metrics: [
      { label: "Módulos Entregues", value: "6" },
      { label: "Arquitetura", value: "Portal + Módulos" },
      { label: "Acesso", value: "Privado / Interno" },
    ],
    modules: [
      {
        id: "csiprc-portal-integrado",
        name: "Portal Integrado CSIPRC",
        subtitle: "Exemplo 01 · Central Regional",
        description:
          "Portal institucional desenvolvido para unificar o acesso aos módulos administrativos e operacionais da Região dos Cocais.",
        scope: [
          "Centralização de acessos e rotinas da unidade",
          "Arquitetura web serverless de alta disponibilidade",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Portal", "Next.js", "Turso"],
      },
      {
        id: "csiprc-escalas",
        name: "Automação de Escalas & Transparência",
        subtitle: "Exemplo 02 · Operação de Plantões",
        description:
          "Controle automatizado de escalas de plantão com visualização clara de equipes, turnos e distribuição mensal.",
        scope: [
          "Geração e conferência rápida de escalas",
          "Redução de conflitos manuais em planilhas",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Escalas", "Automação", "Web"],
      },
      {
        id: "csiprc-diarias",
        name: "Gestão de Diárias & Viagens",
        subtitle: "Exemplo 03 · Controle Administrativo",
        description:
          "Fluxo digital de solicitação, histórico e controle financeiro de viagens e diárias institucionais.",
        scope: [
          "Registro centralizado de deslocamentos e diárias",
          "Organização para prestação de contas",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Diárias", "Viagens", "Gestão"],
      },
      {
        id: "csiprc-relatorios",
        name: "Relatórios Técnicos & Segurança",
        subtitle: "Exemplo 04 · Registros de Equipe",
        description:
          "Registro padronizado de ocorrências, acompanhamentos da equipe técnica e histórico pesquisável por período.",
        scope: [
          "Formulários estruturados para equipes de campo",
          "Histórico organizado e rastreável",
        ],
        privateAccess: true,
        year: "2026",
        tags: ["Relatórios", "Equipe Técnica", "Segurança"],
      },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2023",
    phase: "Fundação",
    title: "Primeiros commits no GitHub",
    summary:
      "Início da jornada pública no GitHub em outubro de 2023, dominando Git, versionamento de código e fundamentos da web.",
    milestones: ["Criação do perfil junior007x9", "Primeiros repositórios públicos"],
    countLabel: "Início em Out/2023",
  },
  {
    year: "2024",
    phase: "Primeiros Deploys",
    title: "Da máquina local para a nuvem da Vercel",
    summary:
      "Entrada definitiva em produção com os primeiros deploys na Vercel, dashboards em Python, sistemas de cadastro web e desafios práticos do programa DevStart.",
    milestones: [
      "CadWeb publicado na Vercel (cadweb-six.vercel.app)",
      "Piloto Admin Dashboard em Python serverless",
      "Projeto Notas de Atletas (GitHub Pages / DevStart)",
    ],
    countLabel: "7+ projetos públicos",
  },
  {
    year: "2025",
    phase: "Full-Stack & React",
    title: "Domínio de front-end interativo, React e back-end",
    summary:
      "Consolidação em JavaScript moderno, React, interfaces responsivas e sistemas full-stack em PHP — construindo a base arquitetural para produtos comerciais.",
    milestones: [
      "OLX Clone Fullstack em PHP",
      "Memória Tech (jogo educacional arcade em JS puro)",
      "ViageMe, Posting Page e aplicações React",
    ],
    countLabel: "9+ repositórios",
  },
  {
    year: "2026",
    phase: "Escala em Produção",
    title: "SaaS Multi-Tenant, 3D, Mobile & GovTech em larga escala",
    summary:
      "Salto de maturidade entregando dezenas de aplicações reais em produção com TypeScript, Next.js, Drizzle ORM, Turso, Supabase, Three.js, LiveKit e React Native/Expo.",
    milestones: [
      "Domínios próprios no ar: desapegopiaui.com.br e chacaragirassolsunset.com.br",
      "S.Paulo Construtora 3D (Three.js + RBAC + auditoria SHA-256)",
      "SaaS B2B (Detech RH, Hub Fiscal SEFAZ, Sistemas Master) e Mobile Expo (Dehouse Market)",
      "Suítes completas FASE-MA e CSIPRC com mais de 12 módulos ativos",
    ],
    countLabel: "45+ entregas em produção",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    name: "Frontend & Experiência",
    description: "Interfaces rápidas, responsivas e memoráveis em produção.",
    items: [
      { name: "TypeScript", detail: "Tipagem estrita ponta a ponta", level: "Core" },
      { name: "Next.js", detail: "App Router, RSC & Server Actions", level: "Core" },
      { name: "React 19", detail: "Arquitetura de componentes moderna", level: "Core" },
      { name: "Tailwind CSS", detail: "Design systems escaláveis", level: "Core" },
      { name: "Framer Motion", detail: "Micro-interações e transições", level: "Produção" },
      { name: "Three.js", detail: "Maquetes 3D e WebGL interativo", level: "Especialidade" },
    ],
  },
  {
    name: "Backend & Dados",
    description: "Persistência distribuída, ORMs tipados e segurança de sessão.",
    items: [
      { name: "Turso / libSQL", detail: "Usado em 15+ apps públicos", level: "Core" },
      { name: "Drizzle ORM", detail: "Queries SQL 100% type-safe", level: "Core" },
      { name: "Node.js & Express", detail: "APIs e serviços serverless", level: "Core" },
      { name: "Supabase", detail: "Postgres, Auth e Realtime", level: "Produção" },
      { name: "RBAC & Auditoria", detail: "Permissões e trilhas SHA-256", level: "Especialidade" },
      { name: "Python & PHP", detail: "Automação e back-end clássico", level: "Produção" },
    ],
  },
  {
    name: "Mobile & Real-Time",
    description: "Apps nativos e comunicação instantânea de baixa latência.",
    items: [
      { name: "React Native", detail: "Apps Android e iOS", level: "Core" },
      { name: "Expo Router", detail: "Câmera, navegação e builds", level: "Core" },
      { name: "LiveKit / WebRTC", detail: "Rádio comunicador em tempo real", level: "Especialidade" },
      { name: "Recharts", detail: "Dashboards financeiros e KPIs", level: "Produção" },
      { name: "Zustand", detail: "Estado global leve e previsível", level: "Produção" },
    ],
  },
  {
    name: "Cloud & Entrega",
    description: "Do commit ao domínio próprio em segundos.",
    items: [
      { name: "Vercel", detail: "57 projetos e pipelines CI/CD", level: "Core" },
      { name: "Git & GitHub", detail: "36 repositórios públicos", level: "Core" },
      { name: "Domínios & DNS", detail: "Operação comercial .com.br", level: "Produção" },
      { name: "Multi-Tenant SaaS", detail: "Isolamento e escala B2B", level: "Especialidade" },
    ],
  },
];
