// Simulados Internacionais CEFR em 5 Etapas Ponderadas (A1 → C2)
// Pesos: Grammar 20% | Vocabulary 15% | Reading 20% | Listening 20% | Writing 12.5% | Speaking 12.5%
// Regra de aprovação: Nota Geral >= 80% (8.0/10) E nenhuma habilidade abaixo de 60%

export const SKILL_WEIGHTS = {
  grammar: { label: 'Grammar', pt: 'Gramática', weight: 20, color: '#14b8a6' },
  vocabulary: { label: 'Vocabulary', pt: 'Vocabulário', weight: 15, color: '#38bdf8' },
  reading: { label: 'Reading', pt: 'Interpretação', weight: 20, color: '#a78bfa' },
  listening: { label: 'Listening', pt: 'Compreensão Auditiva', weight: 20, color: '#fbbf24' },
  writing: { label: 'Writing', pt: 'Escrita', weight: 12.5, color: '#f472b6' },
  speaking: { label: 'Speaking', pt: 'Fala / Pronúncia', weight: 12.5, color: '#34d399' },
};

export const CEFR_EXAMS = {
  a1: {
    code: 'A1',
    title: 'Simulado Internacional — Nível A1 (Elementary)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: 'She ___ a teacher at an international school.', options: ['am', 'is', 'are', 'be'], correct: 'is' },
      { q: 'How old are you? — ___ 27 years old.', options: ['I have', 'I am', 'Me am', 'I has'], correct: 'I am' },
      { q: '___ a great coffee shop right across the street.', options: ['Have', 'There is', 'There are', 'It have'], correct: 'There is' },
      { q: 'Our English class is ___ Tuesday ___ 7 PM.', options: ['on / at', 'at / on', 'in / at', 'on / in'], correct: 'on / at' },
      { q: 'She ___ remotely and ___ commute anymore.', options: ["works / doesn't", "work / don't", "works / don't", "is work / doesn't"], correct: "works / doesn't" },
    ],
    vocabulary: [
      { q: 'What is the opposite of "expensive"?', options: ['Cheap', 'Large', 'Difficult', 'Beautiful'], correct: 'Cheap' },
      { q: 'Which word is a day of the week?', options: ['December', 'Thursday', 'Morning', 'Winter'], correct: 'Thursday' },
      { q: 'What do you use to connect to the internet at a hotel?', options: ['Wi-Fi', 'Luggage', 'Passport', 'Ticket'], correct: 'Wi-Fi' },
    ],
    reading: {
      passage:
        "Hi! My name is Lucas and I am 26 years old. I am from Recife, Brazil, and I work as a database administrator. Every weekday, I wake up at 7 AM, drink coffee, and start working from home at 9 AM. There is a nice park near my apartment where I walk in the evening. I can speak Portuguese and a little English.",
      questions: [
        { q: 'What is Lucas’s profession?', options: ['Doctor', 'Database administrator', 'Teacher', 'Pilot'], correct: 'Database administrator' },
        { q: 'What time does Lucas start working?', options: ['At 7 AM', 'At 8 AM', 'At 9 AM', 'At 10 AM'], correct: 'At 9 AM' },
        { q: 'Where does he walk in the evening?', options: ['At the mall', 'In a park near his apartment', 'At the office', 'At the airport'], correct: 'In a park near his apartment' },
      ],
    },
    listening: {
      audioScript:
        "Hello! My name is Emma. I am from Canada and I am thirty years old. I work as a designer. My office is downtown, and my favorite day of the week is Friday. Nice to meet you!",
      questions: [
        { q: 'Where is Emma from?', options: ['Brazil', 'Canada', 'England', 'Spain'], correct: 'Canada' },
        { q: 'How old is Emma?', options: ['13', '23', '30', '33'], correct: '30' },
        { q: 'What is her favorite day of the week?', options: ['Monday', 'Wednesday', 'Friday', 'Sunday'], correct: 'Friday' },
      ],
    },
    writing: {
      prompt: 'Escreva um pequeno parágrafo em inglês (mínimo 20 palavras) se apresentando: seu nome, idade, cidade, profissão e 1 coisa que você faz na sua rotina ou sabe fazer com "can".',
      minWords: 20,
      keywords: ['am', "i'm", 'my', 'from', 'work', 'can', 'is'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta a sua apresentação em inglês:',
      targetSentence: 'Hello! My name is Lucas. I am from Brazil and I can speak English.',
    },
  },

  a2: {
    code: 'A2',
    title: 'Simulado Internacional — Nível A2 (Pre-Intermediate)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: 'Qual frase está correta com advérbio de frequência?', options: ['She is always on time.', 'She always is on time.', 'Always she is on time.', 'She is on time always.'], correct: 'She is always on time.' },
      { q: 'Look! It ___ outside right now.', options: ['rains', 'is raining', 'rain', 'rained'], correct: 'is raining' },
      { q: 'We ___ in São Paulo last week for a conference.', options: ['was', 'were', 'are', 'did'], correct: 'were' },
      { q: 'Last weekend, they ___ to the beach and ___ seafood.', options: ['went / ate', 'goed / eated', 'went / eated', 'go / ate'], correct: 'went / ate' },
      { q: 'Qual frase está correta na negativa do passado?', options: ["He didn't buy the ticket.", "He didn't bought the ticket.", "He wasn't buy the ticket.", "He don't bought the ticket."], correct: "He didn't buy the ticket." },
    ],
    vocabulary: [
      { q: 'What is the opposite of "early"?', options: ['Fast', 'Late', 'Near', 'Cheap'], correct: 'Late' },
      { q: 'Where do you wait before boarding a plane?', options: ['At the gate', 'In the kitchen', 'At the gym', 'In the library'], correct: 'At the gate' },
      { q: 'Which adverb means 0% frequency?', options: ['Usually', 'Sometimes', 'Rarely', 'Never'], correct: 'Never' },
    ],
    reading: {
      passage:
        "Normally, Pedro works from his apartment in Recife. However, last week he traveled to São Paulo for a tech conference. He took an early flight on Tuesday, stayed at a modern hotel near the subway, and met developers from five countries. He didn't work on Sunday because he was resting at home.",
      questions: [
        { q: 'Why did Pedro travel to São Paulo?', options: ['For vacation', 'For a tech conference', 'To visit family', 'To buy a car'], correct: 'For a tech conference' },
        { q: 'How did he travel there?', options: ['By bus', 'By train', 'By plane (flight)', 'By car'], correct: 'By plane (flight)' },
        { q: 'Why didn’t he work on Sunday?', options: ['He was traveling', 'He was resting at home', 'He was sick', 'He had a meeting'], correct: 'He was resting at home' },
      ],
    },
    listening: {
      audioScript:
        "Yesterday was a very busy day at work. First, I checked the server logs at nine in the morning. Then, I fixed two bugs and called a client in London. Finally, we deployed the new version at five PM and went home happy.",
      questions: [
        { q: 'What did the speaker do at 9 AM?', options: ['Went to London', 'Checked the server logs', 'Deployed the version', 'Went home'], correct: 'Checked the server logs' },
        { q: 'How many bugs did the speaker fix?', options: ['One', 'Two', 'Five', 'Ten'], correct: 'Two' },
        { q: 'What time did they deploy the new version?', options: ['At 9 AM', 'At noon', 'At 5 PM', 'At 8 PM'], correct: 'At 5 PM' },
      ],
    },
    writing: {
      prompt: 'Escreva um parágrafo (mínimo 25 palavras) contando como foi o seu último fim de semana ou ontem, usando verbos no passado (-ed ou irregulares) e pelo menos uma negativa com "didn\'t".',
      minWords: 25,
      keywords: ['yesterday', 'last', 'was', 'were', 'went', "didn't", 'worked', 'studied'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta sua fala sobre o passado:',
      targetSentence: "Yesterday I worked on a project, went to the beach, and didn't arrive late.",
    },
  },

  b1: {
    code: 'B1',
    title: 'Simulado Internacional — Nível B1 (Intermediate)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: 'I ___ with Oracle databases for five years.', options: ['have worked', 'worked have', 'am work', 'has worked'], correct: 'have worked' },
      { q: 'She has been leading the cloud team ___ 2022.', options: ['for', 'since', 'ago', 'from'], correct: 'since' },
      { q: 'If we optimize this query, the dashboard ___ faster.', options: ['will load', 'would load', 'loaded', 'loading'], correct: 'will load' },
      { q: 'If I ___ the root password, I would restart the node now.', options: ['know', 'knew', 'known', 'knowing'], correct: 'knew' },
      { q: 'The migration ___ with zero downtime last month.', options: ['completed', 'was completed', 'is completed', 'completes'], correct: 'was completed' },
    ],
    vocabulary: [
      { q: 'What does "downtime" mean in IT?', options: ['Time when a system is unavailable', 'Lunch break', 'Fast loading speed', 'Night shift'], correct: 'Time when a system is unavailable' },
      { q: 'Which word is closest in meaning to "investigate"?', options: ['Ignore', 'Examine closely', 'Cancel', 'Delete'], correct: 'Examine closely' },
      { q: 'In "I have worked here for 5 years", what does "for" express?', options: ['Starting point', 'Duration', 'Future plan', 'Condition'], correct: 'Duration' },
    ],
    reading: {
      passage:
        "I have been working as a cloud engineer since 2021. Over the past three years, our team has migrated twenty legacy databases to Oracle Cloud. Backups are executed automatically every night, and if any node fails, an alert is sent immediately. In my opinion, automation has significantly reduced human error.",
      questions: [
        { q: 'How many legacy databases has the team migrated?', options: ['Five', 'Ten', 'Twenty', 'Fifty'], correct: 'Twenty' },
        { q: 'When are backups executed?', options: ['Once a month', 'Every night automatically', 'Manually on Mondays', 'Only when a node fails'], correct: 'Every night automatically' },
        { q: 'According to the author, what has automation reduced?', options: ['Cloud speed', 'Human error', 'Team size', 'Storage space'], correct: 'Human error' },
      ],
    },
    listening: {
      audioScript:
        "In today's engineering meeting, we reviewed our database performance. We have already added indexes to the main tables, and response time dropped by half. If we enable caching next week, the application will handle twice as many users.",
      questions: [
        { q: 'What have they already added to the main tables?', options: ['Backups', 'Indexes', 'New servers', 'Passwords'], correct: 'Indexes' },
        { q: 'What happened to the response time?', options: ['It doubled', 'It stayed the same', 'It dropped by half', 'It failed'], correct: 'It dropped by half' },
        { q: 'What will happen if they enable caching next week?', options: ['Costs will triple', 'The app will handle twice as many users', 'The database will restart', 'Users will log out'], correct: 'The app will handle twice as many users' },
      ],
    },
    writing: {
      prompt: 'Escreva um parágrafo (mínimo 30 palavras) explicando sua experiência profissional usando Present Perfect ("have worked / have been working") e uma condição ("If we...").',
      minWords: 30,
      keywords: ['have', 'since', 'for', 'if', 'will', 'would', 'opinion'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta sua apresentação profissional B1:',
      targetSentence: 'I have been working with cloud infrastructure for five years, and backups are executed automatically.',
    },
  },

  b2: {
    code: 'B2',
    title: 'Simulado Internacional — Nível B2 (Upper-Intermediate)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: 'If we ___ proper monitoring, we could have detected the issue earlier.', options: ['implemented', 'had implemented', 'have implemented', 'would implement'], correct: 'had implemented' },
      { q: 'CPU usage spiked; ___, we scaled out the read replicas.', options: ['consequently', 'although', 'despite', 'whereas'], correct: 'consequently' },
      { q: '___ the tight deadline, the team delivered ahead of schedule.', options: ['Although', 'Despite', 'However', 'Therefore'], correct: 'Despite' },
      { q: 'If they had tested the backup, they ___ lost customer data.', options: ["wouldn't have", "won't have", "didn't have", "hadn't"], correct: "wouldn't have" },
      { q: 'I see your point; ___, I believe a managed service is safer.', options: ['however', 'despite', 'because', 'so that'], correct: 'however' },
    ],
    vocabulary: [
      { q: 'What does the phrasal verb "roll out" mean?', options: ['Cancel a project', 'Deploy or launch a new feature/update', 'Revert code', 'Postpone a call'], correct: 'Deploy or launch a new feature/update' },
      { q: 'What does "figure out" mean?', options: ['Find the solution or understand', 'Give up', 'Ignore', 'Complain'], correct: 'Find the solution or understand' },
      { q: 'What is a "trade-off" in architecture?', options: ['A free upgrade', 'A balance between two competing advantages', 'A security breach', 'A contract renewal'], correct: 'A balance between two competing advantages' },
    ],
    reading: {
      passage:
        "During last Friday's peak traffic event, our primary database experienced unexpected latency. Although our engineering team rolled out a hotfix within twenty minutes, we realized that if we had configured proactive alerts earlier, we could have prevented the slowdown altogether. Consequently, we are now scaling up our observability stack.",
      questions: [
        { q: 'How long did it take to roll out the hotfix?', options: ['Two hours', 'Twenty minutes', 'Five seconds', 'All weekend'], correct: 'Twenty minutes' },
        { q: 'What could have prevented the slowdown?', options: ['Turning off the app', 'Configuring proactive alerts earlier', 'Deleting logs', 'Hiring more managers'], correct: 'Configuring proactive alerts earlier' },
        { q: 'What action is the team taking as a result?', options: ['Canceling Friday releases', 'Scaling up their observability stack', 'Removing monitoring', 'Stopping traffic'], correct: 'Scaling up their observability stack' },
      ],
    },
    listening: {
      audioScript:
        "On the one hand, self-hosting the database reduces monthly licensing costs. On the other hand, it increases operational overhead for our small team. Therefore, I strongly recommend adopting a managed cloud service so we can focus on core product features.",
      questions: [
        { q: 'What is the advantage of self-hosting mentioned?', options: ['Zero maintenance', 'Reduces monthly licensing costs', 'Faster UI', 'Automatic hiring'], correct: 'Reduces monthly licensing costs' },
        { q: 'What is the drawback of self-hosting?', options: ['It increases operational overhead', 'It is illegal', 'It has no backups', 'It cannot run SQL'], correct: 'It increases operational overhead' },
        { q: 'What does the speaker recommend?', options: ['Self-hosting everything', 'Adopting a managed cloud service', 'Delaying the project', 'Removing the database'], correct: 'Adopting a managed cloud service' },
      ],
    },
    writing: {
      prompt: 'Escreva um e-mail ou post-mortem curto (mínimo 35 palavras) usando pelo menos uma Third Conditional ("If we had...") e um conector B2 (However, Therefore, Consequently, Despite).',
      minWords: 35,
      keywords: ['had', 'would', 'could', 'however', 'therefore', 'consequently', 'despite'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta sua resposta de entrevista internacional B2:',
      targetSentence: 'If we had implemented proper monitoring, we could have detected the database performance issue earlier.',
    },
  },

  c1: {
    code: 'C1',
    title: 'Simulado Internacional — Nível C1 (Advanced)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: 'Not only ___ latency by 40%, but we also cut cloud spend.', options: ['we cut', 'did we cut', 'we did cut', 'cut we'], correct: 'did we cut' },
      { q: 'Rarely ___ such a seamless zero-downtime migration.', options: ['we have seen', 'have we seen', 'did we saw', 'we saw'], correct: 'have we seen' },
      { q: 'Under no circumstances ___ production keys be hardcoded.', options: ['should', 'they should', 'are', 'do'], correct: 'should' },
      { q: 'The outage ___ triggered by the unannounced schema lock.', options: ['must have been', 'must be have', 'should been', 'had must be'], correct: 'must have been' },
      { q: '___ we get sign-off by Friday, we can meet the Q3 target.', options: ['Provided that', 'Despite', 'Albeit', 'Nonetheless'], correct: 'Provided that' },
    ],
    vocabulary: [
      { q: 'What does "stem from" mean in "The issue stems from poor indexing"?', options: ['Originate from / be caused by', 'Prevent completely', 'Hide from users', 'Multiply rapidly'], correct: 'Originate from / be caused by' },
      { q: 'Which verb collocates naturally with "risk"?', options: ['Mitigate risk', 'Do risk', 'Make risk down', 'Break risk'], correct: 'Mitigate risk' },
      { q: 'What does "albeit" mean?', options: ['Although / even though', 'Because of', 'Instead of', 'In order to'], correct: 'Although / even though' },
    ],
    reading: {
      passage:
        "Executive Report: The underlying issue appears to stem from an inefficient indexing strategy, which has significantly degraded query performance under peak load. Not only did this trigger intermittent timeouts, but it also inflated compute consumption. Nonetheless, partitioning the core tables will strike a balance between throughput and cost.",
      questions: [
        { q: 'What is identified as the root cause?', options: ['Network cable failure', 'An inefficient indexing strategy', 'Insufficient RAM', 'User authentication'], correct: 'An inefficient indexing strategy' },
        { q: 'What were the two consequences mentioned?', options: ['Data loss and hacking', 'Intermittent timeouts and inflated compute consumption', 'Lower traffic and higher sales', 'UI glitches and broken CSS'], correct: 'Intermittent timeouts and inflated compute consumption' },
        { q: 'What solution is proposed to balance throughput and cost?', options: ['Deleting historical rows', 'Partitioning the core tables', 'Shutting down replicas', 'Changing programming languages'], correct: 'Partitioning the core tables' },
      ],
    },
    listening: {
      audioScript:
        "Let us align on the key deliverables before diving into implementation details. Provided that legal sign-off is completed by Thursday, we can initiate the rollout next week. Furthermore, automated rollback safeguards will mitigate operational risk throughout the transition.",
      questions: [
        { q: 'What is required before initiating the rollout next week?', options: ['Hiring five engineers', 'Legal sign-off by Thursday', 'Rewriting the frontend', 'Canceling the audit'], correct: 'Legal sign-off by Thursday' },
        { q: 'How will operational risk be mitigated?', options: ['Manual restarts', 'Automated rollback safeguards', 'Disabling traffic', 'Skipping tests'], correct: 'Automated rollback safeguards' },
        { q: 'What is the first thing the speaker wants to do?', options: ['End the meeting', 'Align on the key deliverables', 'Discuss salaries', 'Deploy immediately'], correct: 'Align on the key deliverables' },
      ],
    },
    writing: {
      prompt: 'Escreva uma recomendação executiva (mínimo 40 palavras) usando uma inversão enfática ("Not only did...") e marcadores C1 (Nonetheless, Furthermore, Provided that, mitigate risk).',
      minWords: 40,
      keywords: ['not only', 'nonetheless', 'furthermore', 'provided', 'mitigate', 'stem', 'albeit'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta sua fala executiva C1:',
      targetSentence: 'The underlying issue appears to stem from an inefficient indexing strategy, which has degraded query performance.',
    },
  },

  c2: {
    code: 'C2',
    title: 'Simulado Internacional — Nível C2 (Proficiency)',
    minOverall: 80,
    minPerSkill: 60,
    grammar: [
      { q: '___ being a mere inconvenience, latency directly erodes user trust.', options: ['Far from', 'Apart of', 'Instead', 'Regardless'], correct: 'Far from' },
      { q: '___, the architectural debt can no longer be brushed aside.', options: ['Be that as it may', 'Being as it is', 'Whatever it was', 'As it may be that'], correct: 'Be that as it may' },
      { q: '___, resilience is non-negotiable in mission-critical systems.', options: ['Suffice it to say', 'Sufficient to tell', 'Enough saying', 'To suffice saying'], correct: 'Suffice it to say' },
      { q: 'Choose the most diplomatic C2 hedging statement:', options: ['While the proposal has merit, its cost structure appears prohibitive at scale.', 'Your plan is completely wrong and overpriced.', 'Nobody likes this expensive idea.', 'This will never work.'], correct: 'While the proposal has merit, its cost structure appears prohibitive at scale.' },
      { q: 'Which is the C2 formal register equivalent of "fix it fast"?', options: ['Expedite remediation', 'Make quick fix', 'Do fast repair', 'Hurry solving'], correct: 'Expedite remediation' },
    ],
    vocabulary: [
      { q: 'In British English, "to table a proposal" means to:', options: ['Postpone it indefinitely', 'Put it forward for immediate discussion', 'Reject it silently', 'Archive it'], correct: 'Put it forward for immediate discussion' },
      { q: 'What does "move the needle" mean?', options: ['Have negligible impact', 'Generate a noticeable, measurable impact', 'Break a gauge', 'Delay a sprint'], correct: 'Generate a noticeable, measurable impact' },
      { q: 'What does "address the elephant in the room" mean?', options: ['Confront an obvious issue everyone avoids mentioning', 'Invite a VP', 'Resize a cluster', 'Change the topic'], correct: 'Confront an obvious issue everyone avoids mentioning' },
    ],
    reading: {
      passage:
        "While the interim patch bought us breathing room, let us not shy away from the elephant in the room: our monolithic persistence layer has become a systemic bottleneck. Be that as it may, a wholesale rewrite is neither feasible nor prudent this quarter. Instead, biting the bullet on targeted modularization will genuinely move the needle without jeopardizing continuity.",
      questions: [
        { q: 'What is described as "the elephant in the room"?', options: ['The interim patch', 'The monolithic persistence layer acting as a systemic bottleneck', 'The marketing budget', 'Quarterly hiring'], correct: 'The monolithic persistence layer acting as a systemic bottleneck' },
        { q: 'Why does the author reject a wholesale rewrite this quarter?', options: ['It is neither feasible nor prudent', 'It is too fast', 'No one knows SQL', 'It moves the needle too quickly'], correct: 'It is neither feasible nor prudent' },
        { q: 'What strategy does the author advocate?', options: ['Doing nothing', 'Targeted modularization', 'Shutting down services', 'Postponing all updates forever'], correct: 'Targeted modularization' },
      ],
    },
    listening: {
      audioScript:
        "Allow me to play devil's advocate for a moment. While migrating to multi-region active-active architecture sounds compelling on paper, have we truly weighed the operational complexity against our actual SLA requirements? Suffice it to say, elegance in engineering lies in proportionality, not over-engineering.",
      questions: [
        { q: 'Why does the speaker say "Allow me to play devil\'s advocate"?', options: ['To angrily reject the team', 'To constructively challenge an idea and test its assumptions', 'To end the partnership', 'To agree unconditionally'], correct: 'To constructively challenge an idea and test its assumptions' },
        { q: 'What concern does the speaker raise about active-active architecture?', options: ['Operational complexity vs actual SLA requirements', 'Lack of cloud providers', 'Color scheme', 'Too little complexity'], correct: 'Operational complexity vs actual SLA requirements' },
        { q: 'According to the speaker, where does elegance in engineering lie?', options: ['In over-engineering', 'In proportionality', 'In maximum spend', 'In ignoring SLAs'], correct: 'In proportionality' },
      ],
    },
    writing: {
      prompt: 'Redija um posicionamento executivo C2 (mínimo 45 palavras) defendendo uma decisão estratégica complexa usando retórica sofisticada ("Be that as it may", "Far from being", "Suffice it to say") e pelo menos um idiom ("move the needle", "bite the bullet", "elephant in the room").',
      minWords: 45,
      keywords: ['be that as it may', 'far from', 'suffice', 'needle', 'bullet', 'elephant', 'however', 'whereas'],
    },
    speaking: {
      prompt: 'Ouça o modelo e grave em voz alta sua declaração executiva C2:',
      targetSentence: 'Far from being a mere inconvenience, latency directly erodes user trust, so we must expedite remediation.',
    },
  },
};
