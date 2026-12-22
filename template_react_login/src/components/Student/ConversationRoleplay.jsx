import { useState, useRef } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  LinearProgress,
  Typography,
  Alert,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import MicRoundedIcon from '@mui/icons-material/MicRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import RecordVoiceOverRoundedIcon from '@mui/icons-material/RecordVoiceOverRounded';
import speechService from '../../utils/textToSpeech';
import soundEffects from '../../utils/soundEffects';
import { launchConfetti } from '../../utils/confettiFx';

const ROLEPLAY_SCENARIOS = [
  {
    id: 'airport',
    emoji: '✈️',
    level: 'A1–A2',
    accent: '#0284c7',
    title: 'Aeroporto & Imigração',
    partnerName: 'Officer Emma',
    partnerRole: 'Agente de Imigração',
    desc: 'Passe pelo check-in e responda às perguntas clássicas da imigração sem travar.',
    turns: [
      {
        npc: 'Good morning! May I see your passport and boarding pass, please?',
        npcPt: 'Bom dia! Posso ver seu passaporte e cartão de embarque, por favor?',
        options: [
          { en: 'Good morning! Here is my passport and boarding pass.', pt: 'Bom dia! Aqui está meu passaporte e cartão de embarque.' },
          { en: 'Sure, here you go. I am flying to London.', pt: 'Claro, aqui está. Estou voando para Londres.' },
        ],
      },
      {
        npc: 'Thank you. What is the purpose of your visit?',
        npcPt: 'Obrigado(a). Qual é o motivo da sua viagem?',
        options: [
          { en: 'I am here on vacation for ten days.', pt: 'Estou aqui de férias por dez dias.' },
          { en: 'I am here for a business conference.', pt: 'Estou aqui para uma conferência de negócios.' },
        ],
      },
      {
        npc: 'Where are you going to stay during your trip?',
        npcPt: 'Onde você vai ficar hospedado durante a viagem?',
        options: [
          { en: 'I am staying at a hotel near the city center.', pt: 'Vou ficar em um hotel perto do centro da cidade.' },
          { en: 'I am staying with a friend downtown.', pt: 'Vou ficar na casa de um amigo no centro.' },
        ],
      },
      {
        npc: 'Everything looks great. Welcome and enjoy your stay!',
        npcPt: 'Tudo certo. Bem-vindo(a) e aproveite sua estadia!',
        options: [
          { en: 'Thank you very much! Have a nice day.', pt: 'Muito obrigado(a)! Tenha um ótimo dia.' },
          { en: 'Thanks a lot! I am very excited to be here.', pt: 'Muito obrigado(a)! Estou muito animado(a) de estar aqui.' },
        ],
      },
    ],
  },
  {
    id: 'restaurant',
    emoji: '🍽️',
    level: 'A1–A2',
    accent: '#ea580c',
    title: 'Pedindo no Restaurante',
    partnerName: 'Lucas',
    partnerRole: 'Garçom',
    desc: 'Peça mesa, escolha o prato, pergunte sobre bebidas e feche a conta naturalmente.',
    turns: [
      {
        npc: 'Welcome! Do you have a reservation, or is it a table for one?',
        npcPt: 'Bem-vindo(a)! Você tem reserva ou é uma mesa para uma pessoa?',
        options: [
          { en: 'Hi! A table for two, please. No reservation.', pt: 'Oi! Uma mesa para dois, por favor. Sem reserva.' },
          { en: 'Hello! Yes, I have a reservation under my name.', pt: 'Olá! Sim, tenho uma reserva no meu nome.' },
        ],
      },
      {
        npc: 'Right this way. Can I start you off with something to drink?',
        npcPt: 'Por aqui. Posso começar trazendo algo para beber?',
        options: [
          { en: 'I would like a glass of sparkling water with lemon, please.', pt: 'Eu gostaria de um copo de água com gás e limão, por favor.' },
          { en: 'Could I have an orange juice, please?', pt: 'Poderia me trazer um suco de laranja, por favor?' },
        ],
      },
      {
        npc: 'Great choice! Are you ready to order your main course?',
        npcPt: 'Ótima escolha! Já está pronto(a) para pedir o prato principal?',
        options: [
          { en: 'Yes, I will have the grilled chicken with salad, please.', pt: 'Sim, vou querer o frango grelhado com salada, por favor.' },
          { en: 'Yes, could I get the pasta without cheese, please?', pt: 'Sim, poderia me trazer a massa sem queijo, por favor?' },
        ],
      },
      {
        npc: 'How was everything? Would you like the check now?',
        npcPt: 'Como estava tudo? Gostaria da conta agora?',
        options: [
          { en: 'Everything was delicious! Yes, could we have the check, please?', pt: 'Estava tudo delicioso! Sim, podemos pedir a conta, por favor?' },
          { en: 'It was amazing, thank you! Can I pay by credit card?', pt: 'Estava incrível, obrigado(a)! Posso pagar com cartão de crédito?' },
        ],
      },
    ],
  },
  {
    id: 'hotel',
    emoji: '🏨',
    level: 'A2–B1',
    accent: '#10b981',
    title: 'Check-in no Hotel',
    partnerName: 'Sarah',
    partnerRole: 'Recepcionista',
    desc: 'Confirme sua reserva, pergunte sobre Wi-Fi, café da manhã e horário do check-out.',
    turns: [
      {
        npc: 'Good evening! Welcome to Horizon Hotel. How can I help you?',
        npcPt: 'Boa noite! Bem-vindo(a) ao Horizon Hotel. Como posso ajudar?',
        options: [
          { en: 'Good evening! I would like to check in, please. I have a reservation.', pt: 'Boa noite! Gostaria de fazer o check-in, por favor. Tenho uma reserva.' },
          { en: 'Hello! I booked a room online for three nights.', pt: 'Olá! Reservei um quarto online para três noites.' },
        ],
      },
      {
        npc: 'I found your reservation! Here is your key card for room 408.',
        npcPt: 'Encontrei sua reserva! Aqui está seu cartão-chave do quarto 408.',
        options: [
          { en: 'Thank you! What time is breakfast served?', pt: 'Obrigado(a)! Que horas é servido o café da manhã?' },
          { en: 'Thanks! Is breakfast included in my stay?', pt: 'Obrigado(a)! O café da manhã está incluído na estadia?' },
        ],
      },
      {
        npc: 'Breakfast is included from 7 to 10 AM on the first floor. Anything else?',
        npcPt: 'O café está incluído das 7h às 10h no primeiro andar. Mais alguma coisa?',
        options: [
          { en: 'Could you tell me the Wi-Fi password and check-out time?', pt: 'Poderia me dizer a senha do Wi-Fi e o horário do check-out?' },
          { en: 'Is there an elevator nearby? My luggage is quite heavy.', pt: 'Tem um elevador por perto? Minha mala está bem pesada.' },
        ],
      },
    ],
  },
  {
    id: 'interview',
    emoji: '💼',
    level: 'B1–B2',
    accent: '#4f46e5',
    title: 'Entrevista de Emprego',
    partnerName: 'Daniel',
    partnerRole: 'Recrutador Internacional',
    desc: 'Apresente sua trajetória, fale sobre seus pontos fortes e responda sobre trabalho em equipe.',
    turns: [
      {
        npc: 'Thanks for joining today! Could you briefly tell me about yourself?',
        npcPt: 'Obrigado por participar hoje! Poderia falar brevemente sobre você?',
        options: [
          { en: 'Thank you for having me. I have over five years of experience and love solving complex problems.', pt: 'Obrigado pelo convite. Tenho mais de cinco anos de experiência e adoro resolver problemas complexos.' },
          { en: 'It is a pleasure to be here. I am a dedicated professional focused on continuous learning and results.', pt: 'É um prazer estar aqui. Sou um profissional dedicado, focado em aprendizado contínuo e resultados.' },
        ],
      },
      {
        npc: 'What would you say is your biggest strength at work?',
        npcPt: 'Qual você diria que é o seu maior ponto forte no trabalho?',
        options: [
          { en: 'I stay calm under pressure and communicate clearly with my team.', pt: 'Mantenho a calma sob pressão e me comunico com clareza com minha equipe.' },
          { en: 'I learn new tools quickly and always take ownership of my tasks.', pt: 'Aprendo novas ferramentas rapidamente e sempre assumo responsabilidade pelas minhas tarefas.' },
        ],
      },
      {
        npc: 'Why are you interested in working with an international team?',
        npcPt: 'Por que você tem interesse em trabalhar com uma equipe internacional?',
        options: [
          { en: 'I enjoy collaborating with diverse cultures and growing my global career.', pt: 'Gosto de colaborar com culturas diversas e desenvolver minha carreira global.' },
          { en: 'I want to contribute to high-impact projects and challenge myself every day.', pt: 'Quero contribuir em projetos de alto impacto e me desafiar todos os dias.' },
        ],
      },
      {
        npc: 'Great answers! Do you have any questions for us?',
        npcPt: 'Ótimas respostas! Você tem alguma pergunta para nós?',
        options: [
          { en: 'Yes! What does a typical week look like for someone in this role?', pt: 'Sim! Como é uma semana típica para quem ocupa essa vaga?' },
          { en: 'Yes, what are the next steps in the hiring process?', pt: 'Sim, quais são os próximos passos do processo seletivo?' },
        ],
      },
    ],
  },
  {
    id: 'coffee',
    emoji: '☕',
    level: 'A1–B1',
    accent: '#7c3aed',
    title: 'Fazendo Amigos no Café',
    partnerName: 'Maya',
    partnerRole: 'Colega Internacional',
    desc: 'Puxe assunto de forma natural, fale sobre hobbies, cidade e planos para o fim de semana.',
    turns: [
      {
        npc: 'Hey! Mind if I sit here? The coffee shop is super busy today!',
        npcPt: 'Oi! Se importa se eu sentar aqui? A cafeteria está super cheia hoje!',
        options: [
          { en: 'Not at all, please sit down! It really is packed today.', pt: 'De jeito nenhum, pode sentar! Está realmente lotado hoje.' },
          { en: 'Go right ahead! By the way, their iced coffee is amazing.', pt: 'Fique à vontade! Aliás, o café gelado deles é incrível.' },
        ],
      },
      {
        npc: 'Thanks! I am Maya. Are you from around here?',
        npcPt: 'Obrigada! Eu sou a Maya. Você é daqui mesmo?',
        options: [
          { en: 'Nice to meet you, Maya! I am from Brazil, and I love traveling.', pt: 'Prazer em te conhecer, Maya! Sou do Brasil e amo viajar.' },
          { en: 'Hi Maya! Yes, I live nearby. What about you?', pt: 'Oi Maya! Sim, moro aqui perto. E você?' },
        ],
      },
      {
        npc: 'That is awesome! What do you usually like to do on weekends?',
        npcPt: 'Que legal! O que você costuma gostar de fazer nos fins de semana?',
        options: [
          { en: 'I usually go to the beach, watch movies, or hang out with friends.', pt: 'Costumo ir à praia, assistir filmes ou sair com amigos.' },
          { en: 'I love trying new restaurants, listening to music, and relaxing.', pt: 'Adoro experimentar novos restaurantes, ouvir música e relaxar.' },
        ],
      },
    ],
  },
  {
    id: 'doctor',
    emoji: '🩺',
    level: 'A2–B1',
    accent: '#dc2626',
    title: 'Emergência / Farmácia',
    partnerName: 'Dr. Carter',
    partnerRole: 'Médico / Farmacêutico',
    desc: 'Explique sintomas simples, alergias e entenda orientações básicas em viagem.',
    turns: [
      {
        npc: 'Hello, what seems to be the problem today?',
        npcPt: 'Olá, qual parece ser o problema hoje?',
        options: [
          { en: 'Hi doctor, I have had a sore throat and a headache since yesterday.', pt: 'Oi doutor, estou com dor de garganta e dor de cabeça desde ontem.' },
          { en: 'Hello, I am feeling dizzy and I think I have a mild fever.', pt: 'Olá, estou me sentindo tonto(a) e acho que estou com febre leve.' },
        ],
      },
      {
        npc: 'I see. Do you have any allergies to medication?',
        npcPt: 'Entendi. Você tem alguma alergia a medicamentos?',
        options: [
          { en: 'No, I do not have any known allergies.', pt: 'Não, não tenho nenhuma alergia conhecida.' },
          { en: 'Yes, I am allergic to penicillin.', pt: 'Sim, sou alérgico(a) a penicilina.' },
        ],
      },
      {
        npc: 'Okay, get plenty of rest, drink lots of water, and take this twice a day.',
        npcPt: 'Certo, descanse bastante, beba muita água e tome isto duas vezes ao dia.',
        options: [
          { en: 'Thank you so much! Should I take it after meals?', pt: 'Muito obrigado(a)! Devo tomar após as refeições?' },
          { en: 'Got it, thank you for your help!', pt: 'Entendido, obrigado(a) pela ajuda!' },
        ],
      },
    ],
  },
];

function calcSpeechMatch(spoken = '', target = '') {
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  const tWords = norm(target);
  const sSet = new Set(norm(spoken));
  if (tWords.length === 0) return 100;
  const hits = tWords.filter((w) => sSet.has(w)).length;
  return Math.round((hits / tWords.length) * 100);
}

export default function ConversationRoleplay({ userId, onScenarioComplete }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_roleplay_done_${userId || 'guest'}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeScenario, setActiveScenario] = useState(null);
  const [turnIdx, setTurnIdx] = useState(0);
  const [messages, setMessages] = useState([]);
  const [selectedOptIdx, setSelectedOptIdx] = useState(0);
  const [showTranslations, setShowTranslations] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState('');
  const [scores, setScores] = useState([]);
  const [finished, setFinished] = useState(false);

  const recognitionRef = useRef(null);

  const startScenario = (scenario) => {
    setActiveScenario(scenario);
    setTurnIdx(0);
    setSelectedOptIdx(0);
    setScores([]);
    setFinished(false);
    setMicError('');
    const firstTurn = scenario.turns[0];
    setMessages([{ sender: 'npc', text: firstTurn.npc, pt: firstTurn.npcPt }]);
    speechService.speak(firstTurn.npc, 0.85);
  };

  const advanceTurn = (chosenText, chosenPt, speechScore = 100, spokenTranscript = null) => {
    const newScores = [...scores, speechScore];
    setScores(newScores);

    const updatedMsgs = [
      ...messages,
      {
        sender: 'user',
        text: spokenTranscript || chosenText,
        pt: chosenPt,
        score: speechScore,
      },
    ];

    const nextIdx = turnIdx + 1;
    if (nextIdx < activeScenario.turns.length) {
      const nextTurn = activeScenario.turns[nextIdx];
      setMessages([...updatedMsgs, { sender: 'npc', text: nextTurn.npc, pt: nextTurn.npcPt }]);
      setTurnIdx(nextIdx);
      setSelectedOptIdx(0);
      soundEffects.playSuccess();
      setTimeout(() => speechService.speak(nextTurn.npc, 0.85), 350);
    } else {
      setMessages(updatedMsgs);
      setFinished(true);
      soundEffects.playFanfare();
      launchConfetti({ count: 80, duration: 1900 });
      if (!completedIds.includes(activeScenario.id)) {
        const nextDone = [...completedIds, activeScenario.id];
        setCompletedIds(nextDone);
        try {
          localStorage.setItem(`wise_roleplay_done_${userId || 'guest'}`, JSON.stringify(nextDone));
        } catch {}
      }
      if (onScenarioComplete) onScenarioComplete(activeScenario.id);
    }
  };

  const handleSpeakAnswer = () => {
    setMicError('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicError('Seu navegador não suporta reconhecimento de voz. Use o botão "Responder clicando" abaixo (ou abra no Chrome/Edge).');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const currentTurn = activeScenario.turns[turnIdx];
    const targetOption = currentTurn.options[selectedOptIdx] || currentTurn.options[0];

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => {
      setIsListening(false);
      setMicError('Não consegui captar o microfone. Verifique a permissão ou clique em "Enviar resposta".');
    };
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      const pct = calcSpeechMatch(transcript, targetOption.en);
      advanceTurn(targetOption.en, targetOption.pt, pct, transcript);
    };

    try {
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  // ==================== TELA DE SELEÇÃO DE CENÁRIOS ====================
  if (!activeScenario) {
    return (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2.5 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
              Roleplay de Conversação Real (Voz + Áudio)
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pratique diálogos reais ouvindo um falante em inglês e respondendo no microfone ou por clique.
            </Typography>
          </Box>
          <Chip
            icon={<RecordVoiceOverRoundedIcon sx={{ fontSize: 16 }} />}
            label={`${completedIds.length}/${ROLEPLAY_SCENARIOS.length} cenários concluídos`}
            sx={{
              fontWeight: 700,
              bgcolor: 'rgba(79, 70, 229, 0.12)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {ROLEPLAY_SCENARIOS.map((sc) => {
            const done = completedIds.includes(sc.id);
            return (
              <Card
                key={sc.id}
                onClick={() => startScenario(sc)}
                sx={{
                  p: 2.25,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${sc.accent}`,
                  transition: 'transform 0.18s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: isDark ? '0 12px 28px rgba(0,0,0,0.4)' : '0 12px 26px rgba(15,23,42,0.09)',
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                    <Typography sx={{ fontSize: '1.85rem', lineHeight: 1 }}>{sc.emoji}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Chip
                        size="small"
                        label={sc.level}
                        sx={{ height: 22, fontSize: '0.68rem', fontWeight: 800, bgcolor: `${sc.accent}1c`, color: sc.accent }}
                      />
                      {done && <CheckCircleRoundedIcon sx={{ fontSize: 19, color: '#10b981' }} />}
                    </Box>
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>
                    {sc.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5 }}>
                    {sc.desc}
                  </Typography>
                </Box>

                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {sc.turns.length} falas • {sc.partnerName}
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    sx={{ bgcolor: sc.accent, color: '#ffffff', fontWeight: 700, '&:hover': { bgcolor: sc.accent, filter: 'brightness(0.92)' } }}
                  >
                    {done ? 'Praticar de novo' : 'Iniciar'}
                  </Button>
                </Box>
              </Card>
            );
          })}
        </Box>
      </Box>
    );
  }

  // ==================== TELA DO DIÁLOGO INTERATIVO ====================
  const currentTurn = activeScenario.turns[turnIdx];
  const targetOption = currentTurn?.options?.[selectedOptIdx] || currentTurn?.options?.[0];
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 100;
  const progressPct = finished ? 100 : Math.round((turnIdx / activeScenario.turns.length) * 100);

  return (
    <Box sx={{ maxWidth: 760, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => setActiveScenario(null)} sx={{ color: 'text.secondary' }}>
          Voltar aos cenários
        </Button>
        <Button
          size="small"
          variant="outlined"
          startIcon={<TranslateRoundedIcon />}
          onClick={() => setShowTranslations((v) => !v)}
          sx={{ borderRadius: 99 }}
        >
          {showTranslations ? 'Ocultar tradução PT' : 'Mostrar tradução PT'}
        </Button>
      </Box>

      <Card sx={{ p: { xs: 2, sm: 3 }, borderTop: `4px solid ${activeScenario.accent}` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Typography sx={{ fontSize: '1.6rem' }}>{activeScenario.emoji}</Typography>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                {activeScenario.title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Conversando com {activeScenario.partnerName} ({activeScenario.partnerRole})
              </Typography>
            </Box>
          </Box>
          <Chip size="small" label={activeScenario.level} sx={{ fontWeight: 800, bgcolor: `${activeScenario.accent}1c`, color: activeScenario.accent }} />
        </Box>

        <LinearProgress
          variant="determinate"
          value={progressPct}
          sx={{
            height: 6,
            borderRadius: 99,
            mb: 2.5,
            bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
            '& .MuiLinearProgress-bar': { bgcolor: activeScenario.accent, borderRadius: 99 },
          }}
        />

        {/* Histórico de mensagens estilo chat */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2.5, maxHeight: 360, overflowY: 'auto', pr: 0.5 }}>
          {messages.map((m, i) => {
            const isNpc = m.sender === 'npc';
            return (
              <Box
                key={i}
                sx={{
                  display: 'flex',
                  justifyContent: isNpc ? 'flex-start' : 'flex-end',
                }}
              >
                <Box
                  sx={{
                    maxWidth: '85%',
                    p: 1.6,
                    borderRadius: isNpc ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                    bgcolor: isNpc
                      ? isDark
                        ? 'rgba(255,255,255,0.06)'
                        : '#f1f5f9'
                      : isDark
                      ? 'rgba(79, 70, 229, 0.28)'
                      : 'rgba(79, 70, 229, 0.1)',
                    border: '1px solid',
                    borderColor: isNpc ? 'divider' : 'rgba(79, 70, 229, 0.3)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.35 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: isNpc ? activeScenario.accent : '#4f46e5' }}>
                      {isNpc ? activeScenario.partnerName : 'Você'}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                      {!isNpc && typeof m.score === 'number' && (
                        <Chip
                          size="small"
                          label={`${m.score}%`}
                          sx={{
                            height: 18,
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            bgcolor: m.score >= 70 ? 'rgba(16,185,129,0.18)' : 'rgba(245,158,11,0.2)',
                            color: m.score >= 70 ? '#059669' : '#b45309',
                          }}
                        />
                      )}
                      <Tooltip title="Ouvir normal">
                        <IconButton size="small" onClick={() => speechService.speak(m.text, 0.85)} sx={{ p: 0.35 }}>
                          <VolumeUpRoundedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                      {isNpc && (
                        <Tooltip title="Ouvir lento">
                          <IconButton size="small" onClick={() => speechService.speak(m.text, 0.6)} sx={{ p: 0.35, fontSize: '0.75rem' }}>
                            🐢
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.5 }}>
                    {m.text}
                  </Typography>
                  {showTranslations && m.pt && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.4, fontStyle: 'italic' }}>
                      🇧🇷 {m.pt}
                    </Typography>
                  )}
                </Box>
              </Box>
            );
          })}
        </Box>

        {finished ? (
          <Box sx={{ textAlign: 'center', p: 2.5, borderRadius: 3, bgcolor: isDark ? 'rgba(16,185,129,0.12)' : '#ecfdf5', border: '1px solid rgba(16,185,129,0.3)' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#059669' }}>
              🎉 Diálogo concluído com sucesso!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
              Fluência média nesta conversa: <strong>{avgScore}%</strong>
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.25, flexWrap: 'wrap' }}>
              <Button variant="outlined" startIcon={<ReplayRoundedIcon />} onClick={() => startScenario(activeScenario)}>
                Repetir diálogo
              </Button>
              <Button variant="contained" onClick={() => setActiveScenario(null)} sx={{ bgcolor: '#4f46e5', color: '#fff' }}>
                Escolher outro cenário
              </Button>
            </Box>
          </Box>
        ) : (
          <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', mb: 1 }}>
              Escolha sua resposta e fale no microfone (ou clique para enviar):
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
              {currentTurn.options.map((opt, idx) => {
                const selected = idx === selectedOptIdx;
                return (
                  <Box
                    key={idx}
                    onClick={() => setSelectedOptIdx(idx)}
                    sx={{
                      p: 1.5,
                      borderRadius: 2.5,
                      cursor: 'pointer',
                      border: `1.5px solid ${selected ? activeScenario.accent : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
                      bgcolor: selected ? `${activeScenario.accent}14` : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        “{opt.en}”
                      </Typography>
                      {showTranslations && (
                        <Typography variant="caption" color="text.secondary">
                          🇧🇷 {opt.pt}
                        </Typography>
                      )}
                    </Box>
                    <Tooltip title="Ouvir pronúncia antes de falar">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          speechService.speak(opt.en, 0.8);
                        }}
                      >
                        <VolumeUpRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                );
              })}
            </Box>

            {micError && (
              <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2 }}>
                {micError}
              </Alert>
            )}

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              <Button
                variant="contained"
                startIcon={isListening ? <StopRoundedIcon /> : <MicRoundedIcon />}
                onClick={handleSpeakAnswer}
                sx={{
                  flex: 1,
                  minWidth: 200,
                  py: 1.15,
                  fontWeight: 800,
                  bgcolor: isListening ? '#ef4444' : activeScenario.accent,
                  color: '#ffffff',
                  '&:hover': { bgcolor: isListening ? '#dc2626' : activeScenario.accent, filter: 'brightness(0.95)' },
                }}
              >
                {isListening ? 'Ouvindo... (clique para parar)' : 'Falar no Microfone'}
              </Button>
              <Button
                variant="outlined"
                onClick={() => advanceTurn(targetOption.en, targetOption.pt, 100)}
                sx={{ py: 1.15, px: 2.25, fontWeight: 700 }}
              >
                Enviar clicando
              </Button>
            </Box>
          </Box>
        )}
      </Card>
    </Box>
  );
}
