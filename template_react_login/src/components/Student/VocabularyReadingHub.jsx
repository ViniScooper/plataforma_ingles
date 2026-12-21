import { useState, useMemo } from 'react';
import {
  Box,
  Button,
  Card,
  Typography,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  Collapse,
  Alert,
  useTheme,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import QuizRoundedIcon from '@mui/icons-material/QuizRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import speechService from '../../utils/textToSpeech';
import { VOCAB_CATEGORIES, READING_TEXTS } from '../../data/vocabularyAndReadingData';
import RoleplayChat from './RoleplayChat';

// Ilustrações SVG educativas para cada situação
function SituationSceneSVG({ categoryId }) {
  switch (categoryId) {
    case 'travel':
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" />
          <path d="M30 62 L78 46 L66 60 L78 72 Z" fill="#38bdf8" />
          <path d="M88 58 Q135 28 182 54" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="148" y="60" width="52" height="30" rx="6" fill="#0f1722" stroke="#38bdf8" />
          <text x="174" y="74" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="800" fontFamily="Inter, sans-serif">GATE 12</text>
          <text x="174" y="85" textAnchor="middle" fill="#4ade80" fontSize="7" fontWeight="700" fontFamily="Inter, sans-serif">ON TIME</text>
        </svg>
      );
    case 'hotel':
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(167,139,250,0.1)" stroke="rgba(167,139,250,0.3)" />
          <rect x="34" y="24" width="62" height="68" rx="8" fill="#0f1722" stroke="#a78bfa" strokeWidth="1.5" />
          <rect x="44" y="34" width="14" height="12" rx="2" fill="#a78bfa" opacity="0.5" />
          <rect x="70" y="34" width="14" height="12" rx="2" fill="#a78bfa" opacity="0.5" />
          <rect x="44" y="54" width="14" height="12" rx="2" fill="#a78bfa" opacity="0.5" />
          <rect x="70" y="54" width="14" height="12" rx="2" fill="#a78bfa" opacity="0.5" />
          <rect x="57" y="74" width="16" height="18" rx="3" fill="#2dd4bf" />
          <rect x="116" y="34" width="76" height="44" rx="10" fill="#0f1722" stroke="#2dd4bf" />
          <text x="154" y="53" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">ROOM 304</text>
          <text x="154" y="68" textAnchor="middle" fill="#5eead4" fontSize="8" fontFamily="Inter, sans-serif">FREE WI-FI</text>
        </svg>
      );
    case 'restaurant':
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(251,191,36,0.1)" stroke="rgba(251,191,36,0.3)" />
          <path d="M46 48 H88 V70 C88 80 78 86 67 86 C56 86 46 80 46 70 Z" fill="#0f1722" stroke="#fbbf24" strokeWidth="1.8" />
          <path d="M88 54 C98 54 98 70 88 70" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <path d="M58 38 Q62 30 58 24 M72 38 Q76 30 72 24" fill="none" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="118" y="26" width="74" height="60" rx="10" fill="#0f1722" stroke="#fbbf24" />
          <text x="155" y="47" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">MENU</text>
          <line x1="132" y1="58" x2="178" y2="58" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
          <line x1="132" y1="70" x2="168" y2="70" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
        </svg>
      );
    case 'daily':
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(20,184,166,0.1)" stroke="rgba(20,184,166,0.3)" />
          <rect x="28" y="28" width="84" height="26" rx="8" fill="#0f1722" stroke="#2dd4bf" />
          <text x="70" y="45" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">SUBWAY →</text>
          <rect x="108" y="58" width="84" height="26" rx="8" fill="#0f1722" stroke="#38bdf8" />
          <text x="150" y="75" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">← CENTER</text>
        </svg>
      );
    case 'work':
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(244,114,182,0.1)" stroke="rgba(244,114,182,0.3)" />
          <rect x="38" y="22" width="144" height="62" rx="10" fill="#0f1722" stroke="#f472b6" strokeWidth="1.5" />
          <circle cx="82" cy="50" r="14" fill="rgba(244,114,182,0.2)" stroke="#f472b6" />
          <circle cx="138" cy="50" r="14" fill="rgba(45,212,191,0.2)" stroke="#2dd4bf" />
          <rect x="26" y="86" width="168" height="6" rx="3" fill="#475569" />
          <text x="110" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700" fontFamily="Inter, sans-serif">LIVE GLOBAL CALL</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 110" width="210" height="105" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="4" y="6" width="212" height="98" rx="16" fill="rgba(248,113,113,0.1)" stroke="rgba(248,113,113,0.3)" />
          <rect x="78" y="22" width="64" height="64" rx="14" fill="#0f1722" stroke="#f87171" strokeWidth="1.6" />
          <rect x="104" y="34" width="12" height="40" rx="3" fill="#f87171" />
          <rect x="90" y="48" width="40" height="12" rx="3" fill="#f87171" />
        </svg>
      );
  }
}

export default function VocabularyReadingHub() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Sub-tab: 'vocab' | 'reading' | 'roleplay'
  const [section, setSection] = useState('vocab');

  // Vocab states
  const [selectedCat, setSelectedCat] = useState('travel');
  const [vocabMode, setVocabMode] = useState('study'); // 'study' | 'practice'
  const [hidePt, setHidePt] = useState(false);
  const [search, setSearch] = useState('');

  // Situation practice quiz states
  const [sitAnswers, setSitAnswers] = useState({});
  const [sitSubmitted, setSitSubmitted] = useState(false);

  // Reading states
  const [levelFilter, setLevelFilter] = useState('all');
  const [activeText, setActiveText] = useState(null);
  const [showGlossary, setShowGlossary] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const speak = (text, rate = 0.85) => {
    if (speechService?.speak) speechService.speak(text, rate);
  };

  const currentCatObj = useMemo(
    () => VOCAB_CATEGORIES.find((c) => c.id === selectedCat) || VOCAB_CATEGORIES[0],
    [selectedCat]
  );

  const vocabItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q) {
      return VOCAB_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter((it) => it.en.toLowerCase().includes(q) || it.pt.toLowerCase().includes(q) || it.tip.toLowerCase().includes(q))
          .map((it) => ({ ...it, categoryLabel: cat.label, accent: cat.accent }))
      );
    }
    return currentCatObj.items.map((it) => ({ ...it, categoryLabel: currentCatObj.label, accent: currentCatObj.accent }));
  }, [currentCatObj, search]);

  const filteredTexts = useMemo(() => {
    if (levelFilter === 'all') return READING_TEXTS;
    return READING_TEXTS.filter((t) => t.level === levelFilter);
  }, [levelFilter]);

  const handleSelectCat = (catId) => {
    setSelectedCat(catId);
    setSearch('');
    setSitAnswers({});
    setSitSubmitted(false);
  };

  const handleOpenText = (txt) => {
    setActiveText(txt);
    setShowGlossary(false);
    setAnswers({});
    setSubmitted(false);
  };

  // ==================== LEITOR DE TEXTO + INTERPRETAÇÃO ====================
  if (section === 'reading' && activeText) {
    const totalQ = activeText.questions.length;
    const correctQ = activeText.questions.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0);

    return (
      <Box sx={{ maxWidth: 820, mx: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
          <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => setActiveText(null)} sx={{ color: '#94a3b8' }}>
            Voltar ao banco de textos
          </Button>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip size="small" label={`Nível ${activeText.level}`} sx={{ bgcolor: 'rgba(20,184,166,0.16)', color: '#5eead4', fontWeight: 700 }} />
            <Chip size="small" label={activeText.category} sx={{ bgcolor: 'rgba(255,255,255,0.06)', color: '#cbd5e1' }} />
          </Box>
        </Box>

        <Card sx={{ p: { xs: 2.5, sm: 4 }, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 2.5 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
                {activeText.title}
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Tempo estimado: {activeText.readTime} • Reading + Listening
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                variant="contained"
                startIcon={<VolumeUpRoundedIcon />}
                onClick={() => speak(activeText.text, 0.85)}
                sx={{ bgcolor: '#14b8a6', color: '#041214', fontWeight: 700 }}
              >
                Ouvir texto
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => setShowGlossary((s) => !s)}
                sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#cbd5e1' }}
              >
                {showGlossary ? 'Ocultar vocabulário' : 'Vocabulário-chave'}
              </Button>
            </Box>
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: 'text.primary',
              lineHeight: 1.85,
              fontSize: '1.02rem',
              whiteSpace: 'pre-line',
              p: 2.5,
              borderRadius: 2.5,
              bgcolor: isDark ? 'rgba(8, 12, 18, 0.65)' : '#f8fafc',
              border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(15,23,42,0.1)',
            }}
          >
            {activeText.text}
          </Typography>

          <Collapse in={showGlossary}>
            <Box sx={{ mt: 2, p: 2, borderRadius: 2.5, bgcolor: 'rgba(20,184,166,0.08)', border: '1px solid rgba(45,212,191,0.22)' }}>
              <Typography variant="caption" sx={{ color: '#5eead4', fontWeight: 700, display: 'block', mb: 1 }}>
                VOCABULÁRIO-CHAVE DO TEXTO
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {activeText.glossary.map((g) => (
                  <Chip key={g.word} size="small" label={`${g.word} = ${g.meaning}`} sx={{ bgcolor: isDark ? 'rgba(8,12,18,0.65)' : '#ffffff', color: 'text.primary', border: '1px solid', borderColor: 'divider' }} />
                ))}
              </Box>
            </Box>
          </Collapse>

          <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 3.5, mb: 2 }}>
            Interpretação de Texto ({totalQ} perguntas)
          </Typography>

          {submitted && (
            <Alert
              severity={correctQ === totalQ ? 'success' : 'info'}
              sx={{ mb: 2.5, borderRadius: 2.5, bgcolor: correctQ === totalQ ? 'rgba(34,197,94,0.12)' : 'rgba(14,165,233,0.12)', color: '#f8fafc' }}
            >
              Você acertou <strong>{correctQ} de {totalQ}</strong> perguntas de interpretação!
            </Alert>
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {activeText.questions.map((item, idx) => {
              const picked = answers[idx];
              return (
                <Box key={idx} sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? 'rgba(8, 12, 18, 0.55)' : '#f8fafc', border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', mb: 1.25 }}>
                    {idx + 1}. {item.q}
                  </Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                    {item.options.map((opt) => {
                      const selected = picked === opt;
                      const showRight = submitted && opt === item.correct;
                      const showWrong = submitted && selected && opt !== item.correct;
                      return (
                        <Button
                          key={opt}
                          variant="outlined"
                          size="small"
                          onClick={() => !submitted && setAnswers((p) => ({ ...p, [idx]: opt }))}
                          sx={{
                            justifyContent: 'flex-start',
                            textAlign: 'left',
                            whiteSpace: 'normal',
                            lineHeight: 1.35,
                            wordBreak: 'break-word',
                            py: 1,
                            px: 1.5,
                            borderColor: showRight ? '#22c55e' : showWrong ? '#f87171' : selected ? '#14b8a6' : 'divider',
                            bgcolor: showRight ? 'rgba(34,197,94,0.14)' : showWrong ? 'rgba(248,113,113,0.14)' : selected ? 'rgba(20,184,166,0.16)' : 'transparent',
                            color: 'text.primary',
                          }}
                        >
                          {opt}
                        </Button>
                      );
                    })}
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
            {!submitted ? (
              <Button
                variant="contained"
                disabled={Object.keys(answers).length < totalQ}
                startIcon={<CheckCircleRoundedIcon />}
                onClick={() => setSubmitted(true)}
                sx={{ bgcolor: '#14b8a6', color: '#041214', fontWeight: 700 }}
              >
                Corrigir interpretação
              </Button>
            ) : (
              <Button variant="outlined" onClick={() => { setAnswers({}); setSubmitted(false); }} sx={{ color: '#cbd5e1', borderColor: 'rgba(255,255,255,0.16)' }}>
                Refazer perguntas
              </Button>
            )}
          </Box>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      {/* Seletor: Situações & Viagem vs Banco de Textos vs Roleplay */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, mb: 3 }}>
        <Button
          startIcon={<TranslateRoundedIcon />}
          onClick={() => setSection('vocab')}
          sx={{
            px: 2.25,
            bgcolor: section === 'vocab' ? 'rgba(20, 184, 166, 0.16)' : 'background.paper',
            color: section === 'vocab' ? (isDark ? '#5eead4' : '#0f766e') : 'text.secondary',
            border: `1px solid ${section === 'vocab' ? 'rgba(20, 184, 166, 0.45)' : 'divider'}`,
          }}
        >
          Situações & Viagem (com Exercícios)
        </Button>
        <Button
          startIcon={<MenuBookRoundedIcon />}
          onClick={() => setSection('reading')}
          sx={{
            px: 2.25,
            bgcolor: section === 'reading' ? 'rgba(139, 92, 246, 0.16)' : 'background.paper',
            color: section === 'reading' ? (isDark ? '#c4b5fd' : '#6d28d9') : 'text.secondary',
            border: `1px solid ${section === 'reading' ? 'rgba(139, 92, 246, 0.45)' : 'divider'}`,
          }}
        >
          Banco de Textos ({READING_TEXTS.length})
        </Button>
        <Button
          startIcon={<ForumRoundedIcon />}
          onClick={() => setSection('roleplay')}
          sx={{
            px: 2.25,
            bgcolor: section === 'roleplay' ? 'rgba(14, 165, 233, 0.16)' : 'background.paper',
            color: section === 'roleplay' ? (isDark ? '#7dd3fc' : '#0369a1') : 'text.secondary',
            border: `1px solid ${section === 'roleplay' ? 'rgba(14, 165, 233, 0.45)' : 'divider'}`,
          }}
        >
          Diálogos (Roleplay)
        </Button>
      </Box>

      {section === 'roleplay' ? (
        <RoleplayChat />
      ) : section === 'vocab' ? (
        /* ==================== SITUAÇÕES & VIAGEM COM ILUSTRAÇÃO + EXERCÍCIOS ==================== */
        <Box>
          {/* Chips das 6 categorias */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mb: 2.5 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.85 }}>
              {VOCAB_CATEGORIES.map((cat) => (
                <Chip
                  key={cat.id}
                  label={cat.label}
                  clickable
                  onClick={() => handleSelectCat(cat.id)}
                  sx={{
                    fontWeight: 600,
                    bgcolor: !search && selectedCat === cat.id ? cat.accent : 'background.paper',
                    color: !search && selectedCat === cat.id ? '#041214' : 'text.primary',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                />
              ))}
            </Box>

            <TextField
              size="small"
              placeholder="Buscar frase ou situação..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value) setVocabMode('study');
              }}
              sx={{ width: { xs: '100%', sm: 240 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon sx={{ fontSize: 18, color: '#64748b' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Banner Educativo Ilustrado da Situação Selecionada */}
          {!search && (
            <Card
              sx={{
                p: { xs: 2.25, sm: 3 },
                mb: 2.5,
                background: isDark
                  ? `linear-gradient(135deg, rgba(15, 23, 34, 0.96) 0%, rgba(15, 32, 42, 0.9) 100%)`
                  : `linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)`,
                border: `1px solid ${currentCatObj.accent}44`,
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Chip
                  size="small"
                  label={currentCatObj.label}
                  sx={{ mb: 1, bgcolor: `${currentCatObj.accent}22`, color: currentCatObj.accent, fontWeight: 700 }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {currentCatObj.sceneTitle}
                </Typography>
                <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2 }}>
                  {currentCatObj.sceneDesc}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Button
                    size="small"
                    variant={vocabMode === 'study' ? 'contained' : 'outlined'}
                    startIcon={<VolumeUpRoundedIcon />}
                    onClick={() => setVocabMode('study')}
                    sx={
                      vocabMode === 'study'
                        ? { bgcolor: currentCatObj.accent, color: '#041214', fontWeight: 700 }
                        : { borderColor: 'rgba(255,255,255,0.16)', color: '#cbd5e1' }
                    }
                  >
                    Estudar Frases ({currentCatObj.items.length})
                  </Button>
                  <Button
                    size="small"
                    variant={vocabMode === 'practice' ? 'contained' : 'outlined'}
                    startIcon={<QuizRoundedIcon />}
                    onClick={() => {
                      setVocabMode('practice');
                      setSitAnswers({});
                      setSitSubmitted(false);
                    }}
                    sx={
                      vocabMode === 'practice'
                        ? { bgcolor: '#14b8a6', color: '#041214', fontWeight: 700 }
                        : { borderColor: 'rgba(45,212,191,0.4)', color: '#5eead4' }
                    }
                  >
                    Praticar Exercícios ({currentCatObj.exercises.length})
                  </Button>
                  {vocabMode === 'study' && (
                    <Button
                      size="small"
                      variant="text"
                      startIcon={hidePt ? <VisibilityRoundedIcon /> : <VisibilityOffRoundedIcon />}
                      onClick={() => setHidePt((h) => !h)}
                      sx={{ color: '#94a3b8' }}
                    >
                      {hidePt ? 'Mostrar traduções' : 'Testar memória'}
                    </Button>
                  )}
                </Box>
              </Box>

              <SituationSceneSVG categoryId={currentCatObj.id} />
            </Card>
          )}

          {vocabMode === 'practice' && !search ? (
            /* ==================== EXERCÍCIOS INTERATIVOS DA SITUAÇÃO ==================== */
            <Card sx={{ p: { xs: 2.5, sm: 3.5 } }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Simulação Prática — {currentCatObj.label}
              </Typography>
              <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2.5 }}>
                Leia ou ouça cada situação real e escolha a melhor resposta em inglês.
              </Typography>

              {sitSubmitted && (() => {
                const totalE = currentCatObj.exercises.length;
                const rightE = currentCatObj.exercises.reduce((acc, ex, i) => acc + (sitAnswers[i] === ex.correct ? 1 : 0), 0);
                return (
                  <Alert
                    severity={rightE === totalE ? 'success' : 'info'}
                    sx={{ mb: 2.5, borderRadius: 2.5, bgcolor: rightE === totalE ? 'rgba(34,197,94,0.12)' : 'rgba(14,165,233,0.12)', color: '#f8fafc' }}
                  >
                    Você acertou <strong>{rightE} de {totalE}</strong> situações reais em {currentCatObj.label}!
                  </Alert>
                );
              })()}

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
                {currentCatObj.exercises.map((ex, idx) => {
                  const picked = sitAnswers[idx];
                  return (
                    <Box key={idx} sx={{ p: 2.25, borderRadius: 2.5, bgcolor: isDark ? 'rgba(8, 12, 18, 0.65)' : '#f8fafc', border: '1px solid', borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.75 }}>
                        <Typography variant="caption" sx={{ color: currentCatObj.accent, fontWeight: 700 }}>
                          SITUAÇÃO {idx + 1} • {ex.situation}
                        </Typography>
                        <IconButton size="small" onClick={() => speak(ex.audio)} sx={{ color: currentCatObj.accent }}>
                          <VolumeUpRoundedIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary', mb: 1.5 }}>
                        {ex.q}
                      </Typography>

                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                        {ex.options.map((opt) => {
                          const selected = picked === opt;
                          const showRight = sitSubmitted && opt === ex.correct;
                          const showWrong = sitSubmitted && selected && opt !== ex.correct;
                          return (
                            <Button
                              key={opt}
                              variant="outlined"
                              size="small"
                              onClick={() => !sitSubmitted && setSitAnswers((p) => ({ ...p, [idx]: opt }))}
                              sx={{
                                justifyContent: 'flex-start',
                                textAlign: 'left',
                                whiteSpace: 'normal',
                                lineHeight: 1.35,
                                py: 1,
                                px: 1.5,
                                borderColor: showRight ? '#22c55e' : showWrong ? '#f87171' : selected ? '#14b8a6' : 'divider',
                                bgcolor: showRight ? 'rgba(34,197,94,0.14)' : showWrong ? 'rgba(248,113,113,0.14)' : selected ? 'rgba(20,184,166,0.16)' : 'transparent',
                                color: 'text.primary',
                              }}
                            >
                              {opt}
                            </Button>
                          );
                        })}
                      </Box>

                      {sitSubmitted && (
                        <Typography variant="caption" sx={{ color: '#99f6e4', display: 'block', mt: 1.25 }}>
                          💡 {ex.explain}
                        </Typography>
                      )}
                    </Box>
                  );
                })}
              </Box>

              <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
                {!sitSubmitted ? (
                  <Button
                    variant="contained"
                    disabled={Object.keys(sitAnswers).length < currentCatObj.exercises.length}
                    startIcon={<CheckCircleRoundedIcon />}
                    onClick={() => setSitSubmitted(true)}
                    sx={{ bgcolor: '#14b8a6', color: '#041214', fontWeight: 700 }}
                  >
                    Corrigir exercícios
                  </Button>
                ) : (
                  <Button
                    variant="outlined"
                    startIcon={<ReplayRoundedIcon />}
                    onClick={() => { setSitAnswers({}); setSitSubmitted(false); }}
                    sx={{ color: '#cbd5e1', borderColor: 'rgba(255,255,255,0.16)' }}
                  >
                    Refazer simulação
                  </Button>
                )}
              </Box>
            </Card>
          ) : (
            /* ==================== CARDS DE FRASES PARA ESTUDAR ==================== */
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
              {vocabItems.map((item, idx) => (
                <Card
                  key={idx}
                  sx={{
                    p: 2.25,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    '&:hover': { borderColor: `${item.accent}66` },
                  }}
                >
                  <Box>
                    <Chip
                      size="small"
                      label={item.tip}
                      sx={{ height: 20, fontSize: '0.68rem', mb: 0.75, bgcolor: `${item.accent}20`, color: item.accent, fontWeight: 700 }}
                    />
                    <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.4 }}>
                      {item.en}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: hidePt ? 'transparent' : 'text.secondary',
                        textShadow: hidePt ? '0 0 8px rgba(100,116,139,0.65)' : 'none',
                        mt: 0.35,
                        transition: 'all 0.2s',
                        userSelect: hidePt ? 'none' : 'auto',
                      }}
                    >
                      {item.pt}
                    </Typography>
                  </Box>
                  <IconButton
                    onClick={() => speak(item.en)}
                    title="Ouvir pronúncia"
                    sx={{ color: item.accent, bgcolor: `${item.accent}15`, flexShrink: 0 }}
                  >
                    <VolumeUpRoundedIcon fontSize="small" />
                  </IconButton>
                </Card>
              ))}
            </Box>
          )}
        </Box>
      ) : (
        /* ==================== BANCO DE TEXTOS & INTERPRETAÇÃO ==================== */
        <Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2.5 }}>
            {['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
              <Chip
                key={lvl}
                label={lvl === 'all' ? `Todos (${READING_TEXTS.length})` : `Nível ${lvl} (${READING_TEXTS.filter((t) => t.level === lvl).length})`}
                clickable
                onClick={() => setLevelFilter(lvl)}
                sx={{
                  fontWeight: 600,
                  bgcolor: levelFilter === lvl ? '#8b5cf6' : isDark ? 'rgba(15, 23, 34, 0.85)' : '#ffffff',
                  color: levelFilter === lvl ? '#ffffff' : 'text.primary',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            {filteredTexts.map((txt) => (
              <Card
                key={txt.id}
                onClick={() => handleOpenText(txt)}
                sx={{
                  p: 2.75,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.16s, border-color 0.2s',
                  '&:hover': { transform: 'translateY(-2px)', borderColor: 'rgba(167, 139, 250, 0.5)' },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                    <Chip size="small" label={`CEFR ${txt.level}`} sx={{ bgcolor: 'rgba(139,92,246,0.18)', color: '#c4b5fd', fontWeight: 700 }} />
                    <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                      {txt.category} • {txt.readTime}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
                    {txt.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#94a3b8',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      lineHeight: 1.55,
                    }}
                  >
                    {txt.text}
                  </Typography>
                </Box>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#5eead4', fontWeight: 600 }}>
                    {txt.questions.length} perguntas de interpretação
                  </Typography>
                  <Button size="small" sx={{ color: '#c4b5fd', fontWeight: 700 }}>
                    Ler e praticar →
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
