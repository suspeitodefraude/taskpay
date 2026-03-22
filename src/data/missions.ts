export interface Mission {
  id: number;
  day: number;
  title: string;
  description: string;
  steps: string[];
  suggestion: string;
  tip: string;
  isPremium: boolean;
}

export const missions: Mission[] = [
  {
    id: 1, day: 1,
    title: "Crie sua primeira conta de freelancer",
    description: "Cadastre-se em uma plataforma de freelancer e configure seu perfil completo.",
    steps: [
      "Acesse uma plataforma como Workana, 99Freelas ou Fiverr",
      "Crie sua conta com email profissional",
      "Preencha seu perfil com foto e descrição",
      "Adicione pelo menos 3 habilidades"
    ],
    suggestion: "Use uma foto profissional e descreva seus pontos fortes de forma objetiva.",
    tip: "Perfis completos recebem até 5x mais propostas!",
    isPremium: false,
  },
  {
    id: 2, day: 2,
    title: "Ganhe respondendo pesquisas online",
    description: "Cadastre-se em sites de pesquisa remunerada e complete suas primeiras pesquisas.",
    steps: [
      "Acesse sites como Toluna, Swagbucks ou LifePoints",
      "Crie sua conta e complete o perfil",
      "Responda as pesquisas de qualificação",
      "Complete pelo menos 3 pesquisas hoje"
    ],
    suggestion: "Cadastre-se em vários sites para ter mais oportunidades diárias.",
    tip: "Reserve 30 minutos por dia e você pode ganhar de R$50 a R$200 por mês!",
    isPremium: false,
  },
  {
    id: 3, day: 3,
    title: "Venda algo que você não usa mais",
    description: "Encontre itens em casa que não usa e publique para venda online.",
    steps: [
      "Separe 5 itens que não usa mais",
      "Tire fotos boas com boa iluminação",
      "Publique no Mercado Livre, OLX ou Enjoei",
      "Defina preços competitivos pesquisando similares"
    ],
    suggestion: "Roupas, eletrônicos antigos e livros são os que vendem mais rápido.",
    tip: "Produtos com boas fotos vendem 3x mais rápido!",
    isPremium: false,
  },
  {
    id: 4, day: 4,
    title: "Comece como assistente virtual",
    description: "Ofereça serviços de assistente virtual para pequenos empreendedores.",
    steps: [
      "Liste suas habilidades organizacionais",
      "Crie um post oferecendo seus serviços",
      "Publique em grupos do Facebook e LinkedIn",
      "Responda rapidamente às mensagens recebidas"
    ],
    suggestion: "Comece cobrando R$15-25/hora e aumente conforme ganha experiência.",
    tip: "Assistentes virtuais podem ganhar de R$1.500 a R$5.000/mês trabalhando de casa!",
    isPremium: true,
  },
  {
    id: 5, day: 5,
    title: "Crie conteúdo e monetize",
    description: "Comece a criar conteúdo em uma rede social e aprenda as bases da monetização.",
    steps: [
      "Escolha uma plataforma: TikTok, Instagram ou YouTube",
      "Defina um nicho: finanças, humor, dicas, etc.",
      "Crie e publique seu primeiro conteúdo",
      "Use hashtags relevantes para alcançar mais pessoas"
    ],
    suggestion: "Conteúdos curtos e educativos têm mais chance de viralizar.",
    tip: "Consistência é a chave. Poste todos os dias por 30 dias e veja os resultados!",
    isPremium: true,
  },
  {
    id: 6, day: 6,
    title: "Ofereça serviços de digitação",
    description: "Ganhe dinheiro transcrevendo áudios e digitando textos para empresas.",
    steps: [
      "Cadastre-se em plataformas de transcrição",
      "Faça o teste de qualificação",
      "Aceite seus primeiros trabalhos",
      "Entregue com qualidade e no prazo"
    ],
    suggestion: "Pratique sua velocidade de digitação antes de começar.",
    tip: "Bons digitadores ganham até R$3.000/mês em tempo parcial!",
    isPremium: true,
  },
  {
    id: 7, day: 7,
    title: "Monte seu primeiro infoproduto",
    description: "Crie um ebook simples sobre algo que você sabe e venda online.",
    steps: [
      "Escolha um tema que domine",
      "Escreva de 10 a 20 páginas com dicas práticas",
      "Formate como PDF profissional",
      "Publique na Hotmart, Eduzz ou Monetizze"
    ],
    suggestion: "Ebooks de nicho específico vendem melhor que genéricos.",
    tip: "Um único ebook pode gerar renda passiva por meses!",
    isPremium: true,
  },
];

export const motivationalQuotes = [
  "💪 Cada dia é uma nova oportunidade de mudar sua vida financeira!",
  "🚀 Pequenas ações diárias geram grandes resultados!",
  "🔥 Você está mais perto do que imagina!",
  "⭐ O segredo do sucesso é a consistência!",
  "💰 Sua próxima fonte de renda pode começar hoje!",
  "🎯 Foco, disciplina e ação. Você consegue!",
  "🌟 Quem começa hoje, colhe amanhã!",
  "💎 Invista em você, o retorno é garantido!",
];

export function getTodayMission(): Mission {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return missions[dayOfYear % missions.length];
}

export function getTodayQuote(): string {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return motivationalQuotes[dayOfYear % motivationalQuotes.length];
}
