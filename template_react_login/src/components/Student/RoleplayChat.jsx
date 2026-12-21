import { useState } from 'react';
import { Box, Button, Card, Typography, Chip, IconButton, Alert } from '@mui/material';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import speechService from '../../utils/textToSpeech';

const ROLEPLAY_SCENARIOS = [
  {
    id: 'airport',
    title: 'Imigração no Aeroporto',
    level: 'A1–A2',
    partner: 'Oficial de Imigração',
    accent: '#38bdf8',
    turns: [
      {
        npc: 'Good evening! May I see your passport and boarding pass, please?',
        npcPt: 'Boa noite! Posso ver seu passaporte e cartão de embarque, por favor?',
        options: [
          { text: 'Sure! Here is my passport and boarding pass.', correct: true },
          { text: 'Where is the nearest pharmacy?', correct: false },
          { text: 'Could we have the check, please?', correct: false },
        ],
      },
      {
        npc: 'Thank you. What is the purpose of your visit today?',
        npcPt: 'Obrigado. Qual é o motivo da sua visita hoje?',
        options: [
          { text: 'I am here on vacation for ten days.', correct: true },
          { text: 'My room is 304 on the third floor.', correct: false },
          { text: 'I would like a cup of coffee.', correct: false },
        ],
      },
      {
        npc: 'Great! Where will you be staying during your trip?',
        npcPt: 'Ótimo! Onde você vai ficar hospedado durante a viagem?',
        options: [
          { text: 'I am staying at a hotel downtown.', correct: true },
          { text: 'I have a headache and a fever.', correct: false },
          { text: 'Do you have a larger size?', correct: false },
        ],
      },
    ],
  },
  {
    id: 'hotel',
    title: 'Check-in no Hotel',
    level: 'A1–A2',
    partner: 'Recepcionista',
    accent: '#a78bfa',
    turns: [
      {
        npc: 'Welcome to Grand City Hotel! How can I help you today?',
        npcPt: 'Bem-vindo ao Grand City Hotel! Como posso ajudar?',
        options: [
          { text: 'Hi! I have a reservation for three nights.', correct: true },
          { text: 'Is my flight delayed?', correct: false },
          { text: 'I am allergic to peanuts.', correct: false },
        ],
      },
      {
        npc: 'Got it! Here is your key card for room 412. Do you have any questions?',
        npcPt: 'Encontrei! Aqui está seu cartão do quarto 412. Alguma dúvida?',
        options: [
          { text: 'Yes, is breakfast included and what is the Wi-Fi password?', correct: true },
          { text: 'Where is baggage claim?', correct: false },
          { text: 'Can everyone see my screen?', correct: false },
        ],
      },
      {
        npc: 'Breakfast is included from 7 to 10 AM, and the Wi-Fi is free. Enjoy your stay!',
        npcPt: 'Café incluído das 7h às 10h e Wi-Fi gratuito. Boa estadia!',
        options: [
          { text: 'Thank you so much! Have a great evening.', correct: true },
          { text: 'Could we reschedule to Thursday?', correct: false },
          { text: 'My luggage did not arrive.', correct: false },
        ],
      },
    ],
  },
  {
    id: 'interview',
    title: 'Entrevista Internacional (TI)',
    level: 'B1–B2',
    partner: 'Tech Recruiter',
    accent: '#14b8a6',
    turns: [
      {
        npc: 'Hi! Thanks for joining today. Can you briefly introduce yourself?',
        npcPt: 'Oi! Obrigado por participar. Pode se apresentar brevemente?',
        options: [
          { text: 'Sure! I am a database and cloud engineer with five years of experience.', correct: true },
          { text: 'A table for two, please.', correct: false },
          { text: 'Is it within walking distance?', correct: false },
        ],
      },
      {
        npc: 'Impressive! How do you usually handle a performance issue in production?',
        npcPt: 'Impressionante! Como você costuma lidar com lentidão em produção?',
        options: [
          { text: 'First I check logs and metrics to figure out the root cause, then I optimize the queries.', correct: true },
          { text: 'I turn off the server and go to the beach.', correct: false },
          { text: 'I have a connecting flight to London.', correct: false },
        ],
      },
      {
        npc: 'Great approach! Do you have any questions for our engineering team?',
        npcPt: 'Ótima abordagem! Você tem alguma pergunta para nosso time?',
        options: [
          { text: 'Yes! What does the on-call rotation and deployment workflow look like?', correct: true },
          { text: 'Could I have a late check-out, please?', correct: false },
          { text: 'How much is this croissant?', correct: false },
        ],
      },
    ],
  },
];

export default function RoleplayChat() {
  const [scenarioId, setScenarioId] = useState('airport');
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState([]);
  const [wrongMsg, setWrongMsg] = useState('');

  const scenario = ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0];
  const currentTurn = scenario.turns[step];
  const finished = step >= scenario.turns.length;

  const speak = (txt) => {
    if (speechService?.speak) speechService.speak(txt, 0.85);
  };

  const handleSelectScenario = (id) => {
    setScenarioId(id);
    setStep(0);
    setHistory([]);
    setWrongMsg('');
  };

  const handleReply = (opt) => {
    if (!opt.correct) {
      setWrongMsg('Essa resposta não combina com o contexto da conversa. Tente outra opção!');
      return;
    }
    setWrongMsg('');
    setHistory((prev) => [...prev, { npc: currentTurn.npc, user: opt.text }]);
    setStep((s) => s + 1);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
        {ROLEPLAY_SCENARIOS.map((sc) => (
          <Chip
            key={sc.id}
            label={`${sc.title} (${sc.level})`}
            clickable
            onClick={() => handleSelectScenario(sc.id)}
            sx={{
              fontWeight: 600,
              bgcolor: scenarioId === sc.id ? sc.accent : 'action.hover',
              color: scenarioId === sc.id ? '#041214' : 'text.primary',
            }}
          />
        ))}
      </Box>

      <Card sx={{ p: { xs: 2, sm: 3.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {scenario.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Simulação de diálogo real com {scenario.partner} • Nível {scenario.level}
            </Typography>
          </Box>
          <Button
            size="small"
            startIcon={<ReplayRoundedIcon />}
            onClick={() => handleSelectScenario(scenarioId)}
            sx={{ color: 'text.secondary' }}
          >
            Reiniciar
          </Button>
        </Box>

        {/* Histórico da conversa */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2.5 }}>
          {history.map((h, i) => (
            <Box key={i} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ alignSelf: 'flex-start', maxWidth: '85%', p: 1.75, borderRadius: 2.5, bgcolor: 'action.hover' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700}>{scenario.partner}</Typography>
                <Typography variant="body2">{h.npc}</Typography>
              </Box>
              <Box sx={{ alignSelf: 'flex-end', maxWidth: '85%', p: 1.75, borderRadius: 2.5, bgcolor: 'rgba(20,184,166,0.16)', border: '1px solid rgba(45,212,191,0.3)' }}>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>Você</Typography>
                <Typography variant="body2">{h.user}</Typography>
              </Box>
            </Box>
          ))}

          {!finished && currentTurn && (
            <Box
              sx={{
                alignSelf: 'flex-start',
                maxWidth: '90%',
                p: 2,
                borderRadius: 2.5,
                bgcolor: 'action.selected',
                border: `1px solid ${scenario.accent}55`,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
                <Typography variant="caption" sx={{ color: scenario.accent, fontWeight: 700 }}>
                  {scenario.partner}
                </Typography>
                <IconButton size="small" onClick={() => speak(currentTurn.npc)} sx={{ color: scenario.accent }}>
                  <VolumeUpRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600, mt: 0.25 }}>
                {currentTurn.npc}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {currentTurn.npcPt}
              </Typography>
            </Box>
          )}
        </Box>

        {wrongMsg && (
          <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
            {wrongMsg}
          </Alert>
        )}

        {finished ? (
          <Alert
            severity="success"
            icon={<CheckCircleRoundedIcon />}
            sx={{ borderRadius: 2.5 }}
            action={
              <Button size="small" onClick={() => handleSelectScenario(scenarioId)}>
                Praticar novamente
              </Button>
            }
          >
            Diálogo concluído com sucesso! Você respondeu todas as etapas de <strong>{scenario.title}</strong> corretamente.
          </Alert>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={700}>
              Escolha sua resposta:
            </Typography>
            {currentTurn.options.map((opt) => (
              <Button
                key={opt.text}
                variant="outlined"
                onClick={() => handleReply(opt)}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  whiteSpace: 'normal',
                  minHeight: 44,
                  py: 1.1,
                  px: 2,
                }}
              >
                {opt.text}
              </Button>
            ))}
          </Box>
        )}
      </Card>
    </Box>
  );
}
