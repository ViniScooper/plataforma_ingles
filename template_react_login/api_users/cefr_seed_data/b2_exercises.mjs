import { mkQuiz, mkTF, mkOrder, mkMatch, mkCards, mkWrite, mkSpeak } from './helpers.mjs';

// 58 novas atividades de Nível B2 (inglês geral)
export const B2_EXERCISES = [
  // ── CEFR-B2.1 (+4 → 10) — Third Conditional ──
  mkQuiz('CEFR-B2.1 — Quiz: Third Conditional na Prática', 'Upper-Intermediate', 'Complete as frases sobre situações passadas hipotéticas.', [
    { question: 'If we ___ earlier, we would have caught the ferry.', translation: 'Se tivéssemos saído mais cedo, teríamos pegado a balsa.', options: ['had left', 'left', 'have left', 'would leave'], correct: 'had left', explanation: 'Third Conditional usa "If + had + V3".' },
    { question: 'She ___ the scholarship if she hadn\'t applied on time.', translation: 'Ela não teria ganhado a bolsa se não tivesse se inscrito a tempo.', options: ['wouldn\'t have won', 'won\'t win', 'didn\'t win', 'wouldn\'t win'], correct: 'wouldn\'t have won', explanation: 'Resultado hipotético no passado: "would/wouldn\'t have + V3".' },
    { question: 'If I had known you were in town, I ___ you for dinner.', translation: 'Se eu soubesse que você estava na cidade, teria convidado você.', options: ['would have invited', 'invited', 'will invite', 'invite'], correct: 'would have invited', explanation: 'Estrutura clássica de convite hipotético no passado.' },
    { question: 'They could have avoided the delay if they ___ the map.', translation: 'Eles poderiam ter evitado o atraso se tivessem checado o mapa.', options: ['had checked', 'checked', 'check', 'have checked'], correct: 'had checked', explanation: '"Could have + V3" combina com "if + had + V3".' },
  ]),
  mkTF('CEFR-B2.1 — Verdadeiro ou Falso: Análise de Condicionais', 'Upper-Intermediate', 'Avalie a correção gramatical.', [
    { statement: 'If I had studied harder, I would have passed.', correct: true, explanation: 'Correta: Third Conditional exato.' },
    { statement: 'If she would have known, she would tell us.', correct: false, explanation: 'Incorreta: nunca use "would have" dentro da cláusula "if".' },
    { statement: 'We might have arrived earlier without the storm.', correct: true, explanation: 'Correta: "might have + V3" expressa chance passada.' },
    { statement: 'If he hadn\'t forgotten his umbrella, he wouldn\'t have got wet.', correct: true, explanation: 'Correta: causa e efeito imaginário no passado.' },
    { statement: 'If they saved more, they would have bought it.', correct: false, explanation: 'Incorreta para passado puro: use "If they had saved more".' },
  ]),
  mkOrder('CEFR-B2.1 — Monte a Frase: Mixed e Third Conditionals', 'Upper-Intermediate', 'Ordene as palavras.', [
    { correct: 'If I had left earlier I would arrive', translation: 'Se tivesse saído antes eu chegaria (Mixed)' },
    { correct: 'We would have helped if you asked', translation: 'Teríamos ajudado se você pedisse' },
    { correct: 'She could have won with more practice', translation: 'Ela poderia ter vencido com mais prática' },
    { correct: 'If it had rained we stayed home', translation: 'Se tivesse chovido ficaríamos em casa' },
  ]),
  mkSpeak('CEFR-B2.1 — Pronúncia: Contrações no Third Conditional', 'Upper-Intermediate', 'If we had taken the earlier train, we would have arrived before sunset.', 'Note o som suave de "would have" (/wʊdəv/) na fala natural.'),

  // ── CEFR-B2.2 (+4 → 10) — Phrasal Verbs e Inglês Profissional ──
  mkQuiz('CEFR-B2.2 — Quiz: Phrasal Verbs de Uso Global', 'Upper-Intermediate', 'Escolha o phrasal verb mais adequado.', [
    { question: 'Let\'s ___ the meeting until next Tuesday.', translation: 'Vamos adiar a reunião para terça que vem.', options: ['put off', 'turn up', 'get over', 'run out'], correct: 'put off', explanation: '"Put off" significa adiar.' },
    { question: 'I promised to ___ with the client after the call.', translation: 'Prometi dar retorno ao cliente após a ligação.', options: ['follow up', 'break down', 'give in', 'drop off'], correct: 'follow up', explanation: '"Follow up" significa acompanhar / dar retorno.' },
    { question: 'We need to ___ why the order was delayed.', translation: 'Precisamos descobrir por que o pedido atrasou.', options: ['figure out', 'look after', 'carry on', 'turn down'], correct: 'figure out', explanation: '"Figure out" significa descobrir / resolver.' },
    { question: 'She decided to ___ the job offer in another city.', translation: 'Ela decidiu recusar a oferta de emprego.', options: ['turn down', 'set up', 'take off', 'fill in'], correct: 'turn down', explanation: '"Turn down" significa recusar.' },
  ]),
  mkMatch('CEFR-B2.2 — Relacionar: Phrasal Verbs Essenciais', 'Upper-Intermediate', 'Conecte cada phrasal verb ao seu sentido.', [
    ['Look into', 'Investigar'],
    ['Come up with', 'Ter / propor uma ideia'],
    ['Carry on', 'Continuar'],
    ['Set up', 'Configurar / organizar'],
    ['Run out of', 'Ficar sem (algo)'],
  ]),
  mkCards('CEFR-B2.2 — Flashcards: Phrasal Verbs no Cotidiano e Trabalho', 'Upper-Intermediate', 'Estude os exemplos:', [
    ['Sort out', 'Resolver / organizar', 'We will sort out the travel details today.'],
    ['Bring up', 'Mencionar um assunto', 'Thanks for bringing up that question.'],
    ['Catch up', 'Colocar o papo ou tarefas em dia', 'Let\'s catch up over coffee next week.'],
    ['Take over', 'Assumir a responsabilidade', 'Anna will take over while I am away.'],
    ['Call off', 'Cancelar', 'They called off the outdoor picnic due to rain.'],
  ]),
  mkOrder('CEFR-B2.2 — Monte a Frase: Expressões Profissionais', 'Upper-Intermediate', 'Monte frases naturais com phrasal verbs.', [
    { correct: 'We finally figured out the issue', translation: 'Finalmente descobrimos o problema' },
    { correct: 'She came up with a smart plan', translation: 'Ela propôs um plano inteligente' },
    { correct: 'Please follow up by Friday morning', translation: 'Por favor dê retorno até sexta de manhã' },
    { correct: 'They decided to call off the event', translation: 'Eles decidiram cancelar o evento' },
  ]),

  // ── CEFR-B2.3 (10) — Advanced Passive e Causative ──
  mkQuiz('CEFR-B2.3 — Quiz: Passiva Contínua e Perfeita', 'Upper-Intermediate', 'Complete usando a voz passiva avançada correta.', [
    { question: 'The museum ___ this month for renovations.', translation: 'O museu está sendo reformado este mês.', options: ['is being renovated', 'is renovating', 'renovates', 'has renovated'], correct: 'is being renovated', explanation: 'Present Continuous Passive: "is being + V3".' },
    { question: 'All passports ___ before boarding begins.', translation: 'Todos os passaportes foram checados antes do embarque.', options: ['have been checked', 'have checked', 'were checking', 'checked'], correct: 'have been checked', explanation: 'Present Perfect Passive: "have been + V3".' },
    { question: 'I hate ___ waiting for hours.', translation: 'Eu odeio ser deixado esperando por horas.', options: ['being kept', 'be kept', 'keeping', 'kept'], correct: 'being kept', explanation: 'Após "hate", gerúndio passivo: "being + V3".' },
    { question: 'The report must ___ by five o\'clock.', translation: 'O relatório deve ser enviado até as cinco.', options: ['be submitted', 'submit', 'submitted', 'been submitted'], correct: 'be submitted', explanation: 'Modal + passiva: "must be + V3".' },
  ]),
  mkQuiz('CEFR-B2.3 — Quiz: Causative (Have / Get Something Done)', 'Upper-Intermediate', 'Identifique quando alguém faz um serviço para você.', [
    { question: 'I ___ my bike repaired at the local shop yesterday.', translation: 'Mandei consertar minha bicicleta ontem.', options: ['had', 'did', 'made', 'took'], correct: 'had', explanation: 'Causative no passado: "had + objeto + V3".' },
    { question: 'We are going to ___ the kitchen painted next week.', translation: 'Vamos mandar pintar a cozinha semana que vem.', options: ['get', 'do', 'make', 'be'], correct: 'get', explanation: '"Get + objeto + V3" é natural na fala.' },
    { question: 'It is believed ___ ancient travelers crossed this valley.', translation: 'Acredita-se que viajantes antigos cruzavam este vale.', options: ['that', 'to', 'what', 'which'], correct: 'that', explanation: 'Passiva impessoal: "It is believed that + oração".' },
    { question: 'The singer is rumored ___ a new album in autumn.', translation: 'Há rumores de que a cantora lançará um álbum no outono.', options: ['to be releasing', 'releasing', 'that releasing', 'release'], correct: 'to be releasing', explanation: 'Sujeito + be rumored + to + infinitivo.' },
  ]),
  mkTF('CEFR-B2.3 — Verdadeiro ou Falso: Passiva e Causative', 'Upper-Intermediate', 'Julgue cada frase.', [
    { statement: 'She had her hair cut before the wedding.', correct: true, explanation: 'Correta: serviço feito por outra pessoa (cut = V3).' },
    { statement: 'The road is repairing right now.', correct: false, explanation: 'Incorreta: a estrada sofre a ação → "is being repaired".' },
    { statement: 'He is said to speak six languages.', correct: true, explanation: 'Correta: estrutura impessoal elegante.' },
    { statement: 'I got my car wash yesterday.', correct: false, explanation: 'Incorreta: falta o particípio → "got my car washed".' },
    { statement: 'The problem should have been solved earlier.', correct: true, explanation: 'Correta: modal perfeito na passiva.' },
  ]),
  mkOrder('CEFR-B2.3 — Monte a Frase: Causative e Passiva', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'I had my glasses fixed today', translation: 'Mandei consertar meus óculos hoje' },
    { correct: 'The bridge is being repaired now', translation: 'A ponte está sendo consertada agora' },
    { correct: 'She got her suit cleaned yesterday', translation: 'Ela mandou lavar o terno ontem' },
    { correct: 'It is known that sleep helps memory', translation: 'Sabe-se que o sono ajuda a memória' },
  ]),
  mkMatch('CEFR-B2.3 — Relacionar: Ativa → Passiva Avançada', 'Upper-Intermediate', 'Associe cada frase à sua forma passiva.', [
    ['They are painting the room.', 'The room is being painted.'],
    ['Someone stole my bag.', 'My bag was stolen.'],
    ['People say he is honest.', 'He is said to be honest.'],
    ['They have canceled the flight.', 'The flight has been canceled.'],
    ['A tailor shortened my coat.', 'I had my coat shortened.'],
  ]),
  mkCards('CEFR-B2.3 — Flashcards: Estruturas Jornalísticas B2', 'Upper-Intermediate', 'Memorize formas impessoais úteis:', [
    ['It is expected that...', 'Espera-se que...', 'It is expected that prices will stabilize.'],
    ['It is widely believed that...', 'Acredita-se amplamente que...', 'It is widely believed that walking helps mood.'],
    ['He is thought to be...', 'Pensa-se que ele seja...', 'He is thought to be living abroad.'],
    ['Have your photo taken', 'Tirar foto (por profissional)', 'We had our family photo taken.'],
    ['Be being + V3', 'Estar sendo feito', 'A new park is being built nearby.'],
  ]),
  mkQuiz('CEFR-B2.3 — Quiz: Escolhendo a Voz Correta', 'Upper-Intermediate', 'Complete as notícias com precisão.', [
    { question: 'Several trees ___ down during last night\'s storm.', translation: 'Várias árvores foram derrubadas pela tempestade.', options: ['were blown', 'blew', 'have blowing', 'was blown'], correct: 'were blown', explanation: 'Passado passivo no plural: "were blown".' },
    { question: 'You should ___ your teeth checked twice a year.', translation: 'Você deve fazer check-up dos dentes duas vezes ao ano.', options: ['have', 'do', 'make', 'let'], correct: 'have', explanation: 'Causative para serviços profissionais.' },
    { question: 'The festival ___ to draw thousands of guests.', translation: 'Espera-se que o festival atraia milhares de visitantes.', options: ['is expected', 'expects', 'expected', 'expecting'], correct: 'is expected', explanation: 'Passiva com infinitivo: "is expected to".' },
    { question: 'Nothing ___ since our last meeting.', translation: 'Nada foi decidido desde nossa última reunião.', options: ['has been decided', 'has decided', 'decides', 'is deciding'], correct: 'has been decided', explanation: 'Present Perfect Passive singular.' },
  ]),
  mkOrder('CEFR-B2.3 — Monte a Frase: Notícias e Serviços', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'A new school is being built here', translation: 'Uma nova escola está sendo construída aqui' },
    { correct: 'We need to have the roof inspected', translation: 'Precisamos mandar inspecionar o telhado' },
    { correct: 'The invitations have already been sent', translation: 'Os convites já foram enviados' },
    { correct: 'They are expected to arrive tonight', translation: 'Espera-se que eles cheguem hoje à noite' },
  ]),
  mkWrite('CEFR-B2.3 — Escrita: Reformas e Serviços da Sua Rotina', 'Upper-Intermediate', 'Escreva 4 frases usando pelo menos uma passiva contínua ("is being..."), uma passiva perfeita ("has been...") e uma estrutura causative ("had/got ... done").', 40, ['Ex.: "My neighborhood is being improved..."', 'Ex.: "I had my laptop/phone/hair..."'], 'Over the past year, several parks in my neighborhood have been renovated. Right now, a new bike lane is being built along the main avenue. Personally, I recently had my eyeglasses updated and got my bicycle tuned up so I can enjoy the new path.'),
  mkSpeak('CEFR-B2.3 — Pronúncia: Passiva e Causative', 'Upper-Intermediate', 'We had our living room painted while the roof was being repaired.', 'Articule claramente "was being repaired".'),

  // ── CEFR-B2.4 (10) — Linking Words e Coesão ──
  mkQuiz('CEFR-B2.4 — Quiz: Although vs Despite', 'Upper-Intermediate', 'Atenção à estrutura que vem logo após o conector!', [
    { question: '___ the heavy rain, the concert went ahead.', translation: 'Apesar da chuva forte, o show aconteceu.', options: ['Despite', 'Although', 'Even though', 'Whereas'], correct: 'Despite', explanation: '"Despite" é seguido de substantivo ("the heavy rain").' },
    { question: '___ she was exhausted, she finished the chapter.', translation: 'Embora estivesse exausta, terminou o capítulo.', options: ['Although', 'Despite', 'In spite of', 'Due to'], correct: 'Although', explanation: '"Although" é seguido de sujeito + verbo.' },
    { question: 'I love coastal towns, ___ my sister prefers mountains.', translation: 'Eu amo cidades litorâneas, enquanto minha irmã prefere montanhas.', options: ['whereas', 'despite', 'because of', 'therefore'], correct: 'whereas', explanation: '"Whereas" contrasta duas ideias diretas.' },
    { question: '___ traffic congestion, the train arrived late.', translation: 'Devido ao congestionamento, o trem atrasou.', options: ['Due to', 'Because', 'Although', 'However'], correct: 'Due to', explanation: '"Due to" precede um substantivo.' },
  ]),
  mkQuiz('CEFR-B2.4 — Quiz: Coesão e Resultado', 'Upper-Intermediate', 'Complete as frases com o conector adequado.', [
    { question: 'The course was intense; ___, everyone passed with confidence.', translation: 'O curso foi intenso; ainda assim, todos passaram.', options: ['nevertheless', 'despite', 'because', 'in order to'], correct: 'nevertheless', explanation: '"Nevertheless" conecta duas orações indicando contraste.' },
    { question: 'We left at dawn ___ avoid rush hour.', translation: 'Saímos de madrugada a fim de evitar o trânsito.', options: ['in order to', 'so that', 'despite', 'due to'], correct: 'in order to', explanation: '"In order to" + verbo no infinitivo.' },
    { question: '___ being affordable, the hotel offers great breakfast.', translation: 'Além de acessível, o hotel oferece ótimo café.', options: ['In addition to', 'However', 'Whereas', 'Even though'], correct: 'In addition to', explanation: '"In addition to" é seguido de substantivo ou -ing.' },
    { question: 'She practiced daily; ___, her pronunciation improved quickly.', translation: 'Ela praticou todo dia; consequentemente, sua pronúncia melhorou.', options: ['consequently', 'although', 'in spite of', 'unless'], correct: 'consequently', explanation: '"Consequently" expressa resultado.' },
  ]),
  mkTF('CEFR-B2.4 — Verdadeiro ou Falso: Uso de Conectores', 'Upper-Intermediate', 'Julgue se o conector foi usado corretamente.', [
    { statement: 'Despite of the cold, we swam in the lake.', correct: false, explanation: 'Nunca use "of" após "despite". Use "Despite the cold" ou "In spite of the cold".' },
    { statement: 'Although he is young, he is very mature.', correct: true, explanation: 'Correta: "Although + sujeito + verbo".' },
    { statement: 'I brought a jacket so that I wouldn\'t feel cold.', correct: true, explanation: 'Correta: "so that + sujeito + verbo".' },
    { statement: 'In spite of raining heavily, we enjoyed our hike.', correct: true, explanation: 'Correta: "in spite of + -ing".' },
    { statement: 'Due to she was sick, she stayed home.', correct: false, explanation: 'Incorreta: com oração completa, use "Because she was sick".' },
  ]),
  mkMatch('CEFR-B2.4 — Relacionar: Funções dos Conectores', 'Upper-Intermediate', 'Ligue cada conector à ideia que ele expressa.', [
    ['Consequently', 'Causa e efeito / resultado'],
    ['Despite', 'Contraste (+ substantivo/-ing)'],
    ['Furthermore', 'Adição de argumentos'],
    ['Whereas', 'Comparação contrastante'],
    ['In order to', 'Finalidade / objetivo'],
  ]),
  mkOrder('CEFR-B2.4 — Monte a Frase: Redação Coesa B2', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'Despite the noise I slept very well', translation: 'Apesar do barulho dormi muito bem' },
    { correct: 'We booked early to save some money', translation: 'Reservamos cedo para economizar dinheiro' },
    { correct: 'Although it rained everyone had great fun', translation: 'Embora chovesse todos se divertiram muito' },
    { correct: 'She studied hard therefore she succeeded easily', translation: 'Ela estudou muito portanto venceu facilmente' },
  ]),
  mkCards('CEFR-B2.4 — Flashcards: Conectores para Redações', 'Upper-Intermediate', 'Substitua palavras básicas por equivalentes B2:', [
    ['Moreover / Furthermore', 'Além disso (mais formal que "also")', 'Moreover, it reduces travel time.'],
    ['Nevertheless', 'Contudo / mesmo assim', 'It was risky; nevertheless, we tried.'],
    ['On the other hand', 'Por outro lado', 'On the other hand, renting offers flexibility.'],
    ['As a result', 'Como resultado', 'As a result, tourism grew rapidly.'],
    ['Provided that', 'Contanto que / desde que', 'You may join, provided that you register.'],
  ]),
  mkQuiz('CEFR-B2.4 — Quiz: Condição e Contraste', 'Upper-Intermediate', 'Escolha a alternativa exata.', [
    { question: 'We will go hiking ___ the weather clears up.', translation: 'Faremos a trilha a menos que/desde que o clima melhore.', options: ['provided that', 'despite', 'due to', 'however'], correct: 'provided that', explanation: '"Provided that" significa "desde que".' },
    { question: 'You won\'t improve ___ you practice speaking.', translation: 'Você não vai melhorar a menos que pratique fala.', options: ['unless', 'although', 'whereas', 'therefore'], correct: 'unless', explanation: '"Unless" significa "a menos que" (= if not).' },
    { question: 'Even ___ it was midnight, the street felt lively.', translation: 'Mesmo sendo meia-noite, a rua parecia animada.', options: ['though', 'despite', 'however', 'since'], correct: 'though', explanation: 'Locução fixa: "Even though".' },
    { question: 'He saves regularly ___ buy a home someday.', translation: 'Ele poupa regularmente para comprar uma casa um dia.', options: ['so as to', 'despite', 'therefore', 'whereas'], correct: 'so as to', explanation: '"So as to" + verbo base indica propósito.' },
  ]),
  mkOrder('CEFR-B2.4 — Monte a Frase: Argumentos Equilibrados', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'Unless you hurry you will miss dinner', translation: 'A menos que se apresse perderá o jantar' },
    { correct: 'In addition to singing she plays piano', translation: 'Além de cantar ela toca piano' },
    { correct: 'Even though he smiled he felt nervous', translation: 'Mesmo sorrindo ele se sentia nervoso' },
    { correct: 'As a result attendance increased this year', translation: 'Como resultado a presença aumentou este ano' },
  ]),
  mkWrite('CEFR-B2.4 — Escrita: Prós e Contras de Morar em Cidade Grande', 'Upper-Intermediate', 'Escreva um parágrafo (4 a 6 frases) usando pelo menos 3 conectores B2 (Although, Despite, However, On the other hand, Consequently).', 45, ['Varie contraste e resultado', 'Cuide da pontuação após "However" e "Consequently"'], 'Living in a big city offers exciting cultural events and career opportunities. However, rent can be expensive and traffic is often exhausting. Despite these drawbacks, many people appreciate the convenience of public transit. On the other hand, smaller towns provide cleaner air and a calmer pace; consequently, the ideal choice depends on your lifestyle.'),
  mkSpeak('CEFR-B2.4 — Pronúncia: Linking Words com Pausa Certa', 'Upper-Intermediate', 'Although the journey took longer than expected, we arrived safely; consequently, everyone was relieved.', 'Faça uma pequena pausa na vírgula e no ponto e vírgula.'),

  // ── CEFR-B2.5 (10) — Wish, If Only e Arrependimentos ──
  mkQuiz('CEFR-B2.5 — Quiz: Wish no Presente e Passado', 'Upper-Intermediate', 'Escolha o tempo verbal correto após "wish".', [
    { question: 'I wish I ___ closer to the ocean.', translation: 'Queria morar mais perto do mar.', options: ['lived', 'live', 'will live', 'had live'], correct: 'lived', explanation: 'Desejo sobre o presente usa Past Simple após "wish".' },
    { question: 'She wishes she ___ her ticket earlier.', translation: 'Ela queria ter comprado a passagem mais cedo.', options: ['had bought', 'bought', 'buys', 'would buy'], correct: 'had bought', explanation: 'Arrependimento sobre o passado usa Past Perfect.' },
    { question: 'If only I ___ taller, I could reach that shelf.', translation: 'Se ao menos eu fosse mais alto...', options: ['were', 'am', 'will be', 'have been'], correct: 'were', explanation: 'Em "wish / if only", "were" é preferível para todas as pessoas.' },
    { question: 'I wish my phone ___ ringing during movies.', translation: 'Queria que meu celular parasse de tocar no cinema.', options: ['would stop', 'stopped', 'stops', 'had stopped'], correct: 'would stop', explanation: '"Wish + would" expressa desejo de mudança/incômodo.' },
  ]),
  mkTF('CEFR-B2.5 — Verdadeiro ou Falso: Regrets e Wishes', 'Upper-Intermediate', 'Julgue cada frase.', [
    { statement: 'I wish I knew how to play the violin.', correct: true, explanation: 'Correta: desejo presente (wish + Past Simple).' },
    { statement: 'I wish I will be rich someday.', correct: false, explanation: 'Incorreta: não se usa "will" após "wish" (use "were" ou "could be").' },
    { statement: 'If only we hadn\'t missed the last bus!', correct: true, explanation: 'Correta: arrependimento passado (hadn\'t + V3).' },
    { statement: 'I wish I would have longer hair.', correct: false, explanation: 'Incorreta: para estado pessoal atual, use "I wish I had longer hair".' },
    { statement: 'He wishes it would stop snowing.', correct: true, explanation: 'Correta: pedido de mudança sobre o clima.' },
  ]),
  mkMatch('CEFR-B2.5 — Relacionar: Tipo de Desejo', 'Upper-Intermediate', 'Associe cada frase à ideia que ela expressa.', [
    ['I wish I had more free time.', 'Desejo sobre o presente'],
    ['I wish I had learned to swim.', 'Arrependimento no passado'],
    ['I wish you would listen to me.', 'Incômodo / pedido de mudança'],
    ['If only I could fly!', 'Desejo impossível / habilidade'],
    ['I hope you feel better soon.', 'Desejo real para o futuro'],
  ]),
  mkOrder('CEFR-B2.5 — Monte a Frase: Desejos e Arrependimentos', 'Upper-Intermediate', 'Ordene as palavras.', [
    { correct: 'I wish I spoke Japanese fluently', translation: 'Queria falar japonês fluentemente' },
    { correct: 'If only I had woken earlier', translation: 'Se ao menos tivesse acordado mais cedo' },
    { correct: 'She wishes it would stop raining', translation: 'Ela queria que parasse de chover' },
    { correct: 'We wish we could stay longer', translation: 'Queríamos poder ficar mais tempo' },
  ]),
  mkCards('CEFR-B2.5 — Flashcards: Wish vs Hope', 'Upper-Intermediate', 'Não confunda os dois verbos!', [
    ['I hope + Present/Will', 'Algo realmente possível no futuro', 'I hope you enjoy your vacation.'],
    ['I wish + Past Simple', 'Algo irreal ou diferente agora', 'I wish I had a dog.'],
    ['I wish + Past Perfect', 'Arrependimento sobre o passado', 'I wish I had taken more photos.'],
    ['I wish + would', 'Querer que algo/alguém mude', 'I wish the bus would arrive.'],
    ['If only...', 'Mais enfático que "I wish"', 'If only we had known earlier!'],
  ]),
  mkQuiz('CEFR-B2.5 — Quiz: Wish ou Hope?', 'Upper-Intermediate', 'Escolha a forma natural para cada situação.', [
    { question: 'Good luck! I ___ you pass your driving test.', translation: 'Boa sorte! Espero que você passe.', options: ['hope', 'wish', 'had wished', 'wishing'], correct: 'hope', explanation: 'Algo possível no futuro usa "hope".' },
    { question: 'I ___ I hadn\'t eaten so much cake; I feel full.', translation: 'Me arrependo de ter comido tanto bolo.', options: ['wish', 'hope', 'wanted', 'expect'], correct: 'wish', explanation: 'Arrependimento sobre o passado usa "wish + had/hadn\'t".' },
    { question: 'If only we ___ afford a longer vacation!', translation: 'Se ao menos pudéssemos pagar férias mais longas!', options: ['could', 'can', 'will', 'must'], correct: 'could', explanation: '"Wish/If only + could" para capacidade hipotética.' },
    { question: 'I wish people ___ litter in the park.', translation: 'Queria que as pessoas não jogassem lixo no parque.', options: ['wouldn\'t', 'don\'t', 'won\'t', 'didn\'t'], correct: 'wouldn\'t', explanation: 'Incômodo com atitude alheia: "wouldn\'t + verbo".' },
  ]),
  mkOrder('CEFR-B2.5 — Monte a Frase: If Only e Hope', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'I hope you have safe travels', translation: 'Espero que tenha uma viagem segura' },
    { correct: 'They wish they had booked earlier', translation: 'Eles queriam ter reservado antes' },
    { correct: 'I wish my room were quieter', translation: 'Queria que meu quarto fosse mais silencioso' },
    { correct: 'If only time moved more slowly', translation: 'Se ao menos o tempo passasse mais devagar' },
  ]),
  mkTF('CEFR-B2.5 — Verdadeiro ou Falso: Contraste Wish e Hope', 'Upper-Intermediate', 'Verifique se cada frase está certa.', [
    { statement: 'I hope it doesn\'t rain tomorrow.', correct: true, explanation: 'Correta: esperança realista no presente/futuro.' },
    { statement: 'I wish it doesn\'t rain tomorrow.', correct: false, explanation: 'Incorreta: use "hope" para expectativa realista.' },
    { statement: 'She wishes she were on vacation right now.', correct: true, explanation: 'Correta: situação imaginária presente.' },
    { statement: 'He wishes he hadn\'t sold his old guitar.', correct: true, explanation: 'Correta: arrependimento passado.' },
    { statement: 'If only I can remember her name!', correct: false, explanation: 'Incorreta: use "could remember".' },
  ]),
  mkWrite('CEFR-B2.5 — Escrita: Três Desejos e Um Conselho', 'Upper-Intermediate', 'Escreva 4 frases: um desejo sobre o presente ("I wish + past"), um arrependimento ("I wish I had"), um desejo sobre o futuro ("I hope") e algo que gostaria que mudasse ("I wish ... would").', 35, ['Inclua os quatro padrões distintos', 'Revise os tempos verbais'], 'I wish I lived closer to my grandparents so we could meet more often. Looking back, I wish I had practiced playing piano when I was younger. I also wish traffic in the city would become less chaotic. Most importantly, I hope I keep learning new things every year.'),
  mkSpeak('CEFR-B2.5 — Pronúncia: Wish e If Only', 'Upper-Intermediate', 'If only I had known about the concert earlier, I wish I could have gone.', 'Expresse ênfase natural em "If only" e "wish".'),

  // ── CEFR-B2.6 (10) — Cleft Sentences e Ênfase ──
  mkQuiz('CEFR-B2.6 — Quiz: It-cleft e What-cleft', 'Upper-Intermediate', 'Escolha a estrutura de ênfase correta.', [
    { question: '___ I need right now is a good night\'s sleep.', translation: 'O que eu preciso agora é de uma boa noite de sono.', options: ['What', 'That', 'Which', 'It'], correct: 'What', explanation: 'What-cleft: "What + sujeito + verbo + is/was".' },
    { question: 'It was Elena ___ found the lost passport.', translation: 'Foi a Elena quem encontrou o passaporte perdido.', options: ['who', 'what', 'which', 'where'], correct: 'who', explanation: 'It-cleft enfatizando uma pessoa usa "who" ou "that".' },
    { question: '___ surprised everyone was the sudden ending.', translation: 'O que surpreendeu a todos foi o final inesperado.', options: ['What', 'It', 'All', 'That'], correct: 'What', explanation: '"What surprised everyone was..." destaca o fato.' },
    { question: 'All I want ___ a quiet cup of tea.', translation: 'Tudo o que eu quero é uma xícara tranquila de chá.', options: ['is', 'are', 'were', 'do'], correct: 'is', explanation: '"All I want" é tratado como singular ("is").' },
  ]),
  mkTF('CEFR-B2.6 — Verdadeiro ou Falso: Estruturas de Ênfase', 'Upper-Intermediate', 'Verifique se cada cleft sentence está bem formada.', [
    { statement: 'It was in 2022 that they moved abroad.', correct: true, explanation: 'Correta: enfatiza o ano.' },
    { statement: 'What I like about Recife is the warm sea.', correct: true, explanation: 'Correta: What-cleft destacando o atributo.' },
    { statement: 'It was my brother which called you.', correct: false, explanation: 'Incorreta: para pessoa, use "who" ou "that".' },
    { statement: 'The reason why I left early was the headache.', correct: true, explanation: 'Correta: foco na razão.' },
    { statement: 'What we need are a break right now.', correct: false, explanation: 'Incorreta: "a break" é singular → "is a break".' },
  ]),
  mkOrder('CEFR-B2.6 — Monte a Frase: Destacando Ideias', 'Upper-Intermediate', 'Monte cada frase enfática.', [
    { correct: 'What I love is morning sunshine', translation: 'O que eu amo é o sol da manhã' },
    { correct: 'It was Sarah who planned everything', translation: 'Foi a Sarah quem planejou tudo' },
    { correct: 'All we asked for was honesty', translation: 'Tudo o que pedimos foi honestidade' },
    { correct: 'It was yesterday that we met', translation: 'Foi ontem que nos conhecemos' },
  ]),
  mkMatch('CEFR-B2.6 — Relacionar: Qual Parte Está Em Foco?', 'Upper-Intermediate', 'Identifique o elemento enfatizado.', [
    ['It was Tom who broke the vase.', 'Quem fez a ação (pessoa)'],
    ['It was the vase that Tom broke.', 'O objeto afetado'],
    ['It was on Monday that he called.', 'A data/momento'],
    ['What matters most is kindness.', 'O conceito principal'],
    ['The place where I relax is home.', 'O lugar'],
  ]),
  mkCards('CEFR-B2.6 — Flashcards: Fórmulas de Ênfase B2', 'Upper-Intermediate', 'Use para soar articulado em conversas e entrevistas:', [
    ['What matters most is...', 'O que mais importa é...', 'What matters most is staying consistent.'],
    ['It wasn\'t until... that...', 'Só foi quando... que...', 'It wasn\'t until Friday that I got news.'],
    ['The thing I appreciate is...', 'O que eu valorizo é...', 'The thing I appreciate is clear feedback.'],
    ['All I did was...', 'Tudo que eu fiz foi...', 'All I did was double-check the address.'],
    ['The reason why... is...', 'O motivo pelo qual... é...', 'The reason why I called is simple.'],
  ]),
  mkQuiz('CEFR-B2.6 — Quiz: Completando Cleft Sentences', 'Upper-Intermediate', 'Escolha a opção gramaticalmente correta.', [
    { question: 'It wasn\'t until sunset ___ we reached the hilltop.', translation: 'Só ao pôr do sol chegamos ao topo.', options: ['that', 'when', 'which', 'who'], correct: 'that', explanation: 'Estrutura fixa: "It wasn\'t until ... that ...".' },
    { question: '___ the guests enjoyed most was the homemade dessert.', translation: 'O que os convidados mais curtiram foi a sobremesa caseira.', options: ['What', 'That', 'It', 'Who'], correct: 'What', explanation: 'What-cleft enfatizando a sobremesa.' },
    { question: 'It is her patience ___ makes her a great teacher.', translation: 'É a paciência dela que a torna ótima professora.', options: ['that', 'who', 'where', 'when'], correct: 'that', explanation: '"Her patience" é coisa/qualidade → "that".' },
    { question: 'The person ___ I admire most is my mother.', translation: 'A pessoa que eu mais admiro é minha mãe.', options: ['whom / who', 'which', 'where', 'what'], correct: 'whom / who', explanation: 'Foco em pessoa.' },
  ]),
  mkOrder('CEFR-B2.6 — Monte a Frase: Ênfase Em Conversas', 'Upper-Intermediate', 'Ordene corretamente.', [
    { correct: 'The reason why I smiled was you', translation: 'O motivo de eu sorrir foi você' },
    { correct: 'It was London that inspired the story', translation: 'Foi Londres que inspirou a história' },
    { correct: 'What helps me focus is quiet music', translation: 'O que me ajuda a focar é música calma' },
    { correct: 'All I need is ten minutes', translation: 'Tudo que preciso são dez minutos' },
  ]),
  mkTF('CEFR-B2.6 — Verdadeiro ou Falso: Regras de Cleft Sentences', 'Upper-Intermediate', 'Avalie cada frase.', [
    { statement: 'It was in Brazil that they met.', correct: true, explanation: 'Correta: enfatiza o local com "that".' },
    { statement: 'What really bothered me was the delay.', correct: true, explanation: 'Correta: foco no atraso.' },
    { statement: 'It was last week when I saw her.', correct: false, explanation: 'No padrão formal de It-cleft, usa-se "that", não "when".' },
    { statement: 'All I wanted was to say goodbye.', correct: true, explanation: 'Correta: "All I wanted was to...".' },
    { statement: 'The thing what I love is coffee.', correct: false, explanation: 'Incorreta: use "The thing that I love" ou apenas "What I love".' },
  ]),
  mkWrite('CEFR-B2.6 — Escrita: O Que Mais Importa Para Você', 'Upper-Intermediate', 'Escreva 4 frases usando pelo menos uma frase com "What ... is ...", uma com "It was ... who/that ..." e uma com "All I need is ...".', 35, ['Enfatize pessoas, lugares ou hábitos que valoriza'], 'What motivates me every day is seeing small progress over time. It was my first English teacher who showed me that learning could be enjoyable. All I need to stay focused is a quiet desk and a cup of warm coffee. The reason why I practice consistently is to feel free when I travel.'),
  mkSpeak('CEFR-B2.6 — Pronúncia: Entonação Enfática', 'Upper-Intermediate', 'It was my sister who recommended that book, and what I loved most was the ending.', 'Dê destaque vocal a "sister" e "ending".'),

  // ── CEFR-B2.7 (5) — Entrevistas, Negociação e E-mails ──
  mkQuiz('CEFR-B2.7 — Quiz: Comunicação Profissional B2', 'Upper-Intermediate', 'Escolha a expressão mais adequada para entrevistas e e-mails.', [
    { question: 'I would ___ it if you could confirm by tomorrow.', translation: 'Eu agradeceria se pudesse confirmar até amanhã.', options: ['appreciate', 'enjoy', 'thank', 'happy'], correct: 'appreciate', explanation: 'Fórmula clássica: "I would appreciate it if...".' },
    { question: 'I look forward to ___ from you soon.', translation: 'Aguardo seu retorno em breve.', options: ['hearing', 'hear', 'heard', 'hears'], correct: 'hearing', explanation: 'Em "look forward to", o verbo vai para -ing.' },
    { question: 'Please find the updated schedule ___.', translation: 'Segue o cronograma atualizado em anexo.', options: ['attached', 'attach', 'attaching', 'attachment'], correct: 'attached', explanation: 'Expressão padrão de e-mail: "Please find ... attached".' },
    { question: 'In my previous role, I ___ a small team of four.', translation: 'No meu cargo anterior, liderei uma equipe de quatro.', options: ['managed', 'did', 'worked', 'stayed'], correct: 'managed', explanation: 'Verbo de ação claro para entrevistas.' },
  ]),
  mkMatch('CEFR-B2.7 — Relacionar: Frase Informal → Profissional', 'Upper-Intermediate', 'Eleve o tom para o ambiente profissional.', [
    ['Send it fast.', 'Could you please send it at your earliest convenience?'],
    ['Thanks for the help.', 'Thank you for your prompt assistance.'],
    ['Sorry I am late.', 'I apologize for the delay in getting back to you.'],
    ['I want the meeting moved.', 'Would it be possible to reschedule our meeting?'],
    ['Tell me what happened.', 'Could you provide a brief update on the situation?'],
  ]),
  mkCards('CEFR-B2.7 — Flashcards: Método STAR em Entrevistas', 'Upper-Intermediate', 'Use em qualquer área profissional:', [
    ['Situation', 'Contexto da história', 'In my last job, we faced tight deadlines.'],
    ['Task', 'Seu papel ou meta', 'My responsibility was to coordinate deliveries.'],
    ['Action', 'O que você fez concretamente', 'I introduced a shared weekly checklist.'],
    ['Result', 'O impacto mensurável', 'As a result, delays dropped by thirty percent.'],
    ['Strengths', 'Pontos fortes naturais', 'I thrive in collaborative environments.'],
  ]),
  mkWrite('CEFR-B2.7 — Escrita: E-mail de Acompanhamento', 'Upper-Intermediate', 'Escreva um e-mail curto (4 a 6 frases) agradecendo uma reunião ou entrevista e pedindo os próximos passos com polidez.', 40, ['Comece com "Dear..."', 'Inclua "Thank you for..." e "I look forward to hearing from you."'], 'Dear Ms. Carter, Thank you very much for taking the time to speak with me yesterday. I truly enjoyed learning more about the team and your upcoming projects. I would appreciate it if you could share the expected timeline for the next step. I look forward to hearing from you soon. Best regards, Alex.'),
  mkSpeak('CEFR-B2.7 — Pronúncia: Entrevista com Segurança', 'Upper-Intermediate', 'I thrive in collaborative environments, and I would appreciate the opportunity to contribute to your team.', 'Fale com ritmo calmo e confiança.'),

  // ── CEFR-B2.8 (5) — Idioms, Debates e Argumentação ──
  mkQuiz('CEFR-B2.8 — Quiz: Idioms B2 em Contexto', 'Upper-Intermediate', 'Escolha o significado correto da expressão destacada.', [
    { question: 'We go to that fancy restaurant "once in a blue moon".', translation: 'Vamos lá raramente.', options: ['Very rarely', 'Every month', 'Only on Mondays', 'Very loudly'], correct: 'Very rarely', explanation: '"Once in a blue moon" = muito raramente.' },
    { question: 'Playing a quick game helped "break the ice".', translation: 'Ajudou a quebrar o gelo.', options: ['Make people feel comfortable', 'Start an argument', 'Cancel the class', 'Leave early'], correct: 'Make people feel comfortable', explanation: 'Deixa o ambiente descontraído no início.' },
    { question: 'It is 7 PM and we are tired — let\'s "call it a day".', translation: 'Vamos encerrar por hoje.', options: ['Stop working for today', 'Call a friend', 'Start over', 'Wake up early'], correct: 'Stop working for today', explanation: 'Encerrar a jornada de atividades.' },
    { question: 'The benefits definitely "outweigh the drawbacks".', translation: 'Benefícios superam as desvantagens.', options: ['Are greater than the disadvantages', 'Are very risky', 'Cost too much', 'Mean the same thing'], correct: 'Are greater than the disadvantages', explanation: 'Expressão clássica de debate.' },
  ]),
  mkMatch('CEFR-B2.8 — Relacionar: Expressões Idiomáticas B2', 'Upper-Intermediate', 'Ligue a expressão ao seu sentido.', [
    ['See eye to eye', 'Concordar totalmente'],
    ['Keep an eye on', 'Ficar de olho / vigiar'],
    ['On the same page', 'Com o mesmo entendimento'],
    ['In the long run', 'A longo prazo'],
    ['All things considered', 'Pensando bem / considerando tudo'],
  ]),
  mkOrder('CEFR-B2.8 — Monte a Frase: Argumentando no Debate', 'Upper-Intermediate', 'Ordene as palavras.', [
    { correct: 'All things considered the plan works well', translation: 'Considerando tudo o plano funciona bem' },
    { correct: 'We do not always see eye to eye', translation: 'Nem sempre concordamos em tudo' },
    { correct: 'Just to clarify what did you mean ?', translation: 'Só para esclarecer o que você quis dizer?' },
    { correct: 'In the long run patience pays off', translation: 'A longo prazo a paciência compensa' },
  ]),
  mkTF('CEFR-B2.8 — Verdadeiro ou Falso: Expressões Naturais', 'Upper-Intermediate', 'Julgue se o idioma foi usado adequadamente.', [
    { statement: 'I am glad we are finally on the same page.', correct: true, explanation: 'Correta: significa que todos entenderam igual.' },
    { statement: 'We should call it a day because we just woke up.', correct: false, explanation: 'Incorreta: "call it a day" é encerrar o trabalho/dia.' },
    { statement: 'A warm greeting helps break the ice with new guests.', correct: true, explanation: 'Correta: aproxima as pessoas.' },
    { statement: 'What I mean to say is that quality matters most.', correct: true, explanation: 'Correta: ótima forma de esclarecer uma ideia.' },
    { statement: 'She visits us once in a blue moon, meaning every Friday.', correct: false, explanation: 'Incorreta: significa raramente.' },
  ]),
  mkSpeak('CEFR-B2.8 — Pronúncia: Fechamento de Debate B2', 'Upper-Intermediate', 'All things considered, the benefits clearly outweigh the drawbacks in the long run.', 'Mantenha cadência firme e pausas naturais.'),
];
