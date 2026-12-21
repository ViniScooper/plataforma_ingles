import { mkQuiz, mkTF, mkOrder, mkMatch, mkCards, mkWrite, mkSpeak } from './helpers.mjs';

// 58 novas atividades de Nível B1 (inglês geral)
// +4 em B1.1, +4 em B1.2, +10 em B1.3, +10 em B1.4, +10 em B1.5, +10 em B1.6, +5 em B1.7, +5 em B1.8
export const B1_EXERCISES = [
  // ── CEFR-B1.1 (+4 → 10) — Present Perfect ──
  mkQuiz('CEFR-B1.1 — Quiz: Have You Ever e Experiências', 'Intermediate', 'Escolha a forma correta do Present Perfect para experiências de vida.', [
    { question: '___ you ever tried Thai food?', translation: 'Você já experimentou comida tailandesa?', options: ['Have', 'Did', 'Has', 'Are'], correct: 'Have', explanation: '"Ever" com experiências de vida usa "Have you ever + V3".' },
    { question: 'She has lived in Porto ___ 2020.', translation: 'Ela mora no Porto desde 2020.', options: ['since', 'for', 'from', 'ago'], correct: 'since', explanation: '"Since" marca o ponto exato de início (2020).' },
    { question: 'We have known each other ___ ten years.', translation: 'Nós nos conhecemos há dez anos.', options: ['for', 'since', 'during', 'yet'], correct: 'for', explanation: '"For" indica duração (ten years).' },
    { question: 'He hasn\'t finished his essay ___.', translation: 'Ele ainda não terminou a redação.', options: ['yet', 'already', 'just', 'ever'], correct: 'yet', explanation: '"Yet" vai no fim de frases negativas e perguntas.' },
  ]),
  mkTF('CEFR-B1.1 — Verdadeiro ou Falso: Present Perfect vs Past Simple', 'Intermediate', 'Verifique se o tempo verbal combina com a expressão de tempo.', [
    { statement: 'I have visited Paris last summer.', correct: false, explanation: 'Com data fechada ("last summer"), use Past Simple: "I visited".' },
    { statement: 'She has just arrived from the airport.', correct: true, explanation: 'Correta: "just" indica ação muito recente.' },
    { statement: 'They have been waiting for an hour.', correct: true, explanation: 'Correta: Present Perfect Continuous enfatiza a duração.' },
    { statement: 'He have lost his wallet twice.', correct: false, explanation: 'Incorreta: com "he", usamos "has lost".' },
    { statement: 'Have you seen the new exhibition yet?', correct: true, explanation: 'Correta: pergunta com "yet" no final.' },
  ]),
  mkMatch('CEFR-B1.1 — Relacionar: Advérbios do Present Perfect', 'Intermediate', 'Associe cada palavra ao seu uso.', [
    ['Already', 'Aconteceu antes do esperado'],
    ['Yet', 'Ainda não / já? (fim da frase)'],
    ['Just', 'Aconteceu há poucos instantes'],
    ['Since', 'Ponto de início no tempo'],
    ['For', 'Duração / período total'],
  ]),
  mkOrder('CEFR-B1.1 — Monte a Frase: Experiências de Vida', 'Intermediate', 'Monte frases corretas no Present Perfect.', [
    { correct: 'I have never ridden a horse', translation: 'Eu nunca andei a cavalo' },
    { correct: 'She has already read that book', translation: 'Ela já leu aquele livro' },
    { correct: 'We have lived here for years', translation: 'Moramos aqui há anos' },
    { correct: 'Has he called you back yet ?', translation: 'Ele já retornou sua ligação?' },
  ]),

  // ── CEFR-B1.2 (+4 → 10) — Conditionals 1st/2nd e Passive Voice ──
  mkQuiz('CEFR-B1.2 — Quiz: Primeiro ou Segundo Condicional?', 'Intermediate', 'Identifique se a situação é real (1st) ou hipotética (2nd).', [
    { question: 'If it rains later, we ___ indoors.', translation: 'Se chover mais tarde, ficaremos dentro de casa.', options: ['will stay', 'would stay', 'stayed', 'staying'], correct: 'will stay', explanation: 'Possibilidade real → First Conditional (will).' },
    { question: 'If I ___ a million dollars, I would open a bookstore.', translation: 'Se eu ganhasse um milhão, abriria uma livraria.', options: ['had', 'have', 'will have', 'would have'], correct: 'had', explanation: 'Hipótese imaginária → Second Conditional (Past Simple).' },
    { question: 'What would you do if you ___ your passport abroad?', translation: 'O que faria se perdesse o passaporte no exterior?', options: ['lost', 'lose', 'will lose', 'losing'], correct: 'lost', explanation: 'Com "would", a cláusula com "if" usa passado.' },
    { question: 'The tickets ___ online two days ago.', translation: 'Os ingressos foram comprados online há dois dias.', options: ['were bought', 'bought', 'was bought', 'are bought'], correct: 'were bought', explanation: 'Voz passiva no passado plural: "were + V3".' },
  ]),
  mkTF('CEFR-B1.2 — Verdadeiro ou Falso: Passive Voice Cotidiana', 'Intermediate', 'Verifique se a voz passiva está bem formada.', [
    { statement: 'English is spoken in many countries.', correct: true, explanation: 'Correta: passiva no presente (is + V3).' },
    { statement: 'This cake was make by my grandmother.', correct: false, explanation: 'Incorreta: use o particípio "was made".' },
    { statement: 'If I were you, I would take that offer.', correct: true, explanation: 'Correta: conselho clássico no Second Conditional.' },
    { statement: 'The letter will sent tomorrow morning.', correct: false, explanation: 'Incorreta: falta o "be" — "will be sent".' },
    { statement: 'Our house was built in 1995.', correct: true, explanation: 'Correta: passiva no passado singular.' },
  ]),
  mkCards('CEFR-B1.2 — Flashcards: Particípios para Voz Passiva', 'Intermediate', 'Memorize os particípios (V3) mais usados:', [
    ['Build → Built', 'Construído', 'This bridge was built in 1980.'],
    ['Write → Written', 'Escrito', 'The song was written in London.'],
    ['Break → Broken', 'Quebrado', 'The window was broken by the wind.'],
    ['Send → Sent', 'Enviado', 'The invitations were sent yesterday.'],
    ['Choose → Chosen', 'Escolhido', 'She was chosen as team captain.'],
  ]),
  mkSpeak('CEFR-B1.2 — Pronúncia: Hipóteses no Dia a Dia', 'Intermediate', 'If I had more free time, I would learn to cook Japanese dishes.', 'Mantenha o ritmo suave entre "had more" e "would learn".'),

  // ── CEFR-B1.3 (10) — Past Continuous e Past Perfect ──
  mkQuiz('CEFR-B1.3 — Quiz: Past Simple vs Past Continuous', 'Intermediate', 'Complete narrativas combinando ação longa e interrupção.', [
    { question: 'I ___ dinner when the lights went out.', translation: 'Eu estava cozinhando quando a luz acabou.', options: ['was cooking', 'cooked', 'am cooking', 'cook'], correct: 'was cooking', explanation: 'Ação em andamento interrompida usa Past Continuous.' },
    { question: 'While they ___ to the airport, it started pouring.', translation: 'Enquanto iam para o aeroporto, começou a chover forte.', options: ['were driving', 'drove', 'was driving', 'drive'], correct: 'were driving', explanation: '"While" com "they" pede "were driving".' },
    { question: 'What ___ you doing at 9 PM yesterday?', translation: 'O que você estava fazendo ontem às 21h?', options: ['were', 'was', 'did', 'are'], correct: 'were', explanation: 'Pergunta no Past Continuous com "you".' },
    { question: 'She broke her glasses while she ___ soccer.', translation: 'Ela quebrou os óculos enquanto jogava futebol.', options: ['was playing', 'played', 'plays', 'is playing'], correct: 'was playing', explanation: 'Ação contínua no passado com "while".' },
  ]),
  mkQuiz('CEFR-B1.3 — Quiz: Past Perfect (O Passado do Passado)', 'Intermediate', 'Identifique qual ação aconteceu primeiro.', [
    { question: 'When we arrived, the movie ___ already started.', translation: 'Quando chegamos, o filme já tinha começado.', options: ['had', 'has', 'was', 'did'], correct: 'had', explanation: 'Past Perfect usa "had + particípio".' },
    { question: 'He realized he ___ his wallet at the café.', translation: 'Ele percebeu que tinha deixado a carteira no café.', options: ['had left', 'left', 'has left', 'leaves'], correct: 'had left', explanation: 'Ação anterior a "realized" → "had left".' },
    { question: 'By the time she woke up, her parents ___ breakfast.', translation: 'Quando ela acordou, os pais já tinham preparado o café.', options: ['had made', 'made', 'were making', 'have made'], correct: 'had made', explanation: '"By the time" costuma combinar com Past Perfect.' },
    { question: 'I had never seen snow until I ___ to Canada.', translation: 'Eu nunca tinha visto neve até ir ao Canadá.', options: ['went', 'had gone', 'go', 'gone'], correct: 'went', explanation: 'O segundo evento (mais recente) fica no Past Simple.' },
  ]),
  mkTF('CEFR-B1.3 — Verdadeiro ou Falso: Ordem dos Acontecimentos', 'Intermediate', 'Julgue se o tempo verbal reflete a cronologia correta.', [
    { statement: 'When I reached the station, the train had already left.', correct: true, explanation: 'Correta: o trem saiu antes de eu chegar.' },
    { statement: 'They was studying when I called.', correct: false, explanation: 'Incorreta: com "they", use "were studying".' },
    { statement: 'She felt nervous because she hadn\'t flown before.', correct: true, explanation: 'Correta: experiência anterior explicando o sentimento.' },
    { statement: 'While I walked, I was seeing an old friend.', correct: false, explanation: 'Incorreta: "see" é ação curta aqui; "While I was walking, I saw...".' },
    { statement: 'Had you eaten before the meeting began?', correct: true, explanation: 'Correta: pergunta no Past Perfect.' },
  ]),
  mkOrder('CEFR-B1.3 — Monte a Frase: Narrativas Completas', 'Intermediate', 'Ordene as palavras para contar cada história.', [
    { correct: 'I was sleeping when you called', translation: 'Eu estava dormindo quando você ligou' },
    { correct: 'The store had already closed early', translation: 'A loja já tinha fechado cedo' },
    { correct: 'While we waited it stopped raining', translation: 'Enquanto esperávamos parou de chover' },
    { correct: 'She forgot she had locked it', translation: 'Ela esqueceu que tinha trancado' },
  ]),
  mkMatch('CEFR-B1.3 — Relacionar: Conectores de Tempo', 'Intermediate', 'Associe cada conector ao seu uso típico.', [
    ['While', 'Acompanha ação longa (-ing)'],
    ['When', 'Introduz evento/interrupção'],
    ['By the time', 'Até o momento em que (Past Perfect)'],
    ['Already', 'Antes de outro fato passado'],
    ['Before', 'Antes de (ordem cronológica)'],
  ]),
  mkCards('CEFR-B1.3 — Flashcards: Irregulares Muito Usados no Past Perfect', 'Intermediate', 'Pratique os particípios (had + V3):', [
    ['Leave → Had left', 'Tinha deixado/saído', 'The bus had already left.'],
    ['Forget → Had forgotten', 'Tinha esquecido', 'I had forgotten the address.'],
    ['Eat → Had eaten', 'Tinha comido', 'We had already eaten dinner.'],
    ['See → Had seen', 'Tinha visto', 'She had seen that film twice.'],
    ['Lose → Had lost', 'Tinha perdido', 'He realized he had lost his keys.'],
  ]),
  mkQuiz('CEFR-B1.3 — Quiz: Mistério no Hotel', 'Intermediate', 'Complete a pequena história com o tempo verbal correto.', [
    { question: 'Sarah ___ her suitcase when she heard a knock.', translation: 'Sarah estava desfazendo a mala quando ouviu batidas.', options: ['was unpacking', 'unpacked', 'had unpacked', 'unpacks'], correct: 'was unpacking', explanation: 'Ação em progresso quando ocorreu a batida.' },
    { question: 'She opened the door, but nobody ___ there.', translation: 'Ela abriu a porta, mas não havia ninguém.', options: ['was', 'were', 'had been', 'is'], correct: 'was', explanation: 'Estado simples no passado singular: "nobody was".' },
    { question: 'Earlier that day, she ___ a gift at the front desk.', translation: 'Mais cedo naquele dia, ela tinha deixado um presente na recepção.', options: ['had left', 'left', 'was leaving', 'leaves'], correct: 'had left', explanation: 'Fato anterior à cena principal.' },
    { question: 'Suddenly, the receptionist called and apologized for the mix-up.', translation: 'Qual tempo verbal está em "called and apologized"?', options: ['Past Simple', 'Past Continuous', 'Past Perfect', 'Present Perfect'], correct: 'Past Simple', explanation: 'Ações sequenciais curtas ficam no Past Simple.' },
  ]),
  mkOrder('CEFR-B1.3 — Monte a Frase: O Que Aconteceu Primeiro?', 'Intermediate', 'Monte frases com "had" + particípio.', [
    { correct: 'He had never cooked pasta before', translation: 'Ele nunca tinha cozinhado massa antes' },
    { correct: 'We had finished dinner by eight', translation: 'Tínhamos terminado o jantar às oito' },
    { correct: 'They were laughing at the joke', translation: 'Eles estavam rindo da piada' },
    { correct: 'It was snowing all morning long', translation: 'Estava nevando a manhã inteira' },
  ]),
  mkWrite('CEFR-B1.3 — Escrita: Conte Um Imprevisto de Viagem ou Dia', 'Intermediate', 'Escreva uma história curta (4 a 6 frases) sobre um imprevisto usando pelo menos uma frase no Past Continuous e uma no Past Perfect.', 40, ['Use "I was ...ing when..."', 'Use "I realized I had..."'], 'Last winter I was walking to the bus stop when it suddenly started pouring. I tried to open my backpack, and I realized I had left my umbrella at home. People were running under the shop roofs to stay dry. Luckily, a kind neighbor had already called a taxi and offered to share the ride.'),
  mkSpeak('CEFR-B1.3 — Pronúncia: Sequência de Passado', 'Intermediate', 'When we reached the theater, the show had already begun.', 'Pratique a cadência entre Past Simple e Past Perfect.'),

  // ── CEFR-B1.4 (10) — Relative Clauses ──
  mkQuiz('CEFR-B1.4 — Quiz: Who, Which, Where e Whose', 'Intermediate', 'Escolha o pronome relativo correto.', [
    { question: 'The woman ___ teaches my French class is from Lyon.', translation: 'A mulher que dá minha aula de francês é de Lyon.', options: ['who', 'which', 'where', 'whose'], correct: 'who', explanation: '"Who" refere-se a pessoas.' },
    { question: 'That is the bakery ___ sells sourdough bread.', translation: 'Aquela é a padaria que vende pão de fermentação natural.', options: ['which', 'who', 'whose', 'whom'], correct: 'which', explanation: '"Which" (ou "that") refere-se a coisas e estabelecimentos.' },
    { question: 'Do you remember the park ___ we met?', translation: 'Você lembra do parque onde nos conhecemos?', options: ['where', 'which', 'who', 'whose'], correct: 'where', explanation: '"Where" refere-se a lugares.' },
    { question: 'I met an artist ___ paintings are displayed downtown.', translation: 'Conheci um artista cujas pinturas estão no centro.', options: ['whose', 'who', 'which', 'where'], correct: 'whose', explanation: '"Whose" expressa posse (dele/dela).' },
  ]),
  mkTF('CEFR-B1.4 — Verdadeiro ou Falso: Vírgulas em Relative Clauses', 'Intermediate', 'Julgue se o pronome relativo está correto.', [
    { statement: 'My brother, that lives in Tokyo, is coming home.', correct: false, explanation: 'Em orações explicativas (entre vírgulas), não se usa "that" — use "who".' },
    { statement: 'This is the phone which I bought last week.', correct: true, explanation: 'Correta: define qual telefone.' },
    { statement: 'The hotel where we stayed had a rooftop pool.', correct: true, explanation: 'Correta: "where" para lugar onde algo ocorreu.' },
    { statement: 'The girl whose bike was stolen called the police.', correct: true, explanation: 'Correta: posse com "whose".' },
    { statement: 'He is the waiter which brought our dessert.', correct: false, explanation: 'Incorreta: para pessoas, use "who" ou "that".' },
  ]),
  mkMatch('CEFR-B1.4 — Relacionar: Pronomes Relativos', 'Intermediate', 'Conecte cada pronome à sua função.', [
    ['Who', 'Refere-se a pessoas'],
    ['Which', 'Refere-se a objetos ou ideias'],
    ['Where', 'Refere-se a lugares'],
    ['Whose', 'Indica posse'],
    ['When', 'Refere-se a datas/momentos'],
  ]),
  mkOrder('CEFR-B1.4 — Monte a Frase: Unindo Duas Ideias', 'Intermediate', 'Construa frases complexas com pronomes relativos.', [
    { correct: 'The book which I read was great', translation: 'O livro que eu li foi ótimo' },
    { correct: 'She is the friend who helped me', translation: 'Ela é a amiga que me ajudou' },
    { correct: 'That is the town where I grew up', translation: 'Essa é a cidade onde cresci' },
    { correct: 'The dog whose tail is white smiled', translation: 'O cachorro cujo rabo é branco sorriu' },
  ]),
  mkCards('CEFR-B1.4 — Flashcards: Definindo Pessoas e Lugares', 'Intermediate', 'Frases modelo com Relative Clauses:', [
    ['A chef who...', 'Um chef que...', 'A chef who creates seasonal menus.'],
    ['A café where...', 'Um café onde...', 'A café where you can read quietly.'],
    ['A movie that...', 'Um filme que...', 'A movie that made everyone cry.'],
    ['A neighbor whose...', 'Um vizinho cujo...', 'A neighbor whose garden is gorgeous.'],
    ['A day when...', 'Um dia em que...', 'A day when everything went smoothly.'],
  ]),
  mkQuiz('CEFR-B1.4 — Quiz: Omissão do Pronome Relativo', 'Intermediate', 'Identifique em qual contexto o pronome relativo pode ser omitido.', [
    { question: 'The song ___ I heard on the radio is stuck in my head.', translation: 'A música que ouvi no rádio ficou na minha cabeça.', options: ['that / (omitido)', 'whose', 'where', 'who'], correct: 'that / (omitido)', explanation: 'Quando é objeto da oração, "that/which" pode ser omitido.' },
    { question: 'Summer is the season ___ most people go to the beach.', translation: 'Verão é a estação em que a maioria vai à praia.', options: ['when', 'who', 'whose', 'which'], correct: 'when', explanation: '"When" refere-se a tempo/estação.' },
    { question: 'London, ___ is very cosmopolitan, attracts millions of tourists.', translation: 'Londres, que é muito cosmopolita, atrai milhões.', options: ['which', 'that', 'who', 'where'], correct: 'which', explanation: 'Após vírgula com coisa/cidade como sujeito, use "which".' },
    { question: 'A nurse is someone ___ takes care of patients.', translation: 'Enfermeiro é alguém que cuida de pacientes.', options: ['who', 'which', 'where', 'whose'], correct: 'who', explanation: '"Who" define a profissão/pessoa.' },
  ]),
  mkOrder('CEFR-B1.4 — Monte a Frase: Oração Explicativa', 'Intermediate', 'Monte cada frase conectando sujeito e detalhe.', [
    { correct: 'My aunt who lives nearby loves cats', translation: 'Minha tia que mora perto ama gatos' },
    { correct: 'I lost the umbrella that you lent', translation: 'Perdi o guarda-chuva que você emprestou' },
    { correct: 'The city where we stayed felt safe', translation: 'A cidade onde ficamos parecia segura' },
    { correct: 'The year when I graduated was busy', translation: 'O ano em que me formei foi corrido' },
  ]),
  mkMatch('CEFR-B1.4 — Relacionar: Começo e Fim da Frase', 'Intermediate', 'Complete as definições de forma lógica.', [
    ['A tourist is a person...', 'who travels for pleasure.'],
    ['A library is a place...', 'where you can borrow books.'],
    ['A backpack is a bag...', 'which you carry on your shoulders.'],
    ['Winter is the season...', 'when days are shorter.'],
    ['A host is someone...', 'whose home welcomes guests.'],
  ]),
  mkWrite('CEFR-B1.4 — Escrita: Descreva Um Lugar Especial', 'Intermediate', 'Descreva um lugar, restaurante ou cidade especial usando "where", "which/that" e "who".', 35, ['Use "It is a place where..."', 'Inclua uma informação sobre as pessoas usando "who"'], 'My favorite weekend spot is a small café where locals meet for breakfast. It has a sunny patio which overlooks a quiet square. The owner, who bakes fresh cakes every morning, always remembers our names. It is the kind of place that immediately feels like home.'),
  mkSpeak('CEFR-B1.4 — Pronúncia: Orações Conectadas', 'Intermediate', 'The city where I grew up has a park that everyone loves.', 'Fale sem pausas rígidas entre "city" e "where".'),

  // ── CEFR-B1.5 (10) — Reported Speech ──
  mkQuiz('CEFR-B1.5 — Quiz: Say vs Tell', 'Intermediate', 'Escolha corretamente entre "said" e "told".', [
    { question: 'She ___ me that she was moving to Lisbon.', translation: 'Ela me disse que estava se mudando para Lisboa.', options: ['told', 'said', 'spoke', 'talk'], correct: 'told', explanation: 'Quando há objeto indireto ("me"), usamos "told".' },
    { question: 'He ___ that the flight was delayed.', translation: 'Ele disse que o voo estava atrasado.', options: ['said', 'told', 'asked', 'told to'], correct: 'said', explanation: 'Sem pessoa logo após o verbo, usamos "said".' },
    { question: 'They ___ us to wait in the lobby.', translation: 'Eles nos pediram para esperar no saguão.', options: ['told', 'said', 'say', 'speaking'], correct: 'told', explanation: 'Ordem/instrução: "told + pessoa + to + verbo".' },
    { question: 'What did the doctor ___?', translation: 'O que o médico disse?', options: ['say', 'tell', 'told', 'ask to'], correct: 'say', explanation: 'Sem mencionar para quem: "say".' },
  ]),
  mkQuiz('CEFR-B1.5 — Quiz: Backshift dos Tempos Verbais', 'Intermediate', 'Passe cada frase direta para o discurso indireto.', [
    { question: '"I am busy." → Anna said she ___ busy.', translation: 'Anna disse que estava ocupada.', options: ['was', 'is', 'were', 'had been'], correct: 'was', explanation: 'Present Simple (am) recua para Past Simple (was).' },
    { question: '"We will call you." → They said they ___ call me.', translation: 'Eles disseram que me ligariam.', options: ['would', 'will', 'did', 'had'], correct: 'would', explanation: '"Will" recua para "would".' },
    { question: '"I can swim well." → Tom told me he ___ swim well.', translation: 'Tom me disse que sabia nadar bem.', options: ['could', 'can', 'will', 'would'], correct: 'could', explanation: '"Can" recua para "could".' },
    { question: '"I have lost my keys." → She said she ___ lost her keys.', translation: 'Ela disse que tinha perdido as chaves.', options: ['had', 'has', 'have', 'was'], correct: 'had', explanation: 'Present Perfect recua para Past Perfect.' },
  ]),
  mkTF('CEFR-B1.5 — Verdadeiro ou Falso: Perguntas Indiretas', 'Intermediate', 'Julgue se a pergunta reportada está correta.', [
    { statement: 'He asked me where I lived.', correct: true, explanation: 'Correta: ordem afirmativa, sem "did".' },
    { statement: 'She asked where did I live.', correct: false, explanation: 'Incorreta: não inverta o auxiliar em pergunta indireta.' },
    { statement: 'They asked if I liked coffee.', correct: true, explanation: 'Correta: perguntas sim/não usam "if" ou "whether".' },
    { statement: 'She said me that she was hungry.', correct: false, explanation: 'Incorreta: use "She told me" ou "She said that".' },
    { statement: 'The teacher asked us to open our books.', correct: true, explanation: 'Correta: pedido indireto com "asked us to".' },
  ]),
  mkMatch('CEFR-B1.5 — Relacionar: Discurso Direto → Indireto', 'Intermediate', 'Associe cada mudança de tempo e expressão.', [
    ['Today', 'That day'],
    ['Tomorrow', 'The next day'],
    ['Yesterday', 'The day before'],
    ['Here', 'There'],
    ['This', 'That'],
  ]),
  mkOrder('CEFR-B1.5 — Monte a Frase: Recontando Uma Conversa', 'Intermediate', 'Ordene as frases no discurso indireto.', [
    { correct: 'She told me she was tired', translation: 'Ela me disse que estava cansada' },
    { correct: 'He said he would arrive soon', translation: 'Ele disse que chegaria logo' },
    { correct: 'They asked if I could help', translation: 'Eles perguntaram se eu podia ajudar' },
    { correct: 'Mom asked me to buy bread', translation: 'Mamãe me pediu para comprar pão' },
  ]),
  mkCards('CEFR-B1.5 — Flashcards: Verbos para Reportar', 'Intermediate', 'Vá além de "said":', [
    ['Promised to...', 'Prometeu...', 'He promised to return the book.'],
    ['Warned us not to...', 'Avisou-nos para não...', 'She warned us not to drive fast.'],
    ['Offered to...', 'Ofereceu-se para...', 'They offered to help with the bags.'],
    ['Advised me to...', 'Aconselhou-me a...', 'The guide advised me to arrive early.'],
    ['Refused to...', 'Recusou-se a...', 'He refused to cancel the trip.'],
  ]),
  mkQuiz('CEFR-B1.5 — Quiz: Reportando Pedidos e Conselhos', 'Intermediate', 'Complete cada frase corretamente.', [
    { question: '"Don\'t touch that!" → She told me ___ that.', translation: 'Ela me disse para não tocar nisso.', options: ['not to touch', 'to not touch', 'don\'t touch', 'no touching'], correct: 'not to touch', explanation: 'Negativa no infinitivo: "not to + verbo".' },
    { question: '"Are you free tonight?" → He asked ___ I was free that night.', translation: 'Ele perguntou se eu estava livre naquela noite.', options: ['if', 'that', 'did', 'do'], correct: 'if', explanation: 'Pergunta de sim/não usa "if / whether".' },
    { question: '"We visited Rome last year." → They said they ___ Rome the year before.', translation: 'Eles disseram que tinham visitado Roma no ano anterior.', options: ['had visited', 'visited', 'have visited', 'visit'], correct: 'had visited', explanation: 'Past Simple geralmente recua para Past Perfect.' },
    { question: '"Please stay calm." → The pilot asked passengers ___ calm.', translation: 'O piloto pediu aos passageiros que ficassem calmos.', options: ['to stay', 'stay', 'staying', 'stayed'], correct: 'to stay', explanation: 'Pedido educado: "ask + pessoa + to + verbo".' },
  ]),
  mkOrder('CEFR-B1.5 — Monte a Frase: Recados do Dia a Dia', 'Intermediate', 'Monte cada recado corretamente.', [
    { correct: 'She asked where the bank was', translation: 'Ela perguntou onde era o banco' },
    { correct: 'He promised to call back later', translation: 'Ele prometeu ligar de volta depois' },
    { correct: 'They said they had enjoyed dinner', translation: 'Disseram que tinham gostado do jantar' },
    { correct: 'She told him not to worry', translation: 'Ela disse para ele não se preocupar' },
  ]),
  mkWrite('CEFR-B1.5 — Escrita: Conte Uma Conversa Recente', 'Intermediate', 'Resuma uma conversa que você teve recentemente com um amigo ou colega usando "said", "told me" e "asked if".', 35, ['Inclua ao menos 3 frases no discurso indireto', 'Lembre-se do recuo verbal (am → was, will → would)'], 'Yesterday I chatted with my friend Lucas. He told me that he was planning a trip to southern Brazil next month. He said he would stay in a small town near the mountains and asked if I wanted to join him. I told him I would check my schedule and let him know soon.'),
  mkSpeak('CEFR-B1.5 — Pronúncia: Reportando Falas', 'Intermediate', 'She told me that she had already booked the flight to Madrid.', 'Mantenha o foco em "told me" e "had already booked".'),

  // ── CEFR-B1.6 (10) — Gerunds e Infinitives ──
  mkQuiz('CEFR-B1.6 — Quiz: -ing ou to + verbo?', 'Intermediate', 'Escolha a forma verbal correta após cada verbo.', [
    { question: 'I really enjoy ___ on rainy afternoons.', translation: 'Eu gosto muito de cozinhar em tardes chuvosas.', options: ['cooking', 'to cook', 'cook', 'cooked'], correct: 'cooking', explanation: '"Enjoy" pede sempre gerúndio (-ing).' },
    { question: 'We decided ___ a smaller apartment.', translation: 'Decidimos alugar um apartamento menor.', options: ['to rent', 'renting', 'rent', 'rented'], correct: 'to rent', explanation: '"Decide" pede infinitivo (to + verbo).' },
    { question: 'Would you mind ___ the window?', translation: 'Você se importaria de abrir a janela?', options: ['opening', 'to open', 'open', 'opened'], correct: 'opening', explanation: '"Mind" é sempre seguido de -ing.' },
    { question: 'She promised ___ early tomorrow.', translation: 'Ela prometeu chegar cedo amanhã.', options: ['to arrive', 'arriving', 'arrive', 'arrived'], correct: 'to arrive', explanation: '"Promise" exige "to + verbo".' },
  ]),
  mkQuiz('CEFR-B1.6 — Quiz: Preposições e Mudança de Sentido', 'Intermediate', 'Atenção especial às preposições e aos verbos stop/remember.', [
    { question: 'He is good at ___ stories.', translation: 'Ele é bom em contar histórias.', options: ['telling', 'to tell', 'tell', 'told'], correct: 'telling', explanation: 'Após preposição ("at", "in", "of"), use -ing.' },
    { question: 'We stopped ___ some coffee during the road trip.', translation: 'Paramos para comprar café durante a viagem.', options: ['to buy', 'buying', 'buy', 'bought'], correct: 'to buy', explanation: '"Stop to + verbo" significa parar outra coisa para fazer isso.' },
    { question: 'Please remember ___ the door when you leave.', translation: 'Por favor lembre-se de trancar a porta ao sair.', options: ['to lock', 'locking', 'lock', 'locked'], correct: 'to lock', explanation: '"Remember to" refere-se a uma tarefa futura.' },
    { question: '___ every day helps you feel energized.', translation: 'Caminhar todos os dias ajuda você a ter energia.', options: ['Walking', 'To walking', 'Walk', 'Walked'], correct: 'Walking', explanation: 'Verbo como sujeito da frase fica no gerúndio (-ing).' },
  ]),
  mkTF('CEFR-B1.6 — Verdadeiro ou Falso: Padrões -ing / to', 'Intermediate', 'Julgue se cada frase está gramaticalmente certa.', [
    { statement: 'I look forward to seeing you soon.', correct: true, explanation: 'Correta: em "look forward to", o "to" é preposição → -ing!' },
    { statement: 'She suggested to go to the beach.', correct: false, explanation: 'Incorreta: "suggest" pede -ing → "suggested going".' },
    { statement: 'They managed to finish before sunset.', correct: true, explanation: 'Correta: "manage" pede infinitivo (to finish).' },
    { statement: 'He avoided to answer the question.', correct: false, explanation: 'Incorreta: "avoid" pede -ing → "avoided answering".' },
    { statement: 'Learning a new language takes patience.', correct: true, explanation: 'Correta: gerúndio como sujeito da frase.' },
  ]),
  mkMatch('CEFR-B1.6 — Relacionar: Grupo -ing vs Grupo to', 'Intermediate', 'Conecte cada verbo ao padrão que ele exige.', [
    ['Enjoy / Avoid', 'Seguido de -ing'],
    ['Decide / Plan', 'Seguido de to + verbo'],
    ['Finish / Mind', 'Seguido de -ing'],
    ['Promise / Hope', 'Seguido de to + verbo'],
    ['Thank you for...', 'Seguido de -ing'],
  ]),
  mkOrder('CEFR-B1.6 — Monte a Frase: Gerúndio e Infinitivo', 'Intermediate', 'Monte cada frase na ordem correta.', [
    { correct: 'I enjoy listening to live music', translation: 'Eu gosto de ouvir música ao vivo' },
    { correct: 'She plans to study abroad soon', translation: 'Ela planeja estudar fora em breve' },
    { correct: 'We avoided driving in heavy traffic', translation: 'Evitamos dirigir no trânsito pesado' },
    { correct: 'He offered to drive us home', translation: 'Ele se ofereceu para nos levar' },
  ]),
  mkCards('CEFR-B1.6 — Flashcards: Expressões Comuns com -ing', 'Intermediate', 'Fórmulas automáticas do inglês natural:', [
    ['Look forward to + -ing', 'Ansioso para...', 'I look forward to meeting you.'],
    ['Be interested in + -ing', 'Ter interesse em...', 'She is interested in painting.'],
    ['Be tired of + -ing', 'Cansado de...', 'I am tired of waiting.'],
    ['Give up + -ing', 'Desistir de...', 'Don\'t give up practicing!'],
    ['Keep + -ing', 'Continuar fazendo...', 'Keep smiling and trying!'],
  ]),
  mkQuiz('CEFR-B1.6 — Quiz: Adjetivos e Infinitivo', 'Intermediate', 'Complete as frases com naturalidade.', [
    { question: 'It is important ___ enough water daily.', translation: 'É importante beber água suficiente.', options: ['to drink', 'drinking', 'drink', 'drank'], correct: 'to drink', explanation: 'Após "It is + adjetivo", usamos "to + verbo".' },
    { question: 'I can\'t afford ___ a new car right now.', translation: 'Não posso pagar por um carro novo agora.', options: ['to buy', 'buying', 'buy', 'bought'], correct: 'to buy', explanation: '"Afford" exige "to + verbo".' },
    { question: 'She keeps ___ her phone on the table.', translation: 'Ela continua esquecendo o celular na mesa.', options: ['leaving', 'to leave', 'leave', 'left'], correct: 'leaving', explanation: '"Keep" pede gerúndio (-ing).' },
    { question: 'Don\'t forget ___ your charger.', translation: 'Não esqueça de levar seu carregador.', options: ['to bring', 'bringing', 'bring', 'brought'], correct: 'to bring', explanation: '"Forget to" lembra de uma tarefa.' },
  ]),
  mkOrder('CEFR-B1.6 — Monte a Frase: Hábitos e Planos', 'Intermediate', 'Organize corretamente.', [
    { correct: 'Swimming is great exercise for everyone', translation: 'Nadar é um ótimo exercício para todos' },
    { correct: 'It is easy to get lost', translation: 'É fácil se perder' },
    { correct: 'He finished painting the living room', translation: 'Ele terminou de pintar a sala' },
    { correct: 'They hope to visit Japan someday', translation: 'Eles esperam visitar o Japão um dia' },
  ]),
  mkWrite('CEFR-B1.6 — Escrita: Seus Hobbies e Metas', 'Intermediate', 'Escreva 4 frases falando sobre o que você gosta de fazer ("enjoy + -ing"), algo que evita ("avoid + -ing") e duas coisas que planeja fazer ("plan/hope to").', 35, ['Inclua ao menos 2 verbos com -ing', 'Inclua ao menos 2 verbos com to + verbo'], 'I enjoy riding my bike along the park and listening to podcasts. I usually avoid going out when the weather is too hot. This year, I plan to save money for a coastal trip, and I hope to improve my speaking skills by practicing every day.'),
  mkSpeak('CEFR-B1.6 — Pronúncia: Look Forward To', 'Intermediate', 'I really enjoy learning new things, and I look forward to meeting your team.', 'Fale naturalmente sem pausar em "look forward to meeting".'),

  // ── CEFR-B1.7 (5) — Modais Intermediários e Used To ──
  mkQuiz('CEFR-B1.7 — Quiz: Might, May, Used To e Had Better', 'Intermediate', 'Escolha o modal ideal para cada contexto.', [
    { question: 'Bring a coat; it ___ rain this evening.', translation: 'Leve um casaco; pode chover hoje à noite.', options: ['might', 'used to', 'must to', 'ought'], correct: 'might', explanation: '"Might" expressa possibilidade.' },
    { question: 'I ___ live in a small village when I was a child.', translation: 'Eu costumava morar em uma vila pequena.', options: ['used to', 'use to', 'am used', 'might'], correct: 'used to', explanation: 'Hábito passado que mudou: "used to + verbo".' },
    { question: 'Did you ___ play video games after school?', translation: 'Você costumava jogar videogame depois da escola?', options: ['use to', 'used to', 'using to', 'uses to'], correct: 'use to', explanation: 'Com "Did", o "used" perde o "d" → "use to".' },
    { question: 'We ___ hurry or we will miss the train.', translation: 'É melhor nos apressarmos ou perderemos o trem.', options: ['had better', 'used to', 'might to', 'would better'], correct: 'had better', explanation: '"Had better" indica alerta/conselho urgente.' },
  ]),
  mkTF('CEFR-B1.7 — Verdadeiro ou Falso: Used To e Possibilidade', 'Intermediate', 'Avalie cada afirmação.', [
    { statement: 'She might be stuck in traffic.', correct: true, explanation: 'Correta: dedução de possibilidade.' },
    { statement: 'I didn\'t used to drink coffee.', correct: false, explanation: 'Incorreta: com "didn\'t", o certo é "didn\'t use to".' },
    { statement: 'You ought to apologize for being late.', correct: true, explanation: 'Correta: "ought to" equivale a "should".' },
    { statement: 'He used to living near the beach.', correct: false, explanation: 'Incorreta: para hábito passado use "used to live".' },
    { statement: 'May I open the window?', correct: true, explanation: 'Correta: pedido formal/educado de permissão.' },
  ]),
  mkOrder('CEFR-B1.7 — Monte a Frase: Passado e Possibilidades', 'Intermediate', 'Ordene as palavras.', [
    { correct: 'I used to walk to school', translation: 'Eu costumava ir a pé para a escola' },
    { correct: 'They might arrive a bit late', translation: 'Eles podem chegar um pouco atrasados' },
    { correct: 'We had better leave right now', translation: 'É melhor sairmos agora mesmo' },
    { correct: 'She didn\'t use to like tea', translation: 'Ela não costumava gostar de chá' },
  ]),
  mkMatch('CEFR-B1.7 — Relacionar: Funções dos Modais', 'Intermediate', 'Ligue a frase ao seu significado.', [
    ['It might snow tonight.', 'Possibilidade'],
    ['I used to swim daily.', 'Hábito antigo'],
    ['You ought to rest.', 'Recomendação'],
    ['You had better call her.', 'Conselho urgente'],
    ['May I sit here?', 'Pedido educado'],
  ]),
  mkWrite('CEFR-B1.7 — Escrita: Como Sua Rotina Mudou', 'Intermediate', 'Escreva 4 frases comparando algo que você costumava fazer ("used to") com o que você faz hoje e algo que pode fazer no futuro ("might").', 30, ['Use "used to" na afirmativa', 'Use "might" para um plano incerto'], 'When I was younger, I used to stay up very late and skip breakfast. Nowadays, I wake up earlier and enjoy healthy meals. Next weekend I might visit a new museum in the city center if the weather stays pleasant.'),

  // ── CEFR-B1.8 (5) — Opiniões, Convites e Reuniões ──
  mkQuiz('CEFR-B1.8 — Quiz: Conversação Natural B1', 'Intermediate', 'Escolha a resposta mais educada e natural.', [
    { question: 'How about ___ to the new Italian place tonight?', translation: 'Que tal ir ao novo restaurante italiano hoje?', options: ['going', 'go', 'to go', 'went'], correct: 'going', explanation: '"How about" é sempre seguido de verbo-ing.' },
    { question: 'I agree with you ___ some extent.', translation: 'Concordo com você até certo ponto.', options: ['to', 'in', 'on', 'for'], correct: 'to', explanation: 'Expressão fixa: "to some extent".' },
    { question: 'Could we ___ our appointment to Friday?', translation: 'Poderíamos reagendar nosso horário para sexta?', options: ['reschedule', 'remember', 'repeat', 'return'], correct: 'reschedule', explanation: '"Reschedule" significa reagendar.' },
    { question: 'From my point of ___, walking is healthier than driving.', translation: 'Do meu ponto de vista, caminhar é mais saudável.', options: ['view', 'look', 'mind', 'thought'], correct: 'view', explanation: 'Expressão fixa: "From my point of view".' },
  ]),
  mkMatch('CEFR-B1.8 — Relacionar: Expressões de Diálogo', 'Intermediate', 'Conecte cada expressão à situação.', [
    ['That\'s a fair point.', 'Concordar com educação'],
    ['I see what you mean, but...', 'Discordar suavemente'],
    ['How about Friday afternoon?', 'Sugerir horário'],
    ['Could you repeat that, please?', 'Pedir esclarecimento'],
    ['Thanks for bringing that up.', 'Agradecer por levantar um tema'],
  ]),
  mkCards('CEFR-B1.8 — Flashcards: Convites e Opiniões', 'Intermediate', 'Pratique em voz alta:', [
    ['In my opinion...', 'Na minha opinião...', 'In my opinion, morning classes work best.'],
    ['Why don\'t we...?', 'Por que não...?', 'Why don\'t we meet at the park?'],
    ['Sounds good to me!', 'Parece ótimo para mim!', 'Five o\'clock? Sounds good to me!'],
    ['I\'m afraid I can\'t.', 'Infelizmente não posso.', 'I\'m afraid I can\'t make it tonight.'],
    ['Let\'s stay in touch.', 'Vamos manter contato.', 'Great talking to you — let\'s stay in touch!'],
  ]),
  mkOrder('CEFR-B1.8 — Monte a Frase: Reagendamento e Opinião', 'Intermediate', 'Monte frases úteis para o dia a dia.', [
    { correct: 'How about meeting for coffee tomorrow ?', translation: 'Que tal nos encontrarmos para um café amanhã?' },
    { correct: 'In my view this works better', translation: 'Na minha visão isso funciona melhor' },
    { correct: 'Could we move our call slightly ?', translation: 'Poderíamos mudar nossa ligação um pouco?' },
    { correct: 'I agree with your main idea', translation: 'Concordo com sua ideia principal' },
  ]),
  mkSpeak('CEFR-B1.8 — Pronúncia: Concordando e Sugerindo', 'Intermediate', 'That is a fair point, and how about testing your idea next week?', 'Treine fluidez e entonação amigável.'),
];
