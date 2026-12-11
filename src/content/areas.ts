// Practice areas shown on the home page, in the menu and on /areas-de-atuacao/<slug>.
// Texts explain each legal field in general terms. Never add specializations, results or
// services the lawyer has not confirmed.
export type Area = {
  slug: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  presentation: string[];
  about: string[];
  situations: string[];
};

export const areas: Area[] = [
  {
    slug: "direito-penal",
    title: "Direito Penal",
    summary:
      "Atuação jurídica em questões relacionadas à legislação penal, com análise técnica das circunstâncias e dos aspectos jurídicos de cada caso.",
    seoTitle: "Advogado de Direito Penal em Mogi das Cruzes | José Roberto Rodrigues Jr.",
    seoDescription:
      "Direito Penal em Mogi das Cruzes: entenda o que a área abrange e como funciona o atendimento de José Roberto Rodrigues Jr., OAB/SP 416.380.",
    presentation: [
      "José Roberto Rodrigues Jr., advogado inscrito na OAB/SP sob o número 416.380, atua em questões relacionadas à legislação penal, com atendimento em Mogi das Cruzes e em todo o território nacional.",
      "Cada situação é examinada de forma individual, com análise técnica das circunstâncias e dos aspectos jurídicos envolvidos.",
    ],
    about: [
      "O Direito Penal é o ramo do Direito que define quais condutas são consideradas crimes ou contravenções e quais consequências jurídicas a lei prevê para elas.",
      "Suas regras estão reunidas principalmente no Código Penal e em leis específicas, e sua aplicação observa princípios como a legalidade, a presunção de inocência e a individualização da pena.",
      "Compreender como a lei trata determinado fato — os elementos do crime, as circunstâncias do caso e as hipóteses previstas na legislação — é parte essencial da análise jurídica.",
    ],
    situations: [
      "Dúvidas sobre como a legislação penal trata determinado fato.",
      "Recebimento de intimação, notificação ou citação relacionada a um fato de natureza penal.",
      "Necessidade de compreender direitos e deveres diante de uma acusação.",
      "Interesse em conhecer as consequências jurídicas previstas em lei para uma situação específica.",
    ],
  },
  {
    slug: "direito-criminal",
    title: "Direito Criminal",
    summary:
      "Atuação na defesa criminal, acompanhando procedimentos e processos criminais e observando os direitos e garantias fundamentais.",
    seoTitle: "Advogado Criminalista em Mogi das Cruzes | José Roberto Rodrigues Jr.",
    seoDescription:
      "Defesa criminal em Mogi das Cruzes: acompanhamento de procedimentos e processos criminais por José Roberto Rodrigues Jr., OAB/SP 416.380.",
    presentation: [
      "José Roberto Rodrigues Jr., advogado inscrito na OAB/SP sob o número 416.380, atua na defesa criminal, com atendimento em Mogi das Cruzes e em todo o território nacional.",
      "O trabalho é direcionado ao acompanhamento de procedimentos e processos criminais, com atenção aos direitos e garantias fundamentais de cada pessoa.",
    ],
    about: [
      "Na prática da advocacia, o Direito Criminal está ligado à defesa de pessoas em investigações e processos criminais.",
      "Essa atuação envolve o acompanhamento das etapas do procedimento — como o inquérito policial, as audiências e a ação penal — e a observância das regras do processo penal.",
      "A Constituição Federal assegura a toda pessoa o direito ao contraditório, à ampla defesa e à assistência de um advogado.",
    ],
    situations: [
      "Prisão em flagrante de um familiar ou de uma pessoa próxima.",
      "Intimação para prestar esclarecimentos em delegacia ou em juízo.",
      "Conhecimento de uma investigação ou de um inquérito policial em andamento.",
      "Existência de um processo criminal em curso.",
    ],
  },
  {
    slug: "direito-civil",
    title: "Direito Civil",
    summary:
      "Atuação em questões jurídicas da esfera civil, envolvendo relações entre pessoas físicas e jurídicas, direitos, obrigações e conflitos civis.",
    seoTitle: "Advogado de Direito Civil em Mogi das Cruzes | José Roberto Rodrigues Jr.",
    seoDescription:
      "Direito Civil em Mogi das Cruzes: relações entre pessoas físicas e jurídicas, direitos, obrigações e conflitos civis. José Roberto Rodrigues Jr., OAB/SP 416.380.",
    presentation: [
      "José Roberto Rodrigues Jr., advogado inscrito na OAB/SP sob o número 416.380, atua em questões jurídicas da esfera civil, com atendimento em Mogi das Cruzes e em todo o território nacional.",
      "A atuação considera as relações entre pessoas físicas e jurídicas, os direitos e as obrigações envolvidos e as particularidades de cada conflito.",
    ],
    about: [
      "O Direito Civil regula as relações entre particulares — pessoas físicas e jurídicas — no dia a dia: direitos, deveres, bens e obrigações.",
      "Suas normas estão reunidas principalmente no Código Civil e tratam de temas como contratos, obrigações, responsabilidade por danos e direitos sobre bens.",
      "Quando surge um conflito nessas relações, a análise jurídica busca identificar os direitos envolvidos e os caminhos previstos em lei para a situação.",
    ],
    situations: [
      "Dúvidas sobre direitos e obrigações assumidos em um contrato.",
      "Descumprimento de uma obrigação por uma das partes.",
      "Danos sofridos ou atribuídos a alguém em uma relação civil.",
      "Conflitos entre pessoas físicas ou jurídicas que demandam análise jurídica.",
    ],
  },
  {
    slug: "crimes-financeiros",
    title: "Crimes Financeiros",
    summary:
      "Atuação jurídica em casos relacionados a crimes financeiros, investigações patrimoniais e questões envolvendo lavagem de dinheiro.",
    seoTitle: "Advogado para Crimes Financeiros | José Roberto Rodrigues Jr.",
    seoDescription:
      "Crimes financeiros, investigações patrimoniais e lavagem de dinheiro: informações sobre a atuação de José Roberto Rodrigues Jr., OAB/SP 416.380, em Mogi das Cruzes.",
    presentation: [
      "José Roberto Rodrigues Jr., advogado inscrito na OAB/SP sob o número 416.380, atua em casos relacionados a crimes financeiros, com atendimento em Mogi das Cruzes e em todo o território nacional.",
      "A atuação abrange investigações patrimoniais e questões envolvendo lavagem de dinheiro, sempre a partir da análise individual de cada situação.",
    ],
    about: [
      "Crimes financeiros é a expressão usada para designar condutas previstas em lei que envolvem o sistema financeiro, o patrimônio e a movimentação de valores.",
      "Entre as normas que tratam do tema estão a Lei nº 9.613/1998, sobre lavagem de dinheiro, e a Lei nº 7.492/1986, sobre crimes contra o sistema financeiro nacional.",
      "As apurações nessa área costumam envolver o exame de documentos, de movimentações financeiras e de medidas sobre o patrimônio, o que exige análise técnica cuidadosa.",
    ],
    situations: [
      "Intimação ou notificação em investigação relacionada a movimentações financeiras.",
      "Bloqueio de bens ou valores determinado em procedimento investigatório ou judicial.",
      "Dúvidas sobre uma apuração envolvendo lavagem de dinheiro.",
      "Acompanhamento de uma investigação patrimonial em andamento.",
    ],
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}

export const attendanceSteps = [
  { title: "Primeiro contato", text: "O interessado entra em contato pelos canais oficiais." },
  {
    title: "Compreensão da situação",
    text: "As informações iniciais são apresentadas para compreensão da demanda.",
  },
  {
    title: "Análise jurídica",
    text: "O advogado avalia as particularidades e os aspectos jurídicos do caso.",
  },
  {
    title: "Orientação profissional",
    text: "São apresentadas as orientações jurídicas pertinentes à situação analisada.",
  },
];
