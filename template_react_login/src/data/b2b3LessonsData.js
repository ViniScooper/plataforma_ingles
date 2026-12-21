// Lições e slides ilustrados dos Módulos B2 (Present Simple) e B3 (Past Simple)

export const B2_LESSONS = [
  {
    id: 'b2-l1',
    number: 1,
    prefix: 'B2.1 —',
    title: 'Present Simple: Afirmativa e Regra do -S',
    subtitle: 'Verbos do dia a dia (I work vs She works) e hábitos pessoais',
    slidesCount: 5,
    accent: '#0ea5e9',
  },
  {
    id: 'b2-l2',
    number: 2,
    prefix: 'B2.2 —',
    title: 'Negativa e Perguntas com Do / Does',
    subtitle: "Como negar (don't / doesn't) e fazer perguntas no presente",
    slidesCount: 5,
    accent: '#38bdf8',
  },
  {
    id: 'b2-l3',
    number: 3,
    prefix: 'B2.3 —',
    title: 'Frequência e Rotina Diária',
    subtitle: 'always, usually, often, sometimes, rarely, never',
    slidesCount: 5,
    accent: '#818cf8',
  },
  {
    id: 'b2-l4',
    number: 4,
    prefix: 'B2.4 —',
    title: 'Present Continuous vs Simple (Desafio B2)',
    subtitle: 'O que acontece AGORA (-ing) vs o que acontece SEMPRE',
    slidesCount: 5,
    accent: '#2dd4bf',
  },
];

export const B3_LESSONS = [
  {
    id: 'b3-l1',
    number: 1,
    prefix: 'B3.1 —',
    title: 'Verbo To Be no Passado (Was / Were)',
    subtitle: 'Como dizer "era / estava" e fazer perguntas sobre o passado',
    slidesCount: 5,
    accent: '#a78bfa',
  },
  {
    id: 'b3-l2',
    number: 2,
    prefix: 'B3.2 —',
    title: 'Verbos Regulares no Passado (-ED)',
    subtitle: 'worked, traveled, studied, played — a regra mais prática do passado',
    slidesCount: 5,
    accent: '#c084fc',
  },
  {
    id: 'b3-l3',
    number: 3,
    prefix: 'B3.3 —',
    title: 'Verbos Irregulares Essenciais',
    subtitle: 'go→went, see→saw, have→had, make→made, buy→bought',
    slidesCount: 5,
    accent: '#f472b6',
  },
  {
    id: 'b3-l4',
    number: 4,
    prefix: 'B3.4 —',
    title: "Did / Didn't e Contando Histórias (Desafio B3)",
    subtitle: 'Negar, perguntar no passado e narrar viagens e experiências',
    slidesCount: 5,
    accent: '#fbbf24',
  },
];

export const B2_B3_SLIDES = {
  // ===================== A1 • LIÇÕES 7 e 8 (Simple Present & Do/Does) =====================
  'b2-l1': [
    {
      id: 1,
      tag: 'A1 • Lição 7',
      title: 'Present Simple: falando da sua rotina',
      subtitle: 'Usamos o Present Simple para hábitos, fatos e coisas que acontecem regularmente.',
      illustration: 'present-simple-formula',
      examples: [
        { en: 'I wake up at 7 AM every day.', pt: 'Eu acordo às 7h todos os dias.' },
        { en: 'We work remotely from Brazil.', pt: 'Nós trabalhamos remotamente do Brasil.' },
        { en: 'They study English on Tuesdays.', pt: 'Eles estudam inglês às terças.' },
      ],
    },
    {
      id: 2,
      tag: 'A1 • Regra de Ouro',
      title: 'A regra do -S para He, She, It',
      subtitle: 'Com I/You/We/They o verbo fica normal. Com He/She/It, adicionamos -S (ou -ES / -IES)!',
      pairs: [
        { full: 'I work', short: 'She works', sample: 'She works at a bank.' },
        { full: 'You live', short: 'He lives', sample: 'He lives in Recife.' },
        { full: 'We watch', short: 'He watches', sample: 'He watches tech videos.' },
        { full: 'They study', short: 'She studies', sample: 'She studies every night.' },
        { full: 'I have', short: 'It has', sample: 'This app has great features.' },
      ],
      tip: 'Lembre-se: "have" vira "has" para He/She/It!',
    },
    {
      id: 3,
      tag: 'A1 • Vida Real',
      title: 'Rotina de trabalho em inglês',
      subtitle: 'Frases super comuns em reuniões e conversas de escritório:',
      scenarios: [
        { place: 'Manhã', en: 'I drink coffee and check my emails.', pt: 'Eu tomo café e checo meus e-mails.' },
        { place: 'Time', en: 'Our manager leads the daily standup.', pt: 'Nossa gerente conduz a daily.' },
        { place: 'Almoço', en: 'He eats lunch at noon.', pt: 'Ele almoça ao meio-dia.' },
        { place: 'Noite', en: 'She goes to the gym after work.', pt: 'Ela vai à academia depois do trabalho.' },
      ],
    },
    {
      id: 4,
      tag: 'A1 • Armadilha',
      title: 'Não misture To Be com verbos de ação!',
      subtitle: 'Evite colocar "am/is/are" antes de um verbo comum na rotina:',
      traps: [
        { wrong: 'I am work every day.', right: 'I work every day.', why: 'Present Simple não usa am/is/are' },
        { wrong: 'She work in IT.', right: 'She works in IT.', why: 'He/She/It precisa do -S no verbo' },
        { wrong: 'He have two meetings.', right: 'He has two meetings.', why: 'Have vira Has para He/She/It' },
      ],
    },
    {
      id: 5,
      tag: 'A1 • Resumo',
      title: 'Pronto para praticar a Lição 7 do A1!',
      subtitle: 'Faça os 5 exercícios para fixar o Present Simple afirmativo.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'I / You / We / They', rule: 'Verbo normal', example: 'I work / We study' },
        { type: 'He / She / It', rule: 'Verbo + s / es / ies', example: 'She works / He studies' },
      ],
    },
  ],

  'b2-l2': [
    {
      id: 1,
      tag: 'A1 • Lição 8',
      title: 'Os auxiliares DO e DOES',
      subtitle: 'Para negar ou perguntar com verbos de ação no presente, usamos DO (I/you/we/they) ou DOES (he/she/it).',
      illustration: 'do-does-aux',
      highlights: [
        { label: 'DO / DON\'T (I, You, We, They)', example: "I don't drink soda. / Do you like coffee?", translation: 'Eu não tomo refrigerante. / Você gosta de café?' },
        { label: 'DOES / DOESN\'T (He, She, It)', example: "She doesn't drive. / Does he live here?", translation: 'Ela não dirige. / Ele mora aqui?' },
      ],
      tip: 'Regra de ouro: quando DOES ou DOESN\'T aparece, o -S sai do verbo principal! ("Does she work?" e nunca "Does she works?")',
    },
    {
      id: 2,
      tag: 'A1 • Negativa',
      title: "Negando no Present Simple (don't / doesn't)",
      subtitle: 'Basta colocar don\'t ou doesn\'t antes do verbo:',
      illustration: 'do-does-negative',
      examples: [
        { en: "I don't work on Sundays.", pt: 'Eu não trabalho aos domingos.' },
        { en: "He doesn't like cold weather.", pt: 'Ele não gosta de clima frio.' },
        { en: "We don't have a meeting today.", pt: 'Nós não temos reunião hoje.' },
        { en: "It doesn't take long.", pt: 'Não demora muito.' },
      ],
    },
    {
      id: 3,
      tag: 'A1 • Perguntas',
      title: 'Fazendo perguntas com DO / DOES',
      subtitle: 'Coloque Do ou Does no início da frase (antes do sujeito):',
      illustration: 'do-does-question',
      swaps: [
        { statement: 'You work here.', question: 'Do you work here?', shortYes: 'Yes, I do.', shortNo: "No, I don't." },
        { statement: 'She speaks English.', question: 'Does she speak English?', shortYes: 'Yes, she does.', shortNo: "No, she doesn't." },
        { statement: 'They live in Brazil.', question: 'Do they live in Brazil?', shortYes: 'Yes, they do.', shortNo: "No, they don't." },
      ],
    },
    {
      id: 4,
      tag: 'A1 • Diálogo Real',
      title: 'Conversa de rotina usando Do / Does',
      subtitle: 'Ouça o diálogo:',
      dialogue: [
        { speaker: 'Emma', side: 'left', en: 'Do you work from home?', pt: 'Você trabalha de casa?' },
        { speaker: 'Vini', side: 'right', en: "Yes, I do! I don't commute anymore.", pt: 'Sim! Eu não pego mais trânsito.' },
        { speaker: 'Emma', side: 'left', en: 'Does your team use Slack?', pt: 'Seu time usa Slack?' },
        { speaker: 'Vini', side: 'right', en: 'Yes, it does. Every single day!', pt: 'Sim, usa. Todos os dias!' },
      ],
    },
    {
      id: 5,
      tag: 'A1 • Resumo',
      title: 'Hora de praticar Do e Does!',
      subtitle: 'Complete os 5 exercícios da Lição 8 do A1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Negativa', rule: "don't / doesn't + verbo base", example: "He doesn't know." },
        { type: 'Pergunta', rule: 'Do / Does + sujeito + verbo base?', example: 'Do you agree?' },
      ],
    },
  ],

  'b2-l3': [
    {
      id: 1,
      tag: 'A2 • Lição 1',
      title: 'Advérbios de Frequência (0% a 100%)',
      subtitle: 'Use essas palavras para dizer com que frequência você faz algo:',
      pairs: [
        { full: '100% — ALWAYS', short: 'Sempre', sample: 'I always drink coffee in the morning.' },
        { full: '80% — USUALLY', short: 'Geralmente', sample: 'She usually wakes up at 6:30.' },
        { full: '60% — OFTEN', short: 'Frequentemente', sample: 'We often have online calls.' },
        { full: '40% — SOMETIMES', short: 'Às vezes', sample: 'I sometimes work on Saturday.' },
        { full: '15% — RARELY', short: 'Raramente', sample: 'He rarely watches TV.' },
        { full: '0% — NEVER', short: 'Nunca', sample: 'They never arrive late.' },
      ],
    },
    {
      id: 2,
      tag: 'A2 • Posição na Frase',
      title: 'Onde colocar o advérbio de frequência?',
      subtitle: 'Regra simples: ANTES de verbos comuns, mas DEPOIS do Verbo To Be!',
      highlights: [
        { label: 'ANTES DE VERBO COMUM', example: 'I always study at night.', translation: 'Eu sempre estudo à noite.' },
        { label: 'DEPOIS DO VERBO TO BE', example: 'She is always on time.', translation: 'Ela está sempre no horário.' },
      ],
      tip: 'Cuidado: com "never", não use "don\'t"! Diga "I never smoke" (nunca "I don\'t never smoke").',
    },
    {
      id: 3,
      tag: 'A2 • Perguntando Frequência',
      title: 'How often...? (Com que frequência?)',
      subtitle: 'Expressões para responder "How often":',
      examples: [
        { en: 'How often do you study English? — Every day!', pt: 'Com que frequência você estuda inglês? — Todo dia!' },
        { en: 'I go to the gym three times a week.', pt: 'Eu vou à academia três vezes por semana.' },
        { en: 'We deploy updates once a week.', pt: 'Nós publicamos atualizações uma vez por semana.' },
        { en: 'She travels twice a month.', pt: 'Ela viaja duas vezes por mês.' },
      ],
    },
    {
      id: 4,
      tag: 'A1 • Vida Real',
      title: 'Descrevendo um dia típico',
      subtitle: 'Veja como a rotina fica natural quando usamos conectores de tempo:',
      scenarios: [
        { place: '07:00', en: 'First, I always make coffee.', pt: 'Primeiro, eu sempre faço café.' },
        { place: '09:00', en: 'Then, I usually check my tasks.', pt: 'Depois, geralmente checo minhas tarefas.' },
        { place: '18:00', en: 'After work, I often go for a walk.', pt: 'Depois do trabalho, frequentemente caminho.' },
        { place: '22:00', en: 'Finally, I rarely sleep after midnight.', pt: 'Por fim, raramente durmo após meia-noite.' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Resumo',
      title: 'Pronto para praticar Frequência!',
      subtitle: 'Faça os 5 exercícios da Lição 1 do A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Verbo comum', rule: 'Sujeito + advérbio + verbo', example: 'I usually cook.' },
        { type: 'Verbo To Be', rule: 'Sujeito + to be + advérbio', example: 'He is never late.' },
      ],
    },
  ],

  'b2-l4': [
    {
      id: 1,
      tag: 'A2 • Lição 2',
      title: 'Present Continuous: o que está acontecendo AGORA',
      subtitle: 'Fórmula: Sujeito + am/is/are + verbo com -ING.',
      highlights: [
        { label: 'AGORA (Present Continuous)', example: 'I am studying English right now.', translation: 'Estou estudando inglês agora mesmo.' },
        { label: 'ROTINA (Present Simple)', example: 'I study English every Tuesday.', translation: 'Eu estudo inglês toda terça.' },
      ],
    },
    {
      id: 2,
      tag: 'A2 • Exemplos Práticos',
      title: 'Frases reais no momento atual',
      subtitle: 'Perfeito para responder "What are you doing?" no trabalho ou WhatsApp:',
      examples: [
        { en: "I'm working on a new project this week.", pt: 'Estou trabalhando em um projeto novo esta semana.' },
        { en: "She's talking to a client right now.", pt: 'Ela está falando com um cliente agora.' },
        { en: "We aren't deploying today.", pt: 'Nós não estamos fazendo deploy hoje.' },
        { en: 'Are you listening to me?', pt: 'Você está me ouvindo?' },
      ],
    },
    {
      id: 3,
      tag: 'A2 • Comparação Direta',
      title: 'Simple vs Continuous lado a lado',
      subtitle: 'Observe as palavras-chave (every day vs right now):',
      pairs: [
        { full: 'Every day (hábito)', short: 'I drink coffee.', sample: 'Present Simple' },
        { full: 'Right now (agora)', short: "I'm drinking coffee.", sample: 'Present Continuous' },
        { full: 'Usually (rotina)', short: 'She works from home.', sample: 'Present Simple' },
        { full: 'Today (temporário)', short: "She's working at a cafe.", sample: 'Present Continuous' },
      ],
    },
    {
      id: 4,
      tag: 'A2 • Desafio',
      title: 'Você dominou o Presente em inglês!',
      subtitle: 'Com Present Simple + Do/Does + Frequência + Continuous você já fala sobre rotina e trabalho com clareza.',
      examples: [
        { en: "Usually I work from home, but today I'm working from a coffee shop.", pt: 'Geralmente trabalho de casa, mas hoje estou trabalhando de uma cafeteria.' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Resumo',
      title: 'Pratique Present Continuous vs Simple!',
      subtitle: 'Faça os 5 exercícios da Lição 2 do A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Rotina', rule: 'Present Simple (work / works)', example: 'I work at 9 AM.' },
        { type: 'Agora', rule: 'To Be + verbo-ing', example: "I'm working now." },
      ],
    },
  ],

  // ===================== A2 • LIÇÕES 3 a 6 (Simple Past) =====================
  'b3-l1': [
    {
      id: 1,
      tag: 'A2 • Lição 3',
      title: 'Verbo To Be no Passado: WAS e WERE',
      subtitle: 'No passado, o Verbo To Be fica ainda mais fácil — só existem 2 formas!',
      illustration: 'past-simple-timeline',
      highlights: [
        { label: 'WAS (I, He, She, It)', example: 'I was at home yesterday.', translation: 'Eu estava em casa ontem.' },
        { label: 'WERE (You, We, They)', example: 'We were in São Paulo last week.', translation: 'Nós estávamos em São Paulo semana passada.' },
      ],
    },
    {
      id: 2,
      tag: 'A2 • Negativa e Pergunta',
      title: "Wasn't / Weren't e inversão nas perguntas",
      subtitle: 'Mesma lógica do presente: coloca NOT para negar e inverte para perguntar!',
      examples: [
        { en: "I wasn't tired yesterday.", pt: 'Eu não estava cansado ontem.' },
        { en: "They weren't at the meeting.", pt: 'Eles não estavam na reunião.' },
        { en: 'Were you busy last night?', pt: 'Você estava ocupado ontem à noite?' },
        { en: 'Was the flight on time?', pt: 'O voo estava no horário?' },
      ],
    },
    {
      id: 3,
      tag: 'A2 • Expressões de Passado',
      title: 'Palavras que indicam passado',
      subtitle: 'Use estes marcadores para situar suas histórias no tempo:',
      pairs: [
        { full: 'Yesterday', short: 'Ontem', sample: 'Yesterday was amazing!' },
        { full: 'Last night', short: 'Ontem à noite', sample: 'I was tired last night.' },
        { full: 'Last week / month', short: 'Semana / mês passado', sample: 'We were on vacation last week.' },
        { full: 'Two days ago', short: 'Dois dias atrás', sample: 'He was here two days ago.' },
      ],
    },
    {
      id: 4,
      tag: 'A2 • Vida Real',
      title: 'Falando de uma viagem recente',
      subtitle: 'Veja como Was e Were contam como foi uma experiência:',
      scenarios: [
        { place: 'Hotel', en: 'The hotel was clean and modern.', pt: 'O hotel era limpo e moderno.' },
        { place: 'Clima', en: 'The weather was sunny all week.', pt: 'O clima estava ensolarado a semana toda.' },
        { place: 'Pessoas', en: 'Everyone was super friendly.', pt: 'Todo mundo foi super simpático.' },
        { place: 'Preços', en: "The restaurants weren't expensive.", pt: 'Os restaurantes não eram caros.' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Resumo',
      title: 'Pronto para praticar Was e Were!',
      subtitle: 'Complete os 5 exercícios da Lição 3 do Nível A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Singular (I/He/She/It)', rule: "was / wasn't / Was...?", example: 'It was great!' },
        { type: 'Plural + You', rule: "were / weren't / Were...?", example: 'Were you there?' },
      ],
    },
  ],

  'b3-l2': [
    {
      id: 1,
      tag: 'A2 • Lição 4',
      title: 'Verbos Regulares no Passado: adicione -ED',
      subtitle: 'A maioria dos verbos em inglês vira passado apenas colocando -ED no final — igual para TODOS os sujeitos!',
      illustration: 'past-simple-timeline',
      pairs: [
        { full: 'work', short: 'worked', sample: 'I worked 8 hours yesterday.' },
        { full: 'travel', short: 'traveled', sample: 'She traveled to Lisbon.' },
        { full: 'study', short: 'studied', sample: 'We studied for the test.' },
        { full: 'watch', short: 'watched', sample: 'They watched a movie.' },
        { full: 'play', short: 'played', sample: 'He played soccer on Sunday.' },
        { full: 'decide', short: 'decided', sample: 'I decided to learn English.' },
      ],
      tip: 'Notice: no passado não existe diferença para He/She/It! É "I worked", "she worked", "they worked".',
    },
    {
      id: 2,
      tag: 'A2 • Ortografia',
      title: '3 regrinhas rápidas do -ED',
      subtitle: 'Super fáceis de lembrar:',
      examples: [
        { en: 'Termina em E → só coloca D: live → lived, arrive → arrived.', pt: 'Ex: We arrived at 9 PM.' },
        { en: 'Consoante + Y → troca Y por IED: study → studied, try → tried.', pt: 'Ex: She studied hard.' },
        { en: 'Curto (CVC) → dobra a última: stop → stopped, plan → planned.', pt: 'Ex: We planned the trip.' },
      ],
    },
    {
      id: 3,
      tag: 'A2 • Vida Real',
      title: 'Contando o que você fez no trabalho ontem',
      subtitle: 'Perfeito para falar na Daily Standup em inglês!',
      examples: [
        { en: 'Yesterday, I finished the database backup.', pt: 'Ontem, eu terminei o backup do banco de dados.' },
        { en: 'We deployed the new version in the afternoon.', pt: 'Nós publicamos a nova versão à tarde.' },
        { en: 'I fixed two bugs and tested the API.', pt: 'Eu corrigi dois bugs e testei a API.' },
        { en: 'She called the client and explained the solution.', pt: 'Ela ligou para o cliente e explicou a solução.' },
      ],
    },
    {
      id: 4,
      tag: 'A2 • Pronúncia do -ED',
      title: 'Dica de ouro: não pronuncie o "E"!',
      subtitle: 'Na maioria das vezes, o "-ed" tem som seco de /t/ ou /d/ (nunca "work-éd"):',
      highlights: [
        { label: 'worked → "uôrkt"', example: 'I worked yesterday.', translation: 'Som de T no final' },
        { label: 'played → "pleid"', example: 'We played together.', translation: 'Som de D no final' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Resumo',
      title: 'Hora de praticar os Verbos Regulares!',
      subtitle: 'Complete os 5 exercícios da Lição 4 do A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Regra geral', rule: 'verbo + ed', example: 'worked / finished' },
        { type: 'Consoante + y', rule: 'troca por -ied', example: 'studied / tried' },
      ],
    },
  ],

  'b3-l3': [
    {
      id: 1,
      tag: 'A2 • Lição 5',
      title: 'Verbos Irregulares mais usados da vida real',
      subtitle: 'Alguns verbos muito comuns não usam -ED — eles mudam de forma no passado. Memorize os top 8:',
      pairs: [
        { full: 'go (ir)', short: 'WENT', sample: 'I went to the beach.' },
        { full: 'see (ver)', short: 'SAW', sample: 'We saw a great show.' },
        { full: 'have (ter)', short: 'HAD', sample: 'She had a busy day.' },
        { full: 'make (fazer)', short: 'MADE', sample: 'He made dinner.' },
        { full: 'buy (comprar)', short: 'BOUGHT', sample: 'I bought a new phone.' },
        { full: 'eat (comer)', short: 'ATE', sample: 'They ate pizza last night.' },
      ],
    },
    {
      id: 2,
      tag: 'A2 • Mais Irregulares',
      title: 'Outros 6 irregulares que aparecem toda hora',
      subtitle: 'Ouça cada exemplo para fixar o som:',
      pairs: [
        { full: 'do (fazer)', short: 'DID', sample: 'I did my homework.' },
        { full: 'get (conseguir/chegar)', short: 'GOT', sample: 'We got there early.' },
        { full: 'take (pegar/levar)', short: 'TOOK', sample: 'She took a taxi.' },
        { full: 'come (vir)', short: 'CAME', sample: 'He came to Brazil.' },
        { full: 'know (saber)', short: 'KNEW', sample: 'I knew the answer!' },
        { full: 'speak (falar)', short: 'SPOKE', sample: 'We spoke in English.' },
      ],
    },
    {
      id: 3,
      tag: 'A2 • Vida Real • Viagem',
      title: 'Narrando uma viagem usando irregulares',
      subtitle: 'Veja como a história ganha vida:',
      illustration: 'real-travel',
      examples: [
        { en: 'Last month, I went to São Paulo for a conference.', pt: 'Mês passado, fui a São Paulo para uma conferência.' },
        { en: 'I took a morning flight and got to the hotel at noon.', pt: 'Peguei um voo matinal e cheguei ao hotel ao meio-dia.' },
        { en: 'I met amazing people and spoke English all day!', pt: 'Conheci pessoas incríveis e falei inglês o dia todo!' },
      ],
    },
    {
      id: 4,
      tag: 'A2 • Armadilha',
      title: 'Nunca coloque -ED em verbos irregulares!',
      subtitle: 'Cuidado com estes deslizes clássicos:',
      traps: [
        { wrong: 'I goed to the office.', right: 'I went to the office.', why: 'Passado de GO é WENT' },
        { wrong: 'She buyed a ticket.', right: 'She bought a ticket.', why: 'Passado de BUY é BOUGHT' },
        { wrong: 'We seed a movie.', right: 'We saw a movie.', why: 'Passado de SEE é SAW' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Resumo',
      title: 'Pratique os Irregulares agora!',
      subtitle: 'Complete os 5 exercícios da Lição 5 do A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Top 4', rule: 'go→went | see→saw | have→had | buy→bought', example: 'I went and bought it.' },
        { type: 'Top 4', rule: 'eat→ate | take→took | make→made | speak→spoke', example: 'We spoke and ate.' },
      ],
    },
  ],

  'b3-l4': [
    {
      id: 1,
      tag: 'A2 • Lição 6',
      title: "Negativa e Perguntas no Passado: DID / DIDN'T",
      subtitle: 'Notícia maravilhosa: no passado, existe APENAS UM auxiliar para todos os sujeitos — DID!',
      highlights: [
        { label: 'NEGATIVA (didn\'t + verbo NORMAL)', example: "I didn't go yesterday.", translation: 'Eu não fui ontem. (não diga "didn\'t went"!)' },
        { label: 'PERGUNTA (Did + sujeito + verbo NORMAL?)', example: 'Did you see the email?', translation: 'Você viu o e-mail? (não diga "Did you saw"!)' },
      ],
      tip: 'Regra de ouro do passado: quando DID ou DIDN\'T entra na frase, o verbo volta para a forma normal!',
    },
    {
      id: 2,
      tag: 'A2 • Exemplos Práticos',
      title: 'Perguntando sobre o fim de semana ou viagem',
      subtitle: 'Frases reais para puxar conversa na segunda-feira:',
      swaps: [
        { statement: 'You went to the beach.', question: 'Did you go to the beach?', shortYes: 'Yes, I did.', shortNo: "No, I didn't." },
        { statement: 'She finished the task.', question: 'Did she finish the task?', shortYes: 'Yes, she did.', shortNo: "No, she didn't." },
        { statement: 'They liked the movie.', question: 'Did they like the movie?', shortYes: 'Yes, they did.', shortNo: "No, they didn't." },
      ],
    },
    {
      id: 3,
      tag: 'A2 • Diálogo Real',
      title: 'Conversa de segunda-feira no trabalho',
      subtitle: 'Ouça como o passado aparece naturalmente:',
      dialogue: [
        { speaker: 'Alex', side: 'left', en: 'Hey! How was your weekend? Did you travel?', pt: 'Ei! Como foi seu fim de semana? Você viajou?' },
        { speaker: 'Vini', side: 'right', en: "No, I didn't. I stayed in Recife and went to the beach.", pt: 'Não viajei. Fiquei em Recife e fui à praia.' },
        { speaker: 'Alex', side: 'left', en: 'Nice! Did you eat seafood?', pt: 'Legal! Você comeu frutos do mar?' },
        { speaker: 'Vini', side: 'right', en: 'Yes, I did! It was delicious!', pt: 'Sim! Estava delicioso!' },
      ],
    },
    {
      id: 4,
      tag: 'A2 • Contando Histórias',
      title: 'Conectores para contar qualquer história',
      subtitle: 'Use First, Then, After that e Finally para dar ritmo à sua narrativa:',
      examples: [
        { en: 'First, we booked the flights online.', pt: 'Primeiro, reservamos os voos online.' },
        { en: 'Then, we arrived at the airport early.', pt: 'Depois, chegamos cedo ao aeroporto.' },
        { en: 'After that, we visited the historic center.', pt: 'Em seguida, visitamos o centro histórico.' },
        { en: 'Finally, we came back home super happy!', pt: 'Por fim, voltamos para casa super felizes!' },
      ],
    },
    {
      id: 5,
      tag: 'A2 • Desafio Final',
      title: 'Conclua o Nível A2!',
      subtitle: 'Faça os 5 exercícios finais (incluindo Escrita e Pronúncia) para avançar ao Nível B1!',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Afirmativa', rule: 'verbo -ed ou irregular', example: 'I went / I worked' },
        { type: 'Negativa', rule: "didn't + verbo normal", example: "I didn't go" },
        { type: 'Pergunta', rule: 'Did + sujeito + verbo normal?', example: 'Did you go?' },
      ],
    },
  ],
};
