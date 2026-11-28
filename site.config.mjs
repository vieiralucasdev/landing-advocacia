// =====================================================================
//  CONFIGURAÇÃO DO CLIENTE — SITE PARA ESCRITÓRIO DE ADVOCACIA
//  Tudo que muda de um cliente para outro está neste arquivo.
//  Depois de editar, rode `npm run build` (ou `npm run dev`).
//
//  ⚠️ PRÉVIA: textos, áreas de atuação, nomes das sócias, OAB, telefones e
//  endereço são PROVISÓRIOS e devem ser validados pelo escritório.
//
//  Publicidade na advocacia (Provimento 205/2021 do CFOAB): nada de
//  promessa de resultado, "taxa de sucesso", número de causas ganhas,
//  preços/promoções ou captação de clientela. Tom informativo e sóbrio.
// =====================================================================

export default {
  // true = mostra a faixa de aviso e bloqueia o Google (noindex).
  demo: true,
  demoNote:
    "Prévia feita para Zillig Trinhain Advogados por Lucas Vieira Web. Textos, nomes e contatos são provisórios.",

  site: {
    url: "https://advocacia.lucasvieiraweb.com.br", // domínio final, sem barra no fim
    lang: "pt-BR",
    title: "Zillig Trinhain Advogados | Advocacia em São Paulo",
    description:
      "Escritório de advocacia com atendimento próximo e transparente. Direito civil, família e sucessões, trabalhista, previdenciário, consumidor e empresarial.",
    ogImage: "/assets/images/og-image.jpg",
    schemaType: "LegalService",
  },

  brand: {
    name: "Zillig Trinhain Advogados",
    wordmark: "Zillig Trinhain", // texto grande do logo no topo
    tagline: "Advogados", // texto pequeno embaixo
    monogram: "ZT", // usado no favicon
    logoMark: "/assets/images/logo-monograma.webp", // símbolo (topo do site)
    logoFull: "/assets/images/logo-completa.webp", // logo completa (destaque no início)
    colors: {
      primary: "#13203A", // azul-marinho
      primaryDark: "#090F1B", // fundo da logo
      accent: "#B8916A", // dourado da logo
      accentLight: "#DCC09A", // dourado claro (texto sobre fundo escuro)
      accentInk: "#80603F", // dourado escuro (texto sobre fundo claro)
      silver: "#C9CED6", // prata da logo
      light: "#F5F1EA", // marfim das seções claras
      ink: "#141B29",
      muted: "#5A6272",
    },
  },

  contact: {
    whatsapp: "5511900000000", // só números: 55 + DDD + número
    whatsappMessage: "Olá! Vim pelo site do Zillig Trinhain Advogados e gostaria de agendar um atendimento.",
    phone: "+551100000000",
    phoneDisplay: "(11) 0000-0000",
    whatsappDisplay: "(11) 90000-0000",
    email: "contato@zilligtrinhain.adv.br",
    instagram: "https://instagram.com/",
    instagramHandle: "@zilligtrinhain.adv",
    linkedin: "",
    address: {
      street: "Rua Exemplo, 000 – Sala 00",
      district: "Bairro",
      city: "São Paulo",
      state: "SP",
      zip: "00000-000",
    },
    mapsQuery: "São Paulo - SP",
    hours: [
      { days: "Segunda a sexta", time: "9h às 18h" },
      { days: "Atendimento online", time: "com hora marcada" },
    ],
  },

  legal: {
    firm: "Zillig Trinhain Sociedade de Advogados",
    registration: "OAB/SP nº 00.000", // registro da sociedade
  },

  nav: [
    { href: "#escritorio", label: "Escritório" },
    { href: "#atuacao", label: "Atuação" },
    { href: "#equipe", label: "Equipe" },
    { href: "#como-trabalhamos", label: "Como trabalhamos" },
    { href: "#duvidas", label: "Dúvidas" },
    { href: "#contato", label: "Contato" },
  ],

  hero: {
    eyebrow: "Advocacia · São Paulo – SP",
    title: "Orientação jurídica *clara* para as decisões que importam.",
    text: "Atendimento próximo, linguagem sem juridiquês e acompanhamento de cada etapa do seu caso, do primeiro contato à solução.",
    cta: "Agendar atendimento",
    ctaSecondary: "Áreas de atuação",
    facts: ["Atendimento presencial e online", "Processos em todo o Brasil", "Sigilo profissional"],
  },

  // Pilares (faixa logo abaixo do início). Ícones disponíveis em src/icons.mjs.
  values: [
    { icon: "scale", title: "Ética", text: "Conduta transparente em cada orientação." },
    { icon: "message", title: "Clareza", text: "Você entende cada passo e cada risco." },
    { icon: "users", title: "Proximidade", text: "Contato direto com as advogadas." },
    { icon: "lock", title: "Sigilo", text: "Suas informações protegidas sempre." },
  ],

  about: {
    eyebrow: "O escritório",
    title: "Advocacia feita com *atenção* a cada pessoa.",
    paragraphs: [
      "O Zillig Trinhain Advogados nasceu da parceria entre duas advogadas que acreditam em um atendimento mais humano: ouvir com calma, explicar com clareza e construir a melhor estratégia para cada situação.",
      "Atuamos de forma preventiva e contenciosa, para pessoas e empresas, sempre com transparência sobre caminhos possíveis, prazos e custos envolvidos.",
    ],
    points: [
      "Análise individual de cada caso",
      "Honorários combinados por escrito, antes de começar",
      "Atualizações periódicas sobre o andamento",
      "Atendimento presencial ou por videochamada",
    ],
    quote: "Cada caso carrega uma história. Nosso trabalho é cuidar dela com seriedade.",
  },

  // Áreas de atuação. `details` aparece ao clicar em "Ver detalhes".
  areas: {
    eyebrow: "Áreas de atuação",
    title: "Como podemos *ajudar*",
    text: "Atuação consultiva e judicial. Se a sua dúvida não estiver aqui, fale com a gente.",
    items: [
      {
        icon: "home",
        title: "Direito de Família e Sucessões",
        text: "Divórcio, guarda, pensão, inventário e planejamento sucessório.",
        details: ["Divórcio consensual e litigioso", "Guarda, visitas e alimentos", "Inventário judicial e em cartório", "Testamento e planejamento sucessório"],
      },
      {
        icon: "scale",
        title: "Direito Civil",
        text: "Contratos, indenizações, cobranças e responsabilidade civil.",
        details: ["Elaboração e revisão de contratos", "Ações de indenização", "Cobranças e execuções", "Notificações extrajudiciais"],
      },
      {
        icon: "briefcase",
        title: "Direito do Trabalho",
        text: "Orientação a empregados e empresas em relações de trabalho.",
        details: ["Verbas rescisórias", "Horas extras e adicionais", "Assessoria preventiva a empresas", "Acordos trabalhistas"],
      },
      {
        icon: "shield",
        title: "Direito Previdenciário",
        text: "Aposentadorias, benefícios do INSS e planejamento previdenciário.",
        details: ["Planejamento de aposentadoria", "Auxílio por incapacidade", "BPC/LOAS", "Revisão de benefícios"],
      },
      {
        icon: "cart",
        title: "Direito do Consumidor",
        text: "Defesa em problemas com produtos, serviços, bancos e planos.",
        details: ["Cobranças indevidas", "Negativação irregular", "Planos de saúde", "Problemas com compras e serviços"],
      },
      {
        icon: "building",
        title: "Direito Empresarial",
        text: "Apoio jurídico para pequenas e médias empresas no dia a dia.",
        details: ["Abertura e alteração de sociedades", "Contratos comerciais", "Recuperação de créditos", "Assessoria jurídica mensal"],
      },
    ],
  },

  // Equipe. `photo` opcional: sem foto aparecem as iniciais.
  team: {
    eyebrow: "Equipe",
    title: "Quem cuida do *seu caso*",
    items: [
      {
        name: "Dra. Dani",
        role: "Sócia-fundadora",
        oab: "OAB/SP 000.000",
        photo: "",
        text: "Breve apresentação da advogada: formação, especializações e áreas em que atua com mais frequência.",
      },
      {
        name: "Dra. Nome da Sócia",
        role: "Sócia-fundadora",
        oab: "OAB/SP 000.000",
        photo: "",
        text: "Breve apresentação da advogada: formação, especializações e áreas em que atua com mais frequência.",
      },
    ],
  },

  steps: {
    eyebrow: "Como trabalhamos",
    title: "Do primeiro contato à *solução*",
    items: [
      { title: "Primeiro contato", text: "Você nos conta a situação pelo WhatsApp, telefone ou e-mail e agendamos um horário." },
      { title: "Análise do caso", text: "Estudamos os documentos e explicamos as possibilidades, riscos e prazos envolvidos." },
      { title: "Proposta e estratégia", text: "Apresentamos a estratégia e os honorários por escrito, antes de qualquer providência." },
      { title: "Acompanhamento", text: "Atuamos no caso e mantemos você informado sobre cada andamento importante." },
    ],
  },

  faq: {
    eyebrow: "Dúvidas frequentes",
    title: "Perguntas que sempre *ouvimos*",
    items: [
      {
        q: "Como funciona o primeiro atendimento?",
        a: "Você agenda um horário, presencial ou online, e nos conta a situação. Analisamos o que for necessário e explicamos os caminhos possíveis antes de qualquer decisão.",
      },
      {
        q: "Como são cobrados os honorários?",
        a: "Os honorários variam conforme a complexidade e o tipo de caso, observando a tabela da OAB. Tudo é apresentado e combinado por escrito antes do início do trabalho.",
      },
      {
        q: "Vocês atendem clientes de outras cidades?",
        a: "Sim. Com o processo eletrônico e o atendimento por videochamada, conseguimos acompanhar casos em diversas cidades e estados.",
      },
      {
        q: "Quais documentos devo levar na primeira conversa?",
        a: "Documento com foto, comprovante de endereço e tudo que tenha relação com o caso: contratos, mensagens, notificações, comprovantes. Se tiver dúvida, pergunte pelo WhatsApp.",
      },
      {
        q: "Em quanto tempo o processo termina?",
        a: "Depende do tipo de ação e do andamento do Judiciário. Não é possível garantir prazos ou resultados, mas mantemos você informado de cada etapa.",
      },
    ],
  },

  cta: {
    title: "Precisa de *orientação jurídica?*",
    text: "Conte sua situação e agende um atendimento com o escritório.",
    button: "Falar pelo WhatsApp",
  },

  credits: { text: "Site por Lucas Vieira Web", url: "https://lucasvieiraweb.com.br" },
};
