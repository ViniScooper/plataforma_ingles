import { useState, useMemo } from 'react';
import { Box, Button, Card, Typography, Chip, LinearProgress, TextField, IconButton, Tooltip } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import AutoGraphRoundedIcon from '@mui/icons-material/AutoGraphRounded';
import speechService from '../../utils/textToSpeech';
import {
  ADAPTIVE_POOL,
  CEFR_LEVEL_ORDER,
  CEFR_LEVEL_META,
  PLACEMENT_WRITING_PROMPTS,
} from '../../data/placementAdaptiveData';

const ADAPTIVE_STEPS = 18;
const WRITING_STEPS = 2;
const TOTAL_STEPS = ADAPTIVE_STEPS + WRITING_STEPS; // 20 exercícios completos

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function countWords(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function pickNextQuestion(targetLevelIdx, usedIds, stepIndex) {
  // Garante variedade: em passos específicos prioriza matching, order ou listening
  const preferredType =
    stepIndex === 3 || stepIndex === 11 ? 'matching'
    : stepIndex === 6 || stepIndex === 14 ? 'order'
    : stepIndex === 4 || stepIndex === 9 || stepIndex === 15 ? 'listening'
    : null;

  const offsets = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5];

  if (preferredType) {
    for (const off of offsets) {
      const idx = targetLevelIdx + off;
      if (idx < 0 || idx >= CEFR_LEVEL_ORDER.length) continue;
      const lvlKey = CEFR_LEVEL_ORDER[idx];
      const match = ADAPTIVE_POOL[lvlKey].find((q) => {
        if (usedIds.has(q.id)) return false;
        if (preferredType === 'listening') return q.skill === 'Listening';
        return q.type === preferredType;
      });
      if (match) return { question: match, levelIdx: idx, levelKey: lvlKey };
    }
  }

  for (const off of offsets) {
    const idx = targetLevelIdx + off;
    if (idx < 0 || idx >= CEFR_LEVEL_ORDER.length) continue;
    const lvlKey = CEFR_LEVEL_ORDER[idx];
    const available = ADAPTIVE_POOL[lvlKey].filter((q) => !usedIds.has(q.id));
    if (available.length > 0) {
      return { question: available[0], levelIdx: idx, levelKey: lvlKey };
    }
  }
  return null;
}

export default function PlacementTestModal({ onClose, onSelectRecommendedLevel, onSaveResult }) {
  const [usedIds, setUsedIds] = useState(() => new Set(['a2-g1']));
  const [currentItem, setCurrentItem] = useState(() => ({
    question: ADAPTIVE_POOL.a2[0],
    levelIdx: 1,
    levelKey: 'a2',
  }));
  const [history, setHistory] = useState([]); // { levelIdx, skill, isCorrect, scorePct? }

  // Matching local state
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({}); // { leftIdx: rightText }

  // Sentence order local state
  const [orderedWords, setOrderedWords] = useState([]);

  // Writing phase (steps 19 & 20)
  const [writingIdx, setWritingIdx] = useState(0);
  const [writingInput, setWritingInput] = useState('');
  const [inWritingPhase, setInWritingPhase] = useState(false);

  const [finished, setFinished] = useState(false);

  const q = currentItem.question;

  const shuffledRightOptions = useMemo(() => {
    if (q.type !== 'matching' || !Array.isArray(q.pairs)) return [];
    return shuffleArray(q.pairs.map((p) => p.right));
  }, [q.id]);

  const computeEstimatedLevel = (hist) => {
    const adaptiveOnly = hist.filter((h) => h.skill !== 'Writing');
    const tail = adaptiveOnly.slice(-8);
    if (tail.length === 0) return 'a1';
    const avgLevel =
      tail.reduce((acc, h) => acc + (h.isCorrect ? h.levelIdx + 0.35 : Math.max(0, h.levelIdx - 0.5)), 0) /
      tail.length;
    const clamped = Math.max(0, Math.min(CEFR_LEVEL_ORDER.length - 1, Math.round(avgLevel)));
    return CEFR_LEVEL_ORDER[clamped];
  };

  const resetInteractiveLocal = () => {
    setSelectedLeft(null);
    setMatchedPairs({});
    setOrderedWords([]);
  };

  const advanceAdaptive = (isCorrect, scorePct = isCorrect ? 100 : 0) => {
    const nextHistory = [
      ...history,
      {
        levelIdx: currentItem.levelIdx,
        levelKey: currentItem.levelKey,
        skill: currentItem.question.skill,
        isCorrect,
        scorePct,
      },
    ];
    setHistory(nextHistory);
    resetInteractiveLocal();

    if (nextHistory.length >= ADAPTIVE_STEPS) {
      setInWritingPhase(true);
      setWritingIdx(0);
      setWritingInput('');
      return;
    }

    const nextLevelIdx = isCorrect
      ? Math.min(CEFR_LEVEL_ORDER.length - 1, currentItem.levelIdx + 1)
      : Math.max(0, currentItem.levelIdx - 1);

    const nextUsed = new Set(usedIds);
    const nextPick = pickNextQuestion(nextLevelIdx, nextUsed, nextHistory.length);
    if (!nextPick) {
      setInWritingPhase(true);
      return;
    }
    nextUsed.add(nextPick.question.id);
    setUsedIds(nextUsed);
    setCurrentItem(nextPick);
  };

  // Matching confirm
  const handleConfirmMatching = () => {
    const totalPairs = q.pairs.length;
    const correctPairs = q.pairs.reduce((acc, p, idx) => acc + (matchedPairs[idx] === p.right ? 1 : 0), 0);
    const pct = Math.round((correctPairs / totalPairs) * 100);
    advanceAdaptive(pct >= 75, pct);
  };

  // Order confirm
  const handleConfirmOrder = () => {
    const built = orderedWords.map((w) => w.word).join(' ').trim().toLowerCase();
    const target = (q.correctSentence || '').trim().toLowerCase();
    const isRight = built === target;
    advanceAdaptive(isRight, isRight ? 100 : 0);
  };

  // Writing phase prompts based on adaptive level
  const estimatedBeforeWriting = computeEstimatedLevel(history);
  const writingTier =
    estimatedBeforeWriting === 'a1' || estimatedBeforeWriting === 'a2'
      ? 'basic'
      : estimatedBeforeWriting === 'b1' || estimatedBeforeWriting === 'b2'
      ? 'intermediate'
      : 'advanced';
  const writingPrompts = PLACEMENT_WRITING_PROMPTS[writingTier];
  const currentWriting = writingPrompts[writingIdx];

  const handleSubmitWriting = () => {
    const words = countWords(writingInput);
    const lengthPart = Math.min(1, words / currentWriting.minWords) * 70;
    const lower = writingInput.toLowerCase();
    const kwHits = currentWriting.keywords.filter((k) => lower.includes(k)).length;
    const kwPart = Math.min(1, kwHits / 2) * 30;
    const pct = Math.round(lengthPart + kwPart);

    const nextHistory = [
      ...history,
      {
        levelIdx: CEFR_LEVEL_ORDER.indexOf(estimatedBeforeWriting),
        levelKey: estimatedBeforeWriting,
        skill: 'Writing',
        isCorrect: pct >= 70,
        scorePct: pct,
      },
    ];
    setHistory(nextHistory);
    setWritingInput('');

    if (writingIdx < WRITING_STEPS - 1) {
      setWritingIdx((w) => w + 1);
    } else {
      setFinished(true);
      const finalLevel = computeEstimatedLevel(nextHistory);
      const computedSkills = ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Writing'].map((skill) => {
        const items = nextHistory.filter((h) => h.skill === skill);
        if (items.length === 0) return { skill, pct: null };
        const avg = Math.round(items.reduce((acc, it) => acc + (it.scorePct ?? (it.isCorrect ? 100 : 0)), 0) / items.length);
        return { skill, pct: avg };
      });
      if (onSaveResult) onSaveResult(finalLevel, computedSkills);
    }
  };

  const handleRestart = () => {
    setUsedIds(new Set(['a2-g1']));
    setCurrentItem({ question: ADAPTIVE_POOL.a2[0], levelIdx: 1, levelKey: 'a2' });
    setHistory([]);
    resetInteractiveLocal();
    setInWritingPhase(false);
    setWritingIdx(0);
    setWritingInput('');
    setFinished(false);
  };

  const speak = (text, rate = 0.85) => {
    if (speechService?.speak) speechService.speak(text, rate);
  };

  const stepNum = Math.min(TOTAL_STEPS, history.length + 1);
  const estimatedLevelId = computeEstimatedLevel(history);
  const meta = CEFR_LEVEL_META[estimatedLevelId];
  const totalCorrect = history.filter((h) => h.isCorrect).length;

  const skillStats = ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Writing'].map((skill) => {
    const items = history.filter((h) => h.skill === skill);
    if (items.length === 0) return { skill, pct: null };
    const avg = Math.round(items.reduce((acc, it) => acc + (it.scorePct ?? (it.isCorrect ? 100 : 0)), 0) / items.length);
    return { skill, pct: avg };
  });

  const audioToSpeak = q.audio || q.passage || q.correctSentence || q.q;
  const allShort = Array.isArray(q.options) && q.options.every((o) => String(o).length <= 22);

  return (
    <Box sx={{ maxWidth: 760, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Button size="small" startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ color: 'text.secondary' }}>
          Voltar aos níveis
        </Button>
        <Chip
          size="small"
          icon={<AutoGraphRoundedIcon sx={{ fontSize: 15 }} />}
          label="Nivelamento Adaptativo • 20 Exercícios"
          color="primary"
          variant="outlined"
        />
      </Box>

      <Card sx={{ p: { xs: 2, sm: 3 } }}>
        {finished ? (
          /* ==================== RESULTADO FINAL ==================== */
          <Box sx={{ textAlign: 'center', py: 1 }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 44, color: 'primary.main', mb: 0.75 }} />
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, display: 'block' }}>
              Resultado do Nivelamento Internacional (CEFR)
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5, mb: 0.75 }}>
              Nível {meta.code} — {meta.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Desempenho positivo em <strong>{totalCorrect} de {history.length}</strong> exercícios adaptativos.
            </Typography>
            <Typography variant="body2" sx={{ maxWidth: 520, mx: 'auto', mb: 3, lineHeight: 1.6 }}>
              {meta.advice}
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(5, 1fr)' },
                gap: 1.25,
                mb: 3,
                textAlign: 'left',
              }}
            >
              {skillStats.map((s) => (
                <Box key={s.skill} sx={{ p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    {s.skill}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={800} color="primary.main">
                    {s.pct !== null ? `${s.pct}%` : '—'}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Button variant="outlined" startIcon={<ReplayRoundedIcon />} onClick={handleRestart}>
                Refazer teste
              </Button>
              <Button
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => onSelectRecommendedLevel(estimatedLevelId)}
              >
                Começar pelo Nível {meta.code}
              </Button>
            </Box>
          </Box>
        ) : inWritingPhase ? (
          /* ==================== ETAPA FINAL: WRITING (QUESTÕES 19 e 20) ==================== */
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.25, flexWrap: 'wrap', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  Exercício {stepNum} de {TOTAL_STEPS}
                </Typography>
                <Chip size="small" label="Writing" color="secondary" sx={{ height: 22, fontWeight: 700, fontSize: '0.7rem' }} />
              </Box>
              <Chip size="small" label={`Faixa: ${estimatedBeforeWriting.toUpperCase()}`} sx={{ height: 22, fontWeight: 700, fontSize: '0.7rem' }} />
            </Box>

            <LinearProgress variant="determinate" value={Math.round((stepNum / TOTAL_STEPS) * 100)} sx={{ height: 5, borderRadius: 99, mb: 2 }} />

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.75 }}>
              {currentWriting.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {currentWriting.prompt}
            </Typography>

            <TextField
              multiline
              rows={4}
              fullWidth
              placeholder="Write your response in English here..."
              value={writingInput}
              onChange={(e) => setWritingInput(e.target.value)}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, flexWrap: 'wrap', gap: 1 }}>
              <Typography
                variant="caption"
                sx={{ color: countWords(writingInput) >= currentWriting.minWords ? 'success.main' : 'text.secondary', fontWeight: 700 }}
              >
                Palavras: {countWords(writingInput)} / {currentWriting.minWords} mínimo
              </Typography>
              <Button
                variant="contained"
                disabled={countWords(writingInput) < 5}
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={handleSubmitWriting}
              >
                {writingIdx < WRITING_STEPS - 1 ? 'Próximo Writing' : 'Finalizar e ver resultado'}
              </Button>
            </Box>
          </>
        ) : (
          /* ==================== EXERCÍCIOS 1–18 (ADAPTATIVOS VARIADOS + ÁUDIO) ==================== */
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  Exercício {stepNum} de {TOTAL_STEPS}
                </Typography>
                <Chip
                  size="small"
                  label={q.type === 'matching' ? 'Ligar Palavras' : q.type === 'order' ? 'Montar Frase' : q.skill}
                  sx={{ height: 22, fontWeight: 700, fontSize: '0.7rem' }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Chip size="small" label={`Nível: ${currentItem.levelKey.toUpperCase()}`} sx={{ height: 22, fontWeight: 700, fontSize: '0.7rem' }} />
                {!q.audio && q.type !== 'matching' && (
                  <Tooltip title="Ouvir frase em inglês">
                    <IconButton size="small" onClick={() => speak(audioToSpeak)} color="primary">
                      <VolumeUpRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            </Box>

            <LinearProgress variant="determinate" value={Math.round((stepNum / TOTAL_STEPS) * 100)} sx={{ height: 5, borderRadius: 99, mb: 2 }} />

            {/* Reading passage */}
            {q.passage && (
              <Box sx={{ p: 1.5, mb: 1.75, borderRadius: 2, bgcolor: 'action.hover', borderLeft: '3px solid #8b5cf6' }}>
                <Typography variant="body2" sx={{ lineHeight: 1.55 }}>{q.passage}</Typography>
              </Box>
            )}

            {/* Listening audio bar */}
            {q.audio && (
              <Box
                sx={{
                  p: 1.5,
                  mb: 1.75,
                  borderRadius: 2,
                  bgcolor: 'rgba(251, 191, 36, 0.1)',
                  border: '1px solid rgba(251, 191, 36, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 1,
                }}
              >
                <Typography variant="caption" fontWeight={700}>
                  🎧 Ouça o áudio e responda abaixo:
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<VolumeUpRoundedIcon />}
                    onClick={() => speak(q.audio, 0.85)}
                    sx={{ bgcolor: '#f59e0b', color: '#041214', fontWeight: 700 }}
                  >
                    Ouvir
                  </Button>
                  <Button size="small" variant="outlined" onClick={() => speak(q.audio, 0.62)}>
                    Lento
                  </Button>
                </Box>
              </Box>
            )}

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.75, lineHeight: 1.4 }}>
              {q.q}
            </Typography>

            {/* FORMATO 1: LIGAR PALAVRAS (MATCHING) */}
            {q.type === 'matching' ? (
              <Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.25, mb: 2 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {q.pairs.map((p, idx) => {
                      const isSel = selectedLeft === idx;
                      const isLinked = Boolean(matchedPairs[idx]);
                      return (
                        <Button
                          key={p.left}
                          variant="outlined"
                          size="small"
                          onClick={() => {
                            setSelectedLeft(idx);
                            speak(p.left.split('(')[0]);
                          }}
                          sx={{
                            justifyContent: 'space-between',
                            textAlign: 'left',
                            py: 1,
                            px: 1.25,
                            borderColor: isSel ? 'primary.main' : isLinked ? 'success.main' : 'divider',
                            bgcolor: isSel ? 'rgba(20,184,166,0.14)' : 'transparent',
                          }}
                        >
                          <span>{p.left}</span>
                          {isLinked && <CheckCircleRoundedIcon sx={{ fontSize: 15, color: 'success.main' }} />}
                        </Button>
                      );
                    })}
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {shuffledRightOptions.map((rightText) => {
                      const alreadyUsed = Object.values(matchedPairs).includes(rightText);
                      return (
                        <Button
                          key={rightText}
                          variant="outlined"
                          size="small"
                          disabled={selectedLeft === null}
                          onClick={() => {
                            if (selectedLeft === null) return;
                            setMatchedPairs((prev) => ({ ...prev, [selectedLeft]: rightText }));
                            setSelectedLeft(null);
                          }}
                          sx={{
                            justifyContent: 'flex-start',
                            textAlign: 'left',
                            py: 1,
                            px: 1.25,
                            borderColor: alreadyUsed ? 'success.main' : 'divider',
                            opacity: alreadyUsed ? 0.65 : 1,
                          }}
                        >
                          {rightText}
                        </Button>
                      );
                    })}
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    Clique na esquerda e depois no par correspondente à direita ({Object.keys(matchedPairs).length}/{q.pairs.length}).
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    disabled={Object.keys(matchedPairs).length < q.pairs.length}
                    onClick={handleConfirmMatching}
                  >
                    Confirmar pares →
                  </Button>
                </Box>
              </Box>
            ) : q.type === 'order' ? (
              /* FORMATO 2: MONTAR FRASE (ORDER) */
              <Box>
                <Box
                  sx={{
                    minHeight: 54,
                    p: 1.5,
                    mb: 1.75,
                    borderRadius: 2,
                    border: '1px dashed',
                    borderColor: 'divider',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 0.85,
                    alignItems: 'center',
                  }}
                >
                  {orderedWords.length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                      Clique nas palavras abaixo para montar a frase aqui...
                    </Typography>
                  ) : (
                    orderedWords.map((item) => (
                      <Chip
                        key={item.idx}
                        label={item.word}
                        color="primary"
                        onClick={() => setOrderedWords((prev) => prev.filter((w) => w.idx !== item.idx))}
                      />
                    ))
                  )}
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85, mb: 2 }}>
                  {q.words.map((word, wIdx) => {
                    const used = orderedWords.some((o) => o.idx === wIdx);
                    return (
                      <Chip
                        key={wIdx}
                        label={word}
                        variant="outlined"
                        disabled={used}
                        onClick={() => {
                          setOrderedWords((prev) => [...prev, { idx: wIdx, word }]);
                          speak(word);
                        }}
                        sx={{ fontWeight: 600 }}
                      />
                    );
                  })}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                  <Button size="small" onClick={() => setOrderedWords([])} disabled={orderedWords.length === 0}>
                    Limpar
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    disabled={orderedWords.length < q.words.length}
                    onClick={handleConfirmOrder}
                  >
                    Confirmar frase →
                  </Button>
                </Box>
              </Box>
            ) : (
              /* FORMATO 3: MÚLTIPLA ESCOLHA (GRADE COMPACTA 2x2) */
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: allShort ? '1fr 1fr' : '1fr', sm: '1fr 1fr' },
                  gap: 1.1,
                }}
              >
                {q.options.map((opt) => (
                  <Button
                    key={opt}
                    variant="outlined"
                    onClick={() => advanceAdaptive(opt === q.correct)}
                    sx={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      whiteSpace: 'normal',
                      lineHeight: 1.35,
                      minHeight: 46,
                      py: 1.1,
                      px: 1.6,
                      borderColor: 'divider',
                      '&:hover': { borderColor: 'primary.main' },
                    }}
                  >
                    {opt}
                  </Button>
                ))}
              </Box>
            )}
          </>
        )}
      </Card>
    </Box>
  );
}
