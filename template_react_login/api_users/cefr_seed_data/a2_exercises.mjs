import { mkQuiz, mkTF, mkOrder, mkMatch, mkCards, mkWrite, mkSpeak } from './helpers.mjs';

// 40 novas atividades de Nível A2 (inglês geral)
// +5 em B2.3, +5 em B2.4, +5 em B3.1, +5 em B3.2, +10 em CEFR-A2.7, +10 em CEFR-A2.8
export const A2_EXERCISES = [
  // ── B2.3 (+5 → 10) — Advérbios de Frequência ──
  mkQuiz('B2.3 — Quiz: Posição de Always, Usually e Never', 'Elementary', 'Escolha a frase correta usando advérbios de frequência no cotidiano.', [
    { question: 'She ___ late for her yoga class.', translation: 'Ela nunca chega atrasada para a aula de yoga.', options: ['is never', 'never is', 'not never is', 'never are'], correct: 'is never', explanation: 'Com o verbo to be, o advérbio vem DEPOIS de am/is/are.' },
    { question: 'We ___ coffee after lunch.', translation: 'Nós geralmente tomamos café depois do almoço.', options: ['usually drink', 'drink usually', 'usually drinks', 'are usually drink'], correct: 'usually drink', explanation: 'Com verbos comuns, o advérbio vem ANTES do verbo principal.' },
    { question: '___ do you go to the cinema?', translation: 'Com que frequência você vai ao cinema?', options: ['How often', 'How many', 'How much', 'How long'], correct: 'How often', explanation: 'Usamos "How often" para perguntar a frequência.' },
    { question: 'They travel abroad ___ a year.', translation: 'Eles viajam para o exterior duas vezes por ano.', options: ['twice', 'two', 'second', 'double'], correct: 'twice', explanation: '"Twice a year" significa duas vezes por ano.' },
  ]),
  mkTF('B2.3 — Verdadeiro ou Falso: Hábitos e Rotina', 'Elementary', 'Marque se cada frase está gramaticalmente correta.', [
    { statement: 'I always brush my teeth before bed.', correct: true, explanation: 'Correta: "always" vem antes do verbo comum "brush".' },
    { statement: 'He drinks always tea in the morning.', correct: false, explanation: 'Incorreta: o certo é "He always drinks tea".' },
    { statement: 'We are rarely tired on Sunday mornings.', correct: true, explanation: 'Correta: com "are", o advérbio vem depois.' },
    { statement: 'She don\'t never eat fast food.', correct: false, explanation: 'Incorreta: não use dupla negativa em inglês; use "She never eats".' },
    { statement: 'How often does Marco visit his parents?', correct: true, explanation: 'Correta: estrutura certa com "does" + verbo base.' },
  ]),
  mkOrder('B2.3 — Monte a Frase: Rotina com Frequência', 'Elementary', 'Organize as palavras na ordem correta.', [
    { correct: 'I usually walk to work', translation: 'Eu geralmente vou caminhando para o trabalho' },
    { correct: 'She is always very friendly', translation: 'Ela é sempre muito amigável' },
    { correct: 'We sometimes cook Italian food', translation: 'Às vezes cozinhamos comida italiana' },
    { correct: 'He rarely watches TV at night', translation: 'Ele raramente assiste TV à noite' },
  ]),
  mkMatch('B2.3 — Relacionar: Expressões de Frequência', 'Elementary', 'Relacione a expressão em inglês com seu significado.', [
    ['Once a week', 'Uma vez por semana'],
    ['Twice a month', 'Duas vezes por mês'],
    ['Every other day', 'Dia sim, dia não'],
    ['Hardly ever', 'Quase nunca'],
    ['All the time', 'O tempo todo'],
  ]),
  mkSpeak('B2.3 — Pronúncia: Falando Sobre Seus Hábitos', 'Elementary', 'I usually wake up at seven and I never skip breakfast.', 'Ouça e leia em voz alta enfatizando "usually" e "never".'),

  // ── B2.4 (+5 → 10) — Present Simple vs Present Continuous ──
  mkQuiz('B2.4 — Quiz: Agora ou Rotina?', 'Elementary', 'Escolha entre Present Simple (rotina) e Present Continuous (agora).', [
    { question: 'Listen! Someone ___ at the door.', translation: 'Escute! Alguém está batendo na porta.', options: ['is knocking', 'knocks', 'knocked', 'knock'], correct: 'is knocking', explanation: '"Listen!" indica uma ação acontecendo agora.' },
    { question: 'My brother ___ in São Paulo, but he is visiting Recife today.', translation: 'Meu irmão mora em SP, mas está visitando Recife hoje.', options: ['lives', 'is living', 'live', 'living'], correct: 'lives', explanation: 'Fatos permanentes usam Present Simple ("lives").' },
    { question: 'Right now, I ___ a sandwich for lunch.', translation: 'Agora mesmo, estou fazendo um sanduíche.', options: ['am making', 'make', 'makes', 'made'], correct: 'am making', explanation: '"Right now" pede Present Continuous.' },
    { question: 'Water ___ at 100 degrees Celsius.', translation: 'A água ferve a 100 graus Celsius.', options: ['boils', 'is boiling', 'boil', 'are boiling'], correct: 'boils', explanation: 'Verdades universais usam Present Simple.' },
  ]),
  mkMatch('B2.4 — Relacionar: Marcadores de Tempo', 'Elementary', 'Associe cada expressão ao tempo verbal correto.', [
    ['Every morning', 'Present Simple (rotina)'],
    ['Right now', 'Present Continuous (agora)'],
    ['On weekends', 'Present Simple (hábito)'],
    ['At the moment', 'Present Continuous (temporário)'],
    ['This week only', 'Present Continuous (situação temporária)'],
  ]),
  mkCards('B2.4 — Flashcards: Verbos de Estado (Stative Verbs)', 'Elementary', 'Verbos que geralmente não vão para -ing:', [
    ['Know', 'Saber / Conhecer', 'I know the answer.'],
    ['Like', 'Gostar', 'She likes classical music.'],
    ['Need', 'Precisar', 'We need more milk.'],
    ['Understand', 'Entender', 'Do you understand me?'],
    ['Want', 'Querer', 'They want to rest.'],
  ]),
  mkOrder('B2.4 — Monte a Frase: Present Continuous no Dia a Dia', 'Elementary', 'Monte frases sobre ações temporárias e atuais.', [
    { correct: 'She is reading a great novel', translation: 'Ela está lendo um ótimo romance' },
    { correct: 'We are planning a weekend trip', translation: 'Estamos planejando uma viagem de fim de semana' },
    { correct: 'The children are playing outside', translation: 'As crianças estão brincando lá fora' },
    { correct: 'I am learning to play guitar', translation: 'Estou aprendendo a tocar violão' },
  ]),
  mkTF('B2.4 — Verdadeiro ou Falso: Ação Atual vs Permanente', 'Elementary', 'Avalie se a escolha do tempo verbal está correta.', [
    { statement: 'I am knowing your sister very well.', correct: false, explanation: '"Know" é verbo de estado; o certo é "I know".' },
    { statement: 'He is working from home this week.', correct: true, explanation: 'Correta: situação temporária esta semana.' },
    { statement: 'Do you wait for the bus right now?', correct: false, explanation: 'Incorreta: use "Are you waiting for the bus right now?".' },
    { statement: 'The museum opens at 9 AM every day.', correct: true, explanation: 'Correta: horário fixo usa Present Simple.' },
    { statement: 'Look, the train is arriving!', correct: true, explanation: 'Correta: ação visível acontecendo agora.' },
  ]),

  // ── B3.1 (+5 → 10) — Past Simple (Was / Were) ──
  mkQuiz('B3.1 — Quiz: Was, Were, Wasn\'t e Weren\'t', 'Elementary', 'Complete as frases sobre situações no passado.', [
    { question: 'Where ___ you last night?', translation: 'Onde você estava ontem à noite?', options: ['were', 'was', 'are', 'did'], correct: 'were', explanation: 'Com "you", usamos sempre "were".' },
    { question: 'The hotel ___ clean, so we checked out early.', translation: 'O hotel não estava limpo, então saímos cedo.', options: ['wasn\'t', 'weren\'t', 'isn\'t', 'didn\'t'], correct: 'wasn\'t', explanation: '"The hotel" (singular) pede "wasn\'t".' },
    { question: '___ the tickets expensive?', translation: 'Os ingressos eram caros?', options: ['Were', 'Was', 'Did', 'Are'], correct: 'Were', explanation: '"Tickets" está no plural, então usamos "Were".' },
    { question: 'I ___ at the beach yesterday because it rained.', translation: 'Eu não estava na praia ontem porque choveu.', options: ['wasn\'t', 'weren\'t', 'am not', 'didn\'t be'], correct: 'wasn\'t', explanation: 'Com "I", usamos "was / wasn\'t".' },
  ]),
  mkTF('B3.1 — Verdadeiro ou Falso: Regras de Was e Were', 'Elementary', 'Verifique se as frases no passado estão certas.', [
    { statement: 'My parents were in Italy in 2019.', correct: true, explanation: 'Correta: "My parents" é plural → "were".' },
    { statement: 'She were happy with the birthday gift.', correct: false, explanation: 'Incorreta: com "she", usamos "was".' },
    { statement: 'There was many people at the park.', correct: false, explanation: 'Incorreta: com "many people" (plural), use "There were".' },
    { statement: 'Was it cold in London last winter?', correct: true, explanation: 'Correta: pergunta no passado com "it" → "Was it".' },
    { statement: 'We wasn\'t ready for the quiz.', correct: false, explanation: 'Incorreta: com "we", use "weren\'t".' },
  ]),
  mkOrder('B3.1 — Monte a Frase: Perguntas com Was e Were', 'Elementary', 'Ordene corretamente cada pergunta sobre o passado.', [
    { correct: 'Was the movie interesting ?', translation: 'O filme foi interessante?' },
    { correct: 'Were your friends at home ?', translation: 'Seus amigos estavam em casa?' },
    { correct: 'Where was the key yesterday ?', translation: 'Onde estava a chave ontem?' },
    { correct: 'They were very tired today', translation: 'Eles estavam muito cansados hoje' },
  ]),
  mkWrite('B3.1 — Escrita: Onde Você Estava no Último Sábado?', 'Elementary', 'Escreva um pequeno parágrafo dizendo onde você estava no último sábado, com quem estava e como estava o clima. Use "was" e "were".', 25, ['Use "I was..." e "We were..."', 'Inclua uma frase negativa com "wasn\'t" ou "weren\'t"'], 'Last Saturday I was at the park with my family. The weather was sunny and warm. My cousins were there too, and we were very happy. The park wasn\'t crowded, so it was a relaxing afternoon.'),
  mkSpeak('B3.1 — Pronúncia: Passado com Was e Were', 'Elementary', 'The concert was amazing, and my friends were excited.', 'Fale com ritmo natural conectando "was amazing".'),

  // ── B3.2 (+5 → 10) — Verbos Regulares (-ED) ──
  mkQuiz('B3.2 — Quiz: Grafia dos Verbos Regulares (-ED)', 'Elementary', 'Escolha a forma correta no passado regular.', [
    { question: 'Yesterday we ___ our grandparents.', translation: 'Ontem nós visitamos nossos avós.', options: ['visited', 'visitted', 'visitied', 'visit'], correct: 'visited', explanation: 'Verbo regular simples: acrescenta-se -ed.' },
    { question: 'She ___ English for three hours.', translation: 'Ela estudou inglês por três horas.', options: ['studied', 'studyed', 'studid', 'studies'], correct: 'studied', explanation: 'Consoante + y vira -ied ("studied").' },
    { question: 'The bus ___ in front of the bakery.', translation: 'O ônibus parou em frente à padaria.', options: ['stopped', 'stoped', 'stopd', 'stops'], correct: 'stopped', explanation: 'Verbo CVC (stop) dobra a consoante final: "stopped".' },
    { question: 'We ___ a comedy movie last night.', translation: 'Assistimos a uma comédia ontem à noite.', options: ['watched', 'watcht', 'watching', 'watches'], correct: 'watched', explanation: '"Watch" recebe -ed no passado.' },
  ]),
  mkMatch('B3.2 — Relacionar: Presente e Passado Regular', 'Elementary', 'Conecte o verbo no presente à forma correta no passado.', [
    ['Try', 'Tried'],
    ['Plan', 'Planned'],
    ['Arrive', 'Arrived'],
    ['Enjoy', 'Enjoyed'],
    ['Clean', 'Cleaned'],
  ]),
  mkCards('B3.2 — Flashcards: Pronúncia do -ED (/t/, /d/, /ɪd/)', 'Elementary', 'Memorize o som final de cada verbo:', [
    ['Worked', 'Som /t/ (sem sílaba extra)', 'I worked until five.'],
    ['Played', 'Som /d/ (sem sílaba extra)', 'They played soccer.'],
    ['Wanted', 'Som /ɪd/ (uma sílaba extra)', 'She wanted some tea.'],
    ['Needed', 'Som /ɪd/ (uma sílaba extra)', 'We needed a map.'],
    ['Walked', 'Som /t/ (sem sílaba extra)', 'He walked to school.'],
  ]),
  mkOrder('B3.2 — Monte a Frase: Atividades de Ontem', 'Elementary', 'Monte frases no passado com verbos regulares.', [
    { correct: 'She cooked dinner for everyone', translation: 'Ela cozinhou o jantar para todos' },
    { correct: 'We listened to music together', translation: 'Ouvimos música juntos' },
    { correct: 'He called his sister yesterday', translation: 'Ele ligou para a irmã ontem' },
    { correct: 'They arrived at the airport', translation: 'Eles chegaram ao aeroporto' },
  ]),
  mkWrite('B3.2 — Escrita: Três Coisas Que Você Fez Ontem', 'Elementary', 'Escreva 3 a 4 frases contando o que você fez ontem usando verbos regulares no passado (-ed).', 25, ['Use verbos como worked, cooked, studied, watched, walked', 'Use "Yesterday" ou "Last night"'], 'Yesterday I walked in the morning and cooked lunch at home. In the afternoon, I studied English for thirty minutes. At night, I watched a nice movie with my family and cleaned the kitchen.'),

  // ── CEFR-A2.7 (10) — Futuro com Will e Going To ──
  mkQuiz('CEFR-A2.7 — Quiz: Going To para Planos', 'Elementary', 'Complete com a forma correta de "be going to".', [
    { question: 'Next summer, we ___ to the mountains.', translation: 'No próximo verão, vamos para as montanhas.', options: ['are going to travel', 'going to travel', 'is going to travel', 'will going to travel'], correct: 'are going to travel', explanation: 'Com "we", usamos "are going to" + verbo base.' },
    { question: 'Look at the sky! It ___ rain soon.', translation: 'Olhe o céu! Vai chover em breve.', options: ['is going to', 'are going to', 'will to', 'go to'], correct: 'is going to', explanation: 'Evidência visível no presente pede "is going to".' },
    { question: '___ she going to study medicine?', translation: 'Ela vai estudar medicina?', options: ['Is', 'Are', 'Does', 'Will'], correct: 'Is', explanation: 'Pergunta com "she" começa com "Is".' },
    { question: 'I ___ buy a new laptop this month.', translation: 'Eu não vou comprar um notebook novo este mês.', options: ['am not going to', 'not going to', 'don\'t going to', 'isn\'t going to'], correct: 'am not going to', explanation: 'Negativa com "I": "am not going to".' },
  ]),
  mkQuiz('CEFR-A2.7 — Quiz: Will vs Going To', 'Elementary', 'Escolha a opção mais natural para cada situação.', [
    { question: 'The doorbell is ringing! — I ___ get it.', translation: 'A campainha está tocando! — Eu atendo.', options: ['will', 'am going to', 'going to', 'do'], correct: 'will', explanation: 'Decisão tomada no momento da fala usa "will".' },
    { question: 'We bought the tickets yesterday. We ___ fly to Lisbon.', translation: 'Compramos as passagens ontem. Vamos voar para Lisboa.', options: ['are going to', 'will to', 'go to', 'would'], correct: 'are going to', explanation: 'Plano já organizado usa "going to".' },
    { question: 'Don\'t worry, I ___ forget your birthday.', translation: 'Não se preocupe, não vou esquecer seu aniversário.', options: ['won\'t', 'don\'t', 'am not', 'wasn\'t'], correct: 'won\'t', explanation: 'Promessa negativa usa "won\'t" (will not).' },
    { question: 'I think people ___ drive more electric cars in 2035.', translation: 'Acho que as pessoas vão dirigir mais carros elétricos.', options: ['will', 'are going', 'going to', 'does'], correct: 'will', explanation: 'Opiniões/previsões com "I think" usam "will".' },
  ]),
  mkTF('CEFR-A2.7 — Verdadeiro ou Falso: Regras do Futuro', 'Elementary', 'Julgue se cada frase sobre o futuro está correta.', [
    { statement: 'She will to visit us tomorrow.', correct: false, explanation: 'Nunca use "to" depois de "will". O certo é "She will visit".' },
    { statement: 'We are going to have dinner at 8 PM.', correct: true, explanation: 'Correta: plano com "are going to" + verbo base.' },
    { statement: 'I won\'t tell anyone your secret.', correct: true, explanation: 'Correta: promessa negativa com "won\'t".' },
    { statement: 'Are you go to watch the game?', correct: false, explanation: 'Incorreta: falta o "ing" — "Are you going to watch".' },
    { statement: 'I\'ll carry that heavy box for you.', correct: true, explanation: 'Correta: oferta espontânea com "I\'ll".' },
  ]),
  mkOrder('CEFR-A2.7 — Monte a Frase: Planos de Viagem', 'Elementary', 'Organize as palavras para formar frases no futuro.', [
    { correct: 'I am going to learn French', translation: 'Eu vou aprender francês' },
    { correct: 'They will arrive around noon', translation: 'Eles vão chegar por volta do meio-dia' },
    { correct: 'We are going to bake pizza', translation: 'Nós vamos assar pizza' },
    { correct: 'It will be sunny tomorrow', translation: 'Vai estar ensolarado amanhã' },
  ]),
  mkMatch('CEFR-A2.7 — Relacionar: Uso de Will e Going To', 'Elementary', 'Associe cada frase à sua função.', [
    ['I\'ll answer the phone.', 'Decisão na hora'],
    ['We\'re going to move in May.', 'Plano já decidido'],
    ['I promise I won\'t be late.', 'Promessa'],
    ['Look! The glass is going to fall!', 'Previsão com evidência visual'],
    ['I think our team will win.', 'Opinião sobre o futuro'],
  ]),
  mkCards('CEFR-A2.7 — Flashcards: Expressões de Tempo Futuro', 'Elementary', 'Palavras que indicam o futuro:', [
    ['Tomorrow morning', 'Amanhã de manhã', 'I will call you tomorrow morning.'],
    ['Next week', 'Na próxima semana', 'We are going to travel next week.'],
    ['In two days', 'Daqui a dois dias', 'They will return in two days.'],
    ['Soon', 'Em breve / Logo', 'Dinner will be ready soon.'],
    ['Later tonight', 'Mais tarde hoje à noite', 'Are you going to stay home later tonight?'],
  ]),
  mkOrder('CEFR-A2.7 — Monte a Frase: Perguntas no Futuro', 'Elementary', 'Monte perguntas com "will" e "going to".', [
    { correct: 'Will you join us tomorrow ?', translation: 'Você vai se juntar a nós amanhã?' },
    { correct: 'Where are you going to stay ?', translation: 'Onde você vai ficar?' },
    { correct: 'What time will they arrive ?', translation: 'Que horas eles vão chegar?' },
    { correct: 'Is it going to snow ?', translation: 'Vai nevar?' },
  ]),
  mkQuiz('CEFR-A2.7 — Quiz: Ofertas e Previsões Cotidianas', 'Elementary', 'Escolha a alternativa mais adequada.', [
    { question: 'This bag is so heavy! — Wait, I ___ help you.', translation: 'Essa sacola está pesada! — Espera, eu te ajudo.', options: ['will', 'am going', 'went', 'help'], correct: 'will', explanation: 'Oferta imediata de ajuda usa "will".' },
    { question: 'What ___ you going to wear to the wedding?', translation: 'O que você vai vestir no casamento?', options: ['are', 'is', 'do', 'will'], correct: 'are', explanation: 'Com "you going to", o auxiliar é "are".' },
    { question: 'Maybe we ___ stay in a small cabin.', translation: 'Talvez a gente fique em um chalé pequeno.', options: ['will', 'are going', 'going to', 'stays'], correct: 'will', explanation: 'Com "maybe", geralmente usamos "will".' },
    { question: 'He is saving money because he ___ buy a bicycle.', translation: 'Ele está economizando porque vai comprar uma bicicleta.', options: ['is going to', 'will to', 'go to', 'are going to'], correct: 'is going to', explanation: 'Intenção planejada usa "is going to".' },
  ]),
  mkWrite('CEFR-A2.7 — Escrita: Seus Planos para o Próximo Ano', 'Elementary', 'Escreva 4 a 5 frases contando seus planos para os próximos meses usando "going to" e uma previsão ou promessa com "will".', 30, ['Use "I am going to..." para planos decididos', 'Use "I think I will..." para previsões'], 'Next year I am going to improve my English and save money for a short trip. I am also going to read more books in the evening. I think I will meet new friends and enjoy learning new skills.'),
  mkSpeak('CEFR-A2.7 — Pronúncia: Planos e Promessas', 'Elementary', 'I am going to travel next month, and I will send you lots of photos.', 'Pratique a contração natural de "going to" e "will".'),

  // ── CEFR-A2.8 (10) — Comparativos, Superlativos, Much/Many e Modais ──
  mkQuiz('CEFR-A2.8 — Quiz: Comparativos e Superlativos', 'Elementary', 'Complete com a forma comparativa ou superlativa correta.', [
    { question: 'My city is ___ than your town.', translation: 'Minha cidade é maior que a sua.', options: ['bigger', 'more big', 'biggest', 'the biggest'], correct: 'bigger', explanation: 'Adjetivo curto CVC (big) dobra a consoante + -er.' },
    { question: 'This is the ___ restaurant in the neighborhood.', translation: 'Este é o melhor restaurante do bairro.', options: ['best', 'better', 'goodest', 'most good'], correct: 'best', explanation: 'Superlativo irregular de "good" é "the best".' },
    { question: 'Flying is ___ than taking the bus.', translation: 'Viajar de avião é mais caro que de ônibus.', options: ['more expensive', 'expensiver', 'most expensive', 'expensive'], correct: 'more expensive', explanation: 'Adjetivo longo usa "more + adjetivo + than".' },
    { question: 'Today\'s weather is ___ than yesterday.', translation: 'O clima de hoje está pior que ontem.', options: ['worse', 'badder', 'worst', 'more bad'], correct: 'worse', explanation: 'Comparativo irregular de "bad" é "worse".' },
  ]),
  mkQuiz('CEFR-A2.8 — Quiz: Much, Many, Some e Any', 'Elementary', 'Escolha o quantificador correto.', [
    { question: 'How ___ bottles of water do we have?', translation: 'Quantas garrafas de água nós temos?', options: ['many', 'much', 'any', 'some'], correct: 'many', explanation: '"Bottles" é contável no plural → "How many".' },
    { question: 'There isn\'t ___ sugar left in the jar.', translation: 'Não sobrou muito açúcar no pote.', options: ['much', 'many', 'few', 'a'], correct: 'much', explanation: '"Sugar" é incontável → "much".' },
    { question: 'Would you like ___ tea?', translation: 'Você gostaria de um pouco de chá?', options: ['some', 'any', 'many', 'few'], correct: 'some', explanation: 'Ofertas educadas usam "some" mesmo sendo pergunta.' },
    { question: 'Do you have ___ pets at home?', translation: 'Você tem algum animal de estimação?', options: ['any', 'some', 'much', 'a'], correct: 'any', explanation: 'Perguntas gerais usam "any".' },
  ]),
  mkQuiz('CEFR-A2.8 — Quiz: Should, Must e Have To', 'Elementary', 'Escolha o modal adequado para cada situação.', [
    { question: 'You look exhausted. You ___ get some rest.', translation: 'Você parece exausto. Deveria descansar.', options: ['should', 'mustn\'t', 'have', 'don\'t'], correct: 'should', explanation: 'Conselho amigável usa "should".' },
    { question: 'You ___ wear a seatbelt in the car. It is the law.', translation: 'Você deve usar cinto de segurança.', options: ['must', 'shouldn\'t', 'can\'t', 'may'], correct: 'must', explanation: 'Regra obrigatória usa "must".' },
    { question: 'I ___ go to the dentist tomorrow at 9 AM.', translation: 'Eu tenho que ir ao dentista amanhã.', options: ['have to', 'should to', 'must to', 'can to'], correct: 'have to', explanation: 'Obrigação externa do cotidiano: "have to".' },
    { question: 'It is Sunday, so she ___ wake up early.', translation: 'É domingo, então ela não precisa acordar cedo.', options: ['doesn\'t have to', 'mustn\'t', 'hasn\'t to', 'should to'], correct: 'doesn\'t have to', explanation: '"Doesn\'t have to" indica falta de obrigação.' },
  ]),
  mkTF('CEFR-A2.8 — Verdadeiro ou Falso: Regras A2', 'Elementary', 'Avalie se cada frase está correta.', [
    { statement: 'She is taller than her brother.', correct: true, explanation: 'Correta: comparativo de "tall" é "taller than".' },
    { statement: 'This is the more beautiful beach here.', correct: false, explanation: 'Incorreta: superlativo usa "the most beautiful".' },
    { statement: 'How much friends came to the party?', correct: false, explanation: 'Incorreta: "friends" é contável → "How many friends".' },
    { statement: 'You mustn\'t smoke inside the hospital.', correct: true, explanation: 'Correta: "mustn\'t" expressa proibição.' },
    { statement: 'We should to buy fresh fruit today.', correct: false, explanation: 'Incorreta: não use "to" após "should".' },
  ]),
  mkMatch('CEFR-A2.8 — Relacionar: Adjetivo e Superlativo', 'Elementary', 'Ligue o adjetivo ao seu superlativo.', [
    ['Good', 'The best'],
    ['Bad', 'The worst'],
    ['Cheap', 'The cheapest'],
    ['Interesting', 'The most interesting'],
    ['Far', 'The farthest'],
  ]),
  mkOrder('CEFR-A2.8 — Monte a Frase: Comparando e Aconselhando', 'Elementary', 'Ordene as palavras corretamente.', [
    { correct: 'Summer is hotter than winter', translation: 'O verão é mais quente que o inverno' },
    { correct: 'You should eat more vegetables', translation: 'Você deveria comer mais vegetais' },
    { correct: 'How much does it cost ?', translation: 'Quanto isso custa?' },
    { correct: 'I have to leave now', translation: 'Eu tenho que ir agora' },
  ]),
  mkCards('CEFR-A2.8 — Flashcards: Quantificadores Essenciais', 'Elementary', 'Revise o uso de cada quantificador:', [
    ['A lot of', 'Muito(s) — contável e incontável', 'We have a lot of time and books.'],
    ['A few', 'Alguns / poucos (contáveis)', 'I have a few close friends.'],
    ['A little', 'Um pouco (incontáveis)', 'Add a little olive oil.'],
    ['Too much', 'Em excesso (incontáveis)', 'There is too much noise here.'],
    ['Enough', 'Suficiente', 'Do we have enough chairs?'],
  ]),
  mkMatch('CEFR-A2.8 — Relacionar: Significado dos Modais A2', 'Elementary', 'Conecte cada frase ao seu sentido.', [
    ['You should see a doctor.', 'Conselho'],
    ['You must stop at a red light.', 'Regra / Obrigação forte'],
    ['You mustn\'t park here.', 'Proibição'],
    ['I don\'t have to cook tonight.', 'Não é necessário'],
    ['I have to pay the bill today.', 'Compromisso obrigatório'],
  ]),
  mkWrite('CEFR-A2.8 — Escrita: Compare Duas Cidades', 'Elementary', 'Escreva 4 frases comparando duas cidades ou lugares que você conhece usando comparativos, um superlativo e um conselho com "should".', 30, ['Use -er than ou more ... than', 'Inclua "the best" ou "the most..."', 'Termine com "You should visit..."'], 'Recife is warmer than Curitiba, and the beaches in Recife are more famous. Curitiba has cleaner parks and cooler winters. In my opinion, Recife has the best street food. If you like sunny weather, you should visit Pernambuco.'),
  mkSpeak('CEFR-A2.8 — Pronúncia: Comparativos e Conselhos', 'Elementary', 'This café is quieter than the other one, so you should study here.', 'Leia com entonação clara em "quieter than" e "should".'),
];
