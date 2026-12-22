import { useState, useRef } from 'react';
import {
  Box,
  Button,
  Card,
  Typography,
  Chip,
  LinearProgress,
  Alert,
  Divider,
  TextField,
  useTheme,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import MicRoundedIcon from '@mui/icons-material/MicRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import speechService from '../../utils/textToSpeech';
import { CEFR_EXAMS, SKILL_WEIGHTS } from '../../data/cefrExamsData';

function countWords(text = '') {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function similarityPercent(spoken = '', target = '') {
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  const tWords = clean(target);
  const sSet = new Set(clean(spoken));
  if (tWords.length === 0) return 100;
  const matched = tWords.filter((w) => sSet.has(w)).length;
  return Math.round((matched / tWords.length) * 100);
}

export default function CefrExamModal({
  levelId,
  studentName,
  existingCert,
  onClose,
  onPassCertification,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const surfaceInset = isDark ? 'rgba(8, 12, 18, 0.65)' : '#f8fafc';
  const border = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)';
  const primary = isDark ? '#818cf8' : '#4f46e5';
  const primaryBg = isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.08)';
  const greenText = isDark ? '#4ade80' : '#047857';
  const amberText = isDark ? '#fcd34d' : '#b45309';

  const exam = CEFR_EXAMS[levelId] || CEFR_EXAMS.a1;

  const [showCertOnly, setShowCertOnly] = useState(Boolean(existingCert));
  // Active section: 0=Grammar, 1=Vocabulary, 2=Reading, 3=Listening, 4=Writing & Speaking
  const [step, setStep] = useState(0);

  const [grammarAns, setGrammarAns] = useState({});
  const [vocabAns, setVocabAns] = useState({});
  const [readingAns, setReadingAns] = useState({});
  const [listeningAns, setListeningAns] = useState({});
  const [writingText, setWritingText] = useState('');
  const [speakingTranscript, setSpeakingTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [micNote, setMicNote] = useState('');
  const recognitionRef = useRef(null);

  const [submitted, setSubmitted] = useState(false);
  const [report, setReport] = useState(null);

  const startSpeaking = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicNote('Seu navegador não suporta gravação de voz automática. Você pode digitar o que falou abaixo para simular a etapa de Speaking.');
      return;
    }
    setMicNote('');
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setIsRecording(true);
    rec.onresult = (e) => {
      const txt = e.results?.[0]?.[0]?.transcript || '';
      setSpeakingTranscript(txt);
    };
    rec.onerror = () => {
      setIsRecording(false);
      setMicNote('Não foi possível acessar o microfone. Você pode digitar sua frase abaixo para avaliar.');
    };
    rec.onend = () => setIsRecording(false);
    recognitionRef.current = rec;
    rec.start();
  };

  const stopSpeaking = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
  };

  const evaluateExam = () => {
    const scoreList = (list, ansMap) => {
      const right = list.reduce((acc, q, i) => acc + (ansMap[i] === q.correct ? 1 : 0), 0);
      return Math.round((right / list.length) * 100);
    };

    const grammarPct = scoreList(exam.grammar, grammarAns);
    const vocabularyPct = scoreList(exam.vocabulary, vocabAns);
    const readingPct = scoreList(exam.reading.questions, readingAns);
    const listeningPct = scoreList(exam.listening.questions, listeningAns);

    // Writing evaluation: 70% word count goal + 30% keyword usage
    const words = countWords(writingText);
    const lengthScore = Math.min(1, words / exam.writing.minWords) * 70;
    const lowerText = writingText.toLowerCase();
    const matchedKw = exam.writing.keywords.filter((k) => lowerText.includes(k)).length;
    const kwScore = Math.min(1, matchedKw / 2) * 30;
    const writingPct = Math.round(lengthScore + kwScore);

    // Speaking evaluation: similarity against target sentence
    const speakingPct = speakingTranscript.trim()
      ? Math.min(100, Math.max(40, similarityPercent(speakingTranscript, exam.speaking.targetSentence)))
      : 0;

    const skills = {
      grammar: grammarPct,
      vocabulary: vocabularyPct,
      reading: readingPct,
      listening: listeningPct,
      writing: writingPct,
      speaking: speakingPct,
    };

    const overallPct = Math.round(
      grammarPct * 0.2 +
        vocabularyPct * 0.15 +
        readingPct * 0.2 +
        listeningPct * 0.2 +
        writingPct * 0.125 +
        speakingPct * 0.125
    );
    const score10 = Number((overallPct / 10).toFixed(1));

    const weakSkills = Object.entries(skills)
      .filter(([, val]) => val < exam.minPerSkill)
      .map(([k]) => SKILL_WEIGHTS[k].label);

    const strongSkills = Object.entries(skills)
      .filter(([, val]) => val >= 80)
      .map(([k]) => SKILL_WEIGHTS[k].label);

    const passed = overallPct >= exam.minOverall && weakSkills.length === 0;

    const decision =
      passed && overallPct >= 85
        ? 'Aprovado com excelente desempenho'
        : passed
        ? 'Aprovado'
        : overallPct >= exam.minOverall && weakSkills.length > 0
        ? `Reforço obrigatório em: ${weakSkills.join(', ')}`
        : overallPct >= 50
        ? 'Recuperação'
        : 'Reprovado — Reforço recomendado';

    const finalReport = { skills, overallPct, score10, weakSkills, strongSkills, passed, decision };
    setReport(finalReport);
    setSubmitted(true);

    if (passed) {
      const certData = {
        level: exam.code,
        score: score10,
        overallPct,
        skills,
        date: new Date().toLocaleDateString('pt-BR'),
        code: `WE-${exam.code}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      };
      onPassCertification(levelId, certData);
    }
  };

  const handleRetry = () => {
    setGrammarAns({});
    setVocabAns({});
    setReadingAns({});
    setListeningAns({});
    setWritingText('');
    setSpeakingTranscript('');
    setSubmitted(false);
    setReport(null);
    setShowCertOnly(false);
    setStep(0);
  };

  const certToDisplay =
    existingCert ||
    (report?.passed
      ? {
          level: exam.code,
          score: report.score10,
          overallPct: report.overallPct,
          skills: report.skills,
          date: new Date().toLocaleDateString('pt-BR'),
          code: `WE-${exam.code}-CERT`,
        }
      : null);

  // ==================== CERTIFICADO OFICIAL CEFR ====================
  if (showCertOnly && certToDisplay) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
          <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ color: 'text.secondary' }}>
            Voltar ao Nível {exam.code}
          </Button>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ReplayRoundedIcon />}
              onClick={handleRetry}
              sx={{ borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.2)', color: 'text.primary' }}
            >
              Refazer simulado
            </Button>
            <Button
              size="small"
              variant="contained"
              startIcon={<PrintRoundedIcon />}
              onClick={() => window.print()}
              sx={{ bgcolor: '#4f46e5', color: '#ffffff', '&:hover': { bgcolor: '#4338ca' } }}
            >
              Imprimir / Salvar PDF
            </Button>
          </Box>
        </Box>

        <Card
          sx={{
            p: { xs: 3, sm: 5 },
            textAlign: 'center',
            background: isDark
              ? 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.2), transparent 60%), linear-gradient(160deg, #0b1120 0%, #111827 100%)'
              : 'radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.09), transparent 60%), #ffffff',
            border: isDark ? '2px solid rgba(129, 140, 248, 0.45)' : '2px solid rgba(79, 70, 229, 0.35)',
            boxShadow: isDark ? 'none' : '0 14px 40px rgba(15, 23, 42, 0.08)',
            borderRadius: 4,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.25, mb: 2 }}>
            <Box component="img" src="/wiseenglish_logo.svg" alt="WiseEnglish" sx={{ width: 36, height: 36, borderRadius: '8px' }} />
            <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'text.primary' }}>
              Wise<span style={{ color: primary }}>English</span>
            </Typography>
          </Box>

          <Typography variant="overline" sx={{ color: amberText, letterSpacing: '0.2em', fontWeight: 800 }}>
            Certificado Internacional de Proficiência CEFR
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Certificamos que
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', mt: 0.75, mb: 1.5 }}>
            {studentName || 'Aluno WiseEnglish'}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', lineHeight: 1.7 }}>
            concluiu todas as atividades e foi aprovado(a) na avaliação internacional em 5 competências do{' '}
            <strong style={{ color: primary }}>Nível {certToDisplay.level} (CEFR)</strong> com nota ponderada de{' '}
            <strong style={{ color: amberText }}>{certToDisplay.score.toFixed(1)} / 10.0</strong>.
          </Typography>

          {certToDisplay.skills && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
                gap: 1.25,
                mt: 3,
                maxWidth: 560,
                mx: 'auto',
              }}
            >
              {Object.entries(certToDisplay.skills).map(([key, val]) => (
                <Box
                  key={key}
                  sx={{
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: surfaceInset,
                    border: `1px solid ${border}`,
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {SKILL_WEIGHTS[key]?.label}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: SKILL_WEIGHTS[key]?.color }}>
                    {val}%
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          <Divider sx={{ my: 3.5, borderColor: border }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Data de emissão</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>{certToDisplay.date}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Referência</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: primary }}>CEFR {certToDisplay.level}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Código de Verificação</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', fontFamily: 'monospace' }}>{certToDisplay.code}</Typography>
            </Box>
          </Box>
        </Card>
      </Box>
    );
  }

  // ==================== BOLETIM FINAL APÓS SUBMISSÃO ====================
  if (submitted && report) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ mb: 2, color: 'text.secondary' }}>
          Voltar ao Nível {exam.code}
        </Button>

        <Card sx={{ p: { xs: 2.5, sm: 4 }, bgcolor: 'background.paper', color: 'text.primary', border: `1px solid ${border}` }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
            <Box>
              <Typography variant="overline" sx={{ color: report.passed ? greenText : amberText, fontWeight: 800 }}>
                {report.decision}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.25 }}>
                Nota Final: {report.score10.toFixed(1)} / 10.0 ({report.overallPct}%)
              </Typography>
            </Box>
            {report.passed ? (
              <Button
                variant="contained"
                size="large"
                startIcon={<EmojiEventsRoundedIcon />}
                onClick={() => setShowCertOnly(true)}
                sx={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)', color: '#ffffff', fontWeight: 800 }}
              >
                Emitir Certificado CEFR {exam.code}
              </Button>
            ) : (
              <Button variant="contained" startIcon={<ReplayRoundedIcon />} onClick={handleRetry}>
                Tentar novamente
              </Button>
            )}
          </Box>

          {!report.passed && report.weakSkills.length > 0 && (
            <Alert
              severity="warning"
              icon={<WarningAmberRoundedIcon />}
              sx={{
                mb: 3,
                borderRadius: 2.5,
                bgcolor: isDark ? 'rgba(245,158,11,0.12)' : 'rgba(245,158,11,0.1)',
                color: isDark ? '#fde68a' : '#78350f',
              }}
            >
              Para avançar e certificar no Nível {exam.code}, além de nota geral ≥ 8.0 (80%), nenhuma competência pode ficar abaixo de {exam.minPerSkill}%. Reforce: <strong>{report.weakSkills.join(', ')}</strong>.
            </Alert>
          )}

          {/* Boletim individual das 6 competências */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
            Desempenho por Competência (Pesos Oficiais)
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
            {Object.entries(report.skills).map(([key, pct]) => {
              const meta = SKILL_WEIGHTS[key];
              const isWeak = pct < exam.minPerSkill;
              return (
                <Box
                  key={key}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: surfaceInset,
                    border: `1px solid ${isWeak ? 'rgba(239,68,68,0.4)' : border}`,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {meta.label} <span style={{ color: isDark ? '#94a3b8' : '#64748b', fontWeight: 400 }}>({meta.weight}%)</span>
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: isWeak ? '#ef4444' : meta.color }}>
                      {pct}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      height: 6,
                      borderRadius: 99,
                      bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                      '& .MuiLinearProgress-bar': { bgcolor: isWeak ? '#ef4444' : meta.color, borderRadius: 99 },
                    }}
                  />
                </Box>
              );
            })}
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {report.strongSkills.length > 0 && (
              <Chip
                size="small"
                label={`Domina: ${report.strongSkills.join(', ')}`}
                sx={{ bgcolor: 'rgba(16,185,129,0.14)', color: greenText, fontWeight: 600 }}
              />
            )}
            {report.weakSkills.length > 0 && (
              <Chip
                size="small"
                label={`Reforçar: ${report.weakSkills.join(', ')}`}
                sx={{ bgcolor: 'rgba(239,68,68,0.12)', color: isDark ? '#fca5a5' : '#b91c1c', fontWeight: 600 }}
              />
            )}
          </Box>
        </Card>
      </Box>
    );
  }

  // ==================== PROVA EM 5 ETAPAS ====================
  const steps = [
    { label: '1. Grammar (20%)', short: 'Grammar' },
    { label: '2. Vocabulary (15%)', short: 'Vocab' },
    { label: '3. Reading (20%)', short: 'Reading' },
    { label: '4. Listening (20%)', short: 'Listening' },
    { label: '5. Writing & Speaking (25%)', short: 'Produção' },
  ];

  const renderMcqList = (questions, ansMap, setAnsMap) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {questions.map((item, idx) => (
        <Box
          key={idx}
          sx={{
            p: 2.25,
            borderRadius: 2.5,
            bgcolor: surfaceInset,
            border: `1px solid ${border}`,
          }}
        >
          <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary', mb: 1.5 }}>
            <span style={{ color: primary, marginRight: 6 }}>{idx + 1}.</span>
            {item.q}
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
            {item.options.map((opt) => {
              const selected = ansMap[idx] === opt;
              return (
                <Button
                  key={opt}
                  variant="outlined"
                  onClick={() => setAnsMap((prev) => ({ ...prev, [idx]: opt }))}
                  sx={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    whiteSpace: 'normal',
                    lineHeight: 1.35,
                    wordBreak: 'break-word',
                    py: 1.1,
                    px: 1.5,
                    borderColor: selected ? '#4f46e5' : border,
                    bgcolor: selected ? primaryBg : (isDark ? 'transparent' : '#ffffff'),
                    color: selected ? (isDark ? '#e0e7ff' : '#312e81') : 'text.primary',
                    '&:hover': { borderColor: '#4f46e5' },
                  }}
                >
                  {opt}
                </Button>
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ maxWidth: 820, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ color: 'text.secondary' }}>
          Voltar ao Nível {exam.code}
        </Button>
        <Chip
          size="small"
          label={`Aprovação: ≥ 8.0/10 (mín. ${exam.minPerSkill}% por habilidade)`}
          sx={{ bgcolor: isDark ? 'rgba(251, 191, 36, 0.14)' : 'rgba(245, 158, 11, 0.14)', color: amberText, fontWeight: 700 }}
        />
      </Box>

      <Card sx={{ p: { xs: 2.5, sm: 4 }, bgcolor: 'background.paper', color: 'text.primary', border: `1px solid ${border}` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 0.5 }}>
          <EmojiEventsRoundedIcon sx={{ color: '#f59e0b' }} />
          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
            {exam.title}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Avaliação oficial em 5 etapas ponderadas: Grammar, Vocabulary, Reading, Listening e Writing & Speaking.
        </Typography>

        {/* Stepper limpo das 5 etapas */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {steps.map((s, idx) => (
            <Chip
              key={s.label}
              label={s.label}
              clickable
              onClick={() => setStep(idx)}
              sx={{
                fontWeight: 700,
                bgcolor: step === idx ? '#4f46e5' : (isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9'),
                color: step === idx ? '#ffffff' : 'text.primary',
              }}
            />
          ))}
        </Box>

        {/* Etapa 0: Grammar */}
        {step === 0 && renderMcqList(exam.grammar, grammarAns, setGrammarAns)}

        {/* Etapa 1: Vocabulary */}
        {step === 1 && renderMcqList(exam.vocabulary, vocabAns, setVocabAns)}

        {/* Etapa 2: Reading */}
        {step === 2 && (
          <Box>
            <Box
              sx={{
                p: 2.5,
                mb: 2.5,
                borderRadius: 2.5,
                bgcolor: primaryBg,
                border: `1px solid ${isDark ? 'rgba(129, 140, 248, 0.3)' : 'rgba(79, 70, 229, 0.22)'}`,
              }}
            >
              <Typography variant="caption" sx={{ color: primary, fontWeight: 700, display: 'block', mb: 1 }}>
                TEXTO DE INTERPRETAÇÃO (READING)
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.75 }}>
                {exam.reading.passage}
              </Typography>
            </Box>
            {renderMcqList(exam.reading.questions, readingAns, setReadingAns)}
          </Box>
        )}

        {/* Etapa 3: Listening */}
        {step === 3 && (
          <Box>
            <Box
              sx={{
                p: 2.5,
                mb: 2.5,
                borderRadius: 2.5,
                bgcolor: isDark ? 'rgba(251, 191, 36, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="subtitle2" sx={{ color: amberText, fontWeight: 700 }}>
                  Compreensão Auditiva (Listening)
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Ouça o áudio quantas vezes precisar e responda às perguntas abaixo.
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<VolumeUpRoundedIcon />}
                  onClick={() => speechService?.speak(exam.listening.audioScript, 0.85)}
                  sx={{ bgcolor: '#f59e0b', color: '#ffffff', fontWeight: 700 }}
                >
                  Ouvir Normal
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => speechService?.speak(exam.listening.audioScript, 0.62)}
                  sx={{ borderColor: 'rgba(245,158,11,0.5)', color: amberText }}
                >
                  🐢 Mais Lento
                </Button>
              </Box>
            </Box>
            {renderMcqList(exam.listening.questions, listeningAns, setListeningAns)}
          </Box>
        )}

        {/* Etapa 4: Writing & Speaking */}
        {step === 4 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Writing */}
            <Box
              sx={{
                p: 2.5,
                borderRadius: 2.5,
                bgcolor: surfaceInset,
                border: `1px solid ${border}`,
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: primary, mb: 0.75 }}>
                Writing (12,5%)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {exam.writing.prompt}
              </Typography>
              <TextField
                multiline
                rows={4}
                fullWidth
                placeholder="Write your response in English here..."
                value={writingText}
                onChange={(e) => setWritingText(e.target.value)}
              />
              <Typography variant="caption" sx={{ color: countWords(writingText) >= exam.writing.minWords ? greenText : 'text.secondary', mt: 0.75, display: 'block', fontWeight: 600 }}>
                Palavras: {countWords(writingText)} / {exam.writing.minWords} mínimo
              </Typography>
            </Box>

            {/* Speaking */}
            <Box
              sx={{
                p: 2.5,
                borderRadius: 2.5,
                bgcolor: surfaceInset,
                border: `1px solid ${border}`,
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: greenText, mb: 0.75 }}>
                Speaking (12,5%)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                {exam.speaking.prompt}
              </Typography>
              <Box
                sx={{
                  p: 1.75,
                  mb: 2,
                  borderRadius: 2,
                  bgcolor: primaryBg,
                  border: `1px solid ${isDark ? 'rgba(129, 140, 248, 0.3)' : 'rgba(79, 70, 229, 0.22)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  “{exam.speaking.targetSentence}”
                </Typography>
                <Button
                  size="small"
                  startIcon={<VolumeUpRoundedIcon />}
                  onClick={() => speechService?.speak(exam.speaking.targetSentence, 0.82)}
                  sx={{ color: primary, flexShrink: 0 }}
                >
                  Ouvir
                </Button>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, mb: 1.5 }}>
                {!isRecording ? (
                  <Button
                    variant="contained"
                    startIcon={<MicRoundedIcon />}
                    onClick={startSpeaking}
                    sx={{ bgcolor: '#10b981', color: '#ffffff', fontWeight: 700 }}
                  >
                    Gravar fala em inglês
                  </Button>
                ) : (
                  <Button variant="contained" color="error" startIcon={<StopRoundedIcon />} onClick={stopSpeaking}>
                    Parar gravação...
                  </Button>
                )}
              </Box>

              {micNote && (
                <Typography variant="caption" sx={{ color: amberText, display: 'block', mb: 1 }}>
                  {micNote}
                </Typography>
              )}

              <TextField
                size="small"
                fullWidth
                label="Transcrição da sua fala"
                placeholder="Fale no microfone ou digite a frase falada..."
                value={speakingTranscript}
                onChange={(e) => setSpeakingTranscript(e.target.value)}
              />
            </Box>
          </Box>
        )}

        {/* Navegação entre etapas */}
        <Box sx={{ mt: 3.5, pt: 2.5, borderTop: `1px solid ${border}`, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button
            variant="outlined"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            sx={{ borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.2)', color: 'text.primary' }}
          >
            Etapa anterior
          </Button>

          {step < 4 ? (
            <Button
              variant="contained"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              sx={{ px: 3, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: '#fff' }}
            >
              Próxima etapa →
            </Button>
          ) : (
            <Button
              variant="contained"
              size="large"
              startIcon={<CheckCircleRoundedIcon />}
              onClick={evaluateExam}
              sx={{ px: 3.5, background: 'linear-gradient(135deg, #f59e0b, #ea580c)', color: '#ffffff', fontWeight: 800 }}
            >
              Finalizar e gerar boletim
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}
