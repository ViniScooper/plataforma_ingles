import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  LinearProgress,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import HeadphonesRoundedIcon from '@mui/icons-material/HeadphonesRounded';
import speechService from '../../utils/textToSpeech';
import soundEffects from '../../utils/soundEffects';
import { launchConfetti } from '../../utils/confettiFx';

const DICTATION_PACKS = {
  basic: {
    label: 'A1–A2 • Básico',
    color: '#10b981',
    items: [
      { en: 'Where is the nearest subway station?', pt: 'Onde fica a estação de metrô mais próxima?' },
      { en: 'I usually wake up at seven in the morning.', pt: 'Eu geralmente acordo às sete da manhã.' },
      { en: 'Could I have a glass of water, please?', pt: 'Poderia me trazer um copo de água, por favor?' },
      { en: 'She works at a hospital near the park.', pt: 'Ela trabalha em um hospital perto do parque.' },
      { en: 'We are going to travel next weekend.', pt: 'Nós vamos viajar no próximo fim de semana.' },
    ],
  },
  intermediate: {
    label: 'B1–B2 • Intermediário',
    color: '#4f46e5',
    items: [
      { en: 'I have been studying English for two years.', pt: 'Eu estudo inglês há dois anos.' },
      { en: 'If it rains tomorrow, we will stay at home.', pt: 'Se chover amanhã, vamos ficar em casa.' },
      { en: 'Could you let me know when the meeting starts?', pt: 'Você poderia me avisar quando a reunião começa?' },
      { en: 'She decided to change her career last summer.', pt: 'Ela decidiu mudar de carreira no verão passado.' },
      { en: 'We should review the report before sending it.', pt: 'Devemos revisar o relatório antes de enviá-lo.' },
    ],
  },
  advanced: {
    label: 'C1–C2 • Avançado',
    color: '#7c3aed',
    items: [
      { en: 'Had we known earlier, we would have adjusted the plan.', pt: 'Se soubéssemos antes, teríamos ajustado o plano.' },
      { en: 'The proposal raised several compelling questions.', pt: 'A proposta levantou várias questões convincentes.' },
      { en: 'Not only did she finish early, but she also helped the team.', pt: 'Ela não só terminou cedo, como também ajudou a equipe.' },
      { en: 'Consistency matters far more than perfection.', pt: 'Consistência importa muito mais do que perfeição.' },
      { en: 'Let us make sure all stakeholders are aligned.', pt: 'Vamos garantir que todos os envolvidos estejam alinhados.' },
    ],
  },
};

function compareWords(typed = '', target = '') {
  const clean = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
  const targetWords = target.split(/\s+/).filter(Boolean);
  const typedSet = new Set(typed.split(/\s+/).map(clean).filter(Boolean));
  const detail = targetWords.map((word) => ({
    word,
    ok: typedSet.has(clean(word)),
  }));
  const hits = detail.filter((d) => d.ok).length;
  const pct = targetWords.length > 0 ? Math.round((hits / targetWords.length) * 100) : 0;
  return { detail, pct };
}

export default function ListeningPractice({ onFinishPack }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [packKey, setPackKey] = useState('basic');
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(null);
  const [results, setResults] = useState([]);
  const [done, setDone] = useState(false);

  const pack = DICTATION_PACKS[packKey];
  const current = pack.items[idx];

  const handleSelectPack = (key) => {
    setPackKey(key);
    setIdx(0);
    setTyped('');
    setChecked(null);
    setResults([]);
    setDone(false);
  };

  const handleCheck = () => {
    const res = compareWords(typed, current.en);
    setChecked(res);
    if (res.pct >= 80) {
      soundEffects.playSuccess();
    } else {
      soundEffects.playError();
    }
  };

  const handleNext = () => {
    const nextResults = [...results, checked?.pct || 0];
    setResults(nextResults);
    if (idx + 1 < pack.items.length) {
      setIdx(idx + 1);
      setTyped('');
      setChecked(null);
    } else {
      setDone(true);
      soundEffects.playFanfare();
      launchConfetti({ count: 70, duration: 1800 });
      if (onFinishPack) onFinishPack(packKey);
    }
  };

  const avgPct = results.length > 0 ? Math.round(results.reduce((a, b) => a + b, 0) / results.length) : 0;

  return (
    <Box sx={{ maxWidth: 740, mx: 'auto' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mb: 2.5 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
            Treino de Ouvido & Ditado (5 min)
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Ouça a frase em velocidade normal ou lenta e digite o que escutou para treinar seu Listening.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
          {Object.entries(DICTATION_PACKS).map(([k, p]) => (
            <Chip
              key={k}
              label={p.label}
              clickable
              onClick={() => handleSelectPack(k)}
              sx={{
                fontWeight: 700,
                bgcolor: packKey === k ? p.color : 'background.paper',
                color: packKey === k ? '#ffffff' : 'text.secondary',
                border: '1px solid',
                borderColor: packKey === k ? 'transparent' : 'divider',
              }}
            />
          ))}
        </Box>
      </Box>

      <Card sx={{ p: { xs: 2.25, sm: 3.5 }, borderTop: `4px solid ${pack.color}` }}>
        {done ? (
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 48, color: '#10b981', mb: 1 }} />
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Treino de Ouvido Concluído!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, mb: 2.5 }}>
              Precisão média nas {pack.items.length} frases: <strong>{avgPct}%</strong>
            </Typography>
            <Button
              variant="contained"
              startIcon={<ReplayRoundedIcon />}
              onClick={() => handleSelectPack(packKey)}
              sx={{ bgcolor: pack.color, color: '#ffffff', fontWeight: 700 }}
            >
              Praticar novamente
            </Button>
          </Box>
        ) : (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Chip
                size="small"
                icon={<HeadphonesRoundedIcon sx={{ fontSize: 15 }} />}
                label={`Frase ${idx + 1} de ${pack.items.length}`}
                sx={{ fontWeight: 700, bgcolor: `${pack.color}1c`, color: pack.color }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                {pack.label}
              </Typography>
            </Box>

            <LinearProgress
              variant="determinate"
              value={Math.round((idx / pack.items.length) * 100)}
              sx={{
                height: 6,
                borderRadius: 99,
                mb: 3,
                bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                '& .MuiLinearProgress-bar': { bgcolor: pack.color, borderRadius: 99 },
              }}
            />

            {/* Botões de áudio */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap', mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<VolumeUpRoundedIcon />}
                onClick={() => speechService.speak(current.en, 0.9)}
                sx={{
                  px: 3,
                  borderRadius: 99,
                  bgcolor: pack.color,
                  color: '#ffffff',
                  fontWeight: 800,
                  '&:hover': { bgcolor: pack.color, filter: 'brightness(0.94)' },
                }}
              >
                Ouvir Normal (1.0x)
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => speechService.speak(current.en, 0.62)}
                sx={{ px: 2.5, borderRadius: 99, fontWeight: 700 }}
              >
                🐢 Ouvir Lento (0.6x)
              </Button>
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={2}
              placeholder="Digite aqui a frase em inglês que você escutou..."
              value={typed}
              disabled={Boolean(checked)}
              onChange={(e) => setTyped(e.target.value)}
              sx={{ mb: 2 }}
            />

            {checked ? (
              <Box>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc',
                    border: '1px solid',
                    borderColor: checked.pct >= 80 ? 'rgba(16,185,129,0.4)' : 'rgba(245,158,11,0.45)',
                    mb: 2,
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 800, color: checked.pct >= 80 ? '#10b981' : '#d97706', display: 'block', mb: 1 }}>
                    Precisão: {checked.pct}% — Correção palavra por palavra:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1 }}>
                    {checked.detail.map((d, i) => (
                      <Chip
                        key={i}
                        size="small"
                        label={d.word}
                        sx={{
                          fontWeight: 700,
                          bgcolor: d.ok ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.14)',
                          color: d.ok ? (isDark ? '#6ee7b7' : '#047857') : (isDark ? '#fca5a5' : '#b91c1c'),
                        }}
                      />
                    ))}
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    🇧🇷 {current.pt}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleNext}
                  sx={{ py: 1.2, bgcolor: pack.color, color: '#ffffff', fontWeight: 800 }}
                >
                  {idx + 1 < pack.items.length ? 'Próxima frase →' : 'Finalizar Treino'}
                </Button>
              </Box>
            ) : (
              <Button
                fullWidth
                variant="contained"
                disabled={!typed.trim()}
                onClick={handleCheck}
                sx={{ py: 1.2, bgcolor: pack.color, color: '#ffffff', fontWeight: 800 }}
              >
                Corrigir minha resposta
              </Button>
            )}
          </>
        )}
      </Card>
    </Box>
  );
}
