import { mkQuiz, mkTF, mkOrder, mkMatch, mkCards, mkWrite, mkSpeak } from './helpers.mjs';

// 58 novas atividades de Nível C1 (inglês geral)
export const C1_EXERCISES = [
  // ── CEFR-C1.1 (+4 → 10) — Inversion e Discourse Markers ──
  mkQuiz('CEFR-C1.1 — Quiz: Inversão Negativa Enfática', 'Advanced', 'Escolha a ordem invertida correta após expressões restritivas.', [
    { question: 'Not only ___ the marathon, but she also broke the local record.', translation: 'Não só ela completou a maratona, como bateu o recorde.', options: ['did she finish', 'she finished', 'finished she', 'she did finish'], correct: 'did she finish', explanation: '"Not only" exige auxiliar antes do sujeito.' },
    { question: 'Rarely ___ such a thoughtful exhibition in our city.', translation: 'Raramente vimos uma exposição tão reflexiva.', options: ['have we seen', 'we have seen', 'we saw', 'seen we have'], correct: 'have we seen', explanation: 'Inversão no Present Perfect: "have we seen".' },
    { question: 'Never before ___ so confident speaking in public.', translation: 'Nunca antes ele se sentiu tão confiante.', options: ['had he felt', 'he had felt', 'felt he', 'he felt'], correct: 'had he felt', explanation: '"Never before" + Past Perfect invertido.' },
    { question: 'Under no circumstances ___ unattended luggage be left here.', translation: 'Sob nenhuma circunstância bagagem pode ficar sem supervisão.', options: ['should', 'mustn\'t', 'do', 'to'], correct: 'should', explanation: 'Modal invertido antes do sujeito.' },
  ]),
  mkTF('CEFR-C1.1 — Verdadeiro ou Falso: Regras de Inversão', 'Advanced', 'Avalie se cada inversão está correta.', [
    { statement: 'Little did they know how much the town would change.', correct: true, explanation: 'Correta: inversão clássica com "Little did they know".' },
    { statement: 'Seldom I go to crowded shopping malls.', correct: false, explanation: 'Incorreta: falta inversão → "Seldom do I go".' },
    { statement: 'No sooner had we sat down than the waiter arrived.', correct: true, explanation: 'Correta: "No sooner + had + S + V3 + than".' },
    { statement: 'Only when it rained we decided to cancel.', correct: false, explanation: 'Incorreta: a cláusula principal inverte → "did we decide".' },
    { statement: 'Hardly had the concert started when the power failed.', correct: true, explanation: 'Correta: "Hardly had... when...".' },
  ]),
  mkOrder('CEFR-C1.1 — Monte a Frase: Inversão Avançada', 'Advanced', 'Monte cada frase enfática.', [
    { correct: 'Rarely have I read anything better', translation: 'Raramente li algo melhor' },
    { correct: 'Little did he know what waited', translation: 'Mal sabia ele o que esperava' },
    { correct: 'Never before had we felt warmer', translation: 'Nunca antes tínhamos sentido tanto calor' },
    { correct: 'Only then did she understand everything', translation: 'Só então ela entendeu tudo' },
  ]),
  mkCards('CEFR-C1.1 — Flashcards: Conectores Sofisticados C1', 'Advanced', 'Eleve sua escrita acadêmica e formal:', [
    ['Albeit', 'Embora / ainda que', 'The journey succeeded, albeit with minor delays.'],
    ['Nonetheless', 'Não obstante / ainda assim', 'Challenges remained; nonetheless, morale stayed high.'],
    ['Whereby', 'Pelo qual / por meio do qual', 'A system whereby residents share bicycles.'],
    ['Hence', 'Portanto / daí', 'Rainfall declined; hence the smaller harvest.'],
    ['Albeit brief', 'Embora breve', 'His speech, albeit brief, moved the audience.'],
  ]),

  // ── CEFR-C1.2 (+4 → 10) — Nuances of Modals e Collocations ──
  mkQuiz('CEFR-C1.2 — Quiz: Modais Perfeitos e Deduções', 'Advanced', 'Escolha a nuance modal mais precisa.', [
    { question: 'You ___ watered the garden; it poured all night!', translation: 'Você não precisava ter regado o jardim!', options: ['needn\'t have', 'mustn\'t have', 'can\'t have', 'should have'], correct: 'needn\'t have', explanation: '"Needn\'t have + V3" = foi feito, mas não era necessário.' },
    { question: 'She ___ missed the train — her coat is still on the chair.', translation: 'Ela deve ter perdido o trem.', options: ['must have', 'needn\'t have', 'couldn\'t have', 'would have'], correct: 'must have', explanation: 'Dedução lógica muito provável no passado.' },
    { question: 'He ___ broken the window; he was abroad that day.', translation: 'Ele não pode ter quebrado a janela.', options: ['can\'t have', 'must have', 'might have', 'should have'], correct: 'can\'t have', explanation: 'Impossibilidade lógica no passado.' },
    { question: 'We ___ have overlooked an important detail in the contract.', translation: 'Talvez tenhamos ignorado um detalhe.', options: ['might', 'mustn\'t', 'needn\'t', 'can\'t'], correct: 'might', explanation: 'Possibilidade aberta/cautelosa.' },
  ]),
  mkTF('CEFR-C1.2 — Verdadeiro ou Falso: Nuances Modais', 'Advanced', 'Verifique se a nuance está exata.', [
    { statement: 'They must have left early because the lights are off.', correct: true, explanation: 'Correta: forte dedução baseada em evidência.' },
    { statement: 'I needn\'t have bought milk, yet I didn\'t buy any.', correct: false, explanation: 'Incorreta: "needn\'t have" implica que você COMPROU sem necessidade.' },
    { statement: 'You shouldn\'t have spoken so harshly to him.', correct: true, explanation: 'Correta: crítica diplomática sobre o passado.' },
    { statement: 'She can\'t have seen him since he moved away.', correct: true, explanation: 'Correta: impossibilidade lógica.' },
    { statement: 'He might have to reschedule, doesn\'t he?', correct: false, explanation: 'Incorreta: com "might", não se faz question tag com "doesn\'t".' },
  ]),
  mkMatch('CEFR-C1.2 — Relacionar: Collocations Naturais C1', 'Advanced', 'Combine as palavras que soam nativas juntas.', [
    ['Reach', 'a consensus'],
    ['Strike', 'a balance'],
    ['Raise', 'awareness'],
    ['Pose', 'a threat'],
    ['Bear', 'in mind'],
  ]),
  mkOrder('CEFR-C1.2 — Monte a Frase: Deduções e Collocations', 'Advanced', 'Ordene as palavras.', [
    { correct: 'We must strike a fair balance', translation: 'Devemos encontrar um equilíbrio justo' },
    { correct: 'She needn\'t have rushed so much', translation: 'Ela não precisava ter se apressado tanto' },
    { correct: 'They reached a consensus after hours', translation: 'Eles chegaram a um consenso após horas' },
    { correct: 'You should bear that in mind', translation: 'Você deveria ter isso em mente' },
  ]),

  // ── CEFR-C1.3 (10) — Participle Clauses ──
  mkQuiz('CEFR-C1.3 — Quiz: Participle Clauses Ativas e Passivas', 'Advanced', 'Escolha a forma reduzida mais natural.', [
    { question: '___ the report thoroughly, she noticed two errors.', translation: 'Tendo lido o relatório completamente...', options: ['Having read', 'Read', 'Being read', 'To read'], correct: 'Having read', explanation: 'Ação anterior completada pelo mesmo sujeito.' },
    { question: '___ in 1920, the theater still retains its original charm.', translation: 'Construído em 1920, o teatro ainda preserva seu charme.', options: ['Built', 'Building', 'Having built', 'To build'], correct: 'Built', explanation: 'Sentido passivo usa particípio passado (V3).' },
    { question: '___ tired after the hike, we turned in early.', translation: 'Sentindo-nos cansados após a trilha...', options: ['Feeling', 'Felt', 'Having feel', 'To feeling'], correct: 'Feeling', explanation: 'Causa/motivo com sentido ativo usa -ing.' },
    { question: '___ what to say, Marco simply smiled.', translation: 'Sem saber o que dizer, Marco apenas sorriu.', options: ['Not knowing', 'Knowing not', 'Not known', 'Didn\'t know'], correct: 'Not knowing', explanation: 'Negativa do particípio: "Not + verbo-ing".' },
  ]),
  mkTF('CEFR-C1.3 — Verdadeiro ou Falso: Dangling Participles', 'Advanced', 'Identifique se o sujeito está claro e sem ambiguidade.', [
    { statement: 'Walking down the street, the trees looked green.', correct: false, explanation: 'Ambígua (dangling): parece que as árvores estavam andando.' },
    { statement: 'Walking down the street, I noticed the green trees.', correct: true, explanation: 'Correta: o sujeito "I" pratica "walking".' },
    { statement: 'Having finished lunch, the waiters cleared our table.', correct: false, explanation: 'Ambígua: parece que os garçons terminaram nosso almoço.' },
    { statement: 'Viewed from above, the island resembles a crescent.', correct: true, explanation: 'Correta: "the island" é o que está sendo visto.' },
    { statement: 'Written clearly, the guide appealed to beginners.', correct: true, explanation: 'Correta: "the guide" foi escrito.' },
  ]),
  mkOrder('CEFR-C1.3 — Monte a Frase: Reduzindo Orações', 'Advanced', 'Monte frases elegantes com particípio.', [
    { correct: 'Having packed our bags we departed', translation: 'Tendo arrumado as malas partimos' },
    { correct: 'Built centuries ago the bridge endures', translation: 'Construída há séculos a ponte resiste' },
    { correct: 'Not knowing the route we asked', translation: 'Sem conhecer a rota perguntamos' },
    { correct: 'Encouraged by applause she sang again', translation: 'Encorajada pelos aplausos cantou novamente' },
  ]),
  mkMatch('CEFR-C1.3 — Relacionar: Oração Completa → Reduzida', 'Advanced', 'Ligue a frase original à sua versão C1.', [
    ['Because she felt ill, she stayed home.', 'Feeling ill, she stayed home.'],
    ['After he finished dinner, he read.', 'Having finished dinner, he read.'],
    ['As it was made of wood, it floated.', 'Made of wood, it floated.'],
    ['If it is kept cool, it lasts weeks.', 'Kept cool, it lasts weeks.'],
    ['Since he didn\'t hear us, he left.', 'Not hearing us, he left.'],
  ]),
  mkCards('CEFR-C1.3 — Flashcards: Conectores de Particípio', 'Advanced', 'Variações de estilo C1:', [
    ['Having + V3', 'Tendo feito (anterioridade)', 'Having studied the map, we chose wisely.'],
    ['Given that...', 'Dado que...', 'Given that demand rose, prices adjusted.'],
    ['Judging by...', 'A julgar por...', 'Judging by the clouds, rain is near.'],
    ['Strictly speaking', 'A rigor / falando estritamente', 'Strictly speaking, a tomato is a fruit.'],
    ['All things being equal', 'Mantidas as mesmas condições', 'All things being equal, option A is faster.'],
  ]),
  mkQuiz('CEFR-C1.3 — Quiz: Nuances de Tempo e Condição', 'Advanced', 'Complete com a cláusula correta.', [
    { question: '___ properly, wool sweaters rarely shrink.', translation: 'Lavados corretamente, suéteres de lã raramente encolhem.', options: ['Washed', 'Washing', 'Having wash', 'Wash'], correct: 'Washed', explanation: 'Particípio passivo com ideia condicional ("If washed").' },
    { question: '___ from his tone, he seemed genuinely pleased.', translation: 'A julgar pelo tom dele, parecia satisfeito.', options: ['Judging', 'Judged', 'Judge', 'To judge'], correct: 'Judging', explanation: 'Expressão fixa: "Judging from/by".' },
    { question: '___ been warned twice, they proceeded cautiously.', translation: 'Tendo sido avisados duas vezes...', options: ['Having', 'Being', 'Have', 'Had'], correct: 'Having', explanation: 'Perfect passive participle: "Having been + V3".' },
    { question: 'The letter arrived, ___ good news from abroad.', translation: 'A carta chegou, trazendo boas notícias.', options: ['bringing', 'brought', 'brings', 'to bringing'], correct: 'bringing', explanation: 'Particípio no fim indicando resultado/acompanhamento.' },
  ]),
  mkOrder('CEFR-C1.3 — Monte a Frase: Fluidez Narrativa', 'Advanced', 'Ordene corretamente.', [
    { correct: 'Judging by her smile she agreed', translation: 'A julgar pelo sorriso ela concordou' },
    { correct: 'Left untouched the painting stayed vivid', translation: 'Deixada intacta a pintura permaneceu vívida' },
    { correct: 'Having waited long enough we left', translation: 'Tendo esperado o bastante saímos' },
    { correct: 'Strictly speaking that detail matters little', translation: 'A rigor esse detalhe importa pouco' },
  ]),
  mkTF('CEFR-C1.3 — Verdadeiro ou Falso: Particípios Perfeitos', 'Advanced', 'Julgue cada construção.', [
    { statement: 'Having been told the truth, she felt relieved.', correct: true, explanation: 'Correta: passiva perfeita reduzida.' },
    { statement: 'Being finish early, we went to the park.', correct: false, explanation: 'Incorreta: use "Having finished early".' },
    { statement: 'Compared with last year, sales are stronger.', correct: true, explanation: 'Correta: comparação reduzida passiva.' },
    { statement: 'While waited for the bus, I read a chapter.', correct: false, explanation: 'Incorreta: sentido ativo → "While waiting".' },
    { statement: 'Not wishing to interrupt, he stayed silent.', correct: true, explanation: 'Correta: negação limpa antes do -ing.' },
  ]),
  mkWrite('CEFR-C1.3 — Escrita: Relato Conciso com Particípio', 'Advanced', 'Escreva um parágrafo de 4 a 5 frases descrevendo uma visita cultural ou viagem usando pelo menos uma cláusula com "Having + V3" e uma passiva com V3.', 45, ['Evite dangling participles (verifique o sujeito após a vírgula)'], 'Having saved up for months, we finally set off on a week-long journey through southern Portugal. Built along dramatic cliffs, the coastal towns offered breathtaking views at every turn. Not wanting to miss local traditions, we dined at small family-run taverns each evening. Inspired by the architecture and hospitality, we resolved to return soon.'),
  mkSpeak('CEFR-C1.3 — Pronúncia: Ritmo das Participle Clauses', 'Advanced', 'Having explored the historic quarter for hours, we rested beside a fountain built centuries ago.', 'Use uma pausa breve após "hours" para clareza.'),

  // ── CEFR-C1.4 (10) — Ellipsis e Substitution ──
  mkQuiz('CEFR-C1.4 — Quiz: So, Not, Do So e One/Ones', 'Advanced', 'Evite repetições escolhendo o substituto correto.', [
    { question: 'Will the outdoor market open in the rain? — I hope ___.', translation: 'Espero que não.', options: ['not', 'no', 'don\'t', 'none'], correct: 'not', explanation: 'Negação após "hope": "I hope not".' },
    { question: 'If you wish to change your booking, please ___ before Friday.', translation: 'Se desejar alterar a reserva, faça isso antes de sexta.', options: ['do so', 'make so', 'be so', 'do it so'], correct: 'do so', explanation: '"Do so" substitui formalmente uma ação anterior.' },
    { question: 'I don\'t enjoy horror films. — ___ do I.', translation: 'Eu também não.', options: ['Neither', 'So', 'Either', 'Also'], correct: 'Neither', explanation: 'Concordância negativa com inversão: "Neither do I".' },
    { question: 'These ceramic mugs are lovely, especially the green ___.', translation: 'Especialmente as verdes.', options: ['ones', 'one', 'them', 'those ones'], correct: 'ones', explanation: 'Substantivo plural contável → "ones".' },
  ]),
  mkTF('CEFR-C1.4 — Verdadeiro ou Falso: Elipse Natural', 'Advanced', 'Verifique se a omissão está natural.', [
    { statement: 'She wanted to join us, but she wasn\'t able to.', correct: true, explanation: 'Correta: elipse após "to".' },
    { statement: 'I think no that he will arrive tonight.', correct: false, explanation: 'Incorreta: diga "I don\'t think so".' },
    { statement: 'He speaks French, and so does his wife.', correct: true, explanation: 'Correta: inversão com "so does".' },
    { statement: 'Some travelers prefer hostels; others prefer hotels.', correct: true, explanation: 'Correta: contraste limpo sem repetir "travelers".' },
    { statement: 'Have they confirmed? — I suppose not.', correct: true, explanation: 'Correta: substituição natural de oração negativa.' },
  ]),
  mkMatch('CEFR-C1.4 — Relacionar: Substituições Elegantes', 'Advanced', 'Conecte cada pergunta à resposta mais natural.', [
    ['Are we still meeting at noon?', 'I believe so.'],
    ['Did he bring a coat?', 'I\'m afraid not.'],
    ['I have never tried skiing.', 'Neither have I.'],
    ['I love dark chocolate.', 'So do I.'],
    ['Which chair should I take?', 'Take the wooden one.'],
  ]),
  mkOrder('CEFR-C1.4 — Monte a Frase: Respostas Sem Repetição', 'Advanced', 'Ordene corretamente.', [
    { correct: 'She asked to leave and did so', translation: 'Ela pediu para sair e assim o fez' },
    { correct: 'I would attend if I could', translation: 'Eu compareceria se pudesse' },
    { correct: 'Neither of us expected that outcome', translation: 'Nenhum de nós esperava esse resultado' },
    { correct: 'Please replace the broken one soon', translation: 'Por favor substitua o quebrado logo' },
  ]),
  mkCards('CEFR-C1.4 — Flashcards: Expressões de Elipse C1', 'Advanced', 'Frases curtas que soam nativas:', [
    ['If necessary', 'Se necessário', 'Call me later, if necessary.'],
    ['When possible', 'Quando possível', 'Arrive early when possible.'],
    ['I dare say', 'Ouso dizer', 'I dare say she was right.'],
    ['I\'m afraid not', 'Receio que não', 'Is tickets left? I\'m afraid not.'],
    ['Not that I know of', 'Não que eu saiba', 'Did he move? Not that I know of.'],
  ]),
  mkQuiz('CEFR-C1.4 — Quiz: Concordância Rápida', 'Advanced', 'Escolha a resposta gramaticalmente exata.', [
    { question: 'They hadn\'t seen the film before, and ___ had we.', translation: 'E nós também não.', options: ['nor', 'so', 'too', 'either'], correct: 'nor', explanation: '"Nor" funciona como "neither" após oração negativa.' },
    { question: 'You promised to write every week, yet you haven\'t ___.', translation: 'E mesmo assim você não fez isso.', options: ['done so', 'did so', 'so done', 'made'], correct: 'done so', explanation: 'No Present Perfect: "haven\'t done so".' },
    { question: 'I don\'t have a red pen, only a blue ___.', translation: 'Só uma azul.', options: ['one', 'ones', 'that', 'it'], correct: 'one', explanation: 'Substantivo contável singular → "one".' },
    { question: 'Is the train delayed? — I ___ not, we are on schedule.', translation: 'Acho que não.', options: ['guess', 'think no', 'believe no', 'say no'], correct: 'guess', explanation: '"I guess not" é muito natural.' },
  ]),
  mkOrder('CEFR-C1.4 — Monte a Frase: Fluidez em Diálogo', 'Advanced', 'Ordene corretamente.', [
    { correct: 'He promised to help but didn\'t', translation: 'Ele prometeu ajudar mas não ajudou' },
    { correct: 'I enjoy hiking and so does Anna', translation: 'Eu gosto de trilhas e a Anna também' },
    { correct: 'If so please let me know early', translation: 'Se sim por favor avise cedo' },
    { correct: 'She prefers tea while I prefer coffee', translation: 'Ela prefere chá enquanto prefiro café' },
  ]),
  mkTF('CEFR-C1.4 — Verdadeiro ou Falso: So / Neither / One', 'Advanced', 'Verifique cada frase.', [
    { statement: 'If so, we should depart right away.', correct: true, explanation: 'Correta: "If so" = se for o caso.' },
    { statement: 'I want the leather shoes, not the canvas one.', correct: false, explanation: 'Incorreta: "shoes" é plural → "canvas ones".' },
    { statement: 'If not, we can postpone until Monday.', correct: true, explanation: 'Correta: "If not" = caso contrário.' },
    { statement: 'He hadn\'t replied, and neither had she.', correct: true, explanation: 'Correta: inversão correta com "neither had".' },
    { statement: 'She asked me to sign, and I did so willingly.', correct: true, explanation: 'Correta: "did so" elegante.' },
  ]),
  mkWrite('CEFR-C1.4 — Escrita: Diálogo Curto Sem Repetições', 'Advanced', 'Escreva um diálogo curto (4 a 6 falas) usando pelo menos "So do I / Neither do I", "I hope not / I think so" e "one / ones".', 35, ['Foque em respostas enxutas e naturais'], 'A: I haven\'t booked our museum tickets yet, and I\'m worried they might sell out. B: I hope not! I usually prefer morning visits anyway. A: So do I, especially the quiet weekday ones. B: Should we reserve them tonight? A: I think so — let\'s do so right after dinner.'),
  mkSpeak('CEFR-C1.4 — Pronúncia: Naturalidade em Elipses', 'Advanced', 'I have never visited Scotland, and neither has my sister, though we both hope to someday.', 'Note a leveza das pausas em "neither has" e "hope to".'),

  // ── CEFR-C1.5 (10) — Subjunctive e Registro Formal ──
  mkQuiz('CEFR-C1.5 — Quiz: Mandative Subjunctive', 'Advanced', 'Escolha a forma base correta do subjuntivo formal.', [
    { question: 'The board insisted that every applicant ___ a portfolio.', translation: 'O conselho insistiu que cada candidato envie um portfólio.', options: ['submit', 'submits', 'submitted', 'submitting'], correct: 'submit', explanation: 'Subjuntivo em inglês usa sempre a forma base (sem -s).' },
    { question: 'It is essential that he ___ notified immediately.', translation: 'É essencial que ele seja notificado imediatamente.', options: ['be', 'is', 'was', 'being'], correct: 'be', explanation: 'Passiva no subjuntivo: "be + V3".' },
    { question: 'They recommended that she ___ the proposal carefully.', translation: 'Eles recomendaram que ela revise a proposta.', options: ['review', 'reviews', 'reviewed', 'to review'], correct: 'review', explanation: 'Após "recommend that", use verbo base.' },
    { question: 'The law demands that helmets ___ worn by cyclists.', translation: 'A lei exige que capacetes sejam usados.', options: ['be', 'are', 'were', 'been'], correct: 'be', explanation: 'Forma base "be" independentemente do plural.' },
  ]),
  mkMatch('CEFR-C1.5 — Relacionar: Informal → Formal (Registro C1)', 'Advanced', 'Associe cada verbo informal ao equivalente formal.', [
    ['Find out', 'Ascertain'],
    ['Put off', 'Defer'],
    ['Look into', 'Investigate'],
    ['Make sure', 'Ensure'],
    ['Get worse', 'Deteriorate'],
  ]),
  mkTF('CEFR-C1.5 — Verdadeiro ou Falso: Escrita Formal', 'Advanced', 'Avalie se o registro está formal e preciso.', [
    { statement: 'It is imperative that she remain calm.', correct: true, explanation: 'Correta: subjuntivo formal ("remain").' },
    { statement: 'We suggest that he takes the earlier flight.', correct: false, explanation: 'No subjuntivo formal, prefere-se "take" (sem -s).' },
    { statement: 'The committee opted to defer the vote.', correct: true, explanation: 'Correta: vocabulário formal preciso.' },
    { statement: 'Furthermore, the report looks kinda awesome.', correct: false, explanation: 'Incorreta: "kinda awesome" quebra o registro formal.' },
    { statement: 'Be that as it may, caution is advised.', correct: true, explanation: 'Correta: expressão formal clássica.' },
  ]),
  mkOrder('CEFR-C1.5 — Monte a Frase: Normas e Recomendações', 'Advanced', 'Ordene corretamente.', [
    { correct: 'It is vital that everyone be informed', translation: 'É vital que todos sejam informados' },
    { correct: 'The panel proposed that fees remain unchanged', translation: 'O painel propôs que taxas permaneçam iguais' },
    { correct: 'We must ascertain the exact cause', translation: 'Precisamos apurar a causa exata' },
    { correct: 'They insisted that he apologize publicly', translation: 'Eles insistiram que ele se desculpasse publicamente' },
  ]),
  mkCards('CEFR-C1.5 — Flashcards: Nominalização Acadêmica', 'Advanced', 'Transforme verbos em substantivos para relatórios formais:', [
    ['Decide → Decision', 'Decisão', 'The decision was reached unanimously.'],
    ['Fail → Failure', 'Falha / fracasso', 'Failure to comply carries penalties.'],
    ['Expand → Expansion', 'Expansão', 'Rapid expansion required new staff.'],
    ['Implement → Implementation', 'Implementação', 'Careful implementation minimized friction.'],
    ['Assess → Assessment', 'Avaliação', 'An objective assessment revealed gaps.'],
  ]),
  mkQuiz('CEFR-C1.5 — Quiz: Ajustando o Registro', 'Advanced', 'Escolha a versão mais apropriada para um relatório formal.', [
    { question: 'Substitua "We got a lot of complaints about noise."', translation: 'Qual é a opção mais formal?', options: ['Numerous complaints were received regarding noise.', 'Tons of people moaned about noise.', 'Lots of folks hated the loud noise.', 'Noise got super annoying for many.'], correct: 'Numerous complaints were received regarding noise.', explanation: 'Objetiva, impessoal e precisa.' },
    { question: 'It is crucial that the document ___ confidential.', translation: 'É crucial que o documento permaneça confidencial.', options: ['remain', 'remains', 'remained', 'remaining'], correct: 'remain', explanation: 'Subjuntivo com forma base.' },
    { question: 'Substitua "fix the problem" em texto acadêmico:', translation: 'Qual opção é mais formal?', options: ['address the issue', 'sort things out', 'patch it up', 'make it cool'], correct: 'address the issue', explanation: '"Address the issue" é padrão C1.' },
    { question: 'The policy requires that applicants ___ fluent in English.', translation: 'A política exige que candidatos sejam fluentes.', options: ['be', 'are', 'is', 'were'], correct: 'be', explanation: 'Subjuntivo formal "be".' },
  ]),
  mkOrder('CEFR-C1.5 — Monte a Frase: Frases Acadêmicas', 'Advanced', 'Ordene corretamente.', [
    { correct: 'Further research is required to clarify trends', translation: 'Pesquisas adicionais são necessárias' },
    { correct: 'She demanded that errors be corrected immediately', translation: 'Ela exigiu que erros fossem corrigidos' },
    { correct: 'Increased participation led to stronger outcomes', translation: 'Maior participação gerou melhores resultados' },
    { correct: 'Please ensure all guidelines are followed', translation: 'Certifique-se de seguir todas as diretrizes' },
  ]),
  mkMatch('CEFR-C1.5 — Relacionar: Expressões Formais', 'Advanced', 'Ligue ao significado.', [
    ['In light of', 'À luz de / considerando'],
    ['With regard to', 'Com relação a'],
    ['Prior to', 'Antes de'],
    ['Pursuant to', 'De acordo com (formal/legal)'],
    ['On behalf of', 'Em nome de'],
  ]),
  mkWrite('CEFR-C1.5 — Escrita: Recomendação Formal', 'Advanced', 'Escreva um pequeno comunicado formal (4 a 5 frases) recomendando melhorias em uma biblioteca ou espaço público usando ao menos um subjuntivo ("recommended that ... be/extend").', 45, ['Mantenha tom objetivo e formal', 'Evite contrações (use "do not", "it is")'], 'In light of recent visitor feedback, the committee recommends that the municipal library extend its evening opening hours. It is essential that quiet reading zones be preserved while additional study desks are introduced. Furthermore, staff should ascertain whether online booking would reduce peak-hour congestion. These measures are expected to enhance accessibility for all residents.'),
  mkSpeak('CEFR-C1.5 — Pronúncia: Tom Formal e Objetivo', 'Advanced', 'It is imperative that every stakeholder be informed prior to the formal announcement.', 'Mantenha cadência firme e dicção precisa.'),

  // ── CEFR-C1.6 (10) — Advanced Phrasal Verbs e Idioms ──
  mkQuiz('CEFR-C1.6 — Quiz: Phrasal Verbs de Três Palavras', 'Advanced', 'Escolha a combinação exata.', [
    { question: 'We must cut down ___ unnecessary plastic waste.', translation: 'Precisamos reduzir o lixo plástico desnecessário.', options: ['on', 'at', 'for', 'to'], correct: 'on', explanation: 'Expressão fixa: "cut down on".' },
    { question: 'She always lives up ___ her own high standards.', translation: 'Ela sempre corresponde aos seus próprios padrões.', options: ['to', 'with', 'for', 'on'], correct: 'to', explanation: '"Live up to" = corresponder às expectativas.' },
    { question: 'I cannot put up ___ constant interruptions anymore.', translation: 'Não suporto mais interrupções constantes.', options: ['with', 'for', 'on', 'by'], correct: 'with', explanation: '"Put up with" = tolerar.' },
    { question: 'He came up ___ a compelling solution overnight.', translation: 'Ele bolou uma solução convincente.', options: ['with', 'to', 'on', 'at'], correct: 'with', explanation: '"Come up with" = idealizar/propor.' },
  ]),
  mkMatch('CEFR-C1.6 — Relacionar: Phrasal Verbs C1', 'Advanced', 'Conecte cada expressão ao significado.', [
    ['Bring about', 'Provocar / causar mudança'],
    ['Rule out', 'Descartar uma possibilidade'],
    ['Come across as', 'Passar a impressão de'],
    ['Clamp down on', 'Reprimir / controlar com rigor'],
    ['Touch upon', 'Abordar brevemente um tema'],
  ]),
  mkTF('CEFR-C1.6 — Verdadeiro ou Falso: Idioms C1', 'Advanced', 'Verifique se o idioma combina com o contexto.', [
    { statement: 'She hit the nail on the head with that diagnosis.', correct: true, explanation: 'Correta: acertou em cheio.' },
    { statement: 'Don\'t beat around the bush — just tell me the truth.', correct: true, explanation: 'Correta: não enrole.' },
    { statement: 'They ruled out the plan because it was guaranteed to win.', correct: false, explanation: 'Incorreta: "rule out" significa descartar/eliminar.' },
    { statement: 'We had to cut corners on safety to make it safer.', correct: false, explanation: 'Incorreta: "cut corners" é economizar reduzindo qualidade.' },
    { statement: 'Let us leave no stone unturned during our search.', correct: true, explanation: 'Correta: tentar todas as possibilidades.' },
  ]),
  mkOrder('CEFR-C1.6 — Monte a Frase: Expressões C1', 'Advanced', 'Ordene as palavras.', [
    { correct: 'We cannot rule out that option yet', translation: 'Ainda não podemos descartar essa opção' },
    { correct: 'Her comment hit the nail squarely', translation: 'O comentário dela acertou em cheio' },
    { correct: 'He came across as genuinely sincere', translation: 'Ele pareceu genuinamente sincero' },
    { correct: 'They aim to cut down on waste', translation: 'Eles visam reduzir o desperdício' },
  ]),
  mkCards('CEFR-C1.6 — Flashcards: Idioms Figurativos C1', 'Advanced', 'Expressões autênticas:', [
    ['Cut corners', 'Fazer de forma apressada/barata', 'Never cut corners on quality.'],
    ['The tip of the iceberg', 'Só uma pequena parte de algo maior', 'That complaint is just the tip of the iceberg.'],
    ['Sit on the fence', 'Ficar em cima do muro', 'Stop sitting on the fence and decide.'],
    ['Go the extra mile', 'Fazer além do esperado', 'She always goes the extra mile for guests.'],
    ['Bite off more than you can chew', 'Assumir mais do que dá conta', 'He bit off more than he could chew.'],
  ]),
  mkQuiz('CEFR-C1.6 — Quiz: Idioms em Contexto', 'Advanced', 'Escolha a expressão ideal.', [
    { question: 'He hates choosing sides, so he tends to ___.', translation: 'Ele fica em cima do muro.', options: ['sit on the fence', 'break the ice', 'hit the roof', 'spill the beans'], correct: 'sit on the fence', explanation: '"Sit on the fence" = permanecer indeciso.' },
    { question: 'These three complaints are only ___.', translation: 'São só a ponta do iceberg.', options: ['the tip of the iceberg', 'a piece of cake', 'once in a blue moon', 'under the weather'], correct: 'the tip of the iceberg', explanation: 'Pequena parte visível de um problema maior.' },
    { question: 'By taking on four extra classes, she ___.', translation: 'Assumiu mais do que dava conta.', options: ['bit off more than she could chew', 'called it a day', 'kept her fingers crossed', 'broke a leg'], correct: 'bit off more than she could chew', explanation: 'Sobrecarregar-se com tarefas.' },
    { question: 'New technology can ___ remarkable shifts in education.', translation: 'Pode provocar mudanças notáveis.', options: ['bring about', 'put up with', 'fall out with', 'look down on'], correct: 'bring about', explanation: '"Bring about" = causar/gerar mudança.' },
  ]),
  mkOrder('CEFR-C1.6 — Monte a Frase: Idioms no Cotidiano', 'Advanced', 'Ordene corretamente.', [
    { correct: 'She always goes the extra mile', translation: 'Ela sempre faz além do esperado' },
    { correct: 'Please stop beating around the bush', translation: 'Por favor pare de enrolar' },
    { correct: 'We must leave no stone unturned', translation: 'Não devemos deixar nada sem verificar' },
    { correct: 'He lives up to high expectations', translation: 'Ele corresponde a altas expectativas' },
  ]),
  mkMatch('CEFR-C1.6 — Relacionar: Idiom → Sentido', 'Advanced', 'Ligue cada expressão ao seu significado.', [
    ['Play it by ear', 'Improvisar conforme a situação'],
    ['Burn the midnight oil', 'Estudar/trabalhar até tarde'],
    ['Under the weather', 'Indisposto / meio doente'],
    ['See the big picture', 'Enxergar o contexto geral'],
    ['Take it with a pinch of salt', 'Não acreditar cegamente'],
  ]),
  mkWrite('CEFR-C1.6 — Escrita: Expressando Idioms com Naturalidade', 'Advanced', 'Escreva 4 frases sobre hábitos de estudo ou trabalho usando pelo menos 2 phrasal verbs C1 ("bring about", "cut down on", "rule out") e 1 idiom ("go the extra mile", "see the big picture").', 40, ['Integre as expressões naturalmente ao contexto'], 'To bring about real progress in fluency, learners should cut down on passive scrolling and read actively each day. I cannot rule out the benefit of short daily breaks, because resting keeps focus sharp. Ultimately, seeing the big picture encourages you to go the extra mile even on busy weeks.'),
  mkSpeak('CEFR-C1.6 — Pronúncia: Idioms em Ritmo Natural', 'Advanced', 'Instead of beating around the bush, she hit the nail on the head and helped us see the big picture.', 'Pratique a ligação natural das palavras sem pausa mecânica.'),

  // ── CEFR-C1.7 (5) — Apresentações e Persuasão ──
  mkQuiz('CEFR-C1.7 — Quiz: Transições Executivas', 'Advanced', 'Escolha a expressão mais fluida para apresentações.', [
    { question: 'To put this into ___, participation doubled last year.', translation: 'Para colocar em perspectiva...', options: ['perspective', 'picture', 'frame', 'shadow'], correct: 'perspective', explanation: 'Expressão fixa: "To put this into perspective".' },
    { question: 'Having covered the background, let us ___ to the findings.', translation: 'Passemos às descobertas.', options: ['turn', 'walk', 'leave', 'stay'], correct: 'turn', explanation: '"Turn to" = mudar de tópico elegantemente.' },
    { question: '___ that concern is valid, the long-term data disagrees.', translation: 'Embora essa preocupação seja válida...', options: ['While', 'Despite', 'Because', 'Due to'], correct: 'While', explanation: '"While" reconhece o ponto oposto antes do argumento.' },
    { question: 'If I may ___ that question into two parts...', translation: 'Se me permite dividir essa pergunta...', options: ['break', 'cut', 'slice', 'push'], correct: 'break', explanation: '"Break down / break into parts".' },
  ]),
  mkMatch('CEFR-C1.7 — Relacionar: Etapas de Uma Apresentação', 'Advanced', 'Associe cada frase ao momento ideal.', [
    ['Let us turn our attention to...', 'Transição de tópico'],
    ['To put this into perspective...', 'Contextualizar um dado'],
    ['That is a thought-provoking question.', 'Lidar com perguntas da plateia'],
    ['I would argue that...', 'Defender uma tese'],
    ['The key takeaway here is...', 'Conclusão principal'],
  ]),
  mkOrder('CEFR-C1.7 — Monte a Frase: Persuasão C1', 'Advanced', 'Ordene corretamente.', [
    { correct: 'The key takeaway is clear consistency', translation: 'A lição principal é consistência clara' },
    { correct: 'I would argue that quality endures', translation: 'Eu argumentaria que a qualidade perdura' },
    { correct: 'Having reviewed options let us proceed', translation: 'Tendo revisado opções vamos prosseguir' },
    { correct: 'To put things in perspective look back', translation: 'Para contextualizar olhe para trás' },
  ]),
  mkWrite('CEFR-C1.7 — Escrita: Abertura de Apresentação', 'Advanced', 'Escreva a introdução de uma apresentação (4 frases) sobre um tema de interesse geral (educação, viagens, saúde ou cultura) usando "To put this into perspective" e "The key takeaway".', 40, ['Adote tom envolvente e organizado'], 'Good morning everyone, and thank you for joining. Today I would like to explore how daily walking transforms urban well-being. To put this into perspective, even twenty minutes outdoors noticeably lowers stress levels. Having examined several city studies, the key takeaway is simple: walkable neighborhoods foster healthier, happier communities.'),
  mkSpeak('CEFR-C1.7 — Pronúncia: Oratória de Apresentação', 'Advanced', 'That is a thought-provoking question; if I may address it briefly, the key takeaway is long-term consistency.', 'Faça pausas estratégicas após "question" e "briefly".'),

  // ── CEFR-C1.8 (5) — Relatórios, Feedback e Síntese ──
  mkQuiz('CEFR-C1.8 — Quiz: Feedback Construtivo C1', 'Advanced', 'Escolha a formulação mais diplomática e firme.', [
    { question: 'The timeline appears ___ optimistic given our current resources.', translation: 'O cronograma parece otimista demais.', options: ['overly', 'super', 'crazy', 'madly'], correct: 'overly', explanation: '"Overly optimistic" é elegante e objetivo.' },
    { question: 'It might be ___ reconsidering the structure of chapter two.', translation: 'Talvez valha reconsiderar...', options: ['worth', 'good', 'fair', 'kind'], correct: 'worth', explanation: '"Worth + -ing" suaviza críticas construtivas.' },
    { question: 'In ___ of the findings, we suggest expanding weekend hours.', translation: 'À luz das descobertas...', options: ['light', 'sun', 'time', 'part'], correct: 'light', explanation: 'Expressão fixa: "In light of".' },
    { question: 'To sum ___, balance must remain our central priority.', translation: 'Em resumo...', options: ['up', 'down', 'out', 'in'], correct: 'up', explanation: '"To sum up" sintetiza ideias.' },
  ]),
  mkTF('CEFR-C1.8 — Verdadeiro ou Falso: Tom de Relatório', 'Advanced', 'Avalie a adequação do tom.', [
    { statement: 'While the draft shows promise, several claims require citations.', correct: true, explanation: 'Correta: elogia primeiro e aponta melhoria específica.' },
    { statement: 'This report is totally terrible and makes zero sense.', correct: false, explanation: 'Incorreta: agressivo e pouco profissional.' },
    { statement: 'I recommend prioritizing clarity over sheer length.', correct: true, explanation: 'Correta: direto e construtivo.' },
    { statement: 'In light of the survey, evening sessions are recommended.', correct: true, explanation: 'Correta: conclusão embasada.' },
    { statement: 'To wrap up, we didn\'t really bother checking the math.', correct: false, explanation: 'Incorreta: tom inadequado para relatório.' },
  ]),
  mkOrder('CEFR-C1.8 — Monte a Frase: Conclusões Executivas', 'Advanced', 'Ordene corretamente.', [
    { correct: 'It might be worth revising that paragraph', translation: 'Talvez valha revisar aquele parágrafo' },
    { correct: 'In light of feedback changes were made', translation: 'À luz do feedback mudanças foram feitas' },
    { correct: 'The proposal shows considerable promise overall', translation: 'A proposta mostra promessa considerável' },
    { correct: 'To sum up accessibility remains paramount', translation: 'Em resumo acessibilidade continua primordial' },
  ]),
  mkCards('CEFR-C1.8 — Flashcards: Expressões de Feedback C1', 'Advanced', 'Repertório útil para revisões:', [
    ['Shows great promise', 'Mostra grande potencial', 'The initiative shows great promise.'],
    ['Overly ambitious', 'Ambicioso demais (diplomático)', 'The schedule feels overly ambitious.'],
    ['Merits closer attention', 'Merece atenção mais cuidadosa', 'Section three merits closer attention.'],
    ['In light of', 'Considerando / à luz de', 'In light of recent data, we adjusted.'],
    ['Paramount', 'Primordial / essencial', 'Clarity of tone is paramount.'],
  ]),
  mkWrite('CEFR-C1.8 — Escrita: Parecer Construtivo', 'Advanced', 'Escreva um feedback construtivo curto (4 frases) sobre um curso ou evento cultural, destacando um ponto forte e sugerindo uma melhoria com polidez C1.', 40, ['Use "While ... shows great promise" e "It might be worth ...ing"'], 'Overall, the weekend workshop showed great promise and engaged participants effectively. The guest speakers were well prepared, and discussions remained lively throughout. However, the schedule appeared overly compressed on the second afternoon. Going forward, it might be worth allocating slightly longer breaks for informal networking.'),
];
