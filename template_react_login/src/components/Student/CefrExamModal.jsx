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
          <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ color: '#94a3b8' }}>
            Voltar ao Nível {exam.code}
          </Button>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ReplayRoundedIcon />}
              onClick={handleRetry}
              sx={{ borderColor: 'rgba(255,255,255,0.15)', color: '#cbd5e1' }}
            >
              Refazer simulado
            </Button>
            <Button
              size="small"
              variant="contained"
              startIcon={<PrintRoundedIcon />}
              onClick={() => window.print()}
              sx={{ bgcolor: '#14b8a6', color: '#041214', '&:hover': { bgcolor: '#2dd4bf' } }}
            >
              Imprimir / Salvar PDF
            </Button>
          </Box>
        </Box>

        <Card
          sx={{
            p: { xs: 3, sm: 5 },
            textAlign: 'center',
            background:
              'radial-gradient(circle at 50% 0%, rgba(20, 184, 166, 0.16), transparent 60%), linear-gradient(160deg, #0b131e 0%, #0f1b29 100%)',
            border: '2px solid rgba(45, 212, 191, 0.45)',
            borderRadius: 4,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.25, mb: 2 }}>
            <Box component="img" src="/wiseenglish_logo.svg" alt="WiseEnglish" sx={{ width: 36, height: 36, borderRadius: '8px' }} />
            <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
              Wise<span style={{ color: '#2dd4bf' }}>English</span>
            </Typography>
          </Box>

          <Typography variant="overline" sx={{ color: '#fbbf24', letterSpacing: '0.2em', fontWeight: 800 }}>
            Certificado Internacional de Proficiência CEFR
          </Typography>

          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 2 }}>
            Certificamos que
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#f8fafc', mt: 0.75, mb: 1.5 }}>
            {studentName || 'Aluno WiseEnglish'}
          </Typography>

          <Typography variant="body1" sx={{ color: '#cbd5e1', maxWidth: 560, mx: 'auto', lineHeight: 1.7 }}>
            concluiu todas as atividades e foi aprovado(a) na avaliação internacional em 5 competências do{' '}
            <strong style={{ color: '#2dd4bf' }}>Nível {certToDisplay.level} (CEFR)</strong> com nota ponderada de{' '}
            <strong style={{ color: '#fbbf24' }}>{certToDisplay.score.toFixed(1)} / 10.0</strong>.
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
                    bgcolor: 'rgba(8, 12, 18, 0.55)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block' }}>
                    {SKILL_WEIGHTS[key]?.label}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: SKILL_WEIGHTS[key]?.color }}>
                    {val}%
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          <Divider sx={{ my: 3.5, borderColor: 'rgba(255,255,255,0.1)' }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="caption" sx={{ color: '#64748b', display: 'block' }}>Data de emissão</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#e2e8f0' }}>{certToDisplay.date}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: '#64748b', display: 'block' }}>Referência</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#5eead4' }}>CEFR {certToDisplay.level}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: '#64748b', display: 'block' }}>Código de Verificação</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#e2e8f0', fontFamily: 'monospace' }}>{certToDisplay.code}</Typography>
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
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ mb: 2, color: '#94a3b8' }}>
          Voltar ao Nível {exam.code}
        </Button>

        <Card sx={{ p: { xs: 2.5, sm: 4 }, bgcolor: '#0f1722', color: '#f8fafc', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
            <Box>
              <Typography variant="overline" sx={{ color: report.passed ? '#4ade80' : '#fbbf24', fontWeight: 800 }}>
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
                sx={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)', color: '#041214', fontWeight: 800 }}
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
              sx={{ mb: 3, borderRadius: 2.5, bgcolor: 'rgba(245,158,11,0.12)', color: '#fde68a' }}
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
                    bgcolor: 'rgba(8, 12, 18, 0.65)',
                    border: `1px solid ${isWeak ? 'rgba(248,113,113,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {meta.label} <span style={{ color: '#64748b', fontWeight: 400 }}>({meta.weight}%)</span>
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: isWeak ? '#f87171' : meta.color }}>
                      {pct}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      height: 6,
                      borderRadius: 99,
                      bgcolor: 'rgba(255,255,255,0.08)',
                      '& .MuiLinearProgress-bar': { bgcolor: isWeak ? '#f87171' : meta.color, borderRadius: 99 },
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
                sx={{ bgcolor: 'rgba(34,197,94,0.14)', color: '#86efac', fontWeight: 600 }}
              />
            )}
            {report.weakSkills.length > 0 && (
              <Chip
                size="small"
                label={`Reforçar: ${report.weakSkills.join(', ')}`}
                sx={{ bgcolor: 'rgba(248,113,113,0.14)', color: '#fca5a5', fontWeight: 600 }}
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
            bgcolor: 'rgba(8, 12, 18, 0.65)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Typography variant="body1" sx={{ fontWeight: 600, color: '#f8fafc', mb: 1.5 }}>
            <span style={{ color: '#2dd4bf', marginRight: 6 }}>{idx + 1}.</span>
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
                    borderColor: selected ? '#14b8a6' : 'rgba(255,255,255,0.1)',
                    bgcolor: selected ? 'rgba(20,184,166,0.16)' : 'transparent',
                    color: '#f8fafc',
                    '&:hover': { borderColor: '#2dd4bf' },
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
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={onClose} sx={{ color: '#94a3b8' }}>
          Voltar ao Nível {exam.code}
        </Button>
        <Chip
          size="small"
          label={`Aprovação: ≥ 8.0/10 (mín. ${exam.minPerSkill}% por habilidade)`}
          sx={{ bgcolor: 'rgba(251, 191, 36, 0.14)', color: '#fcd34d', fontWeight: 700 }}
        />
      </Box>

      <Card sx={{ p: { xs: 2.5, sm: 4 }, bgcolor: '#0f1722', color: '#f8fafc', border: '1px solid rgba(255,255,255,0.08)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 0.5 }}>
          <EmojiEventsRoundedIcon sx={{ color: '#fbbf24' }} />
          <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
            {exam.title}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2.5 }}>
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
                bgcolor: step === idx ? '#14b8a6' : 'rgba(255,255,255,0.06)',
                color: step === idx ? '#041214' : '#cbd5e1',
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
                bgcolor: 'rgba(139, 92, 246, 0.08)',
                border: '1px solid rgba(167, 139, 250, 0.25)',
              }}
            >
              <Typography variant="caption" sx={{ color: '#c4b5fd', fontWeight: 700, display: 'block', mb: 1 }}>
                TEXTO DE INTERPRETAÇÃO (READING)
              </Typography>
              <Typography variant="body1" sx={{ color: '#f1f5f9', lineHeight: 1.75 }}>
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
                bgcolor: 'rgba(251, 191, 36, 0.08)',
                border: '1px solid rgba(251, 191, 36, 0.25)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fcd34d', fontWeight: 700 }}>
                  Compreensão Auditiva (Listening)
                </Typography>
                <Typography variant="caption" sx={{ color: '#cbd5e1' }}>
                  Ouça o áudio quantas vezes precisar e responda às perguntas abaixo.
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<VolumeUpRoundedIcon />}
                  onClick={() => speechService?.speak(exam.listening.audioScript, 0.85)}
                  sx={{ bgcolor: '#fbbf24', color: '#041214', fontWeight: 700 }}
                >
                  Ouvir Normal
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => speechService?.speak(exam.listening.audioScript, 0.62)}
                  sx={{ borderColor: 'rgba(251,191,36,0.45)', color: '#fcd34d' }}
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
                bgcolor: 'rgba(8, 12, 18, 0.65)',
                border: '1px solid rgba(244, 114, 182, 0.25)',
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#f472b6', mb: 0.75 }}>
                Writing (12,5%)
              </Typography>
              <Typography variant="body2" sx={{ color: '#cbd5e1', mb: 2 }}>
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
              <Typography variant="caption" sx={{ color: countWords(writingText) >= exam.writing.minWords ? '#4ade80' : '#94a3b8', mt: 0.75, display: 'block' }}>
                Palavras: {countWords(writingText)} / {exam.writing.minWords} mínimo
              </Typography>
            </Box>

            {/* Speaking */}
            <Box
              sx={{
                p: 2.5,
                borderRadius: 2.5,
                bgcolor: 'rgba(8, 12, 18, 0.65)',
                border: '1px solid rgba(52, 211, 153, 0.25)',
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#34d399', mb: 0.75 }}>
                Speaking (12,5%)
              </Typography>
              <Typography variant="body2" sx={{ color: '#cbd5e1', mb: 1.5 }}>
                {exam.speaking.prompt}
              </Typography>
              <Box
                sx={{
                  p: 1.75,
                  mb: 2,
                  borderRadius: 2,
                  bgcolor: 'rgba(20, 184, 166, 0.1)',
                  border: '1px solid rgba(45, 212, 191, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                  “{exam.speaking.targetSentence}”
                </Typography>
                <Button
                  size="small"
                  startIcon={<VolumeUpRoundedIcon />}
                  onClick={() => speechService?.speak(exam.speaking.targetSentence, 0.82)}
                  sx={{ color: '#5eead4', flexShrink: 0 }}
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
                    sx={{ bgcolor: '#10b981', color: '#041214', fontWeight: 700 }}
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
                <Typography variant="caption" sx={{ color: '#fbbf24', display: 'block', mb: 1 }}>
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
        <Box sx={{ mt: 3.5, pt: 2.5, borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button
            variant="outlined"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            sx={{ borderColor: 'rgba(255,255,255,0.14)', color: '#cbd5e1' }}
          >
            Etapa anterior
          </Button>

          {step < 4 ? (
            <Button
              variant="contained"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              sx={{ px: 3, background: 'linear-gradient(135deg, #0f766e, #14b8a6)', color: '#fff' }}
            >
              Próxima etapa →
            </Button>
          ) : (
            <Button
              variant="contained"
              size="large"
              startIcon={<CheckCircleRoundedIcon />}
              onClick={evaluateExam}
              sx={{ px: 3.5, background: 'linear-gradient(135deg, #d97706, #f59e0b)', color: '#041214', fontWeight: 800 }}
            >
              Finalizar e gerar boletim
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}
