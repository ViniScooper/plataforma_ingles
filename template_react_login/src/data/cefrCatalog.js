import { MODULE_1_SLIDES } from './module1ToBeData';
import { B1_LESSONS, B1_EXTRA_SLIDES } from './b1LessonsData';
import { B2_LESSONS, B3_LESSONS, B2_B3_SLIDES } from './b2b3LessonsData';
import { CEFR_EXPANDED_SLIDES } from './cefrExpandedSlides';

// Classificação Internacional CEFR (A1 → C2) para a WiseEnglish
export const CEFR_MODULES = [
  {
    id: 'a1',
    code: 'A1',
    badge: 'A1 • Iniciante',
    title: 'Iniciante (Básico)',
    objective: 'Conseguir se apresentar, descrever sua rotina e construir frases simples do dia a dia.',
    example: 'I am from Brazil. I work in a hospital and I love coffee.',
    unlocked: true,
    accent: '#10B981',
    grammar: ['Verbo To Be', 'Pronomes & Possessivos', 'Artigos (a/an/the)', 'Simple Present & Do/Does', 'There is/are', 'Demonstrativos', 'Can / Can\'t'],
  },
  {
    id: 'a2',
    code: 'A2',
    badge: 'A2 • Básico Avançado',
    title: 'Básico Avançado',
    objective: 'Conversar sobre viagens, compras, planos futuros e acontecimentos passados no cotidiano.',
    example: 'Yesterday, I visited my family and tomorrow I am going to travel.',
    unlocked: true,
    accent: '#0284C7',
    grammar: ['Simple Past (Was/Were, -ED, Irregulares, Did)', 'Future (Will / Going to)', 'Comparativos & Superlativos', 'Much/Many & Modais (Should/Must)'],
  },
  {
    id: 'b1',
    code: 'B1',
    badge: 'B1 • Intermediário',
    title: 'Intermediário (Independente)',
    objective: 'Manter conversas, contar histórias, dar opiniões e lidar com situações de viagem e trabalho.',
    example: 'I have been studying English for two years to travel with confidence.',
    unlocked: true,
    accent: '#2563EB',
    grammar: ['Present Perfect', 'Past Continuous & Past Perfect', 'Conditionals (1st & 2nd)', 'Relative Clauses', 'Reported Speech', 'Gerunds & Infinitives'],
  },
  {
    id: 'b2',
    code: 'B2',
    badge: 'B2 • Meta Carreira Global',
    title: 'Intermediário Avançado',
    objective: 'Comunicar-se com autonomia em entrevistas internacionais, debates, viagens e reuniões.',
    example: 'If we had left earlier, we would have caught the morning train.',
    unlocked: true,
    accent: '#4F46E5',
    grammar: ['Third Conditional', 'Advanced Passive & Causative', 'Linking Words', 'Wish & If Only', 'Cleft Sentences', 'Phrasal Verbs & Idioms'],
  },
  {
    id: 'c1',
    code: 'C1',
    badge: 'C1 • Avançado',
    title: 'Avançado (Proficiente)',
    objective: 'Liderar reuniões, apresentar projetos, negociar e escrever textos formais com precisão.',
    example: 'Not only did the exhibition inspire visitors, but it also sparked meaningful debate.',
    unlocked: true,
    accent: '#7C3AED',
    grammar: ['Inversion for Emphasis', 'Participle Clauses', 'Ellipsis & Substitution', 'Subjunctive & Formal Register', 'Advanced Phrasal Verbs'],
  },
  {
    id: 'c2',
    code: 'C2',
    badge: 'C2 • Domínio Proficiente',
    title: 'Domínio Proficiente',
    objective: 'Compreender qualquer contexto, debates complexos, ironia, humor e expressar ideias com naturalidade.',
    example: 'Mastering rhetoric, cultural nuances, and effortless global communication.',
    unlocked: true,
    accent: '#D97706',
    grammar: ['Fronting & Stylistic Inversion', 'Precisão Lexical', 'Hedging & Ironia', 'Linguagem Literária', 'Variedades Globais & Oratória'],
  },
];

// Lições de cada nível CEFR: 8 lições e 70 atividades por nível (48 lições / 420 atividades)
export const CEFR_LESSONS_MAP = {
  a1: [
    ...B1_LESSONS.map((l, idx) => ({ ...l, id: `a1-l${idx + 1}`, number: idx + 1 })),
    { ...B2_LESSONS[0], id: 'a1-l7', number: 7, accent: '#10B981' },
    { ...B2_LESSONS[1], id: 'a1-l8', number: 8, accent: '#059669' },
  ],
  a2: [
    { ...B2_LESSONS[2], id: 'a2-l1', number: 1, accent: '#0284C7' },
    { ...B2_LESSONS[3], id: 'a2-l2', number: 2, accent: '#0EA5E9' },
    ...B3_LESSONS.map((l, idx) => ({ ...l, id: `a2-l${idx + 3}`, number: idx + 3, accent: idx % 2 === 0 ? '#0284C7' : '#0369A1' })),
    {
      id: 'a2-l7',
      number: 7,
      prefix: 'CEFR-A2.7 —',
      title: 'Futuro com Will e Going To',
      subtitle: 'Planos decididos, promessas, previsões e ofertas rápidas no dia a dia',
      slidesCount: 4,
      accent: '#0284C7',
    },
    {
      id: 'a2-l8',
      number: 8,
      prefix: 'CEFR-A2.8 —',
      title: 'Comparativos, Much/Many e Modais A2',
      subtitle: 'Comparar lugares, quantidades e dar conselhos com should, must e have to',
      slidesCount: 4,
      accent: '#0369A1',
    },
  ],
  b1: [
    {
      id: 'b1-cefr-1',
      number: 1,
      prefix: 'CEFR-B1.1 —',
      title: 'Present Perfect e Experiências',
      subtitle: 'have / has + past participle — experiências de vida, viagens e conquistas',
      slidesCount: 4,
      accent: '#2563EB',
    },
    {
      id: 'b1-cefr-2',
      number: 2,
      prefix: 'CEFR-B1.2 —',
      title: 'Conditionals (1st e 2nd) e Passive Voice',
      subtitle: 'Possibilidades reais, hipóteses e voz passiva no cotidiano',
      slidesCount: 4,
      accent: '#3B82F6',
    },
    {
      id: 'b1-cefr-3',
      number: 3,
      prefix: 'CEFR-B1.3 —',
      title: 'Past Continuous e Past Perfect',
      subtitle: 'Narrando histórias e eventos em sequência com clareza',
      slidesCount: 4,
      accent: '#2563EB',
    },
    {
      id: 'b1-cefr-4',
      number: 4,
      prefix: 'CEFR-B1.4 —',
      title: 'Relative Clauses (Who, Which, Where)',
      subtitle: 'Conectando pessoas, objetos, lugares e posse em uma só frase',
      slidesCount: 4,
      accent: '#3B82F6',
    },
    {
      id: 'b1-cefr-5',
      number: 5,
      prefix: 'CEFR-B1.5 —',
      title: 'Reported Speech (Discurso Indireto)',
      subtitle: 'Recontando falas, perguntas e pedidos usando say, tell e ask',
      slidesCount: 4,
      accent: '#1D4ED8',
    },
    {
      id: 'b1-cefr-6',
      number: 6,
      prefix: 'CEFR-B1.6 —',
      title: 'Gerunds e Infinitives (-ing / to)',
      subtitle: 'Quando usar verbo com -ing ou to + verbo em inglês natural',
      slidesCount: 4,
      accent: '#2563EB',
    },
    {
      id: 'b1-cefr-7',
      number: 7,
      prefix: 'CEFR-B1.7 —',
      title: 'Modais Intermediários e Used To',
      subtitle: 'Possibilidades com may/might e hábitos passados com used to',
      slidesCount: 4,
      accent: '#3B82F6',
    },
    {
      id: 'b1-cefr-8',
      number: 8,
      prefix: 'CEFR-B1.8 —',
      title: 'Opiniões, Convites e Reuniões',
      subtitle: 'Concordar, discordar e propor ideias com segurança no nível B1',
      slidesCount: 4,
      accent: '#1D4ED8',
    },
  ],
  b2: [
    {
      id: 'b2-cefr-1',
      number: 1,
      prefix: 'CEFR-B2.1 —',
      title: 'Third Conditional e Análise de Fatos',
      subtitle: 'Discutindo o que poderia ter sido diferente e explicando consequências',
      slidesCount: 4,
      accent: '#4F46E5',
    },
    {
      id: 'b2-cefr-2',
      number: 2,
      prefix: 'CEFR-B2.2 —',
      title: 'Phrasal Verbs e Inglês Profissional',
      subtitle: 'Expressões reais usadas em conversas globais, viagens e trabalho',
      slidesCount: 4,
      accent: '#6366F1',
    },
    {
      id: 'b2-cefr-3',
      number: 3,
      prefix: 'CEFR-B2.3 —',
      title: 'Advanced Passive e Causative',
      subtitle: 'Passiva contínua, estruturas impessoais e have/get something done',
      slidesCount: 4,
      accent: '#4F46E5',
    },
    {
      id: 'b2-cefr-4',
      number: 4,
      prefix: 'CEFR-B2.4 —',
      title: 'Linking Words e Coesão Textual',
      subtitle: 'Although, despite, whereas, consequently e estruturação de argumentos',
      slidesCount: 4,
      accent: '#6366F1',
    },
    {
      id: 'b2-cefr-5',
      number: 5,
      prefix: 'CEFR-B2.5 —',
      title: 'Wish, If Only e Arrependimentos',
      subtitle: 'Expressando desejos sobre o presente, passado e pedidos de mudança',
      slidesCount: 4,
      accent: '#4338CA',
    },
    {
      id: 'b2-cefr-6',
      number: 6,
      prefix: 'CEFR-B2.6 —',
      title: 'Cleft Sentences e Ênfase Natural',
      subtitle: 'It was... who/that e What I need is... para destacar ideias',
      slidesCount: 4,
      accent: '#4F46E5',
    },
    {
      id: 'b2-cefr-7',
      number: 7,
      prefix: 'CEFR-B2.7 —',
      title: 'Entrevistas, Negociação e E-mails',
      subtitle: 'Comunicação autônoma em processos seletivos e ambiente global',
      slidesCount: 4,
      accent: '#6366F1',
    },
    {
      id: 'b2-cefr-8',
      number: 8,
      prefix: 'CEFR-B2.8 —',
      title: 'Idioms, Debates e Argumentação',
      subtitle: 'Expressões idiomáticas e defesa equilibrada de pontos de vista',
      slidesCount: 4,
      accent: '#4338CA',
    },
  ],
  c1: [
    {
      id: 'c1-cefr-1',
      number: 1,
      prefix: 'CEFR-C1.1 —',
      title: 'Inversion for Emphasis e Conectores',
      subtitle: 'Estruturas enfáticas (Not only did..., Rarely have...) e marcadores avançados',
      slidesCount: 4,
      accent: '#7C3AED',
    },
    {
      id: 'c1-cefr-2',
      number: 2,
      prefix: 'CEFR-C1.2 —',
      title: 'Nuances of Modals e Collocations',
      subtitle: 'Dedução, diplomacia e combinações lexicais de alto nível',
      slidesCount: 4,
      accent: '#8B5CF6',
    },
    {
      id: 'c1-cefr-3',
      number: 3,
      prefix: 'CEFR-C1.3 —',
      title: 'Participle Clauses e Fluidez',
      subtitle: 'Estruturas reduzidas (-ing / -ed / Having done) em textos complexos',
      slidesCount: 4,
      accent: '#7C3AED',
    },
    {
      id: 'c1-cefr-4',
      number: 4,
      prefix: 'CEFR-C1.4 —',
      title: 'Ellipsis, Substitution e Coesão',
      subtitle: 'Omissão natural de repetições, do so, one/ones e neither/so',
      slidesCount: 4,
      accent: '#8B5CF6',
    },
    {
      id: 'c1-cefr-5',
      number: 5,
      prefix: 'CEFR-C1.5 —',
      title: 'Subjunctive e Registro Formal',
      subtitle: 'Subjuntivo inglês, nominalização e escrita acadêmica objetiva',
      slidesCount: 4,
      accent: '#6D28D9',
    },
    {
      id: 'c1-cefr-6',
      number: 6,
      prefix: 'CEFR-C1.6 —',
      title: 'Advanced Phrasal Verbs e Idioms',
      subtitle: 'Verbos frasais de 3 palavras e expressões figurativas naturais',
      slidesCount: 4,
      accent: '#7C3AED',
    },
    {
      id: 'c1-cefr-7',
      number: 7,
      prefix: 'CEFR-C1.7 —',
      title: 'Apresentações e Persuasão',
      subtitle: 'Transições elegantes, argumentação lógica e resposta a perguntas',
      slidesCount: 4,
      accent: '#8B5CF6',
    },
    {
      id: 'c1-cefr-8',
      number: 8,
      prefix: 'CEFR-C1.8 —',
      title: 'Relatórios, Feedback e Síntese',
      subtitle: 'Crítica construtiva, conclusões executivas e resumos precisos',
      slidesCount: 4,
      accent: '#6D28D9',
    },
  ],
  c2: [
    {
      id: 'c2-cefr-1',
      number: 1,
      prefix: 'CEFR-C2.1 —',
      title: 'Retórica, Hedging e Argumentação',
      subtitle: 'Persuasão sofisticada, precisão vocabular e diplomacia em debates',
      slidesCount: 4,
      accent: '#D97706',
    },
    {
      id: 'c2-cefr-2',
      number: 2,
      prefix: 'CEFR-C2.2 —',
      title: 'Idioms Complexos, Ironia e US/UK',
      subtitle: 'Humor sutil, understatement britânico e adaptação de registro',
      slidesCount: 4,
      accent: '#F59E0B',
    },
    {
      id: 'c2-cefr-3',
      number: 3,
      prefix: 'CEFR-C2.3 —',
      title: 'Fronting e Stylistic Inversion',
      subtitle: 'Inversão estilística e paralelismo retórico em prosa sofisticada',
      slidesCount: 4,
      accent: '#D97706',
    },
    {
      id: 'c2-cefr-4',
      number: 4,
      prefix: 'CEFR-C2.4 —',
      title: 'Collocations Raras e Precisão Lexical',
      subtitle: 'Conotações sutis, verbos expressivos e escolha vocabular cirúrgica',
      slidesCount: 4,
      accent: '#F59E0B',
    },
    {
      id: 'c2-cefr-5',
      number: 5,
      prefix: 'CEFR-C2.5 —',
      title: 'Hedging Diplomático e Subtexto',
      subtitle: 'Ironia seca, eufemismos culturais e leitura nas entrelinhas',
      slidesCount: 4,
      accent: '#B45309',
    },
    {
      id: 'c2-cefr-6',
      number: 6,
      prefix: 'CEFR-C2.6 —',
      title: 'Linguagem Literária e Ensaios',
      subtitle: 'Metáforas, alusões culturais e coesão de textos avançados',
      slidesCount: 4,
      accent: '#D97706',
    },
    {
      id: 'c2-cefr-7',
      number: 7,
      prefix: 'CEFR-C2.7 —',
      title: 'Variedades Globais do Inglês',
      subtitle: 'US, UK, Austrália e Irlanda e adaptação imediata de registro',
      slidesCount: 4,
      accent: '#F59E0B',
    },
    {
      id: 'c2-cefr-8',
      number: 8,
      prefix: 'CEFR-C2.8 —',
      title: 'Maestria Oratória e Debates Complexos',
      subtitle: 'Síntese de perspectivas múltiplas e encerramentos memoráveis',
      slidesCount: 4,
      accent: '#B45309',
    },
  ],
};

// Slides de introdução para os novos módulos CEFR B1 e B2
const CEFR_B1_B2_SLIDES = {
  'b1-cefr-1': [
    {
      id: 1,
      tag: 'CEFR B1 • Present Perfect',
      title: 'Present Perfect: ligando o passado ao presente',
      subtitle: 'Usamos have/has + particípio para experiências de vida e ações que começaram no passado e continuam agora.',
      illustration: 'present-perfect-bridge',
      examples: [
        { en: 'I have worked with Oracle databases for five years.', pt: 'Eu trabalho com bancos Oracle há cinco anos.' },
        { en: 'Have you ever deployed to Oracle Cloud?', pt: 'Você já fez deploy na Oracle Cloud?' },
        { en: 'We have already fixed the performance issue.', pt: 'Nós já corrigimos o problema de performance.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Present Perfect Continuous',
      title: 'Enfatizando a duração: have been + -ing',
      subtitle: 'Muito usado em entrevistas para contar o que você vem fazendo:',
      examples: [
        { en: 'I have been working as a DBA since 2021.', pt: 'Venho trabalhando como DBA desde 2021.' },
        { en: 'We have been migrating our legacy databases to the cloud.', pt: 'Temos migrado nossos bancos legados para a nuvem.' },
      ],
      tip: 'Use FOR para duração (for 5 years) e SINCE para ponto de início (since 2021).',
    },
    {
      id: 3,
      tag: 'CEFR B1 • Reuniões',
      title: 'Explicando problemas técnicos em inglês',
      subtitle: 'Frases de nível B1 para reuniões de engenharia:',
      scenarios: [
        { place: 'Status', en: 'I have investigated the slow queries this morning.', pt: 'Eu investiguei as queries lentas hoje de manhã.' },
        { place: 'Opinião', en: 'In my opinion, we should add an index to that table.', pt: 'Na minha opinião, devemos adicionar um índice nessa tabela.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Roteiro',
      title: 'Pronto para aprofundar o B1!',
      subtitle: 'Em breve novas atividades práticas de B1 serão adicionadas à sua trilha.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Present Perfect', rule: 'have / has + past participle', example: 'I have worked...' },
        { type: 'Duração', rule: 'for (período) / since (início)', example: 'for 5 years / since 2021' },
      ],
    },
  ],
  'b1-cefr-2': [
    {
      id: 1,
      tag: 'CEFR B1 • First Conditional',
      title: 'First Conditional: possibilidades reais',
      subtitle: 'If + Present Simple, will + verbo base:',
      illustration: 'conditional-flow',
      examples: [
        { en: 'If we optimize this query, the dashboard will load faster.', pt: 'Se otimizarmos essa query, o painel carregará mais rápido.' },
        { en: 'If the server goes down, we will receive an alert.', pt: 'Se o servidor cair, receberemos um alerta.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Second Conditional',
      title: 'Second Conditional: cenários hipotéticos',
      subtitle: 'If + Past Simple, would + verbo base:',
      examples: [
        { en: 'If I had more time, I would automate every report.', pt: 'Se eu tivesse mais tempo, automatizaria todos os relatórios.' },
        { en: 'What would you do if the primary node failed?', pt: 'O que você faria se o nó primário falhasse?' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Passive Voice',
      title: 'Voz Passiva em relatórios técnicos',
      subtitle: 'Foco na ação/sistema, não em quem executou:',
      examples: [
        { en: 'Backups are executed automatically every night.', pt: 'Backups são executados automaticamente toda noite.' },
        { en: 'The migration was completed with zero downtime.', pt: 'A migração foi concluída sem indisponibilidade.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Resumo de Conditionals e Passive Voice',
      subtitle: 'Base sólida de B1 para reuniões e entrevistas técnicas.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: '1st Conditional', rule: 'If + present, will + verb', example: 'If it fails, we will restart.' },
        { type: '2nd Conditional', rule: 'If + past, would + verb', example: 'If I knew, I would tell you.' },
      ],
    },
  ],
  'b2-cefr-1': [
    {
      id: 1,
      tag: 'CEFR B2 • Third Conditional',
      title: 'Third Conditional: analisando o que poderia ter sido',
      subtitle: 'Essencial em post-mortems técnicos e discussões de arquitetura (If + had + particípio, would/could have + particípio):',
      illustration: 'conditional-flow',
      examples: [
        { en: 'If we had implemented proper monitoring, we could have detected the issue earlier.', pt: 'Se tivéssemos implementado monitoramento adequado, poderíamos ter detectado o problema antes.' },
        { en: 'If they had tested the backup, they wouldn\'t have lost data.', pt: 'Se eles tivessem testado o backup, não teriam perdido dados.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Entrevistas Globais',
      title: 'Estruturando respostas técnicas com autonomia',
      subtitle: 'Use Linking Words de nível B2 (However, Therefore, Consequently, In addition):',
      examples: [
        { en: 'CPU usage spiked; consequently, we scaled the read replicas.', pt: 'O uso de CPU disparou; consequentemente, escalamos as réplicas de leitura.' },
        { en: 'Although the migration was complex, we delivered it ahead of schedule.', pt: 'Embora a migração fosse complexa, entregamos antes do prazo.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Arquitetura',
      title: 'Explicando trade-offs em inglês',
      subtitle: 'Frases reais de nível B2 para debates técnicos:',
      scenarios: [
        { place: 'Trade-off', en: 'On the one hand, it reduces cost; on the other hand, it adds latency.', pt: 'Por um lado reduz custo; por outro adiciona latência.' },
        { place: 'Proposta', en: 'I strongly recommend adopting automated failover.', pt: 'Eu recomendo fortemente adotar failover automático.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Meta Global',
      title: 'B2 é o passaporte para vagas internacionais!',
      subtitle: 'Combine gramática sólida com prática constante de Listening, Speaking, Reading e Writing.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: '3rd Conditional', rule: 'If + had + V3, would/could have + V3', example: 'We could have prevented it.' },
        { type: 'Linking Words', rule: 'However, Therefore, Consequently', example: 'However, we fixed it.' },
      ],
    },
  ],
  'b2-cefr-2': [
    {
      id: 1,
      tag: 'CEFR B2 • Phrasal Verbs',
      title: 'Phrasal Verbs que toda equipe global usa',
      subtitle: 'Nativos usam phrasal verbs o tempo todo em reuniões e Slack:',
      pairs: [
        { full: 'Figure out', short: 'Descobrir / resolver', sample: "Let's figure out the root cause." },
        { full: 'Roll out', short: 'Lançar / implantar', sample: 'We will roll out the update tomorrow.' },
        { full: 'Follow up', short: 'Dar retorno / acompanhar', sample: "I'll follow up with the client." },
        { full: 'Scale up', short: 'Escalar recursos', sample: 'We need to scale up the cluster.' },
        { full: 'Look into', short: 'Investigar', sample: "I'm looking into that alert right now." },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • E-mails Profissionais',
      title: 'Abertura e fechamento profissionais',
      subtitle: 'Fórmulas diretas e elegantes para e-mails corporativos:',
      examples: [
        { en: 'I am writing to provide an update on the Oracle migration.', pt: 'Escrevo para fornecer uma atualização sobre a migração Oracle.' },
        { en: 'Please let me know if you need any further clarification.', pt: 'Por favor, me avise se precisar de mais algum esclarecimento.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Negociação',
      title: 'Discordando com elegância em reuniões',
      subtitle: 'Como propor alternativas sem soar ríspido:',
      examples: [
        { en: 'I see your point, however I believe a managed service is safer.', pt: 'Entendo seu ponto, porém acredito que um serviço gerenciado seja mais seguro.' },
        { en: 'That makes sense, but have we considered the downtime window?', pt: 'Faz sentido, mas consideramos a janela de indisponibilidade?' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'B2 — Autonomia Profissional',
      subtitle: 'Pratique essas expressões no seu dia a dia!',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Tech Phrasal Verbs', rule: 'figure out, look into, roll out, scale up', example: "I'll look into it." },
        { type: 'Reuniões', rule: 'I see your point, however...', example: 'Discordar com elegância' },
      ],
    },
  ],

  // ===================== CEFR C1 =====================
  'c1-cefr-1': [
    {
      id: 1,
      tag: 'CEFR C1 • Inversion',
      title: 'Inversion for Emphasis: impacto em apresentações',
      subtitle: 'Ao iniciar uma frase com advérbios negativos/restritivos (Not only, Rarely, Never, Little), invertemos o auxiliar antes do sujeito:',
      illustration: 'inversion-impact',
      examples: [
        { en: 'Not only did we cut latency by 40%, but we also reduced cloud costs.', pt: 'Não apenas reduzimos a latência em 40%, como também cortamos custos de nuvem.' },
        { en: 'Rarely have we seen such a smooth zero-downtime migration.', pt: 'Raramente vimos uma migração sem indisponibilidade tão tranquila.' },
        { en: 'Under no circumstances should production credentials be hardcoded.', pt: 'Sob nenhuma circunstância credenciais de produção devem ser fixadas no código.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Discourse Markers',
      title: 'Conectores avançados de argumentação',
      subtitle: 'Substitua "but" e "so" por conectores executivos de nível C1:',
      pairs: [
        { full: 'Albeit', short: 'Embora / ainda que', sample: 'The fix worked, albeit temporarily.' },
        { full: 'Nonetheless', short: 'Ainda assim / não obstante', sample: 'Risks exist; nonetheless, we proceed.' },
        { full: 'Furthermore', short: 'Além disso', sample: 'Furthermore, it improves resilience.' },
        { full: 'Stem from', short: 'Decorrer de / originar-se de', sample: 'The issue stems from poor indexing.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Relatório Técnico',
      title: 'Precisão em relatórios de engenharia',
      subtitle: 'Compare uma frase B1 com a mesma ideia em nível C1:',
      highlights: [
        { label: 'B1 (Direto)', example: 'The database is slow because the index is bad.', translation: 'Funciona, mas é simples.' },
        { label: 'C1 (Executivo)', example: 'The underlying issue appears to stem from an inefficient indexing strategy.', translation: 'Preciso, diplomático e profissional.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Pratique Inversion & Discourse Markers!',
      subtitle: 'Complete as atividades da Lição 1 do Nível C1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Inversion', rule: 'Not only + aux + subject + verb', example: 'Not only did we...' },
        { type: 'Conectores', rule: 'albeit, nonetheless, furthermore', example: 'Nonetheless, we delivered.' },
      ],
    },
  ],

  'c1-cefr-2': [
    {
      id: 1,
      tag: 'CEFR C1 • Nuances of Modals',
      title: 'Nuances sutis dos verbos modais',
      subtitle: 'Use modais perfeitos para expressar dedução, crítica diplomática e probabilidade:',
      examples: [
        { en: 'The outage must have been triggered by the schema lock.', pt: 'A queda certamente foi disparada pelo lock de schema.' },
        { en: 'We might have overlooked an edge case during load testing.', pt: 'Podemos ter deixado passar um caso extremo no teste de carga.' },
        { en: 'You needn\'t have manually restarted the nodes; auto-healing handles it.', pt: 'Você não precisava ter reiniciado manualmente; o auto-healing cuida disso.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Collocations',
      title: 'Collocations executivas e técnicas',
      subtitle: 'Combinações naturais que diferenciam falantes avançados:',
      pairs: [
        { full: 'Mitigate risk', short: 'Mitigar riscos', sample: 'How do we mitigate this risk?' },
        { full: 'Reach a consensus', short: 'Chegar a um consenso', sample: 'Let us reach a consensus today.' },
        { full: 'Degrade performance', short: 'Degradar performance', sample: 'Unindexed joins degrade performance.' },
        { full: 'Strike a balance', short: 'Encontrar um equilíbrio', sample: 'We must strike a balance between cost and speed.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Liderança',
      title: 'Conduzindo reuniões e negociações',
      subtitle: 'Frases prontas para liderar stakeholders internacionais:',
      scenarios: [
        { place: 'Abertura', en: 'Let\'s align on the key deliverables before diving into details.', pt: 'Vamos alinhar os entregáveis principais antes de entrar nos detalhes.' },
        { place: 'Negociação', en: 'Provided that we get sign-off by Friday, we can meet the Q3 target.', pt: 'Desde que tenhamos aprovação até sexta, batemos a meta do Q3.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Pronto para o desafio C1!',
      subtitle: 'Conclua as atividades de liderança e relatórios do Nível C1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Modais C1', rule: 'must have / might have / needn\'t have', example: 'It must have been...' },
        { type: 'Collocations', rule: 'mitigate risk, strike a balance', example: 'Strike a balance' },
      ],
    },
  ],

  // ===================== CEFR C2 =====================
  'c2-cefr-1': [
    {
      id: 1,
      tag: 'CEFR C2 • Retórica',
      title: 'Precisão semântica e hedging diplomático',
      subtitle: 'No nível C2, a escolha exata da palavra muda completamente o tom de um debate executivo:',
      highlights: [
        { label: 'Contundente (direto demais)', example: 'Your proposal is wrong and too expensive.', translation: 'Pode gerar resistência.' },
        { label: 'C2 (Diplomático e cirúrgico)', example: 'While the proposal has merit, its cost structure appears somewhat prohibitive at scale.', translation: 'Firme, elegante e persuasivo.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Argumentação',
      title: 'Estruturas retóricas de alto impacto',
      subtitle: 'Domine antíteses, paralelismo e concessões sofisticadas:',
      examples: [
        { en: 'Be that as it may, the long-term architectural debt cannot be brushed aside.', pt: 'Seja como for, a dívida arquitetural de longo prazo não pode ser ignorada.' },
        { en: 'Far from being a mere inconvenience, latency directly erodes user trust.', pt: 'Longe de ser um mero inconveniente, a latência corrói diretamente a confiança do usuário.' },
        { en: 'Suffice it to say, resilience is non-negotiable in mission-critical systems.', pt: 'Basta dizer que resiliência é inegociável em sistemas de missão crítica.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Registro',
      title: 'Alternando registros com naturalidade',
      subtitle: 'Saber ajustar do casual (Slack) ao formal (Board / Contrato) sem perder fluidez:',
      pairs: [
        { full: 'Casual: "Fix it fast"', short: 'Formal: "Expedite remediation"', sample: 'We must expedite remediation.' },
        { full: 'Casual: "Big problem"', short: 'Formal: "Systemic bottleneck"', sample: 'It represents a systemic bottleneck.' },
        { full: 'Casual: "Makes sense"', short: 'Formal: "A compelling rationale"', sample: 'That provides a compelling rationale.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Pratique Retórica e Nuances C2!',
      subtitle: 'Faça as atividades da Lição 1 do Nível C2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Retórica', rule: 'Be that as it may / Far from being...', example: 'Suffice it to say...' },
        { type: 'Registro', rule: 'Adaptação instantânea de tom', example: 'Expedite remediation' },
      ],
    },
  ],

  'c2-cefr-2': [
    {
      id: 1,
      tag: 'CEFR C2 • Idioms Complexos',
      title: 'Expressões idiomáticas que nativos usam sem pensar',
      subtitle: 'Compreenda e empregue idioms sofisticados com precisão:',
      pairs: [
        { full: 'Bite the bullet', short: 'Encarar algo difícil inevitável', sample: 'We had to bite the bullet and refactor.' },
        { full: 'Move the needle', short: 'Gerar impacto real mensurável', sample: 'This optimization really moved the needle.' },
        { full: 'Devil\'s advocate', short: 'Questionar para testar uma ideia', sample: 'Let me play devil\'s advocate here.' },
        { full: 'Elephant in the room', short: 'Problema óbvio que ninguém cita', sample: 'Let\'s address the elephant in the room.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Ironia & Subtexto',
      title: 'Lendo nas entrelinhas (Understatement Britânico)',
      subtitle: 'Em ambientes globais (especialmente UK), o que é dito suavemente pode significar algo bem forte:',
      highlights: [
        { label: 'O que o britânico diz', example: '"That is an interesting approach."', translation: 'Subtexto provável: "Discordo bastante disso."' },
        { label: 'O que o britânico diz', example: '"We have a slight hiccup in production."', translation: 'Subtexto provável: "Temos um incidente sério para resolver!"' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Variações Linguísticas',
      title: 'US vs UK no vocabulário corporativo',
      subtitle: 'Reconheça diferenças sutis entre inglês americano e britânico:',
      pairs: [
        { full: 'US: Schedule (sked-jool)', short: 'UK: Schedule (shed-yool)', sample: 'Both are standard!' },
        { full: 'US: Table an issue (adiar)', short: 'UK: Table an issue (colocar em pauta)', sample: 'Sentidos opostos — atenção!' },
        { full: 'US: Fortnight? (raro)', short: 'UK: Fortnight (duas semanas)', sample: 'Let\'s review in a fortnight.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Domínio Proficiente',
      title: 'Você chegou ao topo da trilha CEFR (A1 → C2)!',
      subtitle: 'Conclua as atividades finais de C2 para completar todos os 6 níveis internacionais.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Idioms C2', rule: 'bite the bullet, move the needle', example: 'Play devil\'s advocate' },
        { type: 'Subtexto', rule: 'Ironia, understatement e variações US/UK', example: 'Table an issue (US vs UK)' },
      ],
    },
  ],
};

// Resolve os slides corretos para qualquer lição CEFR
export function getSlidesForCefrLesson(lessonId) {
  const mapToSource = {
    'a1-l1': MODULE_1_SLIDES,
    'a1-l2': B1_EXTRA_SLIDES['b1-l2'],
    'a1-l3': B1_EXTRA_SLIDES['b1-l3'],
    'a1-l4': B1_EXTRA_SLIDES['b1-l4'],
    'a1-l5': B1_EXTRA_SLIDES['b1-l5'],
    'a1-l6': B1_EXTRA_SLIDES['b1-l6'],
    'a1-l7': B2_B3_SLIDES['b2-l1'],
    'a1-l8': B2_B3_SLIDES['b2-l2'],
    'a2-l1': B2_B3_SLIDES['b2-l3'],
    'a2-l2': B2_B3_SLIDES['b2-l4'],
    'a2-l3': B2_B3_SLIDES['b3-l1'],
    'a2-l4': B2_B3_SLIDES['b3-l2'],
    'a2-l5': B2_B3_SLIDES['b3-l3'],
    'a2-l6': B2_B3_SLIDES['b3-l4'],
    ...CEFR_B1_B2_SLIDES,
    ...CEFR_EXPANDED_SLIDES,
  };
  return mapToSource[lessonId] || MODULE_1_SLIDES;
}

// Mapeia cada exercício do Oracle ATP para seu nível CEFR (A1, A2, B1, B2, C1, C2)
export function getCefrModuleForExercise(entry) {
  const t = entry?.exercise?.title || '';
  if (t.startsWith('CEFR-A2.')) return 'a2';
  if (t.startsWith('CEFR-B1.')) return 'b1';
  if (t.startsWith('CEFR-B2.')) return 'b2';
  if (t.startsWith('CEFR-C1.')) return 'c1';
  if (t.startsWith('CEFR-C2.')) return 'c2';
  if (t.startsWith('B2.3') || t.startsWith('B2.4') || t.startsWith('B3.')) return 'a2';
  return 'a1';
}

// Mapeia cada exercício para sua lição exata dentro do nível CEFR
export function getCefrLessonForExercise(entry) {
  const t = entry?.exercise?.title || '';
  const allLessons = [
    ...CEFR_LESSONS_MAP.a1,
    ...CEFR_LESSONS_MAP.a2,
    ...CEFR_LESSONS_MAP.b1,
    ...CEFR_LESSONS_MAP.b2,
    ...CEFR_LESSONS_MAP.c1,
    ...CEFR_LESSONS_MAP.c2,
  ];
  const match = allLessons.find((l) => t.startsWith(l.prefix));
  if (match) return match.id;
  const modId = getCefrModuleForExercise(entry);
  return (CEFR_LESSONS_MAP[modId] || CEFR_LESSONS_MAP.a1)[0].id;
}
