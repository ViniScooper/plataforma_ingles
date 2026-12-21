// Slides dedicados para as 26 novas lições CEFR (A2.7–A2.8, B1.3–B1.8, B2.3–B2.8, C1.3–C1.8, C2.3–C2.8)
// Conteúdo 100% em inglês geral (cotidiano, viagens, trabalho, cultura e comunicação global).

export const CEFR_EXPANDED_SLIDES = {
  // ===================== CEFR A2 =====================
  'a2-l7': [
    {
      id: 1,
      tag: 'CEFR A2 • Future with Going To',
      title: 'Be going to: planos e intenções decididos',
      subtitle: 'Use am/is/are + going to + verbo base para falar sobre planos já decididos ou evidências visíveis:',
      examples: [
        { en: 'I am going to visit my grandparents next weekend.', pt: 'Eu vou visitar meus avós no próximo fim de semana.' },
        { en: 'Look at those dark clouds! It is going to rain.', pt: 'Olhe aquelas nuvens escuras! Vai chover.' },
        { en: 'Are you going to travel during the holidays?', pt: 'Você vai viajar nas férias?' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR A2 • Future with Will',
      title: 'Will: decisões na hora, promessas e previsões',
      subtitle: 'Use will + verbo base (forma negativa: won\'t) quando decide algo no momento ou faz uma promessa:',
      examples: [
        { en: 'The phone is ringing. I will answer it!', pt: 'O telefone está tocando. Eu atendo!' },
        { en: 'Don\'t worry, I will call you when I arrive.', pt: 'Não se preocupe, eu te ligo quando chegar.' },
        { en: 'I think the trip will be amazing.', pt: 'Acho que a viagem vai ser incrível.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR A2 • Comparação Prática',
      title: 'Will ou Going to no dia a dia?',
      subtitle: 'Compare a intenção em situações reais:',
      scenarios: [
        { place: 'Plano pronto', en: 'We bought the tickets. We are going to fly to Lisbon.', pt: 'Já compramos as passagens (plano decidido).' },
        { place: 'Oferta imediata', en: 'Those bags look heavy. I will carry one for you.', pt: 'Decisão tomada na hora para ajudar.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR A2 • Resumo',
      title: 'Domine planos e previsões no futuro!',
      subtitle: 'Conclua as 10 atividades da Lição 7 de A2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Going to', rule: 'am/is/are + going to + verbo', example: 'I am going to study tonight.' },
        { type: 'Will', rule: 'will / won\'t + verbo base', example: 'I will help you right now.' },
      ],
    },
  ],

  'a2-l8': [
    {
      id: 1,
      tag: 'CEFR A2 • Comparatives & Superlatives',
      title: 'Comparando pessoas, lugares e opções',
      subtitle: 'Adjetivos curtos ganham -er / the -est; adjetivos longos usam more / the most:',
      examples: [
        { en: 'This café is quieter than the one near the station.', pt: 'Este café é mais silencioso que o perto da estação.' },
        { en: 'That was the most interesting book I read this year.', pt: 'Aquele foi o livro mais interessante que li este ano.' },
        { en: 'Irregulars: good → better → the best | bad → worse → the worst.', pt: 'Irregulares essenciais para memorizar.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR A2 • Much, Many, Some & Any',
      title: 'Substantivos contáveis e incontáveis',
      subtitle: 'Escolha o quantificador certo ao falar de comida, tempo e dinheiro:',
      pairs: [
        { full: 'Many / Few', short: 'Contáveis (books, apples, friends)', sample: 'How many tickets do we need?' },
        { full: 'Much / Little', short: 'Incontáveis (water, time, sugar)', sample: 'We don\'t have much time left.' },
        { full: 'Some', short: 'Afirmativas e ofertas educadas', sample: 'Would you like some coffee?' },
        { full: 'Any', short: 'Negativas e perguntas gerais', sample: 'Do you have any questions?' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR A2 • Modals: Should, Must & Have to',
      title: 'Conselhos, regras e obrigações',
      subtitle: 'Como expressar recomendações e deveres no cotidiano:',
      examples: [
        { en: 'You should drink more water and sleep well.', pt: 'Você deveria beber mais água e dormir bem.' },
        { en: 'Passengers must show their passport at the gate.', pt: 'Passageiros devem mostrar o passaporte no portão.' },
        { en: 'I have to wake up early tomorrow for an appointment.', pt: 'Eu tenho que acordar cedo amanhã para um compromisso.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR A2 • Resumo',
      title: 'Pronto para fechar o Nível A2!',
      subtitle: 'Pratique comparativos, quantificadores e modais nas 10 atividades.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Comparativos', rule: '-er / more ... than | the -est / the most', example: 'cheaper than / the best' },
        { type: 'Modais A2', rule: 'should (conselho) | must / have to (dever)', example: 'You should rest.' },
      ],
    },
  ],

  // ===================== CEFR B1 =====================
  'b1-cefr-3': [
    {
      id: 1,
      tag: 'CEFR B1 • Past Continuous',
      title: 'Past Continuous: uma ação em andamento no passado',
      subtitle: 'Formado com was/were + verbo-ing. Ideal para dar contexto a uma história:',
      examples: [
        { en: 'I was cooking dinner when my friend knocked on the door.', pt: 'Eu estava preparando o jantar quando meu amigo bateu na porta.' },
        { en: 'They were walking along the beach at sunset.', pt: 'Eles estavam caminhando na praia ao pôr do sol.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Past Perfect',
      title: 'Past Perfect: o que aconteceu ANTES de outro evento passado',
      subtitle: 'Formado com had + particípio passado (V3):',
      examples: [
        { en: 'When we reached the station, the train had already left.', pt: 'Quando chegamos à estação, o trem já tinha partido.' },
        { en: 'She realized she had forgotten her keys at home.', pt: 'Ela percebeu que tinha esquecido as chaves em casa.' },
      ],
      tip: 'Use WHEN com a ação curta (Past Simple) e WHILE com a ação longa (Past Continuous).',
    },
    {
      id: 3,
      tag: 'CEFR B1 • Narrando Histórias',
      title: 'Combinando os tempos verbais do passado',
      subtitle: 'Veja como uma narrativa ganha naturalidade e clareza:',
      scenarios: [
        { place: 'Viagem', en: 'I was waiting for a taxi when I noticed I had left my umbrella in the café.', pt: 'Ação longa + interrupção + ação anterior.' },
        { place: 'Cotidiano', en: 'He had never tried sushi before we visited that restaurant.', pt: 'Experiência anterior a um momento passado.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Hora de contar boas histórias em inglês!',
      subtitle: 'Complete as 10 atividades de Past Continuous e Past Perfect.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Past Continuous', rule: 'was/were + verb-ing', example: 'I was reading when...' },
        { type: 'Past Perfect', rule: 'had + past participle (V3)', example: 'The bus had already left.' },
      ],
    },
  ],

  'b1-cefr-4': [
    {
      id: 1,
      tag: 'CEFR B1 • Relative Pronouns',
      title: 'Conectando ideias com Who, Which e That',
      subtitle: 'Evite frases curtas demais juntando informações em uma só oração:',
      pairs: [
        { full: 'Who', short: 'Para pessoas', sample: 'The woman who lives next door is a chef.' },
        { full: 'Which', short: 'Para coisas e animais', sample: 'The book which I borrowed is brilliant.' },
        { full: 'That', short: 'Pessoas ou coisas (uso informal/definidor)', sample: 'Here is the phone that I wanted.' },
        { full: 'Where / Whose', short: 'Lugar / Posse', sample: 'That is the town where I grew up.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Defining vs Non-defining',
      title: 'Com vírgula ou sem vírgula?',
      subtitle: 'Informações extras (entre vírgulas) não usam "that":',
      examples: [
        { en: 'My sister, who lives in Canada, is visiting us in June.', pt: 'Informação extra sobre quem é minha irmã.' },
        { en: 'This is the café where we met for the first time.', pt: 'Informação essencial para identificar qual café.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Whose no dia a dia',
      title: 'Mostrando posse sem repetir nomes',
      subtitle: 'Whose substitui his/her/their:',
      examples: [
        { en: 'I met a musician whose songs are very popular.', pt: 'Conheci um músico cujas músicas são muito populares.' },
        { en: 'We stayed with friends whose house overlooks the sea.', pt: 'Ficamos com amigos cuja casa tem vista para o mar.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Frases mais fluidas e conectadas!',
      subtitle: 'Pratique Relative Clauses nas 10 atividades da lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Pessoas / Coisas', rule: 'who (pessoa) | which (coisa) | that', example: 'The teacher who helped me' },
        { type: 'Lugar / Posse', rule: 'where (lugar) | whose (posse)', example: 'The city where I live' },
      ],
    },
  ],

  'b1-cefr-5': [
    {
      id: 1,
      tag: 'CEFR B1 • Reported Speech',
      title: 'Recontando o que alguém disse',
      subtitle: 'Quando reportamos no passado, o tempo verbal costuma recuar um passo (backshift):',
      examples: [
        { en: '"I am tired." → She said (that) she was tired.', pt: 'Present Simple vira Past Simple.' },
        { en: '"We will arrive late." → They told me they would arrive late.', pt: 'Will vira would.' },
        { en: '"I have finished." → He said he had finished.', pt: 'Present Perfect vira Past Perfect.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Say vs Tell',
      title: 'Quando usar SAY e quando usar TELL',
      subtitle: 'Uma das diferenças mais cobradas em provas B1:',
      highlights: [
        { label: 'TELL + pessoa', example: 'She told ME that the meeting moved.', translation: 'Sempre diga para QUEM.' },
        { label: 'SAY (+ that)', example: 'She said (that) the meeting moved.', translation: 'Não coloque a pessoa direto depois de say.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Pedidos e Perguntas',
      title: 'Reportando perguntas e ordens',
      subtitle: 'Em perguntas indiretas, a ordem volta a ser afirmativa:',
      examples: [
        { en: '"Where do you live?" → He asked where I lived.', pt: 'Sem "do/does" na pergunta reportada.' },
        { en: '"Please close the window." → She asked me to close the window.', pt: 'Pedidos usam ask/tell + pessoa + to + verbo.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Comunique recados e conversas com clareza!',
      subtitle: 'Faça as 10 atividades de Reported Speech.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Backshift', rule: 'am → was | will → would | have → had', example: 'He said he would call.' },
        { type: 'Say vs Tell', rule: 'said (that)... | told me (that)...', example: 'She told me the news.' },
      ],
    },
  ],

  'b1-cefr-6': [
    {
      id: 1,
      tag: 'CEFR B1 • Gerund (-ing)',
      title: 'Verbos seguidos de -ing (Gerúndio)',
      subtitle: 'Use verbo-ing após gostos, preposições e verbos como enjoy, avoid, mind, finish:',
      examples: [
        { en: 'I really enjoy cooking on Sunday afternoons.', pt: 'Eu realmente gosto de cozinhar aos domingos à tarde.' },
        { en: 'She is interested in learning photography.', pt: 'Ela tem interesse em aprender fotografia (após preposição).' },
        { en: 'Would you mind closing the door?', pt: 'Você se importaria de fechar a porta?' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Infinitive (to + verbo)',
      title: 'Verbos seguidos de TO + verbo',
      subtitle: 'Comum após decide, plan, hope, promise, want, learn, afford:',
      examples: [
        { en: 'We decided to move to a quieter neighborhood.', pt: 'Decidimos nos mudar para um bairro mais tranquilo.' },
        { en: 'He promised to help us prepare for the trip.', pt: 'Ele prometeu nos ajudar a preparar a viagem.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Mudança de Sentido',
      title: 'Verbos que mudam de significado com -ing ou to',
      subtitle: 'Atenção especial para remember e stop:',
      pairs: [
        { full: 'Stop smoking', short: 'Parar o hábito', sample: 'He stopped smoking last year.' },
        { full: 'Stop to smoke', short: 'Parar outra ação para fazer isso', sample: 'We stopped to buy water.' },
        { full: 'Remember locking', short: 'Lembrar de algo já feito', sample: 'I remember locking the door.' },
        { full: 'Remember to lock', short: 'Lembrar de fazer algo', sample: 'Remember to lock the door!' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Escolha entre -ing e to sem hesitar!',
      subtitle: 'Pratique nas 10 atividades desta lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Gerúndio (-ing)', rule: 'enjoy, finish, mind, avoid, preposições', example: 'I avoid driving late.' },
        { type: 'Infinitivo (to)', rule: 'decide, plan, hope, promise, agree', example: 'We plan to travel.' },
      ],
    },
  ],

  'b1-cefr-7': [
    {
      id: 1,
      tag: 'CEFR B1 • May, Might & Could',
      title: 'Expressando possibilidade no presente e futuro',
      subtitle: 'Fale sobre chances sem ter certeza absoluta:',
      examples: [
        { en: 'Take a jacket; it might get cold later tonight.', pt: 'Leve uma jaqueta; pode esfriar mais tarde.' },
        { en: 'They may visit us in December, but nothing is confirmed.', pt: 'Eles podem nos visitar em dezembro.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Used to',
      title: 'Hábitos do passado que mudaram',
      subtitle: 'Use "used to + verbo" para falar sobre como a vida era antes:',
      examples: [
        { en: 'I used to play basketball every afternoon in school.', pt: 'Eu costumava jogar basquete toda tarde na escola.' },
        { en: 'Did you use to live near the coast?', pt: 'Você costumava morar perto do litoral?' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Ought to & Had better',
      title: 'Conselhos fortes e recomendações educadas',
      subtitle: 'Alternativas naturais ao should:',
      examples: [
        { en: 'You ought to check the reviews before booking.', pt: 'Você deveria checar as avaliações antes de reservar.' },
        { en: 'We had better leave now or we will miss the bus.', pt: 'É melhor sairmos agora ou perderemos o ônibus.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Mais nuance na sua fala B1!',
      subtitle: 'Faça as 5 atividades sobre modais intermediários.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Possibilidade', rule: 'may / might / could + verbo', example: 'She might be busy.' },
        { type: 'Passado', rule: 'used to + verbo (hábito antigo)', example: 'I used to wake up late.' },
      ],
    },
  ],

  'b1-cefr-8': [
    {
      id: 1,
      tag: 'CEFR B1 • Opiniões',
      title: 'Expressando opiniões com educação',
      subtitle: 'Estruturas prontas para conversas, estudos e reuniões:',
      examples: [
        { en: 'From my point of view, public transport should be faster.', pt: 'Do meu ponto de vista, o transporte público deveria ser mais rápido.' },
        { en: 'I agree with you to some extent, but cost also matters.', pt: 'Concordo em parte, mas o custo também importa.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B1 • Sugestões e Convites',
      title: 'Propondo planos e resolvendo situações',
      subtitle: 'Frases úteis no trabalho e com amigos:',
      scenarios: [
        { place: 'Convite', en: 'How about meeting for lunch on Thursday?', pt: 'Que tal nos encontrarmos para almoçar na quinta?' },
        { place: 'Resolução', en: 'Could we reschedule our call to tomorrow afternoon?', pt: 'Poderíamos reagendar nossa ligação para amanhã à tarde?' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B1 • Concordar e Discordar',
      title: 'Participando de debates simples com segurança',
      subtitle: 'Varie além de "yes" e "no":',
      pairs: [
        { full: 'That\'s a fair point', short: 'É um ponto válido', sample: 'That\'s a fair point, let\'s test it.' },
        { full: 'I\'m not sure about that', short: 'Não tenho certeza disso', sample: 'I\'m not sure about that deadline.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B1 • Resumo',
      title: 'Parabéns por chegar ao final do B1!',
      subtitle: 'Finalize as 5 atividades finais e prepare-se para o Simulado B1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Opinião', rule: 'In my view / From my point of view', example: 'In my view, we should start early.' },
        { type: 'Sugestão', rule: 'How about + -ing / Why don\'t we...', example: 'How about trying this café?' },
      ],
    },
  ],

  // ===================== CEFR B2 =====================
  'b2-cefr-3': [
    {
      id: 1,
      tag: 'CEFR B2 • Advanced Passive',
      title: 'Voz passiva avançada em todos os tempos',
      subtitle: 'Muito usada em notícias, textos formais e relatórios:',
      examples: [
        { en: 'The bridge is being repaired this month.', pt: 'A ponte está sendo reparada este mês (Present Continuous Passive).' },
        { en: 'Several flights have been delayed due to fog.', pt: 'Vários voos foram atrasados devido à neblina.' },
        { en: 'The policy must be approved by the committee.', pt: 'A política deve ser aprovada pelo comitê.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Causative (Have / Get done)',
      title: 'Quando alguém faz um serviço para você',
      subtitle: 'Estrutura: have/get + objeto + particípio (V3):',
      examples: [
        { en: 'I had my car repaired last week.', pt: 'Eu mandei consertar meu carro na semana passada.' },
        { en: 'She is going to get her hair cut tomorrow.', pt: 'Ela vai cortar o cabelo amanhã (no salão).' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Estruturas Impessoais',
      title: 'It is said that / He is believed to...',
      subtitle: 'Essencial para estilo jornalístico e acadêmico:',
      examples: [
        { en: 'It is widely believed that regular exercise boosts memory.', pt: 'Acredita-se amplamente que exercitar-se melhora a memória.' },
        { en: 'The festival is expected to attract thousands of visitors.', pt: 'Espera-se que o festival atraia milhares de visitantes.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Pratique Advanced Passive & Causative!',
      subtitle: 'Complete as 10 atividades da Lição 3 de B2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Passiva Contínua', rule: 'is/was being + V3', example: 'The room is being painted.' },
        { type: 'Causative', rule: 'have/get + objeto + V3', example: 'I had my phone fixed.' },
      ],
    },
  ],

  'b2-cefr-4': [
    {
      id: 1,
      tag: 'CEFR B2 • Contraste',
      title: 'Linking Words: Despite, Although e Whereas',
      subtitle: 'Cuidado com a estrutura gramatical que segue cada conector:',
      pairs: [
        { full: 'Although / Even though', short: '+ sujeito + verbo', sample: 'Although it rained, we hiked.' },
        { full: 'Despite / In spite of', short: '+ substantivo ou -ing', sample: 'Despite the rain, we hiked.' },
        { full: 'However / Nevertheless', short: 'Início de frase com ponto/vírgula', sample: 'It rained. However, we stayed.' },
        { full: 'Whereas / While', short: 'Compara dois contrastes diretos', sample: 'I love summer, whereas he prefers winter.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Causa e Consequência',
      title: 'Conectando argumentos com clareza',
      subtitle: 'Vá além de "because" e "so":',
      examples: [
        { en: 'Due to heavy traffic, the concert started twenty minutes late.', pt: 'Devido ao trânsito intenso, o show começou 20 minutos atrasado.' },
        { en: 'She practiced daily; consequently, her fluency improved rapidly.', pt: 'Ela praticou diariamente; consequentemente, sua fluência melhorou rápido.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Adição e Finalidade',
      title: 'Dando ritmo à sua redação B2',
      subtitle: 'Estruturas ideais para e-mails e redações Cambridge/IELTS:',
      examples: [
        { en: 'In addition to saving money, cycling keeps you healthy.', pt: 'Além de economizar dinheiro, pedalar mantém você saudável.' },
        { en: 'We booked early in order to get window seats.', pt: 'Reservamos cedo a fim de conseguir assentos na janela.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Textos e falas muito mais coesos!',
      subtitle: 'Complete as 10 atividades de Linking Words.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Contraste', rule: 'although (+oração) | despite (+nome/-ing)', example: 'Despite being tired...' },
        { type: 'Resultado', rule: 'therefore / consequently / due to', example: 'Therefore, we agreed.' },
      ],
    },
  ],

  'b2-cefr-5': [
    {
      id: 1,
      tag: 'CEFR B2 • Wish & If Only (Presente)',
      title: 'Desejos sobre o momento atual',
      subtitle: 'Use Past Simple após wish / if only para situações que você gostaria que fossem diferentes agora:',
      examples: [
        { en: 'I wish I spoke Spanish fluently.', pt: 'Quem me dera falar espanhol fluentemente.' },
        { en: 'If only we lived closer to the beach!', pt: 'Se ao menos morássemos mais perto da praia!' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Wish (Arrependimento no Passado)',
      title: 'Arrependimentos: wish + Past Perfect',
      subtitle: 'Quando algo já aconteceu e não pode ser mudado:',
      examples: [
        { en: 'I wish I had studied harder for that exam.', pt: 'Queria ter estudado mais para aquela prova.' },
        { en: 'She wishes she hadn\'t bought those uncomfortable shoes.', pt: 'Ela se arrepende de ter comprado aqueles sapatos desconfortáveis.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Wish + Would',
      title: 'Expressando incômodo ou pedido de mudança',
      subtitle: 'Quando queremos que outra pessoa ou situação mude:',
      examples: [
        { en: 'I wish it would stop raining!', pt: 'Queria muito que parasse de chover!' },
        { en: 'I wish my neighbors wouldn\'t play loud music at night.', pt: 'Queria que meus vizinhos não colocassem música alta à noite.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Domine desejos e hipóteses no nível B2!',
      subtitle: 'Faça as 10 atividades de Wish e If Only.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Presente', rule: 'wish + Past Simple (were/knew)', example: 'I wish I had more time.' },
        { type: 'Passado', rule: 'wish + had + V3', example: 'I wish I had gone.' },
      ],
    },
  ],

  'b2-cefr-6': [
    {
      id: 1,
      tag: 'CEFR B2 • Cleft Sentences (It is/was)',
      title: 'Destacando a parte mais importante da frase',
      subtitle: 'Estrutura: It was + [foco] + that/who + resto da frase:',
      examples: [
        { en: 'It was Maria who organized the entire charity event.', pt: 'Foi a Maria quem organizou todo o evento beneficente.' },
        { en: 'It was on Tuesday that we finally received the answer.', pt: 'Foi na terça-feira que finalmente recebemos a resposta.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • What-cleft Sentences',
      title: 'Começando com "What... is/was..."',
      subtitle: 'Muito natural na fala de nativos para enfatizar ideias:',
      examples: [
        { en: 'What I need right now is a quiet cup of coffee.', pt: 'O que eu preciso agora é de um café tranquilo.' },
        { en: 'What surprised everyone was how quickly the tickets sold out.', pt: 'O que surpreendeu todos foi como os ingressos esgotaram rápido.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • All I want / The reason why',
      title: 'Outras formas elegantes de dar ênfase',
      subtitle: 'Útil em entrevistas e apresentações:',
      examples: [
        { en: 'All I asked for was a little patience.', pt: 'Tudo o que pedi foi um pouco de paciência.' },
        { en: 'The reason why I called is to confirm our flight.', pt: 'O motivo pelo qual liguei é confirmar nosso voo.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Dê destaque exato ao que importa!',
      subtitle: 'Pratique Cleft Sentences nas 10 atividades da lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'It-cleft', rule: 'It was + foco + who/that...', example: 'It was Leo who called.' },
        { type: 'What-cleft', rule: 'What + sujeito + verbo + is/was...', example: 'What I love is travel.' },
      ],
    },
  ],

  'b2-cefr-7': [
    {
      id: 1,
      tag: 'CEFR B2 • Entrevistas',
      title: 'Respondendo perguntas comportamentais (STAR)',
      subtitle: 'Situação, Tarefa, Ação e Resultado — funciona para qualquer profissão:',
      examples: [
        { en: 'In my previous role, I successfully coordinated a team of five people.', pt: 'No meu cargo anterior, coordenei com sucesso uma equipe de cinco pessoas.' },
        { en: 'I thrive in collaborative environments where feedback is valued.', pt: 'Eu me destaco em ambientes colaborativos onde feedback é valorizado.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Negociação',
      title: 'Propondo compromissos e prazos',
      subtitle: 'Como negociar com clareza e profissionalismo:',
      examples: [
        { en: 'If you can confirm by Monday, we will be able to hold that rate.', pt: 'Se você puder confirmar até segunda, manteremos esse valor.' },
        { en: 'I would appreciate it if we could review the terms together.', pt: 'Eu agradeceria se pudéssemos revisar os termos juntos.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • E-mails Corporativos',
      title: 'Polidez e objetividade na escrita',
      subtitle: 'Evite tom ríspido trocando imperativos por pedidos diplomáticos:',
      highlights: [
        { label: 'Direto demais', example: 'Send me the file today.', translation: 'Pode soar exigente.' },
        { label: 'B2 Profissional', example: 'Could you please send over the document by the end of the day?', translation: 'Educado e claro.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Pronto para entrevistas e reuniões globais!',
      subtitle: 'Conclua as 5 atividades desta lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Entrevistas', rule: 'Estruture com situação → ação → resultado', example: 'I resolved the issue by...' },
        { type: 'E-mails', rule: 'Could you please / I would appreciate...', example: 'Looking forward to your reply.' },
      ],
    },
  ],

  'b2-cefr-8': [
    {
      id: 1,
      tag: 'CEFR B2 • Idioms Cotidianos',
      title: 'Expressões idiomáticas mais usadas no B2',
      subtitle: 'Soar natural em conversas com nativos:',
      pairs: [
        { full: 'Once in a blue moon', short: 'Muito raramente', sample: 'We eat fast food once in a blue moon.' },
        { full: 'Break the ice', short: 'Quebrar o gelo / começar conversa', sample: 'A joke helped break the ice.' },
        { full: 'Call it a day', short: 'Encerrar o trabalho do dia', sample: 'It\'s 6 PM, let\'s call it a day.' },
        { full: 'See eye to eye', short: 'Concordar totalmente', sample: 'We don\'t always see eye to eye.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR B2 • Debates',
      title: 'Pesando prós e contras com equilíbrio',
      subtitle: 'Como argumentar sem ficar preso a frases básicas:',
      examples: [
        { en: 'While living abroad offers huge opportunities, it can also feel isolating at first.', pt: 'Embora morar fora ofereça grandes oportunidades, pode parecer solitário no início.' },
        { en: 'All things considered, the benefits outweigh the drawbacks.', pt: 'Pensando bem, os benefícios superam as desvantagens.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR B2 • Pedindo Esclarecimentos',
      title: 'Mantendo o fluxo da conversa sem travar',
      subtitle: 'Frases salva-vidas em debates rápidos:',
      examples: [
        { en: 'Just to clarify, are you suggesting we postpone the launch?', pt: 'Só para esclarecer, você está sugerindo adiar o lançamento?' },
        { en: 'What I mean to say is that flexibility matters most.', pt: 'O que quero dizer é que flexibilidade importa mais.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR B2 • Resumo',
      title: 'Nível B2 completo! Rumo à certificação!',
      subtitle: 'Finalize as 5 atividades finais de B2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Idioms', rule: 'break the ice, call it a day, see eye to eye', example: 'Let\'s call it a day.' },
        { type: 'Argumentos', rule: 'the benefits outweigh the drawbacks', example: 'All things considered...' },
      ],
    },
  ],

  // ===================== CEFR C1 =====================
  'c1-cefr-3': [
    {
      id: 1,
      tag: 'CEFR C1 • Participle Clauses',
      title: 'Reduzindo orações com particípio (-ing / -ed)',
      subtitle: 'Deixe a escrita mais enxuta, fluida e sofisticada:',
      examples: [
        { en: 'Having completed the marathon, she collapsed onto the grass.', pt: 'Tendo completado a maratona, ela se jogou na grama.' },
        { en: 'Built in the 18th century, the library still welcomes readers daily.', pt: 'Construída no século XVIII, a biblioteca ainda recebe leitores diariamente.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Particípio Presente (Motivo / Tempo)',
      title: 'Substituindo "Because" e "When"',
      subtitle: 'Apenas quando o sujeito das duas partes é o mesmo:',
      examples: [
        { en: 'Feeling exhausted, David decided to head home early.', pt: 'Sentindo-se exausto, David decidiu ir para casa cedo.' },
        { en: 'Not knowing the city well, we relied on the map.', pt: 'Não conhecendo bem a cidade, confiamos no mapa.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Atenção ao Dangling Participle',
      title: 'Evite ambiguidade no sujeito!',
      subtitle: 'O sujeito logo após a vírgula deve ser quem pratica a ação:',
      highlights: [
        { label: 'Incorreto', example: 'Walking down the street, the trees looked green.', translation: 'Parece que as árvores estavam andando!' },
        { label: 'Correto (C1)', example: 'Walking down the street, I noticed how green the trees looked.', translation: 'Sujeito claro e preciso.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Escrita concisa de nível avançado!',
      subtitle: 'Pratique Participle Clauses nas 10 atividades.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Ativa', rule: 'Verb-ing / Having + V3', example: 'Having read the report...' },
        { type: 'Passiva', rule: 'Past Participle (V3)', example: 'Written clearly, it helped.' },
      ],
    },
  ],

  'c1-cefr-4': [
    {
      id: 1,
      tag: 'CEFR C1 • Ellipsis',
      title: 'Omitindo palavras repetidas com naturalidade',
      subtitle: 'Nativos evitam repetições desnecessárias sem perder clareza:',
      examples: [
        { en: 'She wanted to attend the lecture, but she didn\'t have time to.', pt: 'Não precisa repetir "attend the lecture".' },
        { en: 'Some people love spicy food; others don\'t.', pt: 'Elimina "love spicy food".' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Substitution (One, Ones, So, Not)',
      title: 'Substituindo substantivos e frases inteiras',
      subtitle: 'Use so / not com verbos como think, hope, suppose, expect:',
      pairs: [
        { full: 'One / Ones', short: 'Substitui substantivo contável', sample: 'I prefer the blue coat to the black one.' },
        { full: 'Do so', short: 'Substitui uma ação já citada', sample: 'If you wish to cancel, please do so early.' },
        { full: 'I think so / I hope not', short: 'Substitui uma oração inteira', sample: 'Will it rain? I hope not.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Neither / Nor / So',
      title: 'Concordâncias elegantes e diretas',
      subtitle: 'Inversão rápida para responder em conversas fluidas:',
      examples: [
        { en: 'I have never been to Japan. — Neither have I.', pt: 'Nunca fui ao Japão. — Eu também não.' },
        { en: 'She enjoys classical music, and so does her brother.', pt: 'Ela gosta de música clássica, e o irmão dela também.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Fluidez verdadeira sem repetições!',
      subtitle: 'Conclua as 10 atividades de Ellipsis e Substitution.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Substitution', rule: 'one/ones, do so, think so, hope not', example: 'I believe so.' },
        { type: 'Concordância', rule: 'So do I / Neither have I', example: 'Neither did she.' },
      ],
    },
  ],

  'c1-cefr-5': [
    {
      id: 1,
      tag: 'CEFR C1 • Subjunctive',
      title: 'Subjuntivo formal em recomendações e normas',
      subtitle: 'Após verbos como suggest, demand, insist, recommend + that, usa-se o verbo na forma base (sem -s):',
      examples: [
        { en: 'The committee recommended that every member submit a proposal.', pt: 'Sem "submits" — forma base formal.' },
        { en: 'It is essential that he be informed immediately.', pt: 'Usa-se "be", não "is".' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Registro Formal vs Informal',
      title: 'Elevando o vocabulário em textos acadêmicos',
      subtitle: 'Troque expressões coloquiais por termos precisos:',
      pairs: [
        { full: 'Look into', short: 'Investigate / examine', sample: 'We will investigate the matter.' },
        { full: 'Get better', short: 'Improve / ameliorate', sample: 'Conditions have improved.' },
        { full: 'Find out', short: 'Ascertain / determine', sample: 'Let us ascertain the facts.' },
        { full: 'Put off', short: 'Postpone / defer', sample: 'The vote was deferred.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Nominalização',
      title: 'Transformando ações em conceitos formais',
      subtitle: 'Comum em artigos, relatórios e ensaios C1:',
      examples: [
        { en: 'Informal: "People use phones more, so they sleep less."', pt: 'Mais falado.' },
        { en: 'Formal C1: "Increased smartphone usage has led to reduced sleep quality."', pt: 'Mais objetivo e acadêmico.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Pratique registro formal e subjuntivo!',
      subtitle: 'Faça as 10 atividades da Lição 5 de C1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Subjuntivo', rule: 'It is vital that + sujeito + verbo base', example: 'It is vital that she be here.' },
        { type: 'Registro', rule: 'ascertain, defer, investigate', example: 'Higher formal precision' },
      ],
    },
  ],

  'c1-cefr-6': [
    {
      id: 1,
      tag: 'CEFR C1 • Advanced Phrasal Verbs',
      title: 'Phrasal verbs avançados que nativos adoram',
      subtitle: 'Muito presentes em podcasts, filmes e reuniões executivas:',
      pairs: [
        { full: 'Bring about', short: 'Causar / provocar mudança', sample: 'Education can bring about lasting change.' },
        { full: 'Come across', short: 'Encontrar por acaso / parecer', sample: 'She came across as very confident.' },
        { full: 'Put up with', short: 'Tolerar / suportar', sample: 'I won\'t put up with constant delays.' },
        { full: 'Rule out', short: 'Descartar uma possibilidade', sample: 'We cannot rule out a second round.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Idioms de Comunicação',
      title: 'Expressões figurativas com precisão',
      subtitle: 'Compreenda e use no contexto adequado:',
      examples: [
        { en: 'Let\'s not beat around the bush and address the main question.', pt: 'Não vamos enrolar e vamos direto à questão principal.' },
        { en: 'Her explanation hit the nail on the head.', pt: 'A explicação dela acertou em cheio.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Três Palavras (Three-part)',
      title: 'Phrasal verbs com duas partículas',
      subtitle: 'Lembre-se: geralmente são inseparáveis:',
      examples: [
        { en: 'We need to cut down on unnecessary expenses.', pt: 'Precisamos reduzir despesas desnecessárias.' },
        { en: 'She always lives up to her promises.', pt: 'Ela sempre cumpre suas promessas.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Domínio natural de expressões C1!',
      subtitle: 'Complete as 10 atividades de Phrasal Verbs e Idioms.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Phrasal Verbs', rule: 'bring about, rule out, cut down on', example: 'Rule out an option.' },
        { type: 'Idioms', rule: 'hit the nail on the head', example: 'Don\'t beat around the bush.' },
      ],
    },
  ],

  'c1-cefr-7': [
    {
      id: 1,
      tag: 'CEFR C1 • Apresentações',
      title: 'Conduzindo apresentações com segurança',
      subtitle: 'Frases de transição que guiam a audiência:',
      examples: [
        { en: 'To put this into perspective, demand doubled in less than a year.', pt: 'Para colocar em perspectiva, a demanda dobrou em menos de um ano.' },
        { en: 'Having covered the background, let us turn to the key findings.', pt: 'Tendo coberto o contexto, passemos às descobertas principais.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Persuasão',
      title: 'Defendendo ideias com lógica e diplomacia',
      subtitle: 'Reconheça o argumento oposto antes de rebater:',
      examples: [
        { en: 'While that concern is understandable, the evidence points elsewhere.', pt: 'Embora essa preocupação seja compreensível, a evidência aponta outra direção.' },
        { en: 'I would argue that long-term sustainability outweighs short-term savings.', pt: 'Eu argumentaria que a sustentabilidade supera a economia de curto prazo.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Perguntas da Plateia',
      title: 'Respondendo perguntas difíceis com elegância',
      subtitle: 'Ganhe tempo para pensar de forma natural:',
      examples: [
        { en: 'That is a thought-provoking question. If I may break it into two parts...', pt: 'Excelente pergunta. Se me permite dividir em duas partes...' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Presença executiva em inglês!',
      subtitle: 'Conclua as 5 atividades desta lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Transições', rule: 'To put this into perspective / Turning to...', example: 'Moving on to...' },
        { type: 'Persuasão', rule: 'While X is true, Y...', example: 'I would argue that...' },
      ],
    },
  ],

  'c1-cefr-8': [
    {
      id: 1,
      tag: 'CEFR C1 • Crítica Construtiva',
      title: 'Feedback firme, mas respeitoso',
      subtitle: 'Equilibre elogio e pontos de melhoria com tacto:',
      examples: [
        { en: 'The proposal shows great promise; however, the timeline appears overly optimistic.', pt: 'A proposta é promissora; porém, o cronograma parece otimista demais.' },
        { en: 'It might be worth reconsidering the order of these chapters.', pt: 'Talvez valha reconsiderar a ordem destes capítulos.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C1 • Relatórios Detalhados',
      title: 'Concluindo e recomendando ações',
      subtitle: 'Linguagem objetiva para resumos executivos:',
      examples: [
        { en: 'In light of the survey results, we recommend expanding evening classes.', pt: 'À luz dos resultados da pesquisa, recomendamos ampliar as aulas noturnas.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C1 • Síntese',
      title: 'Resumindo debates longos em uma frase',
      subtitle: 'Conecte os pontos centrais sem perder precisão:',
      examples: [
        { en: 'To sum up, our priority is balancing quality with accessibility.', pt: 'Em resumo, nossa prioridade é equilibrar qualidade com acessibilidade.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C1 • Resumo',
      title: 'Nível C1 concluído com excelência!',
      subtitle: 'Faça as 5 atividades finais de C1.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Feedback', rule: 'It might be worth / overly optimistic', example: 'Tactful critique' },
        { type: 'Relatórios', rule: 'In light of / It is recommended that', example: 'Executive tone' },
      ],
    },
  ],

  // ===================== CEFR C2 =====================
  'c2-cefr-3': [
    {
      id: 1,
      tag: 'CEFR C2 • Fronting',
      title: 'Fronting: deslocando elementos para criar ênfase literária',
      subtitle: 'Coloque o complemento ou adjetivo no início da frase para impacto estilístico:',
      examples: [
        { en: 'Much as I admire her dedication, I cannot endorse the plan.', pt: 'Por mais que eu admire a dedicação dela, não posso apoiar o plano.' },
        { en: 'Gone are the days when information traveled slowly.', pt: 'Longe vão os dias em que a informação viajava devagar.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Stylistic Inversion',
      title: 'Inversão estilística em narrativa e oratória',
      subtitle: 'Usada após expressões de lugar, modo ou "So/Such":',
      examples: [
        { en: 'Such was the silence that you could hear a pin drop.', pt: 'Tal era o silêncio que se ouvia um alfinete cair.' },
        { en: 'Only after months of dialogue did a consensus finally emerge.', pt: 'Somente após meses de diálogo surgiu finalmente um consenso.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Paralelismo Retórico',
      title: 'Ritmo e memorabilidade na prosa C2',
      subtitle: 'Repita a estrutura gramatical para dar força às ideias:',
      examples: [
        { en: 'We must question what is easy, pursue what is right, and build what endures.', pt: 'Cadência clássica de discursos marcantes.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Prosa elegante e precisa de nível C2!',
      subtitle: 'Conclua as 10 atividades de Fronting e Stylistic Inversion.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Fronting', rule: 'Much as + S + V / Gone are the days', example: 'Strange though it seems...' },
        { type: 'Inversão', rule: 'Such was... / Only after... did...', example: 'So compelling was the case...' },
      ],
    },
  ],

  'c2-cefr-4': [
    {
      id: 1,
      tag: 'CEFR C2 • Precisão Lexical',
      title: 'Diferenças sutis entre sinônimos avançados',
      subtitle: 'No C2, escolher a palavra certa revela domínio absoluto de conotação:',
      pairs: [
        { full: 'Frugal vs Stingy', short: 'Econômico (positivo) vs Avarento (negativo)', sample: 'She is frugal, not stingy.' },
        { full: 'Assertive vs Aggressive', short: 'Firme e claro vs Hostil', sample: 'An assertive negotiator listens too.' },
        { full: 'Childlike vs Childish', short: 'Ingênuo/puro vs Imaturo', sample: 'Childlike wonder vs childish tantrum.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Collocations Raras',
      title: 'Combinações autênticas de alto repertório',
      subtitle: 'Palavras que costumam andar juntas na imprensa e academia:',
      examples: [
        { en: 'The documentary casts doubt on the conventional narrative.', pt: 'O documentário lança dúvida sobre a narrativa convencional.' },
        { en: 'The two studies bear a striking resemblance to each other.', pt: 'Os dois estudos guardam uma semelhança impressionante.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Verbos Expressivos',
      title: 'Substituindo verbos genéricos por verbos cirúrgicos',
      subtitle: 'Troque "make worse", "say" ou "show" por escolhas exatas:',
      pairs: [
        { full: 'Exacerbate', short: 'Agraviar / piorar um problema', sample: 'Delays exacerbated the tension.' },
        { full: 'Bolster', short: 'Reforçar / fortalecer', sample: 'Data bolstered her argument.' },
        { full: 'Underscore', short: 'Ressaltar / sublinhar', sample: 'The findings underscore urgency.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Repertório vocabular de proficiência máxima!',
      subtitle: 'Faça as 10 atividades de Precisão Lexical.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Conotação', rule: 'frugal/stingy, assertive/aggressive', example: 'Positive vs negative nuance' },
        { type: 'Collocations', rule: 'cast doubt on, bear a striking resemblance', example: 'Natural native phrasing' },
      ],
    },
  ],

  'c2-cefr-5': [
    {
      id: 1,
      tag: 'CEFR C2 • Hedging Diplomático',
      title: 'Atenuando afirmações sem perder firmeza',
      subtitle: 'Cautela científica e diplomática com arguably, purportedly, somewhat:',
      examples: [
        { en: 'It is arguably the most influential novel of its generation.', pt: 'É possivelmente / defensavelmente o romance mais influente da geração.' },
        { en: 'The timeline appears somewhat ambitious given current resources.', pt: 'O prazo parece um tanto ambicioso diante dos recursos atuais.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Ironia e Understatement',
      title: 'Detectando humor seco e subtexto cultural',
      subtitle: 'Especialmente frequente no humor britânico e na crônica:',
      highlights: [
        { label: 'Literal', example: '"That wasn\'t my finest hour."', translation: 'Subtexto: "Eu errei feio naquela hora."' },
        { label: 'Ironia sutil', example: '"I could hardly contain my enthusiasm."', translation: 'Pode indicar zero entusiasmo pelo tom.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Eufemismos Culturais',
      title: 'Decifrando o que não é dito diretamente',
      subtitle: 'Comum em jornalismo, entrevistas e diplomacia:',
      pairs: [
        { full: 'Economical with the truth', short: 'Omitindo parte da verdade', sample: 'A polite way to say misleading.' },
        { full: 'A bit of a stretch', short: 'Exagerado / improvável', sample: 'Calling it flawless is a bit of a stretch.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Leitura fina de ironia e diplomacia!',
      subtitle: 'Complete as 10 atividades desta lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Hedging', rule: 'arguably, somewhat, purportedly', example: 'Arguably the best option.' },
        { type: 'Subtexto', rule: 'Understatement & dry irony', example: 'Not my finest hour.' },
      ],
    },
  ],

  'c2-cefr-6': [
    {
      id: 1,
      tag: 'CEFR C2 • Metáforas & Imagens',
      title: 'Linguagem figurativa em ensaios e crítica',
      subtitle: 'Expresse ideias abstratas com clareza visual:',
      examples: [
        { en: 'The policy proved to be a double-edged sword for small businesses.', pt: 'A política mostrou-se uma faca de dois gumes.' },
        { en: 'His memoir casts light on an overlooked chapter of history.', pt: 'Sua autobiografia lança luz sobre um capítulo esquecido.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Alusão e Simbolismo',
      title: 'Lendo textos literários e editoriais profundos',
      subtitle: 'Reconheça referências culturais e jogos de palavras:',
      pairs: [
        { full: 'Achilles\' heel', short: 'Ponto fraco fatal', sample: 'Complacency became his Achilles\' heel.' },
        { full: 'Pyrrhic victory', short: 'Vitória com custo alto demais', sample: 'It turned out to be a Pyrrhic victory.' },
        { full: 'Watershed moment', short: 'Marco / divisor de águas', sample: 'That debate was a watershed moment.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Ritmo de Ensaio',
      title: 'Coesão avançada entre parágrafos',
      subtitle: 'Conecte ideias com elegância (All the more so, By the same token):',
      examples: [
        { en: 'Creativity thrives on curiosity; by the same token, fear stifles experimentation.', pt: 'Da mesma forma / pelo mesmo raciocínio.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Interpretação e escrita literária C2!',
      subtitle: 'Pratique nas 10 atividades da lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Metáforas', rule: 'double-edged sword, watershed moment', example: 'Cast light on...' },
        { type: 'Ensaios', rule: 'by the same token, all the more so', example: 'Cohesive prose' },
      ],
    },
  ],

  'c2-cefr-7': [
    {
      id: 1,
      tag: 'CEFR C2 • Variedades Globais',
      title: 'US, UK, Austrália e Irlanda: diferenças sutis',
      subtitle: 'Um falante C2 transita tranquilamente entre sotaques e vocabulários:',
      pairs: [
        { full: 'US: Sidewalk / Elevator', short: 'UK: Pavement / Lift', sample: 'Same meaning, regional choice.' },
        { full: 'AU: Arvo / Reckon', short: 'Afternoon / Think or suppose', sample: 'I reckon we\'ll leave this arvo.' },
        { full: 'IE: Grand / Craic', short: 'Fine / Fun and good conversation', sample: 'That\'s grand, thanks!' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Mudança de Registro',
      title: 'Do papo descontraído ao discurso solene',
      subtitle: 'Adapte vocabulário ao público instantaneamente:',
      highlights: [
        { label: 'Casual', example: 'We totally nailed that deadline!', translation: 'Entre colegas próximos.' },
        { label: 'Formal', example: 'We met the contractual milestone ahead of schedule.', translation: 'Para diretoria ou clientes.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Falsos Cognatos Sutis',
      title: 'Expressões que mudam de sentido entre regiões',
      subtitle: 'Exemplos clássicos entre inglês americano e britânico:',
      examples: [
        { en: 'In the US, "quite good" means very good; in the UK, it often means merely okay.', pt: 'Atenção à entonação britânica!' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Resumo',
      title: 'Fluência global sem fronteiras!',
      subtitle: 'Conclua as 5 atividades desta lição.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Variedades', rule: 'US / UK / AU / IE vocabulary', example: 'lift / elevator, reckon' },
        { type: 'Registro', rule: 'Adaptar tom ao interlocutor', example: 'Casual ↔ Executive' },
      ],
    },
  ],

  'c2-cefr-8': [
    {
      id: 1,
      tag: 'CEFR C2 • Maestria Oratória',
      title: 'Discursos complexos e síntese de ideias',
      subtitle: 'Conduza audiências exigentes usando clareza, antítese e ritmo:',
      examples: [
        { en: 'Not only must we confront present challenges, we must also anticipate future ripples.', pt: 'Combina inversão e metáfora natural.' },
      ],
    },
    {
      id: 2,
      tag: 'CEFR C2 • Debates Multifacetados',
      title: 'Reconhecendo nuances sem simplificações',
      subtitle: 'Como evitar extremos ao debater temas globais:',
      examples: [
        { en: 'The issue defies any simplistic binary; it demands a measured, long-term response.', pt: 'A questão não admite uma dicotomia simplista.' },
      ],
    },
    {
      id: 3,
      tag: 'CEFR C2 • Fechamento Memorável',
      title: 'Encerrando apresentações com impacto',
      subtitle: 'Deixe uma ideia central gravada na memória do público:',
      examples: [
        { en: 'Ultimately, clarity of thought precedes clarity of speech.', pt: 'Em última análise, clareza de pensamento precede clareza de fala.' },
      ],
    },
    {
      id: 4,
      tag: 'CEFR C2 • Topo do CEFR!',
      title: 'Você completou as 48 lições e 420 atividades!',
      subtitle: 'Finalize as 5 últimas atividades e conquiste sua certificação C2.',
      illustration: 'summary-trophy',
      summaryRows: [
        { type: 'Oratória', rule: 'Antítese, síntese e nuance', example: 'Defies simplistic binaries' },
        { type: 'Jornada', rule: 'A1 → C2 completo (420 atividades)', example: 'Parabéns!' },
      ],
    },
  ],
};
