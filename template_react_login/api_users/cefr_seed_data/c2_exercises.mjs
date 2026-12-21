import { mkQuiz, mkTF, mkOrder, mkMatch, mkCards, mkWrite, mkSpeak } from './helpers.mjs';

// 58 novas atividades de Nível C2 (inglês geral)
export const C2_EXERCISES = [
  // ── CEFR-C2.1 (+4 → 10) — Retórica, Hedging e Argumentação ──
  mkQuiz('CEFR-C2.1 — Quiz: Hedging e Precisão Retórica', 'Proficiency', 'Escolha a formulação mais refinada para cada afirmação.', [
    { question: 'It is ___ the most influential biography of the decade.', translation: 'É defensavelmente a biografia mais influente.', options: ['arguably', 'loudly', 'plainly not', 'recklessly'], correct: 'arguably', explanation: '"Arguably" atenua com elegância afirmações de valor.' },
    { question: 'Far from ___ an obstacle, diversity enriches the dialogue.', translation: 'Longe de ser um obstáculo, a diversidade enriquece.', options: ['being', 'to be', 'been', 'be'], correct: 'being', explanation: '"Far from + -ing" cria contraste enfático.' },
    { question: 'Be that as it ___, we cannot dismiss long-term risks.', translation: 'Seja como for...', options: ['may', 'can', 'will', 'must'], correct: 'may', explanation: 'Expressão fixa: "Be that as it may".' },
    { question: 'Suffice it ___ say, preparation made the difference.', translation: 'Basta dizer que...', options: ['to', 'for', 'of', 'with'], correct: 'to', explanation: 'Locução fixa: "Suffice it to say".' },
  ]),
  mkTF('CEFR-C2.1 — Verdadeiro ou Falso: Nuance Diplomática', 'Proficiency', 'Avalie a sofisticação de cada frase.', [
    { statement: 'While the proposal has merit, its scope appears somewhat prohibitive.', correct: true, explanation: 'Correta: crítica firme e altamente diplomática.' },
    { statement: 'Suffice it saying, everything went wrong.', correct: false, explanation: 'Incorreta: a forma exata é "Suffice it to say".' },
    { statement: 'Compelling though the argument is, key evidence is absent.', correct: true, explanation: 'Correta: concessão estilística elegante.' },
    { statement: 'Be that as it might, we agree completely.', correct: false, explanation: 'Incorreta: usa-se "may" → "Be that as it may".' },
    { statement: 'The evidence lends credence to the alternative theory.', correct: true, explanation: 'Correta: collocation avançada ("lend credence to").' },
  ]),
  mkOrder('CEFR-C2.1 — Monte a Frase: Argumentação C2', 'Proficiency', 'Ordene as palavras.', [
    { correct: 'Far from helping delays eroded trust', translation: 'Longe de ajudar os atrasos corroeram a confiança' },
    { correct: 'Be that as it may caution endures', translation: 'Seja como for a cautela permanece' },
    { correct: 'Suffice it to say balance matters most', translation: 'Basta dizer que o equilíbrio importa mais' },
    { correct: 'This provides a very compelling rationale', translation: 'Isso oferece uma justificativa muito convincente' },
  ]),
  mkCards('CEFR-C2.1 — Flashcards: Expressões de Debate C2', 'Proficiency', 'Repertório de alto nível:', [
    ['Lend credence to', 'Dar credibilidade a', 'New records lend credence to her claim.'],
    ['Compelling rationale', 'Justificativa convincente', 'They presented a compelling rationale.'],
    ['Brush aside', 'Descartar/ignorar facilmente', 'We cannot brush aside public concern.'],
    ['Unintended consequences', 'Consequências imprevistas', 'Hasty reforms risk unintended consequences.'],
    ['Nuanced perspective', 'Perspectiva matizada', 'Her essay offered a nuanced perspective.'],
  ]),

  // ── CEFR-C2.2 (+4 → 10) — Idioms Complexos, Ironia e US/UK ──
  mkQuiz('CEFR-C2.2 — Quiz: Expressões Idiomáticas e Subtexto', 'Proficiency', 'Identifique o sentido preciso ou subtexto.', [
    { question: 'He decided to play ___ to test the strength of our plan.', translation: 'Ele questionou para testar a ideia.', options: ['devil\'s advocate', 'cold feet', 'second fiddle', 'wild goose'], correct: 'devil\'s advocate', explanation: '"Play devil\'s advocate" = argumentar contra para testar a tese.' },
    { question: 'Nobody mentioned the budget — it was the ___.', translation: 'Era o problema óbvio ignorado.', options: ['elephant in the room', 'silver lining', 'piece of cake', 'red herring'], correct: 'elephant in the room', explanation: 'Assunto evidente que todos evitam.' },
    { question: 'In British understatement, "That\'s an interesting idea" often implies:', translation: 'Qual é o subtexto provável?', options: ['Polite disagreement', 'Absolute excitement', 'Complete confusion', 'Urgent agreement'], correct: 'Polite disagreement', explanation: 'Subtexto britânico típico.' },
    { question: 'If a UK host says "Let\'s table this issue", they usually mean:', translation: 'Diferença clássica UK vs US:', options: ['Put it on the agenda now', 'Postpone it indefinitely', 'Throw it away', 'Vote secretly'], correct: 'Put it on the agenda now', explanation: 'No UK = colocar em pauta; nos EUA = adiar!' },
  ]),
  mkMatch('CEFR-C2.2 — Relacionar: Idioms C2 Avançados', 'Proficiency', 'Conecte cada expressão ao significado.', [
    ['Red herring', 'Pista falsa que desvia atenção'],
    ['Move the needle', 'Gerar impacto mensurável'],
    ['Bite the bullet', 'Encarar algo difícil inevitável'],
    ['Blessing in disguise', 'Algo ruim que traz benefício oculto'],
    ['Keep at arm\'s length', 'Manter distância emocional/formal'],
  ]),
  mkOrder('CEFR-C2.2 — Monte a Frase: Idioms com Precisão', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Let us address the elephant directly', translation: 'Vamos encarar o problema óbvio diretamente' },
    { correct: 'That setback proved a blessing ultimately', translation: 'Aquele revés provou-se uma bênção no fim' },
    { correct: 'She refused to follow red herrings', translation: 'Ela recusou seguir pistas falsas' },
    { correct: 'We must bite the bullet today', translation: 'Devemos encarar a tarefa difícil hoje' },
  ]),
  mkSpeak('CEFR-C2.2 — Pronúncia: Nuances US e UK', 'Proficiency', 'Rather than chasing a red herring, let us play devil\'s advocate and tackle the elephant in the room.', 'Pratique entonação natural e ritmo articulado.'),

  // ── CEFR-C2.3 (10) — Fronting e Stylistic Inversion ──
  mkQuiz('CEFR-C2.3 — Quiz: Fronting e Inversão Estilística', 'Proficiency', 'Escolha a construção literária/oratória correta.', [
    { question: 'Much ___ I admire his courage, I question the timing.', translation: 'Por mais que eu admire sua coragem...', options: ['as', 'so', 'even', 'that'], correct: 'as', explanation: 'Estrutura clássica: "Much as + sujeito + verbo".' },
    { question: '___ was the applause that the encore lasted ten minutes.', translation: 'Tão intensos foram os aplausos...', options: ['Such', 'So', 'Too', 'Very'], correct: 'Such', explanation: '"Such was + substantivo + that".' },
    { question: 'Only after years of study ___ she achieve true fluency.', translation: 'Só após anos de estudo ela atingiu fluência.', options: ['did', 'had', 'was', 'does'], correct: 'did', explanation: 'Inversão na oração principal após "Only after".' },
    { question: 'Gone ___ the days of waiting weeks for a letter.', translation: 'Longe vão os dias...', options: ['are', 'is', 'were', 'been'], correct: 'are', explanation: 'Fronting poético com sujeito plural ("the days").' },
  ]),
  mkTF('CEFR-C2.3 — Verdadeiro ou Falso: Prosa Estilística', 'Proficiency', 'Julgue se cada inversão está correta.', [
    { statement: 'Strange though it may seem, silence can speak volumes.', correct: true, explanation: 'Correta: fronting concessivo com "though".' },
    { statement: 'So moving was the speech that few stayed dry-eyed.', correct: true, explanation: 'Correta: "So + adjetivo + be + sujeito".' },
    { statement: 'Gone is the days when neighbors knew every name.', correct: false, explanation: 'Incorreta: "the days" é plural → "Gone are the days".' },
    { statement: 'Into the quiet valley rode the solitary cyclist.', correct: true, explanation: 'Correta: inversão locativa estilística.' },
    { statement: 'Much although I respect him, I disagree.', correct: false, explanation: 'Incorreta: use "Much as I respect him".' },
  ]),
  mkOrder('CEFR-C2.3 — Monte a Frase: Estilo Literário C2', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Such was the silence inside the hall', translation: 'Tal era o silêncio dentro do salão' },
    { correct: 'Gone are the days of slow mail', translation: 'Longe vão os dias de correio lento' },
    { correct: 'Strange though it seems it worked', translation: 'Por estranho que pareça funcionou' },
    { correct: 'Much as I tried doubt remained', translation: 'Por mais que tentasse restou dúvida' },
  ]),
  mkMatch('CEFR-C2.3 — Relacionar: Estrutura Enfática → Efeito', 'Proficiency', 'Ligue o recurso ao efeito estilístico.', [
    ['Much as I admire...', 'Concessão elegante'],
    ['So intense was the storm...', 'Ênfase em grau/intensidade'],
    ['Gone are the days...', 'Contraste nostálgico'],
    ['Only then did we realize...', 'Destaque dramático no tempo'],
    ['On the hill stood an old oak.', 'Cenário visual (inversão locativa)'],
  ]),
  mkCards('CEFR-C2.3 — Flashcards: Paralelismo e Cadência', 'Proficiency', 'Exemplos de estilo C2:', [
    ['Try as we might...', 'Por mais que tentemos...', 'Try as we might, rain delayed the launch.'],
    ['Be it... or...', 'Seja... ou...', 'Be it travel or study, curiosity leads.'],
    ['Scarcely had... when...', 'Mal havia... quando...', 'Scarcely had dawn broken when birds sang.'],
    ['Not until... did...', 'Somente quando... é que...', 'Not until noon did fog lift.'],
    ['So compelling was... that...', 'Tão convincente era... que...', 'So compelling was her plea that all nodded.'],
  ]),
  mkQuiz('CEFR-C2.3 — Quiz: Nuances de Concessão', 'Proficiency', 'Escolha a alternativa estilisticamente exata.', [
    { question: '___ as we might, we could not convince the skeptical panel.', translation: 'Por mais que tentássemos...', options: ['Try', 'Tried', 'Trying', 'To try'], correct: 'Try', explanation: 'Expressão fixa: "Try as + sujeito + might".' },
    { question: '___ it joy or sorrow, music captures every shade of life.', translation: 'Seja alegria ou tristeza...', options: ['Be', 'Is', 'Being', 'Were'], correct: 'Be', explanation: 'Subjuntivo concessivo: "Be it X or Y".' },
    { question: 'Not until midnight ___ the storm finally subside.', translation: 'Só à meia-noite a tempestade cedeu.', options: ['did', 'was', 'has', 'had'], correct: 'did', explanation: 'Inversão simples no passado.' },
    { question: 'At the edge of the pier ___ a weathered wooden bench.', translation: 'Na ponta do píer ficava um banco.', options: ['stood', 'standing', 'standed', 'did stood'], correct: 'stood', explanation: 'Inversão locativa sem auxiliar.' },
  ]),
  mkOrder('CEFR-C2.3 — Monte a Frase: Oratória e Estilo', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Try as he might laughter erupted', translation: 'Por mais que tentasse surgiu o riso' },
    { correct: 'Not until Tuesday did news arrive', translation: 'Só na terça chegaram as notícias' },
    { correct: 'So vivid was her tale everyone listened', translation: 'Tão vívido era seu relato todos ouviram' },
    { correct: 'Be it brief clarity elevates prose', translation: 'Embora breve a clareza eleva a prosa' },
  ]),
  mkTF('CEFR-C2.3 — Verdadeiro ou Falso: Padrões C2', 'Proficiency', 'Verifique a correção.', [
    { statement: 'Hardly had she spoken when applause filled the theater.', correct: true, explanation: 'Correta: inversão com "when".' },
    { statement: 'So fast he ran that nobody caught up.', correct: false, explanation: 'Incorreta: falta inversão → "So fast did he run".' },
    { statement: 'Quietly into the harbor slipped the sailing boat.', correct: true, explanation: 'Correta: inversão poética válida.' },
    { statement: 'Scarcely had we finished than the phone rang.', correct: false, explanation: 'Incorreta: "Scarcely" combina com "when", não "than".' },
    { statement: 'Clever though the riddle was, Mia solved it.', correct: true, explanation: 'Correta: fronting com "though".' },
  ]),
  mkWrite('CEFR-C2.3 — Escrita: Parágrafo com Inversão Estilística', 'Proficiency', 'Escreva um parágrafo curto (4 frases) evocando uma lembrança de viagem ou cidade usando ao menos "Gone are the days" ou "Such was..." e uma inversão com "Only after..." ou "Much as...".', 45, ['Mantenha fluidez natural sem exagerar nos ornamentos'], 'Gone are the days when travelers navigated solely by folded paper maps. Much as digital tools offer unmatched convenience, they seldom capture the serendipity of getting lost down a cobblestone alley. Only after wandering without a rigid itinerary did I discover the harbor café that remains my favorite memory. Such was its understated warmth that hours slipped by unnoticed.'),
  mkSpeak('CEFR-C2.3 — Pronúncia: Ritmo e Ênfase Literária', 'Proficiency', 'Much as I admire speed, only through unhurried reflection do lasting insights truly emerge.', 'Use entonação cadenciada em "unhurried reflection" e "truly emerge".'),

  // ── CEFR-C2.4 (10) — Collocations Raras e Precisão Lexical ──
  mkQuiz('CEFR-C2.4 — Quiz: Conotação e Sinônimos Sutis', 'Proficiency', 'Escolha a palavra com a conotação exata.', [
    { question: 'He is wisely ___, never wasting money on fleeting trends.', translation: 'Econômico (sentido positivo).', options: ['frugal', 'stingy', 'miserly', 'cheap'], correct: 'frugal', explanation: '"Frugal" tem conotação positiva; "stingy" é pejorativo.' },
    { question: 'Her ___ curiosity kept the whole audience smiling.', translation: 'Ingênua/encantadora (positivo).', options: ['childlike', 'childish', 'immature', 'petty'], correct: 'childlike', explanation: '"Childlike" = encantador/puro; "childish" = imaturo.' },
    { question: 'The sudden drought ___ an already fragile food supply.', translation: 'Agravou/piorou.', options: ['exacerbated', 'bolstered', 'mitigated', 'alleviated'], correct: 'exacerbated', explanation: '"Exacerbate" = tornar pior.' },
    { question: 'Independent studies ___ her argument convincingly.', translation: 'Reforçaram/fortaleceram.', options: ['bolstered', 'eroded', 'undermined', 'obscured'], correct: 'bolstered', explanation: '"Bolster" = fortalecer com evidências.' },
  ]),
  mkMatch('CEFR-C2.4 — Relacionar: Collocations de Alto Repertório', 'Proficiency', 'Combine as palavras naturais em inglês C2.', [
    ['Cast doubt', 'on a claim'],
    ['Bear a striking', 'resemblance to'],
    ['Bridge the', 'generational gap'],
    ['Spark a heated', 'debate'],
    ['Pave the way', 'for innovation'],
  ]),
  mkTF('CEFR-C2.4 — Verdadeiro ou Falso: Precisão Lexical', 'Proficiency', 'Avalie se o termo se encaixa no tom.', [
    { statement: 'She is assertive without ever sounding aggressive.', correct: true, explanation: 'Correta: distinção clássica de conotação.' },
    { statement: 'His generous donation showed how stingy he was.', correct: false, explanation: 'Incorreta: "stingy" contradiz "generous".' },
    { statement: 'The findings underscore the urgency of early education.', correct: true, explanation: 'Correta: "underscore" = ressaltar.' },
    { statement: 'A ubiquitous phone is one that is nearly impossible to find.', correct: false, explanation: 'Incorreta: "ubiquitous" significa onipresente.' },
    { statement: 'The novel captures the ephemeral beauty of spring.', correct: true, explanation: 'Correta: "ephemeral" = efêmero/passageiro.' },
  ]),
  mkOrder('CEFR-C2.4 — Monte a Frase: Escolhas Lexicais C2', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'New evidence cast doubt on rumors', translation: 'Novas evidências lançaram dúvida sobre boatos' },
    { correct: 'The findings underscore urgent civic reform', translation: 'Os achados ressaltam reforma cívica urgente' },
    { correct: 'Their voices bear a striking resemblance', translation: 'As vozes guardam semelhança impressionante' },
    { correct: 'Dialogue bridges the stubborn cultural divide', translation: 'O diálogo aproxima a divisão cultural' },
  ]),
  mkCards('CEFR-C2.4 — Flashcards: Adjetivos e Verbos C2', 'Proficiency', 'Repertório de precisão:', [
    ['Ubiquitous', 'Onipresente', 'Coffee shops are ubiquitous in the district.'],
    ['Ephemeral', 'Passageiro / fugaz', 'Fame can be remarkably ephemeral.'],
    ['Meticulous', 'Minucioso / detalhista', 'She kept meticulous travel journals.'],
    ['Mitigate', 'Amenizar / atenuar', 'Trees mitigate extreme summer heat.'],
    ['Underscore', 'Ressaltar / enfatizar', 'The story underscores human resilience.'],
  ]),
  mkQuiz('CEFR-C2.4 — Quiz: Distinções Sutis', 'Proficiency', 'Escolha a palavra correta em contexto.', [
    { question: 'He gave a ___ excuse that fooled nobody.', translation: 'Falso/pouco convincente.', options: ['tenuous', 'cogent', 'robust', 'lucid'], correct: 'tenuous', explanation: '"Tenuous" = frágil/pouco fundamentado.' },
    { question: 'She wrote a ___ summary that anyone could follow.', translation: 'Lúcido e cristalino.', options: ['lucid', 'cryptic', 'ambiguous', 'turgid'], correct: 'lucid', explanation: '"Lucid" = claro e bem articulado.' },
    { question: 'The festival aims to ___ cultural understanding.', translation: 'Promover/cultivar.', options: ['foster', 'hamper', 'curb', 'quash'], correct: 'foster', explanation: '"Foster" = nutrir/promover.' },
    { question: 'Severe weather ___ rescue operations overnight.', translation: 'Dificultou/atrapalhou.', options: ['hampered', 'facilitated', 'bolstered', 'elevated'], correct: 'hampered', explanation: '"Hamper" = criar obstáculo.' },
  ]),
  mkOrder('CEFR-C2.4 — Monte a Frase: Vocabulário Preciso', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Her lucid explanation silenced every doubt', translation: 'Sua explicação lúcida silenciou toda dúvida' },
    { correct: 'Frugal habits fostered lasting financial peace', translation: 'Hábitos econômicos geraram paz financeira' },
    { correct: 'The debate sparked widespread public interest', translation: 'O debate despertou amplo interesse público' },
    { correct: 'Meticulous planning mitigated unnecessary winter delays', translation: 'Planejamento minucioso reduziu atrasos desnecessários' },
  ]),
  mkMatch('CEFR-C2.4 — Relacionar: Palavra Genérica → Precisa (C2)', 'Proficiency', 'Substitua expressões simples por vocabulário cirúrgico.', [
    ['Make worse', 'Exacerbate'],
    ['Make better', 'Ameliorate'],
    ['Show clearly', 'Underscore'],
    ['Hold back', 'Hamper'],
    ['Encourage', 'Foster'],
  ]),
  mkWrite('CEFR-C2.4 — Escrita: Crônica Com Precisão Lexical', 'Proficiency', 'Escreva 4 frases comentando uma mudança urbana ou cultural usando pelo menos 3 palavras C2 (ubiquitous, ephemeral, meticulous, foster, bolster, underscore).', 45, ['Escolha palavras que realmente combinem com o tom'], 'Over the last decade, neighborhood cafés have become ubiquitous gathering spaces across the city. Their warmth underscores a longing for unhurried conversation in an otherwise hectic era. Though trends may prove ephemeral, thoughtful hospitality continues to foster genuine community ties. Ultimately, meticulous care for everyday spaces bolsters civic pride.'),
  mkSpeak('CEFR-C2.4 — Pronúncia: Articulando Vocabulário C2', 'Proficiency', 'Her lucid, meticulous account bolstered our confidence and underscored the ephemeral nature of hasty trends.', 'Pratique sílabas tônicas em "me-TIC-u-lous" e "e-PHEM-er-al".'),

  // ── CEFR-C2.5 (10) — Hedging Diplomático e Subtexto ──
  mkQuiz('CEFR-C2.5 — Quiz: Ironia Seca e Eufemismos', 'Proficiency', 'Interprete o sentido implícito em cada fala.', [
    { question: '"Calling that meal edible is a bit of a stretch."', translation: 'O que o falante realmente pensa?', options: ['The meal tasted awful', 'The meal was gourmet', 'The portion was huge', 'It arrived early'], correct: 'The meal tasted awful', explanation: 'Ironia seca com eufemismo.' },
    { question: '"He was somewhat economical with the truth."', translation: 'Significado diplomático:', options: ['He misled or hid key facts', 'He wrote a short book', 'He saved money', 'He spoke too loudly'], correct: 'He misled or hid key facts', explanation: 'Eufemismo britânico para omissão/mentira.' },
    { question: '"That wasn\'t my finest hour."', translation: 'Subtexto natural:', options: ['I handled it poorly', 'I won a trophy', 'I slept well', 'It lasted 60 minutes'], correct: 'I handled it poorly', explanation: 'Understatement clássico para admitir erro.' },
    { question: '"I could hardly contain my enthusiasm," said with a flat voice.', translation: 'O que o tom sugere?', options: ['Zero enthusiasm (irony)', 'Wild joy', 'Pure panic', 'Polite surprise'], correct: 'Zero enthusiasm (irony)', explanation: 'Entonação muda completamente o sentido.' },
  ]),
  mkTF('CEFR-C2.5 — Verdadeiro ou Falso: Subtexto e Hedging', 'Proficiency', 'Avalie a leitura implícita.', [
    { statement: '"Not entirely convinced" is a polite way to say "I disagree".', correct: true, explanation: 'Correta: atenuação diplomática.' },
    { statement: 'Saying "with all due respect" always means complete agreement.', correct: false, explanation: 'Incorreta: geralmente antecede uma discordância firme.' },
    { statement: '"Purportedly" signals that a claim is not yet verified.', correct: true, explanation: 'Correta: hedging jornalístico.' },
    { statement: '"Somewhat ambitious" softens a critique of an unrealistic plan.', correct: true, explanation: 'Correta: eufemismo diplomático.' },
    { statement: 'British understatement tends to exaggerate minor inconveniences.', correct: false, explanation: 'Incorreta: understatement minimiza grandes problemas.' },
  ]),
  mkMatch('CEFR-C2.5 — Relacionar: Frase Diplomática → Sentido Real', 'Proficiency', 'Decifre o subtexto.', [
    ['It leaves room for improvement.', 'Está abaixo do esperado.'],
    ['That is one way of looking at it.', 'Não concordo com sua visão.'],
    ['We experienced a slight hiccup.', 'Tivemos um problema sério.'],
    ['He is outspoken.', 'Ele fala coisas duras sem filtro.'],
    ['Perhaps we should revisit this.', 'Isso não vai dar certo agora.'],
  ]),
  mkOrder('CEFR-C2.5 — Monte a Frase: Crítica Diplomática', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Calling it flawless seems overly generous', translation: 'Chamar de impecável parece generoso demais' },
    { correct: 'I remain somewhat skeptical about timelines', translation: 'Continuo um pouco cético quanto aos prazos' },
    { correct: 'That approach leaves room for improvement', translation: 'Essa abordagem deixa espaço para melhoria' },
    { correct: 'It was hardly his finest moment', translation: 'Dificilmente foi seu melhor momento' },
  ]),
  mkCards('CEFR-C2.5 — Flashcards: Marcadores de Cautela (Hedging)', 'Proficiency', 'Evite afirmações absolutas demais:', [
    ['Purportedly', 'Supostamente / alegadamente', 'The letter is purportedly two centuries old.'],
    ['Arguably', 'Defensavelmente / possivelmente', 'Arguably the finest café in town.'],
    ['In all likelihood', 'Com toda probabilidade', 'In all likelihood, demand will dip in winter.'],
    ['To a degree', 'Até certo ponto', 'His critique is valid to a degree.'],
    ['At face value', 'Pelo valor aparente / ao pé da letra', 'Don\'t take every headline at face value.'],
  ]),
  mkQuiz('CEFR-C2.5 — Quiz: Escolhendo o Hedging Certo', 'Proficiency', 'Mantenha rigor e modéstia intelectual.', [
    { question: 'Don\'t take promotional promises ___ face value.', translation: 'Não leve promessas ao pé da letra.', options: ['at', 'on', 'by', 'to'], correct: 'at', explanation: 'Expressão fixa: "at face value".' },
    { question: 'In all ___, the ferry will resume once the wind drops.', translation: 'Com toda probabilidade...', options: ['likelihood', 'chance', 'guess', 'speed'], correct: 'likelihood', explanation: '"In all likelihood" é elegante e preciso.' },
    { question: 'His remark was ___ intended as a light-hearted joke.', translation: 'Supostamente era uma piada.', options: ['purportedly', 'fiercely', 'rarely', 'hardly ever'], correct: 'purportedly', explanation: 'Mostra distanciamento crítico.' },
    { question: 'She accepted the critique ___ a degree, yet defended her core idea.', translation: 'Aceitou até certo ponto.', options: ['to', 'in', 'at', 'for'], correct: 'to', explanation: '"To a degree" = parcialmente.' },
  ]),
  mkOrder('CEFR-C2.5 — Monte a Frase: Leitura de Entrelinhas', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Do not take rumors at face value', translation: 'Não tome boatos ao pé da letra' },
    { correct: 'With all due respect I disagree', translation: 'Com todo respeito eu discordo' },
    { correct: 'Her skepticism is justified to a degree', translation: 'O ceticismo dela se justifica em parte' },
    { correct: 'In all likelihood rain passes soon', translation: 'Com toda probabilidade a chuva passa logo' },
  ]),
  mkTF('CEFR-C2.5 — Verdadeiro ou Falso: Eufemismos Comuns', 'Proficiency', 'Julgue as afirmações.', [
    { statement: '"It wasn\'t ideal" can politely describe a total disaster.', correct: true, explanation: 'Correta: understatement típico.' },
    { statement: '"Economical with the truth" praises strict honesty.', correct: false, explanation: 'Incorreta: implica omissão ou manipulação.' },
    { statement: '"Not my cup of tea" politely expresses dislike.', correct: true, explanation: 'Correta: muito comum no inglês cotidiano e britânico.' },
    { statement: '"A bit of a stretch" means completely proven.', correct: false, explanation: 'Incorreta: significa exagerado/forçado.' },
    { statement: 'Tone of voice often flips literal wording into irony.', correct: true, explanation: 'Correta: prosódia define sarcasmo.' },
  ]),
  mkWrite('CEFR-C2.5 — Escrita: Comentário Diplomático', 'Proficiency', 'Escreva 4 frases avaliando um filme ou restaurante decepcionante usando diplomacia C2 (hedging e understatement, sem ofensas diretas).', 40, ['Use "somewhat", "leaves room for improvement", "at face value" ou "arguably"'], 'While the restaurant certainly looks inviting at face value, the overall experience leaves considerable room for improvement. The menu is arguably somewhat ambitious for a kitchen operating at such a brisk pace. Service, though polite, suffered a few noticeable hiccups throughout the evening. Suffice it to say, I would hesitate to call it my finest dining memory.'),
  mkSpeak('CEFR-C2.5 — Pronúncia: Understatement Sutil', 'Proficiency', 'With all due respect, calling that timeline realistic seems a bit of a stretch.', 'Fale devagar e com tom sereno.'),

  // ── CEFR-C2.6 (10) — Linguagem Literária e Ensaios ──
  mkQuiz('CEFR-C2.6 — Quiz: Metáforas e Alusões Culturais', 'Proficiency', 'Identifique o sentido de cada metáfora.', [
    { question: 'Constant connectivity has proved a ___.', translation: 'Faca de dois gumes.', options: ['double-edged sword', 'wild card', 'blank slate', 'clean sweep'], correct: 'double-edged sword', explanation: 'Traz benefícios e desvantagens ao mesmo tempo.' },
    { question: 'The treaty marked a ___ moment in regional history.', translation: 'Um divisor de águas.', options: ['watershed', 'flat', 'fleeting', 'minor'], correct: 'watershed', explanation: '"Watershed moment" = marco transformador.' },
    { question: 'Overconfidence became the champion\'s ___.', translation: 'Seu calcanhar de Aquiles.', options: ['Achilles\' heel', 'silver spoon', 'green thumb', 'open book'], correct: 'Achilles\' heel', explanation: 'Ponto fraco fatal.' },
    { question: 'Winning the dispute yet losing every friend was a ___.', translation: 'Vitória de Pirro.', options: ['Pyrrhic victory', 'close shave', 'warm welcome', 'fair play'], correct: 'Pyrrhic victory', explanation: 'Vitória com custo alto demais.' },
  ]),
  mkMatch('CEFR-C2.6 — Relacionar: Alusão → Significado', 'Proficiency', 'Ligue a expressão literária ao seu sentido.', [
    ['Cast light on', 'Esclarecer algo obscuro'],
    ['Weather the storm', 'Superar uma crise difícil'],
    ['By the same token', 'Pelo mesmo raciocínio / da mesma forma'],
    ['Blank slate', 'Recomeço sem preconceitos'],
    ['Turn over a new leaf', 'Mudar de atitude para melhor'],
  ]),
  mkTF('CEFR-C2.6 — Verdadeiro ou Falso: Ensaios C2', 'Proficiency', 'Avalie a precisão estilística.', [
    { statement: 'Her memoir casts light on forgotten coastal traditions.', correct: true, explanation: 'Correta: metáfora natural e elegante.' },
    { statement: 'A Pyrrhic victory means an effortless triumph.', correct: false, explanation: 'Incorreta: significa vitória tão custosa que equivale à derrota.' },
    { statement: 'Curiosity nurtures growth; by the same token, fear stifles it.', correct: true, explanation: 'Correta: conector ensaístico impecável.' },
    { statement: 'A watershed moment passes without leaving any mark.', correct: false, explanation: 'Incorreta: é um ponto de virada decisivo.' },
    { statement: 'Resilient communities weather the storm together.', correct: true, explanation: 'Correta: metáfora clássica.' },
  ]),
  mkOrder('CEFR-C2.6 — Monte a Frase: Prosa Ensaística', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Technology remains a double edged sword', translation: 'A tecnologia continua uma faca de dois gumes' },
    { correct: 'That debate marked a watershed moment', translation: 'Aquele debate marcou um divisor de águas' },
    { correct: 'His memoir casts light on history', translation: 'Suas memórias lançam luz sobre a história' },
    { correct: 'Resilient families weather every storm together', translation: 'Famílias resilientes atravessam toda tempestade juntas' },
  ]),
  mkCards('CEFR-C2.6 — Flashcards: Conectores de Ensaio', 'Proficiency', 'Coesão sofisticada entre parágrafos:', [
    ['All the more so', 'Ainda mais / especialmente por isso', 'Trust matters — all the more so in uncertain times.'],
    ['By the same token', 'Analogamente / da mesma forma', 'By the same token, silence implies consent.'],
    ['In retrospect', 'Em retrospecto', 'In retrospect, the pause proved wise.'],
    ['Stand the test of time', 'Resistir à prova do tempo', 'Great stories stand the test of time.'],
    ['Ripple effect', 'Efeito dominó / repercussão', 'Small choices create a lasting ripple effect.'],
  ]),
  mkQuiz('CEFR-C2.6 — Quiz: Escrita Figurativa Natural', 'Proficiency', 'Complete com a expressão mais evocativa.', [
    { question: 'Classic literature continues to ___ the test of time.', translation: 'Resistir à prova do tempo.', options: ['stand', 'run', 'jump', 'break'], correct: 'stand', explanation: '"Stand the test of time".' },
    { question: 'One generous act can create a lasting ___.', translation: 'Efeito dominó positivo.', options: ['ripple effect', 'blind spot', 'dead end', 'cold shoulder'], correct: 'ripple effect', explanation: 'Repercussões contínuas.' },
    { question: 'In ___, moving away taught me deeper gratitude.', translation: 'Em retrospecto...', options: ['retrospect', 'advance', 'disguise', 'vain'], correct: 'retrospect', explanation: 'Avaliação olhando para o passado.' },
    { question: 'Honesty matters — ___ so when mistakes occur.', translation: 'Ainda mais quando erros ocorrem.', options: ['all the more', 'less the', 'even much', 'far more of'], correct: 'all the more', explanation: '"All the more so".' },
  ]),
  mkOrder('CEFR-C2.6 — Monte a Frase: Metáforas Clássicas', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Great music stands the test of time', translation: 'Ótima música resiste à prova do tempo' },
    { correct: 'In retrospect patience proved truly wise', translation: 'Em retrospecto a paciência provou-se sábia' },
    { correct: 'Small kindnesses spark a ripple effect', translation: 'Pequenas gentilezas geram efeito multiplicador' },
    { correct: 'He chose to turn over a leaf', translation: 'Ele escolheu virar a página' },
  ]),
  mkMatch('CEFR-C2.6 — Relacionar: Imagem → Conceito', 'Proficiency', 'Conecte a metáfora ao sentido abstrato.', [
    ['Silver lining', 'Lado positivo em meio à dificuldade'],
    ['Blind spot', 'Falha que não percebemos'],
    ['Glass ceiling', 'Barreira invisível de progressão'],
    ['Open book', 'Pessoa transparente'],
    ['Dead end', 'Situação sem saída'],
  ]),
  mkWrite('CEFR-C2.6 — Escrita: Mini-Ensaio Literário', 'Proficiency', 'Escreva 4 a 5 frases reflexivas sobre o papel da leitura ou da arte na sociedade usando ao menos 2 expressões literárias (double-edged sword, stand the test of time, cast light on, ripple effect).', 45, ['Valorize ritmo, clareza e precisão vocabular'], 'Across centuries, enduring stories have stood the test of time precisely because they cast light on shared human dilemmas. While modern distractions act as a double-edged sword, deep reading continues to cultivate empathy that ripples outward into civic life. In retrospect, every watershed book we encounter quietly reshapes how we interpret the world around us.'),
  mkSpeak('CEFR-C2.6 — Pronúncia: Leitura Expressiva', 'Proficiency', 'In retrospect, even modest acts of kindness can create a ripple effect that stands the test of time.', 'Mantenha fluidez musical e pausas conscientes.'),

  // ── CEFR-C2.7 (5) — Variedades Globais do Inglês ──
  mkQuiz('CEFR-C2.7 — Quiz: US, UK, Austrália e Irlanda', 'Proficiency', 'Identifique a equivalência entre variedades globais.', [
    { question: 'Em inglês australiano, "arvo" significa:', translation: 'Gíria muito comum na Austrália:', options: ['Afternoon', 'Morning', 'Neighbor', 'Ticket'], correct: 'Afternoon', explanation: '"This arvo" = esta tarde.' },
    { question: 'No Reino Unido, "pavement" corresponde a qual palavra americana?', translation: 'Equivalência UK ↔ US:', options: ['Sidewalk', 'Highway', 'Subway', 'Apartment'], correct: 'Sidewalk', explanation: 'Calçada: UK "pavement", US "sidewalk".' },
    { question: 'Em inglês irlandês, "That\'s grand!" significa:', translation: 'Uso coloquial irlandês:', options: ['That is fine / great!', 'That is gigantic!', 'That is unfair!', 'That is boring!'], correct: 'That is fine / great!', explanation: '"Grand" = tudo ótimo / tranquilo.' },
    { question: 'Em inglês britânico, "quite good" com entonação neutra costuma significar:', translation: 'Nuance cultural:', options: ['Fairly good / merely okay', 'Unbelievably perfect', 'Terrible', 'Completely free'], correct: 'Fairly good / merely okay', explanation: 'Nos EUA tende a soar mais forte do que no UK.' },
  ]),
  mkMatch('CEFR-C2.7 — Relacionar: Inglês Britânico ↔ Americano', 'Proficiency', 'Conecte os pares equivalentes.', [
    ['Lift', 'Elevator'],
    ['Queue', 'Line'],
    ['Flat', 'Apartment'],
    ['Biscuit', 'Cookie'],
    ['Holiday', 'Vacation'],
  ]),
  mkOrder('CEFR-C2.7 — Monte a Frase: Adaptação de Registro', 'Proficiency', 'Ordene a versão formal.', [
    { correct: 'We met every milestone ahead of schedule', translation: 'Cumprimos cada marco antes do prazo' },
    { correct: 'I reckon we should depart before dusk', translation: 'Acho que devemos partir antes do anoitecer' },
    { correct: 'Please join the queue beside gate four', translation: 'Por favor entre na fila ao lado do portão quatro' },
    { correct: 'She adapted her tone to the audience', translation: 'Ela adaptou o tom ao público' },
  ]),
  mkWrite('CEFR-C2.7 — Escrita: Mesma Ideia em Dois Registros', 'Proficiency', 'Escreva duas versões curtas da mesma mensagem (convidar alguém para tomar café): uma casual (entre amigos) e outra formal (profissional/diplomática).', 30, ['Mostre contraste claro de vocabulário e estrutura'], 'Casual: Hey! Wanna grab a quick coffee this arvo and catch up? | Formal: Dear Daniel, I would be delighted to meet for coffee later this week, should your schedule permit. Please let me know what time suits you best.'),
  mkSpeak('CEFR-C2.7 — Pronúncia: Alternando Registros', 'Proficiency', 'Although casual conversation welcomes idioms, formal settings call for measured, unambiguous phrasing.', 'Articule com clareza contrastando os dois estilos.'),

  // ── CEFR-C2.8 (5) — Maestria Oratória e Debates Complexos ──
  mkQuiz('CEFR-C2.8 — Quiz: Precisão Argumentativa Final', 'Proficiency', 'Escolha a expressão de mais alto nível para fechar debates.', [
    { question: 'The question defies any simplistic ___; it requires nuance.', translation: 'Desafia qualquer dicotomia simplista.', options: ['binary', 'guess', 'copy', 'habit'], correct: 'binary', explanation: '"Simplistic binary" = falsa dicotomia.' },
    { question: 'Ultimately, clarity of thought ___ clarity of speech.', translation: 'Precede a clareza da fala.', options: ['precedes', 'follows behind', 'ignores', 'delays'], correct: 'precedes', explanation: 'Máxima retórica elegante.' },
    { question: 'We must confront present challenges while anticipating future ___.', translation: 'Efeitos colaterais/repercussões futuras.', options: ['ripples', 'napkins', 'detours', 'clues'], correct: 'ripples', explanation: 'Uso metafórico sofisticado.' },
    { question: 'A measured response balances ambition ___ realism.', translation: 'Equilibra ambição com realismo.', options: ['with', 'into', 'over', 'against not'], correct: 'with', explanation: 'Collocation natural: "balance X with Y".' },
  ]),
  mkOrder('CEFR-C2.8 — Monte a Frase: Fechamento de Discurso', 'Proficiency', 'Ordene corretamente.', [
    { correct: 'Clarity of thought precedes clarity of speech', translation: 'Clareza de pensamento precede clareza de fala' },
    { correct: 'Complex issues rarely yield to simplistic slogans', translation: 'Questões complexas raramente cedem a slogans' },
    { correct: 'Measured dialogue sustains trust across generations', translation: 'O diálogo equilibrado sustenta a confiança' },
    { correct: 'Curiosity invites growth where certainty stalls', translation: 'A curiosidade convida ao crescimento' },
  ]),
  mkCards('CEFR-C2.8 — Flashcards: Máximas de Oratória C2', 'Proficiency', 'Encerre a trilha CEFR com excelência:', [
    ['Defy simplistic binaries', 'Não caber em extremos simples', 'Global policy defies simplistic binaries.'],
    ['Nuanced synthesis', 'Síntese cuidadosa e equilibrada', 'She offered a nuanced synthesis.'],
    ['Measured response', 'Resposta ponderada', 'Crisis calls for a measured response.'],
    ['Enduring legacy', 'Legado duradouro', 'Mentors leave an enduring legacy.'],
    ['Eloquence with restraint', 'Eloquência com sobriedade', 'True mastery blends eloquence with restraint.'],
  ]),
  mkWrite('CEFR-C2.8 — Escrita: Discurso Final de Conclusão (C2)', 'Proficiency', 'Escreva um breve parágrafo final (4 a 6 frases) refletindo sobre o valor de aprender um segundo idioma com nuance e empatia, usando linguagem C2.', 50, ['Inclua ao menos uma antítese ou inversão', 'Feche com uma frase memorável'], 'Not only does mastering another language expand professional horizons, it also reshapes how we inhabit unfamiliar cultures. Far from being a mere toolkit of grammar rules, fluency invites nuanced listening across borders and generations. Complexity defies simplistic shortcuts; yet consistent curiosity steadily bridges the gap between hesitation and ease. Ultimately, true eloquence lies not in ornament, but in clarity, empathy, and restraint.'),
  mkSpeak('CEFR-C2.8 — Pronúncia: Encerramento C2', 'Proficiency', 'Not only does learning a language open doors, it teaches us to listen with empathy across cultures.', 'Encerre a jornada CEFR com dicção calma e expressiva.'),
];
