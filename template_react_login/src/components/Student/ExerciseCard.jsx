import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Button,
  Alert,
  Card,
  TextField,
  Chip,
  Tooltip,
  IconButton,
  Popover,
  useTheme,
} from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import apiClient from '../../utils/apiClient';
import soundEffects from '../../utils/soundEffects';
import speechService from '../../utils/textToSpeech';
import { launchConfetti } from '../../utils/confettiFx';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useExPalette() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return {
    isDark,
    text: isDark ? '#f8fafc' : '#0f172a',
    textSoft: isDark ? '#cbd5e1' : '#334155',
    textMuted: isDark ? '#94a3b8' : '#475569',
    textDim: isDark ? 'rgba(255,255,255,0.38)' : '#94a3b8',
    surface: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
    surfaceSubtle: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
    surfaceInset: isDark ? 'rgba(0,0,0,0.25)' : '#f1f5f9',
    cardBg: isDark ? 'rgba(17,24,39,0.55)' : '#ffffff',
    border: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)',
    borderSoft: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
    primary: isDark ? '#818cf8' : '#4f46e5',
    primarySolid: '#4f46e5',
    primaryBg: isDark ? 'rgba(99,102,241,0.12)' : 'rgba(79,70,229,0.07)',
    primaryBorder: isDark ? 'rgba(129,140,248,0.38)' : 'rgba(79,70,229,0.28)',
    success: '#10b981',
    successText: isDark ? '#86efac' : '#065f46',
    successBg: isDark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.1)',
    error: isDark ? '#f87171' : '#ef4444',
    errorText: isDark ? '#fecaca' : '#991b1b',
    errorBg: isDark ? 'rgba(248,113,113,0.14)' : 'rgba(239,68,68,0.08)',
    warn: isDark ? '#fbbf24' : '#d97706',
    warnText: isDark ? '#fef3c7' : '#78350f',
    warnBg: isDark ? 'rgba(245,158,11,0.12)' : 'rgba(245,158,11,0.1)',
    warnBorder: isDark ? 'rgba(245,158,11,0.35)' : 'rgba(217,119,6,0.32)',
    disabledBg: isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0',
    disabledText: isDark ? 'rgba(255,255,255,0.28)' : '#94a3b8',
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function wordCount(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// ─── Sub-renderers ─────────────────────────────────────────────────────────────

// --- Quiz (multiple choice cards) ---
function QuizRenderer({ exercise, answers, setAnswers, validation }) {
  const p = useExPalette();
  const text = exercise.content?.text || '';
  const questions = Array.isArray(exercise.content?.questions) ? exercise.content.questions : [];
  const [currentStep, setCurrentStep] = useState(0);
  const [mode, setMode] = useState('carousel'); // 'carousel' | 'list'
  const [playingKey, setPlayingKey] = useState(null);

  const total = questions.length;
  const answeredCount = questions.filter((_, idx) => answers[idx] !== undefined && answers[idx] !== '').length;

  const handleSpeakText = (phrase, rate = 0.8, key = 'context') => {
    setPlayingKey(key);
    speechService.speak(phrase, rate, null, () => setPlayingKey(null));
  };

  const renderSingleQuestion = (q, idx) => {
    const result = validation?.results?.[idx];
    const studentChoice = answers[idx] || '';
    const isPlayingNormal = playingKey === `q-${idx}-normal`;
    const isPlayingSlow = playingKey === `q-${idx}-slow`;

    return (
      <Box key={idx} sx={{ animation: 'fadeIn 0.25s ease' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'stretch', sm: 'flex-start' }, justifyContent: 'space-between', gap: 1.25, mb: 2 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: p.text, fontSize: { xs: '0.96rem', sm: '1.08rem' }, lineHeight: 1.45, wordBreak: 'break-word' }}>
              <span style={{ color: p.primary, fontWeight: 900, marginRight: 6 }}>{idx + 1}.</span>{q.question || q.q}
            </Typography>
            {q.translation && (
              <Typography variant="caption" sx={{ color: p.textMuted, display: 'block', mt: 0.5, fontStyle: 'italic' }}>
                🇧🇷 {q.translation}
              </Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, flexShrink: 0 }}>
            <Tooltip title="Ouvir pergunta em velocidade normal (0.8x)">
              <Button
                size="small"
                variant="outlined"
                onClick={() => handleSpeakText(q.question || q.q, 0.8, `q-${idx}-normal`)}
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.35,
                  borderRadius: 2,
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'none',
                  color: isPlayingNormal ? '#fff' : p.primary,
                  bgcolor: isPlayingNormal ? p.primarySolid : p.primaryBg,
                  borderColor: p.primaryBorder,
                  boxShadow: isPlayingNormal ? '0 0 10px rgba(79, 70, 229, 0.35)' : 'none',
                  '&:hover': { bgcolor: p.primarySolid, color: '#fff' }
                }}
              >
                🔊 {isPlayingNormal ? '...' : 'Normal'}
              </Button>
            </Tooltip>
            <Tooltip title="Ouvir mais lento e pausado (0.58x)">
              <Button
                size="small"
                variant="outlined"
                onClick={() => handleSpeakText(q.question || q.q, 0.58, `q-${idx}-slow`)}
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.35,
                  borderRadius: 2,
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'none',
                  color: isPlayingSlow ? '#fff' : (p.isDark ? '#34d399' : '#047857'),
                  bgcolor: isPlayingSlow ? '#10b981' : p.successBg,
                  borderColor: 'rgba(16, 185, 129, 0.35)',
                  boxShadow: isPlayingSlow ? '0 0 10px rgba(16, 185, 129, 0.35)' : 'none',
                  '&:hover': { bgcolor: '#10b981', color: '#fff' }
                }}
              >
                🐢 {isPlayingSlow ? '...' : 'Lento'}
              </Button>
            </Tooltip>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: Array.isArray(q.options) && q.options.every((o) => String(o).length <= 18) ? '1fr 1fr' : '1fr',
              sm: '1fr 1fr',
            },
            gap: 1.1,
          }}
        >
          {Array.isArray(q.options) && q.options.map((opt) => {
            const isSelected = studentChoice === opt;
            const isCorrectOpt = result ? (q.correct === opt || q.a === opt) : false;
            const isStudentIncorrect = result ? (!result.isCorrect && studentChoice === opt) : false;
            
            let borderColor = p.border;
            let bgcolor = p.surface;
            let glowColor = 'transparent';
            let textColor = p.textSoft;
            
            if (isSelected && !validation) {
              borderColor = p.primarySolid;
              bgcolor = p.isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(79, 70, 229, 0.08)';
              glowColor = 'rgba(79, 70, 229, 0.16)';
              textColor = p.isDark ? '#fff' : '#312e81';
            }
            
            if (validation) {
              const correctVal = q.correct || q.a || '';
              if (opt === correctVal) {
                borderColor = '#10b981';
                bgcolor = p.successBg;
                glowColor = 'rgba(16, 185, 129, 0.12)';
                textColor = p.successText;
              } else if (isStudentIncorrect) {
                borderColor = '#ef4444';
                bgcolor = p.errorBg;
                textColor = p.errorText;
              } else {
                bgcolor = p.surfaceSubtle;
                textColor = p.textDim;
                borderColor = 'transparent';
              }
            }
            
            return (
              <Box
                key={opt}
                onClick={() => !validation && setAnswers({ ...answers, [idx]: opt })}
                sx={{
                  py: 1.15,
                  px: 1.6,
                  minHeight: 44,
                  borderRadius: 2.5,
                  border: `1.5px solid ${borderColor}`,
                  bgcolor: bgcolor,
                  cursor: validation ? 'default' : 'pointer',
                  transition: 'all 0.18s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1,
                  boxShadow: glowColor !== 'transparent' ? `0 0 12px ${glowColor}` : 'none',
                  '&:hover': {
                    border: validation ? borderColor : `1.5px solid ${p.primarySolid}`,
                    bgcolor: validation ? bgcolor : p.primaryBg,
                  }
                }}
              >
                <Typography sx={{ color: textColor, fontWeight: isSelected || isCorrectOpt ? 700 : 500, fontSize: '0.92rem', lineHeight: 1.3 }}>
                  {opt}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                  {validation ? (
                    (opt === q.correct || opt === q.a) ? (
                      <span style={{ color: '#10b981', fontWeight: 900, fontSize: '1.05rem' }}>✓</span>
                    ) : isStudentIncorrect ? (
                      <span style={{ color: '#ef4444', fontWeight: 900, fontSize: '1.05rem' }}>✗</span>
                    ) : null
                  ) : (
                    <Box sx={{
                      width: 17, height: 17,
                      borderRadius: '50%',
                      border: isSelected ? `5px solid ${p.primarySolid}` : `2px solid ${p.isDark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.24)'}`,
                      transition: 'all 0.18s ease',
                      bgcolor: 'transparent'
                    }} />
                  )}
                </Box>
              </Box>
            );
          })}
        </Box>

        {validation && result && !result.isCorrect && (
          <Box
            sx={{
              mt: 1.5,
              p: 1.5,
              borderRadius: 2,
              bgcolor: p.warnBg,
              border: `1px solid ${p.warnBorder}`,
            }}
          >
            <Typography variant="caption" sx={{ color: p.warn, fontWeight: 700, display: 'block', mb: 0.25 }}>
              Por que errei?
            </Typography>
            <Typography variant="body2" sx={{ color: p.warnText, fontSize: '0.84rem', lineHeight: 1.45 }}>
              {q.explanation
                ? q.explanation
                : `Resposta correta: "${q.correct || q.a}". ${q.translation ? `(${q.translation})` : 'Observe a estrutura da frase e revise esta questão no Caderno de Erros.'}`}
            </Typography>
          </Box>
        )}
      </Box>
    );
  };

  return (
    <Box sx={{ mb: 1.5, animation: 'fadeIn 0.25s ease' }}>
      {text && (
        <Box sx={{
          py: 1.15,
          px: 1.6,
          backgroundColor: p.primaryBg,
          borderLeft: `3px solid ${p.primarySolid}`,
          borderRadius: 2,
          mb: 1.5,
        }}>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.45, color: p.textSoft, fontSize: '0.86rem' }}>
            <strong style={{ color: p.primary, marginRight: 6 }}>Contexto:</strong>
            {text}
          </Typography>
        </Box>
      )}

      {/* Mode Switch & Step Navigation Header if multiple questions */}
      {total > 1 && (
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 1.5,
          pb: 1,
          borderBottom: `1px solid ${p.borderSoft}`,
          flexWrap: 'wrap',
          gap: 1
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.primary, fontSize: '0.84rem' }}>
              Questão {currentStep + 1} de {total}
            </Typography>
            <Chip
              label={`${answeredCount}/${total} respondidas`}
              size="small"
              sx={{
                height: 22,
                bgcolor: answeredCount === total ? p.successBg : p.surfaceInset,
                color: answeredCount === total ? p.successText : p.textMuted,
                fontWeight: 700,
                fontSize: '0.68rem',
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant={mode === 'carousel' ? 'contained' : 'outlined'}
              onClick={() => setMode('carousel')}
              sx={{
                borderRadius: 2,
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'none',
                py: 0.4,
                px: 1.5,
                bgcolor: mode === 'carousel' ? p.primarySolid : 'transparent',
                borderColor: p.primaryBorder,
                color: mode === 'carousel' ? '#fff' : p.primary,
              }}
            >
              ⬅️ ➡️ Passando pro lado
            </Button>
            <Button
              size="small"
              variant={mode === 'list' ? 'contained' : 'outlined'}
              onClick={() => setMode('list')}
              sx={{
                borderRadius: 2,
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'none',
                py: 0.4,
                px: 1.5,
                bgcolor: mode === 'list' ? p.primarySolid : 'transparent',
                borderColor: mode === 'list' ? p.primarySolid : p.border,
                color: mode === 'list' ? '#fff' : p.textMuted,
              }}
            >
              📑 Ver Todas
            </Button>
          </Box>
        </Box>
      )}

      {/* Step Dots Indicator */}
      {total > 1 && mode === 'carousel' && (
        <Box sx={{ display: 'flex', gap: 0.8, alignItems: 'center', mb: 3, flexWrap: 'wrap' }}>
          {questions.map((_, i) => {
            const isCurrent = i === currentStep;
            const isAns = answers[i] !== undefined && answers[i] !== '';
            return (
              <Box
                key={i}
                onClick={() => setCurrentStep(i)}
                sx={{
                  width: isCurrent ? 28 : 10,
                  height: 10,
                  borderRadius: 5,
                  bgcolor: isCurrent ? p.primarySolid : isAns ? '#10b981' : (p.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.16)'),
                  boxShadow: isCurrent ? '0 0 10px rgba(79,70,229,0.4)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  '&:hover': { transform: 'scale(1.2)' }
                }}
                title={`Ir para questão ${i + 1}`}
              />
            );
          })}
        </Box>
      )}

      {/* Render Questions */}
      {mode === 'carousel' && total > 1 ? (
        <Box key={currentStep}>
          {renderSingleQuestion(questions[currentStep], currentStep)}

          {/* Carousel Footer Navigation */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.25, mt: 2, pt: 1.5, borderTop: `1px solid ${p.borderSoft}` }}>
            <Button
              variant="outlined"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => prev - 1)}
              sx={{
                borderRadius: 3,
                fontWeight: 800,
                textTransform: 'none',
                color: p.text,
                borderColor: p.border,
                px: { xs: 1.75, sm: 3 },
                py: 0.9,
                fontSize: { xs: '0.82rem', sm: '0.9rem' },
                '&:hover': { borderColor: p.primarySolid, bgcolor: p.primaryBg },
                '&.Mui-disabled': { color: p.disabledText, borderColor: p.borderSoft },
              }}
            >
              Anterior
            </Button>

            {currentStep < total - 1 ? (
              <Button
                variant="contained"
                onClick={() => setCurrentStep(prev => prev + 1)}
                sx={{
                  borderRadius: 3,
                  fontWeight: 800,
                  textTransform: 'none',
                  bgcolor: p.primarySolid,
                  color: '#fff',
                  px: { xs: 1.75, sm: 3 },
                  py: 0.9,
                  fontSize: { xs: '0.82rem', sm: '0.9rem' },
                  '&:hover': { bgcolor: '#4338ca' }
                }}
              >
                Próxima →
              </Button>
            ) : (
              <Chip
                label="✓ Última questão"
                size="small"
                sx={{ bgcolor: p.successBg, color: p.successText, fontWeight: 800, border: '1px solid rgba(16,185,129,0.32)' }}
              />
            )}
          </Box>
        </Box>
      ) : (
        questions.map((q, idx) => (
          <Box key={idx} sx={{ mb: 4 }}>
            {renderSingleQuestion(q, idx)}
          </Box>
        ))
      )}
    </Box>
  );
}

// --- Text (reading) ---
function TextRenderer({ exercise }) {
  const p = useExPalette();
  return (
    <Box sx={{ p: { xs: 2, sm: 3.5 }, backgroundColor: p.primaryBg, borderLeft: `4px solid ${p.primarySolid}`, borderRadius: 3, mb: 3, animation: 'fadeIn 0.3s ease' }}>
      <Typography variant="subtitle2" sx={{ color: p.primary, mb: 2, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        📖 Reading Passage:
      </Typography>
      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.9, color: p.text, fontSize: '1.08rem' }}>
        {exercise.content?.text || 'Sem texto disponível.'}
      </Typography>
    </Box>
  );
}

// --- Gap-fill ---
function GapFillRenderer({ exercise, answers, setAnswers }) {
  const p = useExPalette();
  let text = exercise.sentence || '';
  const elements = [];
  let currentPos = 0;
  let gapIndex = 0;

  for (let i = 0; i < text.length; i++) {
    if (text.substr(i, 3) === '___') {
      if (i > currentPos) {
        elements.push(
          <Typography key={`text-${gapIndex}`} component="span" sx={{ color: p.text, fontSize: '1.1rem', lineHeight: '2.5', fontWeight: 500 }}>
            {text.substring(currentPos, i)}
          </Typography>
        );
      }
      const activeGapIndex = gapIndex;
      elements.push(
        <FormControl key={`gap-${gapIndex}`} sx={{ minWidth: 140, mx: 1, my: 0.5 }} size="small">
          <Select 
            value={answers[activeGapIndex] || ''} 
            onChange={(e) => setAnswers({ ...answers, [activeGapIndex]: e.target.value })}
            displayEmpty
            sx={{
              color: p.primary,
              fontWeight: 800,
              fontSize: '0.95rem',
              bgcolor: p.primaryBg,
              borderRadius: 3,
              height: 38,
              '.MuiOutlinedInput-notchedOutline': { borderColor: p.primaryBorder },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: p.primarySolid },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: p.primarySolid },
              '.MuiSvgIcon-root': { color: p.primary }
            }}
          >
            <MenuItem value="" disabled>
              <em style={{ color: p.textDim, fontStyle: 'normal' }}>Selecione...</em>
            </MenuItem>
            {exercise.gaps?.[gapIndex]?.options.map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontWeight: 600 }}>{opt}</MenuItem>
            ))}
          </Select>
        </FormControl>
      );
      currentPos = i + 3;
      gapIndex++;
      i += 2;
    }
  }
  if (currentPos < text.length) {
    elements.push(
      <Typography key="text-end" component="span" sx={{ color: p.text, fontSize: '1.1rem', lineHeight: '2.5', fontWeight: 500 }}>
        {text.substring(currentPos)}
      </Typography>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, sm: 3.5 }, backgroundColor: p.surfaceSubtle, border: `1px solid ${p.borderSoft}`, borderRadius: 3, mb: 3, animation: 'fadeIn 0.3s ease' }}>
      <Typography variant="caption" sx={{ color: p.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', mb: 2 }}>
        ✏️ Complete as lacunas com as palavras correspondentes:
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, py: 1 }}>
        {elements}
      </Box>
    </Box>
  );
}

// --- Writing (open response) ---
function WritingRenderer({ exercise, answers, setAnswers, validation }) {
  const p = useExPalette();
  const prompt = exercise.content?.prompt || '';
  const tips = exercise.content?.tips || [];
  const minWords = exercise.content?.minWords || 0;
  const currentText = answers[0] || '';
  const wc = wordCount(currentText);
  const isTargetReached = wc >= minWords;
  const progressVal = minWords > 0 ? Math.min(Math.round((wc / minWords) * 100), 100) : 100;

  return (
    <Box sx={{ mb: 3, animation: 'fadeIn 0.3s ease' }}>
      <Box sx={{ p: 3, backgroundColor: p.primaryBg, borderLeft: `4px solid ${p.primarySolid}`, borderRadius: 3.5, mb: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.primary, mb: 1, textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          ✍️ Writing Instructions:
        </Typography>
        <Typography variant="body1" sx={{ color: p.text, fontSize: '1.02rem', lineHeight: 1.7 }}>{prompt}</Typography>
      </Box>

      {tips.length > 0 && (
        <Box sx={{ mb: 3.5, p: 2.5, bgcolor: p.surfaceSubtle, borderRadius: 3, border: `1px solid ${p.borderSoft}` }}>
          <Typography variant="caption" sx={{ fontWeight: 800, color: p.textMuted, textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', mb: 1.5 }}>
            💡 Suggested Vocabulary & Tips:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {tips.map((tip, i) => (
              <Chip key={i} label={tip} size="small" variant="outlined" sx={{ color: p.primary, borderColor: p.primaryBorder, fontWeight: 600, fontSize: '0.78rem' }} />
            ))}
          </Box>
        </Box>
      )}

      <TextField
        multiline
        rows={8}
        fullWidth
        placeholder="Type your response in English here..."
        value={currentText}
        onChange={(e) => setAnswers({ 0: e.target.value })}
        disabled={!!validation}
        sx={{
          '& .MuiOutlinedInput-root': {
            fontFamily: '"Inter", sans-serif',
            fontSize: '1.05rem',
            lineHeight: 1.8,
            color: p.text,
            bgcolor: p.surfaceInset,
            border: `1px solid ${p.border}`,
            '& fieldset': { borderColor: 'transparent' },
            '&:hover fieldset': { borderColor: 'transparent' },
            '&.Mui-focused fieldset': { borderColor: 'transparent' },
            borderBottom: isTargetReached ? '3px solid #10b981' : `3px solid ${p.primaryBorder}`
          }
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 100, height: 6, bgcolor: p.borderSoft, borderRadius: 3, overflow: 'hidden' }}>
            <Box sx={{ width: `${progressVal}%`, height: '100%', bgcolor: isTargetReached ? '#10b981' : p.primarySolid, transition: 'width 0.3s ease' }} />
          </Box>
          <Typography variant="caption" sx={{ fontWeight: 800, color: isTargetReached ? (p.isDark ? '#34d399' : '#047857') : p.warn }}>
            {wc} palavra{wc !== 1 ? 's' : ''} {minWords > 0 ? `(mínimo: ${minWords})` : ''}
          </Typography>
        </Box>
        
        {minWords > 0 && isTargetReached && (
          <Chip
            label="✓ Mínimo atingido"
            size="small"
            sx={{ bgcolor: p.successBg, color: p.successText, border: '1px solid rgba(16, 185, 129, 0.3)', fontWeight: 800 }}
          />
        )}
      </Box>

      {validation && (
        <Box
          sx={{
            mt: 2.5,
            p: 2,
            borderRadius: 2.5,
            bgcolor: p.successBg,
            border: '1px solid rgba(16, 185, 129, 0.32)',
          }}
        >
          <Typography variant="caption" sx={{ color: p.successText, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, display: 'block', mb: 0.75 }}>
            Resposta-Modelo (Referência para comparação)
          </Typography>
          <Typography variant="body2" sx={{ color: p.textSoft, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>
            {exercise.content?.modelAnswer
              ? exercise.content.modelAnswer
              : tips.length > 0
              ? `Compare seu texto com os elementos esperados para o nível ${exercise.level || 'geral'}: ${tips.join(' • ')}. Revise concordância verbal, pontuação e clareza das frases antes da próxima prática.`
              : `Bom envio! Compare sua escrita com o enunciado ("${prompt.slice(0, 140)}${prompt.length > 140 ? '...' : ''}") verificando tempo verbal, ortografia e clareza.`}
          </Typography>
        </Box>
      )}
    </Box>
  );
}

// --- True / False ---
function TrueFalseRenderer({ exercise, answers, setAnswers, validation }) {
  const p = useExPalette();
  const text = exercise.content?.text || '';
  const statements = exercise.content?.statements || [];
  const [playingIdx, setPlayingIdx] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [mode, setMode] = useState('carousel'); // 'carousel' | 'list'
  const [openHintIdx, setOpenHintIdx] = useState(null);

  const total = statements.length;
  const answeredCount = statements.filter((_, idx) => answers[idx] !== undefined).length;

  const handleSpeak = (phrase, idKey = null, rate = 0.8) => {
    setPlayingIdx(idKey);
    speechService.speak(phrase, rate, null, () => setPlayingIdx(null));
  };

  const renderSingleStatement = (st, idx) => {
    const selected = answers[idx];
    const isCorrect = validation ? (selected === st.correct) : null;
    const isPlayingNormal = playingIdx === `${idx}-normal`;
    const isPlayingSlow = playingIdx === `${idx}-slow`;
    const isHintOpen = openHintIdx === idx;

    return (
      <Card key={idx} sx={{
        p: { xs: 2.5, md: 3 },
        mb: 2,
        background: isCorrect === true
          ? p.successBg
          : isCorrect === false
          ? p.errorBg
          : p.cardBg,
        border: '1.5px solid',
        borderColor: validation
          ? (isCorrect ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)')
          : p.border,
        borderLeft: validation ? `5px solid ${isCorrect ? '#10b981' : '#ef4444'}` : `1.5px solid ${p.border}`,
        borderRadius: 4,
        boxShadow: validation && isCorrect ? '0 0 15px rgba(16, 185, 129, 0.1)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 1.5,
          mb: 2.5
        }}>
          <Typography variant="body1" sx={{ fontWeight: 800, color: p.text, fontSize: { xs: '1.02rem', md: '1.12rem' }, lineHeight: 1.5, flex: 1 }}>
            <span style={{ color: p.primary, marginRight: '8px' }}>{idx + 1}.</span> {st.statement}
          </Typography>

          {/* Action buttons: Normal, Lento, Dica */}
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.8,
            flexShrink: 0,
            flexWrap: 'wrap',
            width: { xs: '100%', sm: 'auto' },
            justifyContent: { xs: 'flex-start', sm: 'flex-end' }
          }}>
            <Tooltip title="Ouvir em velocidade normal (0.8x)">
              <Button
                size="small"
                variant="outlined"
                onClick={() => handleSpeak(st.statement, `${idx}-normal`, 0.8)}
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.4,
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'none',
                  color: isPlayingNormal ? '#fff' : p.primary,
                  bgcolor: isPlayingNormal ? p.primarySolid : p.primaryBg,
                  borderColor: p.primaryBorder,
                  boxShadow: isPlayingNormal ? '0 0 10px rgba(79, 70, 229, 0.35)' : 'none',
                  '&:hover': { bgcolor: p.primarySolid, color: '#fff' }
                }}
              >
                🔊 {isPlayingNormal ? 'Tocando...' : 'Normal'}
              </Button>
            </Tooltip>

            <Tooltip title="Ouvir mais lento e pausado (0.58x)">
              <Button
                size="small"
                variant="outlined"
                onClick={() => handleSpeak(st.statement, `${idx}-slow`, 0.58)}
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.4,
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'none',
                  color: isPlayingSlow ? '#fff' : p.successText,
                  bgcolor: isPlayingSlow ? '#10b981' : p.successBg,
                  borderColor: 'rgba(16, 185, 129, 0.35)',
                  boxShadow: isPlayingSlow ? '0 0 10px rgba(16, 185, 129, 0.35)' : 'none',
                  '&:hover': { bgcolor: '#10b981', color: '#fff' }
                }}
              >
                🐢 {isPlayingSlow ? 'Lento...' : 'Lento'}
              </Button>
            </Tooltip>

            <Tooltip title={isHintOpen ? "Fechar balão de dica" : "Ver tradução e dica gramatical da questão"}>
              <Button
                size="small"
                variant="outlined"
                onClick={() => setOpenHintIdx(isHintOpen ? null : idx)}
                sx={{
                  minWidth: 'auto',
                  px: 1.2,
                  py: 0.4,
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'none',
                  color: isHintOpen ? '#fff' : p.warn,
                  bgcolor: isHintOpen ? '#f59e0b' : p.warnBg,
                  borderColor: isHintOpen ? '#f59e0b' : p.warnBorder,
                  boxShadow: isHintOpen ? '0 0 10px rgba(245, 158, 11, 0.45)' : 'none',
                  '&:hover': {
                    bgcolor: '#f59e0b',
                    color: '#fff',
                    borderColor: '#f59e0b'
                  }
                }}
              >
                💡 {isHintOpen ? 'Fechar Dica' : 'Dica'}
              </Button>
            </Tooltip>
          </Box>
        </Box>

        {/* Balão com a Dica e Tradução */}
        {isHintOpen && (
          <Box sx={{
            mb: 2.5,
            p: 2,
            borderRadius: 3.5,
            bgcolor: p.isDark ? '#0f172a' : '#fffbeb',
            border: `1.5px solid ${p.warnBorder}`,
            boxShadow: p.isDark ? '0 8px 30px rgba(0,0,0,0.65), 0 0 16px rgba(251, 191, 36, 0.2)' : '0 8px 24px rgba(217, 119, 6, 0.12)',
            position: 'relative',
            animation: 'fadeIn 0.2s ease',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -8,
              right: { xs: 20, sm: 30 },
              width: 0,
              height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderBottom: `8px solid ${p.warnBorder}`
            }
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.2, borderBottom: `1px solid ${p.borderSoft}`, pb: 0.8 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.warn, display: 'flex', alignItems: 'center', gap: 0.8, fontSize: '0.88rem' }}>
                💡 Balão de Dica & Tradução
              </Typography>
              <IconButton
                size="small"
                onClick={() => setOpenHintIdx(null)}
                sx={{ color: p.textMuted, p: 0.3, '&:hover': { color: p.text } }}
              >
                <span style={{ fontSize: '13px', lineHeight: 1 }}>✕</span>
              </IconButton>
            </Box>

            {st.translation && (
              <Box sx={{ mb: 1.2 }}>
                <Typography variant="caption" sx={{ color: p.primary, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 0.3 }}>
                  🇧🇷 Tradução:
                </Typography>
                <Typography variant="body2" sx={{ color: p.text, fontWeight: 600, fontSize: '0.92rem', lineHeight: 1.5 }}>
                  {st.translation}
                </Typography>
              </Box>
            )}

            <Box>
              <Typography variant="caption" sx={{ color: p.successText, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 0.3 }}>
                📝 Explicação Gramatical:
              </Typography>
              <Typography variant="body2" sx={{ color: p.textSoft, display: 'block', lineHeight: 1.5, fontWeight: 500, fontSize: '0.86rem' }}>
                {st.explanation || 'Analise a estrutura verbal e o contexto temporal para identificar se a afirmação está correta (True) ou incorreta (False).'}
              </Typography>
            </Box>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          {[true, false].map((val) => {
            const label = val ? '✓ True (Verdadeiro)' : '✗ False (Falso)';
            const isSelected = selected === val;
            const isThisCorrect = validation && st.correct === val;
            
            let borderColor = p.border;
            let bgcolor = p.surfaceSubtle;
            let color = p.textSoft;
            let shadow = 'none';

            if (isSelected && !validation) {
              borderColor = val ? '#10b981' : '#ef4444';
              bgcolor = val ? p.successBg : p.errorBg;
              color = val ? p.successText : p.errorText;
              shadow = val ? '0 0 12px rgba(16, 185, 129, 0.2)' : '0 0 12px rgba(239, 68, 68, 0.2)';
            }

            if (validation) {
              if (isThisCorrect) {
                borderColor = '#10b981';
                bgcolor = p.successBg;
                color = p.successText;
                shadow = '0 0 12px rgba(16, 185, 129, 0.16)';
              } else if (isSelected && !isCorrect) {
                borderColor = '#ef4444';
                bgcolor = p.errorBg;
                color = p.errorText;
              } else {
                bgcolor = p.surfaceSubtle;
                color = p.textDim;
                borderColor = 'transparent';
              }
            }

            return (
              <Button
                key={String(val)}
                variant="contained"
                size="medium"
                disabled={!!validation}
                onClick={() => setAnswers({ ...answers, [idx]: val })}
                sx={{
                  flex: 1,
                  bgcolor,
                  color,
                  fontWeight: 800,
                  py: 1.4,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  border: `1.5px solid ${borderColor}`,
                  boxShadow: shadow,
                  '&:hover': {
                    bgcolor: validation ? bgcolor : (val ? p.successBg : p.errorBg),
                    border: validation ? borderColor : `1.5px solid ${val ? '#10b981' : '#ef4444'}`,
                    transform: validation ? 'none' : 'translateY(-1px)'
                  },
                  '&.Mui-disabled': { bgcolor, color, opacity: 1 },
                }}
              >
                {label}
              </Button>
            );
          })}
        </Box>
        
        {validation && (
          <Box sx={{
            mt: 2,
            p: 1.5,
            borderRadius: 2.5,
            bgcolor: isCorrect ? p.successBg : p.errorBg,
            border: `1px solid ${isCorrect ? 'rgba(16, 185, 129, 0.28)' : 'rgba(239, 68, 68, 0.28)'}`,
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <Typography variant="body2" sx={{ fontWeight: 800, color: isCorrect ? p.successText : p.errorText, fontSize: '0.85rem' }}>
              {isCorrect ? '✅ Resposta correta! Parabéns.' : `❌ Incorreto! A resposta certa é: ${st.correct ? 'True (Verdadeiro)' : 'False (Falso)'}`}
            </Typography>
          </Box>
        )}
      </Card>
    );
  };

  return (
    <Box sx={{ mb: 3, animation: 'fadeIn 0.3s ease' }}>
      {text && (
        <Box sx={{
          p: 3,
          backgroundColor: p.successBg,
          borderLeft: '4px solid #10b981',
          borderRadius: 3.5,
          mb: 3,
          boxShadow: p.isDark ? '0 4px 20px rgba(0,0,0,0.15)' : '0 2px 12px rgba(15,23,42,0.04)'
        }}>
          <Box sx={{ mb: 1.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.successText, textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              📖 Contexto de Leitura:
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, color: p.text, fontSize: '1.02rem' }}>
            {text}
          </Typography>
        </Box>
      )}

      {/* Mode Switch & Step Navigation Header */}
      {total > 1 && (
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
          pb: 1.5,
          borderBottom: `1px solid ${p.borderSoft}`,
          flexWrap: 'wrap',
          gap: 1.5
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 900, color: p.primary, fontSize: '0.88rem' }}>
              🎯 Afirmação {currentStep + 1} de {total}
            </Typography>
            <Chip
              label={`${answeredCount}/${total} respondidas`}
              size="small"
              sx={{ bgcolor: answeredCount === total ? p.successBg : p.surfaceInset, color: answeredCount === total ? p.successText : p.textMuted, fontWeight: 800, fontSize: '0.68rem' }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant={mode === 'carousel' ? 'contained' : 'outlined'}
              onClick={() => setMode('carousel')}
              sx={{
                borderRadius: 2,
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'none',
                py: 0.4,
                px: 1.5,
                bgcolor: mode === 'carousel' ? p.primarySolid : 'transparent',
                borderColor: p.primaryBorder,
                color: mode === 'carousel' ? '#fff' : p.primary
              }}
            >
              ⬅️ ➡️ Passando pro lado
            </Button>
            <Button
              size="small"
              variant={mode === 'list' ? 'contained' : 'outlined'}
              onClick={() => setMode('list')}
              sx={{
                borderRadius: 2,
                fontSize: '0.72rem',
                fontWeight: 800,
                textTransform: 'none',
                py: 0.4,
                px: 1.5,
                bgcolor: mode === 'list' ? p.primarySolid : 'transparent',
                borderColor: mode === 'list' ? p.primarySolid : p.border,
                color: mode === 'list' ? '#fff' : p.textMuted
              }}
            >
              📑 Ver Todas
            </Button>
          </Box>
        </Box>
      )}

      {/* Step Dots Indicator */}
      {total > 1 && mode === 'carousel' && (
        <Box sx={{ display: 'flex', gap: 0.8, alignItems: 'center', mb: 3, flexWrap: 'wrap' }}>
          {statements.map((_, i) => {
            const isCurrent = i === currentStep;
            const isAns = answers[i] !== undefined;
            return (
              <Box
                key={i}
                onClick={() => setCurrentStep(i)}
                sx={{
                  width: isCurrent ? 28 : 10,
                  height: 10,
                  borderRadius: 5,
                  bgcolor: isCurrent ? p.primarySolid : isAns ? '#10b981' : (p.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.16)'),
                  boxShadow: isCurrent ? '0 0 10px rgba(79,70,229,0.4)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  '&:hover': { transform: 'scale(1.2)' }
                }}
                title={`Ir para afirmação ${i + 1}`}
              />
            );
          })}
        </Box>
      )}

      {/* Render Statements */}
      {mode === 'carousel' && total > 1 ? (
        <Box key={currentStep}>
          {renderSingleStatement(statements[currentStep], currentStep)}

          {/* Carousel Footer Navigation */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3, pt: 2, borderTop: `1px solid ${p.borderSoft}` }}>
            <Button
              variant="outlined"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => prev - 1)}
              sx={{
                borderRadius: 3,
                fontWeight: 800,
                textTransform: 'none',
                color: p.text,
                borderColor: p.border,
                px: 3,
                py: 0.9,
                '&:hover': { borderColor: p.primarySolid, bgcolor: p.primaryBg },
                '&.Mui-disabled': { color: p.disabledText, borderColor: p.borderSoft },
              }}
            >
              ⬅️ Anterior
            </Button>

            {currentStep < total - 1 ? (
              <Button
                variant="contained"
                onClick={() => setCurrentStep(prev => prev + 1)}
                sx={{
                  borderRadius: 3,
                  fontWeight: 800,
                  textTransform: 'none',
                  bgcolor: p.primarySolid,
                  color: '#fff',
                  px: 3,
                  py: 0.9,
                  boxShadow: '0 4px 15px rgba(79, 70, 229, 0.25)',
                  '&:hover': { bgcolor: '#4338ca' }
                }}
              >
                Próxima Afirmação ➡️
              </Button>
            ) : (
              <Chip
                label="✓ Todas visualizadas"
                size="small"
                sx={{ bgcolor: p.successBg, color: p.successText, fontWeight: 800, border: '1px solid rgba(16,185,129,0.3)' }}
              />
            )}
          </Box>
        </Box>
      ) : (
        statements.map((st, idx) => renderSingleStatement(st, idx))
      )}
    </Box>
  );
}

// --- Sentence Order ---
function SentenceOrderRenderer({ exercise, answers, setAnswers, validation }) {
  const p = useExPalette();
  const sentences = exercise.content?.sentences || [];
  const instructions = exercise.content?.instructions || 'Reorder the words to build correct sentences.';

  const initSentence = (sentence) => ({
    selected: [],
    remaining: shuffle(sentence.words),
  });

  const getState = (idx) => answers[idx] || initSentence(sentences[idx]);

  const addWord = (sIdx, word) => {
    const st = getState(sIdx);
    const newRemaining = [...st.remaining];
    const wi = newRemaining.indexOf(word);
    if (wi !== -1) newRemaining.splice(wi, 1);
    setAnswers({ ...answers, [sIdx]: { selected: [...st.selected, word], remaining: newRemaining } });
  };

  const removeWord = (sIdx, wordIdx) => {
    const st = getState(sIdx);
    const word = st.selected[wordIdx];
    const newSelected = st.selected.filter((_, i) => i !== wordIdx);
    setAnswers({ ...answers, [sIdx]: { selected: newSelected, remaining: [...st.remaining, word] } });
  };

  const resetSentence = (sIdx) => {
    setAnswers({ ...answers, [sIdx]: initSentence(sentences[sIdx]) });
  };

  return (
    <Box sx={{ mb: 3, animation: 'fadeIn 0.3s ease' }}>
      <Box sx={{ p: 2.5, backgroundColor: p.warnBg, borderLeft: '4px solid #f59e0b', borderRadius: 3, mb: 3.5 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.warn, textTransform: 'uppercase', letterSpacing: 0.5 }}>🧩 Instructions:</Typography>
        <Typography variant="body2" sx={{ color: p.textSoft, mt: 0.5 }}>{instructions}</Typography>
      </Box>

      {sentences.map((sentence, sIdx) => {
        const st = getState(sIdx);
        const userSentence = st.selected.join(' ');
        let resultColor = '#f59e0b';
        let isCorrect = false;
        
        if (validation) {
          isCorrect = userSentence.trim().toLowerCase() === sentence.correct.trim().toLowerCase();
          resultColor = isCorrect ? '#10b981' : '#ef4444';
        }

        return (
          <Card key={sIdx} sx={{
            p: 3, mb: 3.5,
            background: p.cardBg,
            border: `1px solid ${p.borderSoft}`,
            borderLeft: `4px solid ${resultColor}`,
            borderRadius: 4,
            transition: 'border-color 0.3s',
          }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2, color: p.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Sentence {sIdx + 1}:
            </Typography>

            {/* Answer area */}
            <Box sx={{
              minHeight: 58, p: 2, mb: 2.5,
              border: `2px dashed ${p.border}`, borderRadius: 3,
              display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center',
              bgcolor: p.surfaceInset,
            }}>
              {st.selected.length === 0 && (
                <Typography variant="body2" sx={{ color: p.textDim, fontStyle: 'italic' }}>
                  Click on the words below to build the sentence...
                </Typography>
              )}
              {st.selected.map((word, wIdx) => (
                <Chip
                  key={wIdx}
                  label={word}
                  onClick={() => !validation && removeWord(sIdx, wIdx)}
                  sx={{
                    bgcolor: validation ? (isCorrect ? p.successBg : p.errorBg) : p.primarySolid,
                    color: validation ? (isCorrect ? p.successText : p.errorText) : '#fff',
                    border: `1px solid ${validation ? (isCorrect ? '#10b981' : '#ef4444') : 'transparent'}`,
                    fontWeight: 800,
                    borderRadius: 2.5,
                    cursor: validation ? 'default' : 'pointer',
                    boxShadow: !validation ? '0 2px 8px rgba(79, 70, 229, 0.25)' : 'none',
                    '&:hover': { bgcolor: validation ? undefined : '#4338ca' },
                  }}
                />
              ))}
            </Box>

            {/* Word bank */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {st.remaining.map((word, wIdx) => (
                <Chip
                  key={wIdx}
                  label={word}
                  onClick={() => !validation && addWord(sIdx, word)}
                  variant="outlined"
                  sx={{
                    cursor: validation ? 'default' : 'pointer',
                    fontWeight: 700,
                    borderRadius: 2.5,
                    color: p.text,
                    borderColor: p.border,
                    background: p.surface,
                    '&:hover': { bgcolor: validation ? undefined : p.primaryBg, borderColor: validation ? undefined : p.primarySolid },
                    opacity: validation ? 0.45 : 1,
                  }}
                />
              ))}
            </Box>

            {!validation && (
              <Button size="small" onClick={() => resetSentence(sIdx)} sx={{ color: p.textMuted, textTransform: 'none', fontWeight: 800, '&:hover': { color: p.primary } }}>
                ↺ Reset sentence
              </Button>
            )}

            {validation && (
              <Box sx={{ mt: 1.5 }}>
                {isCorrect ? (
                  <Typography variant="caption" sx={{ color: p.successText, fontWeight: 800, fontSize: '0.82rem' }}>✅ Perfect!</Typography>
                ) : (
                  <Typography variant="body2" sx={{ color: p.errorText, fontWeight: 600 }}>
                    ❌ Correct: <strong style={{ color: p.successText }}>{sentence.correct}</strong>
                  </Typography>
                )}
              </Box>
            )}
          </Card>
        );
      })}
    </Box>
  );
}

// --- Matching ---
function MatchingRenderer({ exercise, answers, setAnswers, validation, shuffledRight }) {
  const p = useExPalette();
  const pairs = exercise.content?.pairs || [];
  const instructions = exercise.content?.instructions || 'Match the Column A items with the Column B items.';

  const [selectedLeft, setSelectedLeft] = useState(null);

  const getMatchedRight = (leftIdx) => {
    const rightIdx = answers[leftIdx];
    return rightIdx != null ? shuffledRight[rightIdx]?.text : null;
  };

  const handleLeftClick = (idx) => {
    if (validation) return;
    setSelectedLeft(selectedLeft === idx ? null : idx);
  };

  const handleRightClick = (rightIdx) => {
    if (validation || selectedLeft === null) return;

    const newAnswers = { ...answers };
    Object.keys(newAnswers).forEach((k) => {
      if (newAnswers[k] === rightIdx) delete newAnswers[k];
    });
    newAnswers[selectedLeft] = rightIdx;
    setAnswers(newAnswers);
    setSelectedLeft(null);
  };

  return (
    <Box sx={{ mb: 3, animation: 'fadeIn 0.3s ease' }}>
      <Box sx={{ p: { xs: 1.8, md: 2.5 }, backgroundColor: p.primaryBg, borderLeft: `4px solid ${p.primarySolid}`, borderRadius: 3.5, mb: { xs: 2.5, md: 4 } }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: p.primary, textTransform: 'uppercase', letterSpacing: 0.5, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>🔗 Instructions:</Typography>
        <Typography variant="body2" sx={{ color: p.textSoft, mt: 0.5, fontSize: { xs: '0.78rem', md: '0.875rem' } }}>{instructions}</Typography>
        {!validation && selectedLeft !== null && (
          <Typography variant="caption" sx={{ color: p.primary, mt: 1, display: 'block', fontWeight: 800, animation: 'fadeIn 0.3s ease', fontSize: { xs: '0.7rem', md: '0.75rem' } }}>
            👉 Now click on the matching item in Column B...
          </Typography>
        )}
        {!validation && selectedLeft === null && (
          <Typography variant="caption" sx={{ color: p.textMuted, mt: 1, display: 'block', fontWeight: 700, fontSize: { xs: '0.7rem', md: '0.75rem' } }}>
            Click on a card in Column A first.
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: { xs: 1, md: 3.5 } }}>
        {/* Left column */}
        <Box>
          <Typography variant="caption" sx={{ fontWeight: 800, color: p.textMuted, textTransform: 'uppercase', letterSpacing: 1, display: 'block', mb: 2, fontSize: { xs: '0.7rem', md: '0.75rem' } }}>
            Column A
          </Typography>
          {pairs.map((pair, leftIdx) => {
            const isSelected = selectedLeft === leftIdx;
            const matchedRightIdx = answers[leftIdx];
            const isMatched = matchedRightIdx != null;
            
            let borderColor = p.border;
            let bgcolor = p.cardBg;
            let textColor = p.text;
            let shadow = 'none';

            if (isSelected) {
              borderColor = p.primarySolid;
              bgcolor = p.primaryBg;
              shadow = '0 0 12px rgba(79, 70, 229, 0.16)';
            } else if (isMatched) {
              borderColor = p.isDark ? 'rgba(167, 139, 250, 0.45)' : 'rgba(124, 58, 237, 0.35)';
              bgcolor = p.isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(124, 58, 237, 0.06)';
            }

            if (validation) {
              const originalRightIdx = shuffledRight[matchedRightIdx]?.originalIdx;
              const correct = originalRightIdx === leftIdx;
              borderColor = correct ? '#10b981' : '#ef4444';
              bgcolor = correct ? p.successBg : p.errorBg;
            }

            return (
              <Card
                key={leftIdx}
                onClick={() => handleLeftClick(leftIdx)}
                sx={{
                  p: { xs: 1.5, md: 2.2 }, mb: { xs: 1.2, md: 1.8 },
                  border: `1.5px solid ${borderColor}`,
                  background: bgcolor,
                  borderRadius: 3.5,
                  cursor: validation ? 'default' : 'pointer',
                  boxShadow: shadow,
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  '&:hover': { 
                    border: validation ? borderColor : `1.5px solid ${p.primarySolid}`,
                    boxShadow: validation ? undefined : '0 4px 15px rgba(79,70,229,0.14)',
                    transform: validation ? undefined : 'translateY(-2px)'
                  },
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 800, color: textColor, fontSize: { xs: '0.78rem', md: '0.875rem' } }}>{pair.left}</Typography>
                
                {isMatched && !validation && (
                  <Typography variant="caption" sx={{ fontWeight: 800, color: p.isDark ? '#c4b5fd' : '#7c3aed', mt: 0.6, display: 'block', textTransform: 'uppercase', fontSize: { xs: '0.62rem', md: '0.68rem' } }}>
                    🔗 Linked: {getMatchedRight(leftIdx)}
                  </Typography>
                )}
                
                {validation && (() => {
                  const originalRightIdx = shuffledRight[matchedRightIdx]?.originalIdx;
                  const correct = originalRightIdx === leftIdx;
                  return (
                    <Typography variant="caption" sx={{ fontWeight: 800, color: correct ? p.successText : p.errorText, display: 'block', mt: 0.8, fontSize: { xs: '0.65rem', md: '0.75rem' } }}>
                      {correct ? `✅ ${pair.right}` : `❌ Correct: ${pair.right}`}
                    </Typography>
                  );
                })()}
              </Card>
            );
          })}
        </Box>

        {/* Right column */}
        <Box>
          <Typography variant="caption" sx={{ fontWeight: 800, color: p.textMuted, textTransform: 'uppercase', letterSpacing: 1, display: 'block', mb: 2, fontSize: { xs: '0.7rem', md: '0.75rem' } }}>
            Column B
          </Typography>
          {shuffledRight.map((item, rightIdx) => {
            const isLinked = Object.values(answers).includes(rightIdx);
            const isActive = selectedLeft !== null && !isLinked;
            
            let bgcolor = p.cardBg;
            let borderColor = p.border;
            let shadow = 'none';

            if (isLinked) {
              bgcolor = p.isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(124, 58, 237, 0.06)';
              borderColor = p.isDark ? 'rgba(167, 139, 250, 0.4)' : 'rgba(124, 58, 237, 0.3)';
            } else if (isActive) {
              bgcolor = p.primaryBg;
              borderColor = p.primaryBorder;
              shadow = '0 0 8px rgba(79, 70, 229, 0.08)';
            }

            return (
              <Card
                key={rightIdx}
                onClick={() => handleRightClick(rightIdx)}
                sx={{
                  p: { xs: 1.5, md: 2.2 }, mb: { xs: 1.2, md: 1.8 },
                  border: `1.5px solid ${borderColor}`,
                  background: bgcolor,
                  borderRadius: 3.5,
                  boxShadow: shadow,
                  cursor: validation ? 'default' : (isLinked ? 'default' : 'pointer'),
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  opacity: validation ? 0.65 : (isLinked ? 0.6 : 1),
                  '&:hover': { 
                    border: (validation || isLinked) ? undefined : `1.5px solid ${p.primarySolid}`,
                    boxShadow: (validation || isLinked) ? undefined : '0 4px 15px rgba(79,70,229,0.14)',
                    transform: (validation || isLinked) ? undefined : 'translateY(-2px)'
                  },
                }}
              >
                <Typography variant="body2" sx={{ color: p.textSoft, fontWeight: 600, fontSize: { xs: '0.78rem', md: '0.875rem' } }}>{item.text}</Typography>
              </Card>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

// --- Flashcards ---
function FlashcardsRenderer({ exercise, onAllSeen }) {
  const p = useExPalette();
  const cards = exercise.content?.cards || [];
  const instructions = exercise.content?.instructions || 'Click on the card to flip and reveal translation.';
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(new Set());

  const handleFlip = () => setFlipped(f => !f);

  const handleNext = () => {
    const next = current + 1;
    const newSeen = new Set(seen).add(current);
    setSeen(newSeen);
    if (next < cards.length) {
      setCurrent(next);
      setFlipped(false);
    } else {
      if (onAllSeen) onAllSeen();
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setFlipped(false);
    }
  };

  if (cards.length === 0) {
    return <Box sx={{ p: 3, bgcolor: p.surfaceSubtle, borderRadius: 2 }}><Typography sx={{ color: p.textMuted }}>No cards found in this activity.</Typography></Box>;
  }

  const card = cards[current];
  const progress = Math.round(((seen.size) / cards.length) * 100);

  return (
    <Box sx={{ textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
      <Typography variant="body2" sx={{ mb: 3, color: p.textMuted, fontStyle: 'italic' }}>
        {instructions}
      </Typography>

      {/* Progress bar */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ flex: 1, height: 6, bgcolor: p.borderSoft, borderRadius: 3, overflow: 'hidden' }}>
          <Box sx={{ width: `${progress}%`, height: '100%', bgcolor: p.primarySolid, transition: 'width 0.4s ease', borderRadius: 3 }} />
        </Box>
        <Typography variant="caption" sx={{ fontWeight: 800, color: p.primary, minWidth: 50 }}>
          {current + 1} / {cards.length}
        </Typography>
      </Box>

      {/* 3D Flip Card */}
      <Box
        onClick={handleFlip}
        sx={{
          cursor: 'pointer',
          perspective: '1000px',
          height: 250,
          mb: 4,
          position: 'relative',
          '&:hover .flip-inner': { boxShadow: '0 15px 40px rgba(79, 70, 229, 0.25)' },
        }}
      >
        <Box
          className="flip-inner"
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transition: 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.25s',
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            borderRadius: 5,
          }}
        >
          {/* Front */}
          <Box sx={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            borderRadius: 5,
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
            border: '1px solid rgba(255,255,255,0.16)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 12px 32px rgba(79, 70, 229, 0.28)',
            p: 3,
          }}>
            <Typography variant="caption" sx={{ color: '#e0e7ff', mb: 1.5, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2 }}>🎴 ENGLISH</Typography>
            <Typography variant="h4" sx={{ color: '#fff', fontWeight: 900, textAlign: 'center', lineHeight: 1.2 }}>
              {card.front}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.72)', mt: 3, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>Tap to flip</Typography>
          </Box>

          {/* Back */}
          <Box sx={{
            position: 'absolute', inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: 5,
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            border: '1px solid rgba(255,255,255,0.16)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 12px 32px rgba(16, 185, 129, 0.28)',
            p: 3,
          }}>
            <Typography variant="caption" sx={{ color: '#d1fae5', mb: 1.5, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2 }}>✅ PORTUGUÊS</Typography>
            <Typography variant="h4" sx={{ color: '#fff', fontWeight: 900, textAlign: 'center', lineHeight: 1.2 }}>
              {card.back}
            </Typography>
            {card.example && (
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mt: 2.2, fontStyle: 'italic', fontWeight: 500 }}>
                "{card.example}"
              </Typography>
            )}
          </Box>
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', width: '100%' }}>
        <Button
          variant="outlined"
          onClick={handlePrev}
          disabled={current === 0}
          sx={{ 
            borderRadius: 3.5, 
            px: { xs: 2, sm: 4.5 }, 
            py: 1.1,
            flex: { xs: 1, sm: 'none' },
            color: p.text,
            borderColor: p.border,
            fontWeight: 800,
            textTransform: 'none',
            '&:hover': { borderColor: p.primarySolid, bgcolor: p.primaryBg },
            '&.Mui-disabled': { color: p.disabledText, borderColor: p.borderSoft }
          }}
        >
          ← Anterior
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
          sx={{ 
            borderRadius: 3.5, 
            px: { xs: 2, sm: 4.5 }, 
            py: 1.1,
            flex: { xs: 1, sm: 'none' },
            fontWeight: 800,
            textTransform: 'none',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', 
            color: '#fff',
            '&:hover': { filter: 'brightness(1.06)' } 
          }}
        >
          {current === cards.length - 1 ? 'Concluir' : 'Próximo →'}
        </Button>
      </Box>

      {/* Dot indicators */}
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 3 }}>
        {cards.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: i === current ? 24 : 8, height: 8,
              borderRadius: 4,
              bgcolor: i === current ? p.primarySolid : seen.has(i) ? 'rgba(79, 70, 229, 0.45)' : (p.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.14)'),
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

function SpeakingRenderer({ exercise, answers, setAnswers, validation }) {
  const p = useExPalette();
  const sentence = exercise.content?.sentence || '';
  const instructions = exercise.content?.instructions || 'Ouça a frase com atenção e grave a sua voz em inglês.';
  
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState(answers.text || '');
  const [recognitionError, setRecognitionError] = useState('');
  const [recognitionInstance, setRecognitionInstance] = useState(null);

  useEffect(() => {
    setSpokenText(answers.text || '');
  }, [answers.text]);

  const handleListen = (rate = 0.85) => {
    speechService.speak(sentence, rate);
  };

  const handleListenWord = (word) => {
    const cleanWord = word.replace(/[.,!?;:()"]/g, '').trim();
    speechService.speak(cleanWord, 0.8);
  };

  const handleToggleListening = () => {
    if (isListening) {
      if (recognitionInstance) {
        recognitionInstance.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setRecognitionError("Seu navegador não suporta reconhecimento de fala. Use o Chrome ou Edge.");
      return;
    }

    setRecognitionError('');
    setIsListening(true);

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      const fullSpoken = (finalTranscript + interimTranscript).trim();
      setSpokenText(fullSpoken);
      setAnswers({ text: fullSpoken });
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'not-allowed') {
        setRecognitionError("Permissão do microfone negada. Permita o microfone no navegador.");
      } else {
        setRecognitionError(`Erro no microfone: ${event.error}`);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
    setRecognitionInstance(recognition);
  };

  const clean = (w) => w.toLowerCase().replace(/[.,!?;:()"]/g, '').trim();
  const originalWords = sentence.split(/\s+/).filter(Boolean);
  const targetWordsClean = originalWords.map(clean);
  const spokenWordsClean = spokenText.split(/\s+/).map(clean).filter(Boolean);

  const matchedCount = targetWordsClean.filter(w => spokenWordsClean.includes(w)).length;
  const matchPercent = targetWordsClean.length > 0 ? Math.round((matchedCount / targetWordsClean.length) * 100) : 0;

  return (
    <Box sx={{ mb: 3, animation: 'fadeIn 0.3s ease' }}>
      {/* Instructions header card */}
      <Box sx={{
        p: { xs: 2, md: 2.5 },
        background: p.isDark
          ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.16), rgba(124, 58, 237, 0.08))'
          : 'linear-gradient(135deg, rgba(79, 70, 229, 0.08), rgba(124, 58, 237, 0.04))',
        border: `1px solid ${p.primaryBorder}`,
        borderRadius: 4,
        mb: 3
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5, flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 900, color: p.primary, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 1 }}>
            🎙️ Speaking Studio • WiseEnglish
          </Typography>
          <Chip
            label={spokenText ? `${matchPercent}% Precisão` : 'Aguardando voz'}
            size="small"
            sx={{
              fontWeight: 800,
              fontSize: '0.72rem',
              bgcolor: matchPercent >= 80 ? p.successBg : matchPercent > 0 ? p.warnBg : p.surfaceInset,
              color: matchPercent >= 80 ? p.successText : matchPercent > 0 ? p.warn : p.textMuted,
              border: `1px solid ${matchPercent >= 80 ? 'rgba(16, 185, 129, 0.4)' : matchPercent > 0 ? p.warnBorder : p.borderSoft}`
            }}
          />
        </Box>
        <Typography variant="body2" sx={{ color: p.textSoft, fontSize: '0.84rem' }}>
          {instructions} Toque em qualquer palavra para ouvir o áudio nativo!
        </Typography>
      </Box>

      {/* Main interactive phrase card */}
      <Card sx={{
        p: { xs: 2.5, md: 4 },
        background: p.cardBg,
        border: `1px solid ${p.border}`,
        borderRadius: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        boxShadow: p.isDark ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(15, 23, 42, 0.05)'
      }}>
        {/* Interactive words container */}
        <Box sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.2,
          justifyContent: 'center',
          p: { xs: 2, md: 3 },
          bgcolor: p.surfaceInset,
          border: `1px solid ${p.borderSoft}`,
          borderRadius: 3.5,
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {originalWords.map((word, idx) => {
            const wordClean = targetWordsClean[idx];
            const wasSpoken = spokenWordsClean.includes(wordClean);
            
            return (
              <Box
                key={idx}
                onClick={() => handleListenWord(word)}
                title="Toque para ouvir apenas esta palavra!"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1.5,
                  py: 0.8,
                  borderRadius: 2.5,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  bgcolor: wasSpoken ? p.successBg : spokenText ? p.errorBg : p.surface,
                  border: `1.5px solid ${wasSpoken ? 'rgba(16, 185, 129, 0.5)' : spokenText ? 'rgba(239, 68, 68, 0.38)' : p.border}`,
                  boxShadow: wasSpoken ? '0 0 12px rgba(16, 185, 129, 0.16)' : 'none',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    borderColor: p.primarySolid,
                    bgcolor: p.primaryBg
                  }
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 900,
                    color: wasSpoken ? p.successText : (spokenText ? p.errorText : p.text),
                    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                    fontSize: { xs: '1.15rem', sm: '1.4rem' },
                    lineHeight: 1
                  }}
                >
                  {word}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', opacity: 0.65, color: p.primary }}>🔊</Typography>
              </Box>
            );
          })}
        </Box>

        {/* Audio Listen Buttons */}
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => handleListen(0.9)}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 800,
              fontSize: '0.85rem',
              px: 2.5,
              py: 1,
              borderColor: p.primaryBorder,
              color: p.primary,
              bgcolor: p.primaryBg,
              '&:hover': {
                borderColor: p.primarySolid,
                bgcolor: p.primarySolid,
                color: '#fff'
              }
            }}
          >
            🔊 Ouvir Normal (1.0x)
          </Button>

          <Button
            variant="outlined"
            onClick={() => handleListen(0.7)}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 800,
              fontSize: '0.85rem',
              px: 2.5,
              py: 1,
              borderColor: p.warnBorder,
              color: p.warn,
              bgcolor: p.warnBg,
              '&:hover': {
                borderColor: '#f59e0b',
                bgcolor: '#f59e0b',
                color: '#fff'
              }
            }}
          >
            🐢 Ouvir Devagar (0.7x)
          </Button>
        </Box>

        {/* Main Recording Mic Button & Soundwave */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: '100%' }}>
          <Button
            variant="contained"
            onClick={handleToggleListening}
            disabled={!!validation}
            sx={{
              borderRadius: 4,
              textTransform: 'none',
              fontWeight: 900,
              fontSize: '1rem',
              px: 5,
              py: 1.8,
              background: isListening 
                ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
                : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: isListening 
                ? '0 0 25px rgba(239, 68, 68, 0.5)' 
                : '0 8px 24px rgba(79, 70, 229, 0.3)',
              color: '#fff',
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                filter: 'brightness(1.06)'
              }
            }}
          >
            {isListening ? '⏹️ Parar Gravação' : '🎙️ Gravar Minha Voz'}
          </Button>

          {/* Soundwave animation while listening */}
          {isListening && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, height: 28, my: 0.5 }}>
              {[0.4, 0.8, 1.2, 0.6, 1.4, 0.9, 0.5, 1.1, 0.7].map((heightScale, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 4,
                    height: '100%',
                    bgcolor: p.primarySolid,
                    borderRadius: 2,
                    animation: `soundWave 1s infinite ease-in-out alternate`,
                    animationDelay: `${i * 0.1}s`,
                    '@keyframes soundWave': {
                      '0%': { transform: 'scaleY(0.2)', bgcolor: '#4f46e5' },
                      '100%': { transform: `scaleY(${heightScale})`, bgcolor: '#ef4444' }
                    }
                  }}
                />
              ))}
              <Typography variant="caption" sx={{ ml: 1, color: '#ef4444', fontWeight: 800 }}>
                Ouvindo sua pronúncia...
              </Typography>
            </Box>
          )}
        </Box>

        {/* Transcribed User Text Box */}
        {spokenText && (
          <Box sx={{
            width: '100%',
            p: 2.5,
            bgcolor: p.surfaceInset,
            border: `1px solid ${p.borderSoft}`,
            borderRadius: 3
          }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="caption" sx={{ color: p.textMuted, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.68rem', letterSpacing: 0.5 }}>
                O que você falou:
              </Typography>
              <Typography variant="caption" sx={{ color: matchPercent >= 80 ? p.successText : p.warn, fontWeight: 900 }}>
                {matchPercent >= 80 ? '⭐⭐⭐ Excelente!' : matchPercent >= 50 ? '⭐⭐ Bom!' : '⭐ Tente novamente'}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ color: p.text, fontStyle: 'italic', fontWeight: 700, fontSize: { xs: '0.9rem', md: '1rem' } }}>
              "{spokenText}"
            </Typography>
          </Box>
        )}

        {recognitionError && (
          <Alert severity="error" sx={{ width: '100%', borderRadius: 3, bgcolor: p.errorBg, color: p.errorText, border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            {recognitionError}
          </Alert>
        )}
      </Card>
    </Box>
  );
}

// ─── Main ExerciseCard ─────────────────────────────────────────────────────────

export default function ExerciseCard({ exercise, onComplete, onMistakes }) {
  const p = useExPalette();
  const [answers, setAnswers] = useState({});
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [flashcardsComplete, setFlashcardsComplete] = useState(false);
  const [shuffledRight, setShuffledRight] = useState([]);

  useEffect(() => {
    setAnswers({});
    setValidation(null);
    setFlashcardsComplete(false);
    if (exercise.type === 'matching' && exercise.content?.pairs) {
      setShuffledRight(shuffle(exercise.content.pairs.map((p, i) => ({ text: p.right, originalIdx: i }))));
    } else {
      setShuffledRight([]);
    }
  }, [exercise.id]);

  const effectiveType = (exercise.type === 'text' && exercise.content?.prompt) ? 'writing'
    : exercise.type === 'text' && exercise.content?.cards ? 'flashcards'
    : exercise.type;

  const canSubmit = () => {
    if (effectiveType === 'writing') {
      const minWords = exercise.content?.minWords || 0;
      return wordCount(answers[0] || '') >= minWords;
    }
    if (effectiveType === 'speaking') {
      return !!answers.text;
    }
    if (effectiveType === 'true-false') {
      const statements = exercise.content?.statements || [];
      return statements.every((_, idx) => answers[idx] !== undefined);
    }
    if (effectiveType === 'sentence-order') {
      const sentences = exercise.content?.sentences || [];
      return sentences.every((_, idx) => (answers[idx]?.selected || []).length > 0);
    }
    if (effectiveType === 'matching') {
      const pairs = exercise.content?.pairs || [];
      return pairs.every((_, idx) => answers[idx] != null);
    }
    if (effectiveType === 'flashcards') {
      return flashcardsComplete;
    }
    return true;
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      let score = 0;
      let totalQuestions = 0;
      let results = [];
      let validationData = {};

      if (effectiveType === 'flashcards') {
        score = 0;
        totalQuestions = 0;
        validationData = { allCorrect: true, message: 'Flashcards concluídos! Continue praticando.' };

      } else if (effectiveType === 'speaking') {
        const sentence = exercise.content?.sentence || '';
        const userText = answers.text || '';
        const clean = (w) => w.toLowerCase().replace(/[.,!?;:()"]/g, '').trim();
        const targetWords = sentence.split(/\s+/).map(clean).filter(Boolean);
        const userWords = userText.split(/\s+/).map(clean).filter(Boolean);
        let correctCount = 0;
        targetWords.forEach(word => { if (userWords.includes(word)) correctCount++; });
        const threshold = 0.70;
        const scorePct = targetWords.length > 0 ? (correctCount / targetWords.length) : 0;
        const allCorrect = scorePct >= threshold;
        
        score = allCorrect ? 100 : 0;
        totalQuestions = 100;
        results = {
          spokenText: userText,
          correctCount,
          totalWords: targetWords.length,
          scorePct: Math.round(scorePct * 100)
        };
        validationData = {
          allCorrect,
          score,
          totalQuestions,
          correctCount,
          totalWords: targetWords.length,
          scorePct: Math.round(scorePct * 100),
          message: allCorrect 
            ? `Parabéns! Excelente pronúncia. Você acertou ${Math.round(scorePct * 100)}% das palavras! 🏆` 
            : `Tente novamente. Você acertou ${Math.round(scorePct * 100)}% das palavras, mas precisa de pelo menos 70% para passar.`
        };

      } else if (effectiveType === 'text') {
        score = 0;
        totalQuestions = 0;
        validationData = { allCorrect: true, message: 'Leitura concluída!' };

      } else if (effectiveType === 'writing') {
        score = 0;
        totalQuestions = 0;
        validationData = { allCorrect: true, message: 'Resposta enviada! O professor irá corrigir.', writingAnswer: answers[0] || '' };

      } else if (effectiveType === 'quiz') {
        const questions = exercise.content?.questions || [];
        totalQuestions = questions.length;
        results = questions.map((q, idx) => {
          const correctVal = q.correct || q.a || '';
          const isCorrect = (answers[idx] || '').trim().toLowerCase() === correctVal.trim().toLowerCase();
          if (isCorrect) score++;
          return { question: q.question || q.q, userAnswer: answers[idx], correctAnswer: correctVal, isCorrect };
        });
        validationData = { allCorrect: score === totalQuestions, results, score, totalQuestions };

      } else if (effectiveType === 'gap-fill') {
        const formattedAnswers = Object.entries(answers).map(([gapIndex, userAnswer]) => ({
          gapIndex: parseInt(gapIndex),
          userAnswer,
        }));
        const response = await apiClient.post('/exercises/check', {
          exerciseId: exercise.id,
          answers: formattedAnswers,
        });
        validationData = response.data;
        score = response.data.correctCount || 0;
        totalQuestions = exercise.gaps?.length || 0;

      } else if (effectiveType === 'true-false') {
        const statements = exercise.content?.statements || [];
        totalQuestions = statements.length;
        results = statements.map((st, idx) => {
          const isCorrect = answers[idx] === st.correct;
          if (isCorrect) score++;
          return { statement: st.statement, userAnswer: answers[idx], correctAnswer: st.correct, isCorrect };
        });
        validationData = { allCorrect: score === totalQuestions, results, score, totalQuestions };

      } else if (effectiveType === 'sentence-order') {
        const sentences = exercise.content?.sentences || [];
        totalQuestions = sentences.length;
        const cleanStr = (s) => (s || '').toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '').replace(/\s+/g, ' ').trim();
        results = sentences.map((sentence, idx) => {
          const userSentence = (answers[idx]?.selected || []).join(' ');
          const isCorrect = cleanStr(userSentence) === cleanStr(sentence.correct);
          if (isCorrect) score++;
          return { sentence: sentence.correct, userAnswer: userSentence, isCorrect };
        });
        validationData = { allCorrect: score === totalQuestions, results, score, totalQuestions };

      } else if (effectiveType === 'matching') {
        const pairs = exercise.content?.pairs || [];
        totalQuestions = pairs.length;
        score = 0;
        results = pairs.map((pair, leftIdx) => {
          const matchedRightIdx = answers[leftIdx];
          const originalRightIdx = shuffledRight[matchedRightIdx]?.originalIdx;
          const isCorrect = originalRightIdx === leftIdx;
          if (isCorrect) score++;
          return {
            left: pair.left,
            userMatchedRight: shuffledRight[matchedRightIdx]?.text,
            correctAnswer: pair.right,
            isCorrect
          };
        });
        validationData = { allCorrect: score === totalQuestions, results, score, totalQuestions };
      }

      setValidation(validationData);

      // Play celebratory or constructive feedback sounds + confetti
      const ratio = totalQuestions > 0 ? score / totalQuestions : 1;
      if (validationData.allCorrect || ratio >= 0.8) {
        soundEffects.playFanfare();
        launchConfetti({ count: validationData.allCorrect ? 85 : 55, duration: 1900 });
      } else if (ratio >= 0.5) {
        soundEffects.playSuccess();
      } else {
        soundEffects.playError();
      }

      await apiClient.put('/progress/status', {
        userId: exercise.userId,
        exerciseId: exercise.id,
        status: 'completed',
        score,
        totalQuestions,
        result: { answers, validation: results, type: effectiveType },
      });

      if (onMistakes && Array.isArray(results)) {
        const sourceQuestions =
          effectiveType === 'quiz' ? (exercise.content?.questions || []) :
          effectiveType === 'true-false' ? (exercise.content?.statements || []) :
          [];
        const mistakes = results
          .map((r, idx) => {
            if (!r || r.isCorrect !== false) return null;
            const qObj = sourceQuestions[idx] || {};
            return {
              id: `${exercise.id}-${idx}`,
              exerciseId: exercise.id,
              exerciseTitle: exercise.title || 'Atividade',
              question: r.question || r.statement || r.left || r.sentence || '',
              options: qObj.options || (effectiveType === 'true-false' ? ['True', 'False'] : null),
              userAnswer: String(r.userAnswer ?? r.userMatchedRight ?? ''),
              correctAnswer: String(r.correctAnswer ?? r.sentence ?? ''),
              explanation: qObj.explanation || qObj.translation || '',
              createdAt: new Date().toISOString(),
            };
          })
          .filter((m) => m && m.question);
        if (mistakes.length > 0) {
          onMistakes(mistakes);
        }
      }

      if (onComplete) onComplete(validationData);

    } catch (err) {
      console.error('Error submitting exercise:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setValidation(null);
    setFlashcardsComplete(false);
  };

  const renderExercise = () => {
    switch (effectiveType) {
      case 'quiz':
        return <QuizRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} />;
      case 'text':
        return <TextRenderer exercise={exercise} />;
      case 'gap-fill':
        return <GapFillRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} />;
      case 'writing':
        return <WritingRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} />;
      case 'true-false':
        return <TrueFalseRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} />;
      case 'sentence-order':
        return <SentenceOrderRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} />;
      case 'matching':
        return <MatchingRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} shuffledRight={shuffledRight} />;
      case 'flashcards':
        return <FlashcardsRenderer exercise={exercise} onAllSeen={() => setFlashcardsComplete(true)} />;
      case 'speaking':
        return <SpeakingRenderer exercise={exercise} answers={answers} setAnswers={setAnswers} validation={validation} />;
      default:
        return (
          <Box sx={{ p: 3, bgcolor: 'rgba(239, 108, 0, 0.08)', borderRadius: 2 }}>
            <Typography color="warning.main">Tipo de atividade não suportado: {exercise.type}</Typography>
          </Box>
        );
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        '@keyframes fadeIn': {
          '0%': { opacity: 0, transform: 'translateX(12px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        '@keyframes exPop': {
          '0%': { opacity: 0, transform: 'scale(0.95) translateY(8px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
      }}
    >
      {renderExercise()}

      {validation ? (
        <Box sx={{ mt: 3, animation: 'exPop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both' }}>
          {effectiveType === 'writing' ? (
            <Alert severity="success" sx={{ mb: 2.5, borderRadius: 3, bgcolor: p.successBg, border: '1px solid rgba(16, 185, 129, 0.3)', color: p.successText }}>
              <Typography variant="subtitle2" fontWeight={800}>
                ✅ Resposta enviada! O professor irá analisar seu texto.
              </Typography>
            </Alert>
          ) : (
            <Alert 
              severity={validation.allCorrect ? 'success' : 'warning'} 
              sx={{ 
                mb: 2.5, 
                borderRadius: 3, 
                bgcolor: validation.allCorrect ? p.successBg : p.warnBg,
                border: `1px solid ${validation.allCorrect ? 'rgba(16, 185, 129, 0.3)' : p.warnBorder}`,
                color: validation.allCorrect ? p.successText : p.warnText
              }}
            >
              <Typography variant="subtitle2" fontWeight={800}>
                {validation.message ? validation.message : (validation.score === validation.totalQuestions && validation.totalQuestions > 0
                  ? `🏆 Perfeito! Você acertou tudo! (${validation.score}/${validation.totalQuestions})`
                  : validation.totalQuestions === 0
                  ? '✅ Atividade concluída com sucesso!'
                  : `⚠️ Você acertou ${validation.score} de ${validation.totalQuestions}. Continue praticando!`
                )}
              </Typography>
            </Alert>
          )}
          <Button 
            variant="outlined" 
            fullWidth 
            onClick={handleReset} 
            sx={{ 
              borderRadius: 3.5, 
              py: 1.2, 
              fontWeight: 800,
              color: p.primary,
              borderColor: p.primaryBorder,
              '&:hover': { borderColor: p.primarySolid, bgcolor: p.primaryBg }
            }}
          >
            ↺ Tentar Novamente
          </Button>
        </Box>
      ) : (
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleSubmit}
          disabled={loading || !canSubmit()}
          sx={{ 
            mt: 3,
            borderRadius: 3.5, 
            py: 1.5, 
            fontWeight: 800,
            fontSize: '1rem',
            background: 'linear-gradient(135deg, #4f46e5, #10b981)',
            color: '#fff',
            boxShadow: '0 6px 18px rgba(79, 70, 229, 0.25)',
            '&:hover': {
              filter: 'brightness(1.06)',
              boxShadow: '0 8px 22px rgba(79, 70, 229, 0.34)'
            },
            '&.Mui-disabled': {
              background: p.disabledBg,
              color: p.disabledText,
              boxShadow: 'none',
              border: `1px solid ${p.borderSoft}`
            }
          }}
        >
          {loading 
            ? 'Enviando...' 
            : effectiveType === 'text' 
            ? 'Entregar Atividade (Leitura Concluída) ✅' 
            : effectiveType === 'writing' 
            ? 'Entregar Atividade (Enviar Texto) 📤' 
            : effectiveType === 'flashcards' 
            ? 'Entregar Atividade (Concluir Flashcards) 🎴' 
            : 'Entregar Atividade (Enviar Respostas) 📤'}
        </Button>
      )}
    </Box>
  );
}
