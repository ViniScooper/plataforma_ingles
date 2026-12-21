// Banco Adaptativo Geral estilo Cambridge English Placement Test (CEPT)
// 6 níveis CEFR (A1 → C2) x 6 questões por nível = 36 questões de Inglês Geral (Grammar, Vocabulary, Reading, Listening)

export const CEFR_LEVEL_ORDER = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];

export const CEFR_LEVEL_META = {
  a1: { code: 'A1', name: 'Elementary (Iniciante)', advice: 'Comece pelo Nível A1 para construir uma base sólida com Verbo To Be, Simple Present, artigos e frases essenciais do dia a dia.' },
  a2: { code: 'A2', name: 'Pre-Intermediate (Básico Avançado)', advice: 'Você já tem uma boa base! Comece no Nível A2 para dominar o Passado Simples, rotina, viagens e situações cotidianas.' },
  b1: { code: 'B1', name: 'Intermediate (Intermediário)', advice: 'Ótima autonomia! Avance no Nível B1 com Present Perfect, Conditionals, Voz Passiva e conversas sobre experiências e opiniões.' },
  b2: { code: 'B2', name: 'Upper-Intermediate (Intermediário Avançado)', advice: 'Excelente domínio! Foque no Nível B2 para debater ideias, usar Phrasal Verbs, expressões idiomáticas e se comunicar com fluidez.' },
  c1: { code: 'C1', name: 'Advanced (Avançado)', advice: 'Nível avançado! Aprimore Inversion, marcadores discursivos, apresentações complexas e escrita formal no Nível C1.' },
  c2: { code: 'C2', name: 'Proficiency (Domínio Proficiente)', advice: 'Fluência impressionante! Explore retórica, humor sutil, ironia, literatura e variações US/UK no Nível C2.' },
};

export const ADAPTIVE_POOL = {
  a1: [
    { id: 'a1-g1', skill: 'Grammar', q: 'Hello! I ___ a student from Brazil.', options: ['am', 'is', 'are', 'be'], correct: 'am' },
    { id: 'a1-g2', skill: 'Grammar', q: '___ a bakery right across the street.', options: ['Have', 'There is', 'There are', 'It has'], correct: 'There is' },
    { id: 'a1-v1', skill: 'Vocabulary', q: 'What is the opposite of "expensive"?', options: ['Cheap', 'Large', 'Slow', 'Cold'], correct: 'Cheap' },
    { id: 'a1-v2', skill: 'Vocabulary', q: 'Our English class is ___ Tuesday ___ 7 PM.', options: ['on / at', 'at / on', 'in / at', 'on / in'], correct: 'on / at' },
    {
      id: 'a1-r1',
      skill: 'Reading',
      passage: 'Maria lives in Lisbon with her sister. Every morning, she wakes up at 7 AM, drinks coffee with toast, and takes the subway to her university at 8:30 AM.',
      q: 'How does Maria go to her university?',
      options: ['By car', 'By subway', 'By plane', 'On foot'],
      correct: 'By subway',
    },
    {
      id: 'a1-l1',
      skill: 'Listening',
      audio: 'Hi! My name is Tom. I am twenty-five years old and I am from Canada. I love music and my favorite day of the week is Friday.',
      q: 'Where is Tom from?',
      options: ['Brazil', 'Canada', 'England', 'Spain'],
      correct: 'Canada',
    },
    {
      id: 'a1-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada palavra em inglês ao seu significado em português:',
      pairs: [
        { left: 'Airport', right: 'Aeroporto' },
        { left: 'Breakfast', right: 'Café da manhã' },
        { left: 'Friday', right: 'Sexta-feira' },
        { left: 'Cheap', right: 'Barato' },
      ],
    },
    {
      id: 'a1-o1',
      type: 'order',
      skill: 'Grammar',
      q: 'Clique nas palavras na ordem correta para montar a frase:',
      words: ['from', 'I', 'Brazil.', 'am'],
      correctSentence: 'I am from Brazil.',
    },
  ],

  a2: [
    { id: 'a2-g1', skill: 'Grammar', q: 'Yesterday, we ___ to the beach and ___ lunch by the sea.', options: ['went / had', 'goed / haved', 'go / had', 'went / have'], correct: 'went / had' },
    { id: 'a2-g2', skill: 'Grammar', q: "She ___ buy the concert ticket last night because it was sold out.", options: ["didn't", "wasn't", "don't", "weren't"], correct: "didn't" },
    { id: 'a2-v1', skill: 'Vocabulary', q: 'Where do you pick up your checked suitcase at the airport?', options: ['Baggage claim', 'Check-out desk', 'Kitchen', 'Library'], correct: 'Baggage claim' },
    { id: 'a2-v2', skill: 'Vocabulary', q: 'Look! It ___ outside right now, so take an umbrella.', options: ['rains', 'is raining', 'rained', 'rain'], correct: 'is raining' },
    {
      id: 'a2-r1',
      skill: 'Reading',
      passage: 'Last summer, Pedro traveled to Madrid to visit his cousin. He arrived on Tuesday morning, visited two famous museums, tried local dishes, and returned home on Sunday evening.',
      q: 'Why did Pedro travel to Madrid?',
      options: ['To buy a car', 'To visit his cousin', 'For a job interview', 'To study cooking'],
      correct: 'To visit his cousin',
    },
    {
      id: 'a2-l1',
      skill: 'Listening',
      audio: 'Yesterday was a lovely Saturday. I met my friends at the park in the morning, and we watched a comedy movie at five PM.',
      q: 'What time did they watch the movie?',
      options: ['At 9 AM', 'At noon', 'At 5 PM', 'At 8 PM'],
      correct: 'At 5 PM',
    },
    {
      id: 'a2-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada verbo no presente à sua forma no passado:',
      pairs: [
        { left: 'Go (ir)', right: 'Went' },
        { left: 'Buy (comprar)', right: 'Bought' },
        { left: 'See (ver)', right: 'Saw' },
        { left: 'Eat (comer)', right: 'Ate' },
      ],
    },
    {
      id: 'a2-o1',
      type: 'order',
      skill: 'Grammar',
      q: 'Ordene as palavras para formar uma pergunta no passado:',
      words: ['travel', 'you', 'Did', 'summer?', 'last'],
      correctSentence: 'Did you travel last summer?',
    },
  ],

  b1: [
    { id: 'b1-g1', skill: 'Grammar', q: 'I ___ in this neighborhood since 2020.', options: ['live', 'have been living', 'am lived', 'lived have'], correct: 'have been living' },
    { id: 'b1-g2', skill: 'Grammar', q: 'If we leave early tomorrow, we ___ the morning traffic.', options: ['will avoid', 'would avoid', 'avoided', 'avoiding'], correct: 'will avoid' },
    { id: 'b1-v1', skill: 'Vocabulary', q: 'Which word means "a trip made for pleasure and sightseeing"?', options: ['Vacation', 'Commute', 'Homework', 'Meeting'], correct: 'Vacation' },
    { id: 'b1-v2', skill: 'Vocabulary', q: 'Fresh bread ___ every morning at this local bakery.', options: ['bakes', 'is baked', 'baking', 'are baked'], correct: 'is baked' },
    {
      id: 'b1-r1',
      skill: 'Reading',
      passage: 'Many cities around the world are investing in bike lanes and reliable public buses. When citizens have safe and affordable transit options, traffic jams decrease and air quality improves.',
      q: 'What happens when cities offer safe and affordable public transit?',
      options: ['Traffic jams increase', 'Traffic jams decrease and air quality improves', 'Fewer people ride bikes', 'Gas prices drop to zero'],
      correct: 'Traffic jams decrease and air quality improves',
    },
    {
      id: 'b1-l1',
      skill: 'Listening',
      audio: 'I have started learning Spanish this year. I practice for twenty minutes every morning, and if I keep this routine, I will feel confident during my trip to Argentina.',
      q: 'How long does the speaker practice Spanish every morning?',
      options: ['5 minutes', '20 minutes', '1 hour', '2 hours'],
      correct: '20 minutes',
    },
    {
      id: 'b1-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada expressão do cotidiano ao seu sentido:',
      pairs: [
        { left: 'Commute', right: 'Trajeto casa-trabalho' },
        { left: 'Affordable', right: 'Acessível / que cabe no bolso' },
        { left: 'Reliable', right: 'Confiável' },
        { left: 'Sightseeing', right: 'Passeio turístico' },
      ],
    },
    {
      id: 'b1-o1',
      type: 'order',
      skill: 'Grammar',
      q: 'Monte a frase usando Present Perfect:',
      words: ['here', 'have', 'I', 'lived', '2020.', 'since'],
      correctSentence: 'I have lived here since 2020.',
    },
  ],

  b2: [
    { id: 'b2-g1', skill: 'Grammar', q: 'If we ___ the train schedule earlier, we would not have missed the connection.', options: ['checked', 'had checked', 'have checked', 'would check'], correct: 'had checked' },
    { id: 'b2-g2', skill: 'Grammar', q: '___ the heavy rain, the outdoor festival was a huge success.', options: ['Although', 'Despite', 'However', 'Therefore'], correct: 'Despite' },
    { id: 'b2-v1', skill: 'Vocabulary', q: 'What does the phrasal verb "put off" mean in "We had to put off the trip"?', options: ['Postpone / delay', 'Enjoy very much', 'Pay in cash', 'Start immediately'], correct: 'Postpone / delay' },
    { id: 'b2-v2', skill: 'Vocabulary', q: 'The hotel was fully booked; ___, we stayed at a charming guesthouse nearby.', options: ['consequently', 'although', 'despite', 'whereas'], correct: 'consequently' },
    {
      id: 'b2-r1',
      skill: 'Reading',
      passage: 'Research consistently shows that taking short breaks during study sessions improves memory retention. Rather than cramming for six hours straight before an exam, spacing study sessions across several days produces far better long-term results.',
      q: 'What study strategy produces better long-term results according to the text?',
      options: ['Cramming for six hours straight', 'Spacing study sessions across several days with short breaks', 'Studying only at midnight', 'Avoiding exams'],
      correct: 'Spacing study sessions across several days with short breaks',
    },
    {
      id: 'b2-l1',
      skill: 'Listening',
      audio: 'On the one hand, living in a big city offers endless cultural events and career opportunities. On the other hand, the cost of living is high. Therefore, many young families are moving to mid-sized coastal towns.',
      q: 'Why are many young families moving to mid-sized coastal towns?',
      options: ['Because big cities have no culture', 'Because big cities have a high cost of living', 'Because coastal towns have no schools', 'Because they dislike cultural events'],
      correct: 'Because big cities have a high cost of living',
    },
    {
      id: 'b2-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada Phrasal Verb ao seu significado:',
      pairs: [
        { left: 'Put off', right: 'Adiar / postergar' },
        { left: 'Figure out', right: 'Descobrir / entender' },
        { left: 'Give up', right: 'Desistir' },
        { left: 'Carry on', right: 'Continuar' },
      ],
    },
    {
      id: 'b2-o1',
      type: 'order',
      skill: 'Grammar',
      q: 'Monte a frase usando concessão (Despite):',
      words: ['rain,', 'Despite', 'the', 'we', 'the', 'trip.', 'enjoyed'],
      correctSentence: 'Despite the rain, we enjoyed the trip.',
    },
  ],

  c1: [
    { id: 'c1-g1', skill: 'Grammar', q: 'Not only ___ the marathon, but she also broke her personal record.', options: ['she finished', 'did she finish', 'she did finish', 'finished she'], correct: 'did she finish' },
    { id: 'c1-g2', skill: 'Grammar', q: 'Rarely ___ such a moving performance in this theater.', options: ['we have witnessed', 'have we witnessed', 'did we saw', 'we witnessed'], correct: 'have we witnessed' },
    { id: 'c1-v1', skill: 'Vocabulary', q: 'Many chronic sleep problems appear to ___ excessive screen time at night.', options: ['stem from', 'come of', 'bring up', 'take off'], correct: 'stem from' },
    { id: 'c1-v2', skill: 'Vocabulary', q: 'The museum renovation was completed on schedule, ___ slightly over budget.', options: ['albeit', 'despite', 'moreover', 'hence'], correct: 'albeit' },
    {
      id: 'c1-r1',
      skill: 'Reading',
      passage: 'Cross-cultural communication often falters not because of grammatical errors, but because of unspoken expectations. Cultivating cultural intelligence allows people to bridge differing norms around directness, politeness, and consensus.',
      q: 'What often causes cross-cultural communication to falter?',
      options: ['Unspoken cultural expectations rather than grammar alone', 'Lack of dictionaries', 'Speaking too slowly', 'Using formal greetings'],
      correct: 'Unspoken cultural expectations rather than grammar alone',
    },
    {
      id: 'c1-l1',
      skill: 'Listening',
      audio: 'Provided that the city council approves the funding by Thursday, construction of the new public library will begin next spring. Furthermore, solar panels will cover eighty percent of its energy needs.',
      q: 'What condition is required for library construction to begin next spring?',
      options: ['Hiring fifty librarians', 'City council funding approval by Thursday', 'Closing all parks', 'Increasing ticket prices'],
      correct: 'City council funding approval by Thursday',
    },
    {
      id: 'c1-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada conector avançado C1 ao seu sentido:',
      pairs: [
        { left: 'Albeit', right: 'Embora / ainda que' },
        { left: 'Nonetheless', right: 'Ainda assim / não obstante' },
        { left: 'Furthermore', right: 'Além disso (formal)' },
        { left: 'Stem from', right: 'Originarse / decorrer de' },
      ],
    },
  ],

  c2: [
    { id: 'c2-g1', skill: 'Grammar', q: '___, the long-term environmental impact of the project can no longer be brushed aside.', options: ['Be that as it may', 'Being as it is', 'Whatever it was', 'As it may be that'], correct: 'Be that as it may' },
    { id: 'c2-g2', skill: 'Grammar', q: '___ being a passing trend, bilingual education has reshaped modern curricula worldwide.', options: ['Far from', 'Apart of', 'Instead', 'Regardless'], correct: 'Far from' },
    { id: 'c2-v1', skill: 'Vocabulary', q: 'In British English, "to table a proposal" means to:', options: ['Postpone it indefinitely', 'Put it forward for immediate discussion', 'Reject it politely', 'Archive it'], correct: 'Put it forward for immediate discussion' },
    { id: 'c2-v2', skill: 'Vocabulary', q: 'When someone says "Let me play devil’s advocate", they intend to:', options: ['Start a hostile argument', 'Test an idea constructively by presenting counterarguments', 'Agree unconditionally', 'Change the subject'], correct: 'Test an idea constructively by presenting counterarguments' },
    {
      id: 'c2-r1',
      skill: 'Reading',
      passage: 'What looks effortless in a seasoned pianist or eloquent speaker is rarely innate magic; rather, it is the quiet dividend of thousands of deliberate hours spent refining fundamentals until mastery becomes second nature.',
      q: 'How does the author explain seemingly effortless mastery?',
      options: ['As pure luck', 'As the accumulated result of deliberate practice of fundamentals', 'As something only musicians achieve', 'As avoiding feedback'],
      correct: 'As the accumulated result of deliberate practice of fundamentals',
    },
    {
      id: 'c2-l1',
      skill: 'Listening',
      audio: 'To an outsider, a British colleague calling a risky plan "a rather brave departure from convention" might sound flattering. In reality, such polished understatement frequently masks polite skepticism.',
      q: 'What does calling a plan "a rather brave departure from convention" often imply in British English?',
      options: ['Enthusiastic praise', 'Polite skepticism masked by understatement', 'Immediate approval', 'Complete indifference'],
      correct: 'Polite skepticism masked by understatement',
    },
    {
      id: 'c2-m1',
      type: 'matching',
      skill: 'Vocabulary',
      q: 'Ligue cada expressão idiomática C2 ao seu significado:',
      pairs: [
        { left: 'Bite the bullet', right: 'Encarar algo difícil inevitável' },
        { left: 'Move the needle', right: 'Gerar impacto real mensurável' },
        { left: "Play devil's advocate", right: 'Testar ideia com contra-argumentos' },
        { left: 'Elephant in the room', right: 'Problema óbvio evitado por todos' },
      ],
    },
  ],
};

// Prompts de Writing (Questões 19 e 20 do Nivelamento) adaptados ao nível estimado
export const PLACEMENT_WRITING_PROMPTS = {
  basic: [
    {
      id: 'w-basic-1',
      title: 'Writing 1/2 — Apresentação Pessoal',
      prompt: 'Escreva 3 a 5 frases em inglês sobre você: seu nome, onde mora, o que faz e o que gosta de fazer nos fins de semana.',
      minWords: 18,
      keywords: ['am', "i'm", 'live', 'like', 'my', 'from'],
    },
    {
      id: 'w-basic-2',
      title: 'Writing 2/2 — Sua Rotina ou Última Viagem',
      prompt: 'Escreva 3 a 5 frases em inglês contando como é um dia normal da sua semana OU como foi o seu último fim de semana.',
      minWords: 20,
      keywords: ['every', 'wake', 'work', 'study', 'went', 'was', 'yesterday', 'last'],
    },
  ],
  intermediate: [
    {
      id: 'w-int-1',
      title: 'Writing 1/2 — Experiência e Aprendizado',
      prompt: 'Escreva um parágrafo em inglês (mínimo 25 palavras) contando por que você decidiu estudar inglês e o que espera conquistar com o idioma.',
      minWords: 25,
      keywords: ['because', 'have', 'will', 'want', 'travel', 'work', 'study', 'english'],
    },
    {
      id: 'w-int-2',
      title: 'Writing 2/2 — Opinião Pessoal',
      prompt: 'Na sua opinião, é melhor morar em uma cidade grande ou em uma cidade pequena? Justifique em inglês (mínimo 25 palavras).',
      minWords: 25,
      keywords: ['opinion', 'city', 'because', 'however', 'better', 'prefer', 'more'],
    },
  ],
  advanced: [
    {
      id: 'w-adv-1',
      title: 'Writing 1/2 — Argumentação (Educação & Hábitos)',
      prompt: 'Escreva um parágrafo argumentativo em inglês (mínimo 35 palavras) discutindo como a tecnologia mudou a forma como as pessoas aprendem novos idiomas hoje.',
      minWords: 35,
      keywords: ['however', 'moreover', 'although', 'despite', 'technology', 'learning', 'nonetheless', 'furthermore'],
    },
    {
      id: 'w-adv-2',
      title: 'Writing 2/2 — Posicionamento Crítico',
      prompt: 'Escreva um parágrafo formal em inglês (mínimo 35 palavras) defendendo um ponto de vista sobre equilíbrio entre vida pessoal e trabalho na era moderna.',
      minWords: 35,
      keywords: ['balance', 'although', 'consequently', 'therefore', 'however', 'nonetheless', 'while'],
    },
  ],
};
