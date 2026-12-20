// Textos do site novo da Spinova (versão de teste).
// Itens entre colchetes, como [a confirmar], dependem de dados da Spinova.

export const CONTATO = {
  email: "contato@spinova.org.br",
  whatsapp: "[WhatsApp a confirmar]",
  linkedin: "https://www.linkedin.com/company/spinova-ict",
  cnpj: "[CNPJ a confirmar]",
}

export type Frente = {
  slug: string
  num: string
  nome: string
  resumo: string
  h1: string
  sub: string
  para: { t: string; d: string }[]
  programas: { t: string; d: string; formato: string }[]
  faq: { q: string; a: string }[]
}

export const FRENTES: Frente[] = [
  {
    slug: "software",
    num: "01",
    nome: "Software",
    resumo: "Do protótipo ao produto em uso. Criamos e evoluímos plataformas, aplicativos e sistemas sob medida.",
    h1: "Software sob medida, do protótipo ao produto em uso.",
    sub: "Desenhamos, construímos e evoluímos plataformas, aplicativos e sistemas, com entregas que você aprova a cada etapa.",
    para: [
      { t: "Fundador com uma ideia", d: "Precisa tirar um produto do papel e testar com clientes reais." },
      { t: "Empresa em crescimento", d: "Os sistemas atuais não acompanham mais a operação." },
      { t: "Empresa estabelecida", d: "Quer modernizar um sistema crítico sem parar o negócio." },
    ],
    programas: [
      { t: "Diagnóstico de produto", d: "Escopo, riscos e um plano de entregas antes de investir no desenvolvimento.", formato: "Diagnóstico" },
      { t: "Projeto de software", d: "Produto construído em ciclos curtos, com entregas aprovadas por você.", formato: "Projeto" },
      { t: "Equipe contínua", d: "Equipe dedicada evoluindo o produto mês a mês.", formato: "Contínuo" },
    ],
    faq: [
      { q: "Quanto custa um projeto?", a: "Depende do escopo. O diagnóstico define prazo e investimento antes de qualquer compromisso maior." },
      { q: "Quem fica com o código?", a: "Isso é definido em contrato e tratado na proposta." },
      { q: "Vocês continuam depois da entrega?", a: "Pode continuar no formato contínuo, se fizer sentido para você." },
    ],
  },
  {
    slug: "inovacao-e-ia",
    num: "02",
    nome: "Inovação e IA",
    resumo: "Diagnóstico, projetos de P&D e IA aplicada aos processos que mais pesam no seu negócio.",
    h1: "Inovação e IA aplicadas ao seu negócio.",
    sub: "Ajudamos sua empresa a escolher onde a IA e a pesquisa trazem retorno, e conduzimos o projeto até o uso no dia a dia.",
    para: [
      { t: "Empresa estabelecida", d: "Tem processos manuais pesados e quer saber onde a IA ajuda primeiro." },
      { t: "Gestor de P&D", d: "Quer estruturar projetos de pesquisa com uma ICT como parceira." },
      { t: "Grupo de empresas", d: "Precisa de um plano de IA comum para várias unidades." },
    ],
    programas: [
      { t: "Diagnóstico de IA", d: "Mapa de oportunidades, prioridades e um plano de 90 dias.", formato: "Diagnóstico" },
      { t: "Projeto de P&D", d: "Pesquisa aplicada com entregas aprovadas a cada etapa.", formato: "Projeto" },
      { t: "Inovação contínua", d: "Equipe dedicada e ritmo mensal de entregas.", formato: "Contínuo" },
    ],
    faq: [
      { q: "Preciso ter dados organizados para começar?", a: "Não. O diagnóstico mostra o que existe e o que falta." },
      { q: "Quanto tempo leva?", a: "Depende do formato. O diagnóstico define prazo e escopo." },
      { q: "Posso usar incentivos de P&D?", a: "Em alguns casos. Avaliamos com você e com o seu contador ou jurídico." },
    ],
  },
  {
    slug: "investimento",
    num: "03",
    nome: "Investimento",
    resumo: "Tese, avaliação de oportunidades e programas de venture para quem investe em inovação.",
    h1: "Investimento em inovação, com tese e método.",
    sub: "Apoiamos grupos, empresas e investidores que querem investir em inovação com critério, da tese à avaliação das oportunidades.",
    para: [
      { t: "Grupo empresarial", d: "Quer montar um programa de corporate venture." },
      { t: "Investidor", d: "Precisa avaliar startups com um olhar técnico." },
      { t: "Empresa", d: "Quer se aproximar de startups com foco e sem dispersão." },
    ],
    programas: [
      { t: "Diagnóstico de tese", d: "Objetivos, foco e critérios para escolher onde investir.", formato: "Diagnóstico" },
      { t: "Avaliação de oportunidades", d: "Análise técnica e de mercado das startups em avaliação.", formato: "Projeto" },
      { t: "Programa de venture", d: "Condução contínua do relacionamento com startups.", formato: "Contínuo" },
    ],
    faq: [
      { q: "Para quem é esta frente?", a: "Para grupos, empresas e investidores que querem investir em inovação com critério." },
      { q: "Como começa?", a: "Por um diagnóstico da tese e dos objetivos." },
      { q: "Vocês avaliam a parte técnica das startups?", a: "Sim, isso faz parte da avaliação de oportunidades." },
    ],
  },
  {
    slug: "educacao-executiva",
    num: "04",
    nome: "Educação Executiva",
    resumo: "Turmas e formações para líderes que conduzem a mudança dentro da empresa.",
    h1: "Formação para quem conduz a mudança.",
    sub: "Turmas e programas para líderes que precisam entender e aplicar inovação, IA e produto digital no dia a dia da empresa.",
    para: [
      { t: "Diretoria", d: "Precisa decidir sobre inovação e IA com segurança." },
      { t: "Gestores de área", d: "Querem aplicar novas práticas na própria equipe." },
      { t: "Times de inovação", d: "Precisam de método comum para conduzir projetos." },
    ],
    programas: [
      { t: "Turma aberta", d: "Próxima turma: [data a confirmar].", formato: "Turma" },
      { t: "Programa in company", d: "Conteúdo ajustado aos desafios da sua empresa.", formato: "Projeto" },
      { t: "Imersão para diretoria", d: "Encontros curtos para decisões de inovação e IA.", formato: "Diagnóstico" },
    ],
    faq: [
      { q: "Quando é a próxima turma?", a: "[Data a confirmar]." },
      { q: "Pode ser feito dentro da empresa?", a: "Sim, no formato in company." },
      { q: "Há certificado?", a: "[A confirmar]." },
    ],
  },
]

export const ESTAGIOS = ["Ideia", "Crescimento", "Estabelecida", "Grupo"]
export const FORMATOS = ["Diagnóstico", "Projeto", "Contínuo", "Turma"]

export const ETAPAS = [
  { n: "01", t: "Descobrir", d: "Entrevistas, dados e processos atuais.", e: ["Mapa do problema", "Entrevistas com quem usa", "Dados disponíveis"] },
  { n: "02", t: "Definir", d: "Prioridades e o problema certo para atacar.", e: ["Prioridades acordadas", "Critérios de sucesso", "Plano de entregas"] },
  { n: "03", t: "Desenvolver", d: "Protótipo testado com quem vai usar.", e: ["Protótipo", "Testes com usuários", "Ajustes aprovados"] },
  { n: "04", t: "Entregar", d: "Solução em uso e resultado medido.", e: ["Solução em uso", "Resultado medido", "Próximos passos"] },
]
