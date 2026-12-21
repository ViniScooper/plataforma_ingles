import { useState, useEffect, useContext, useMemo } from 'react';
import {
  Box,
  Button,
  Card,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  LinearProgress,
  TextField,
  InputAdornment,
  ThemeProvider,
  createTheme,
  IconButton,
  Divider,
  Tooltip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import SlideshowRoundedIcon from '@mui/icons-material/SlideshowRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../utils/apiClient';
import ExerciseCard from '../components/Student/ExerciseCard';
import ModuleSlideDeck from '../components/Student/ModuleSlideDeck';
import CefrExamModal from '../components/Student/CefrExamModal';
import VocabularyReadingHub from '../components/Student/VocabularyReadingHub';
import {
  CEFR_MODULES,
  CEFR_LESSONS_MAP,
  getSlidesForCefrLesson,
  getCefrModuleForExercise,
  getCefrLessonForExercise,
} from '../data/cefrCatalog';

const wiseTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#14b8a6',
      light: '#2dd4bf',
      dark: '#0f766e',
      contrastText: '#041214',
    },
    secondary: {
      main: '#0ea5e9',
    },
    success: {
      main: '#22c55e',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#f87171',
    },
    background: {
      default: '#080c12',
      paper: '#0f1722',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    button: { fontWeight: 600, textTransform: 'none' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(15, 23, 34, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: 'rgba(8, 12, 18, 0.7)',
            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
            '&:hover fieldset': { borderColor: 'rgba(20, 184, 166, 0.45)' },
            '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
          },
        },
      },
    },
  },
});

const TYPE_META = {
  quiz: { label: 'Quiz', color: '#2dd4bf' },
  writing: { label: 'Escrita', color: '#38bdf8' },
  'true-false': { label: 'V ou F', color: '#a78bfa' },
  'sentence-order': { label: 'Frases', color: '#fbbf24' },
  matching: { label: 'Relacionar', color: '#f472b6' },
  flashcards: { label: 'Flashcards', color: '#34d399' },
  speaking: { label: 'Pronúncia', color: '#60a5fa' },
  'gap-fill': { label: 'Completar', color: '#fb923c' },
  text: { label: 'Leitura', color: '#94a3b8' },
};

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function StudentPage() {
  const { user, logout } = useContext(AuthContext);

  const [assignedExercises, setAssignedExercises] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [streak, setStreak] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Navigation: 'modules' | 'progress'
  const [activeTab, setActiveTab] = useState('modules');
  // Selected module: null (grid of CEFR levels) | 'a1' | 'a2' | 'b1' | 'b2'
  const [selectedModule, setSelectedModule] = useState(null);
  // Selected lesson inside module
  const [selectedLessonId, setSelectedLessonId] = useState('a1-l1');
  // Filter: 'all' | 'pending' | 'completed'
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Focused study mode
  const [activeExerciseEntry, setActiveExerciseEntry] = useState(null);
  // Active slide deck lesson (null | lesson object)
  const [activeSlideLesson, setActiveSlideLesson] = useState(null);
  // Active CEFR certification exam level (null | 'a1'..'c2')
  const [activeExamLevel, setActiveExamLevel] = useState(null);
  const [certifications, setCertifications] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_cefr_certs_${user?.id || 'guest'}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handlePassCertification = (levelId, certData) => {
    const updated = { ...certifications, [levelId]: certData };
    setCertifications(updated);
    try {
      localStorage.setItem(`wise_cefr_certs_${user?.id || 'guest'}`, JSON.stringify(updated));
    } catch {}
  };
  const [completedSlidesMap, setCompletedSlidesMap] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_cefr_slides_done_${user?.id || 'guest'}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleOpenModule = (modId) => {
    setSelectedModule(modId);
    const firstLesson = (CEFR_LESSONS_MAP[modId] || CEFR_LESSONS_MAP.a1)[0];
    setSelectedLessonId(firstLesson.id);
    setStatusFilter('all');
    setSearchTerm('');
  };

  const handleFinishLessonSlides = (lessonId) => {
    const updated = { ...completedSlidesMap, [lessonId]: true };
    setCompletedSlidesMap(updated);
    try {
      localStorage.setItem(`wise_cefr_slides_done_${user?.id || 'guest'}`, JSON.stringify(updated));
    } catch {}
    setActiveSlideLesson(null);
    setSelectedLessonId(lessonId);
    const firstPendingInLesson = assignedExercises.find(
      (p) => p.status !== 'completed' && getCefrLessonForExercise(p) === lessonId
    );
    if (firstPendingInLesson) {
      setActiveExerciseEntry(firstPendingInLesson);
    }
  };

  const loadData = async (silent = false) => {
    if (!user?.id) return;
    try {
      if (!silent) setLoading(true);
      setError('');
      const [progRes, attRes, userRes] = await Promise.all([
        apiClient.get(`/progress/${user.id}`),
        apiClient.get(`/attendance/${user.id}`),
        apiClient.get(`/users/${user.id}`),
      ]);
      const progress = Array.isArray(progRes.data) ? progRes.data : [];
      setAssignedExercises(progress);
      setAttendanceRecords(Array.isArray(attRes.data) ? attRes.data : []);
      setStreak(userRes.data?.streak || 0);

      // Keep active focus exercise synced if open
      setActiveExerciseEntry((prev) => {
        if (!prev) return null;
        return progress.find((p) => p.id === prev.id || p.exercise?.id === prev.exercise?.id) || prev;
      });
    } catch (err) {
      setError('Não foi possível carregar suas atividades. Tente atualizar a página.');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?.id]);

  const totalCount = assignedExercises.length;
  const completedList = useMemo(
    () => assignedExercises.filter((p) => p.status === 'completed'),
    [assignedExercises]
  );
  const pendingList = useMemo(
    () => assignedExercises.filter((p) => p.status !== 'completed'),
    [assignedExercises]
  );
  const completedCount = completedList.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const nextPending = pendingList[0] || null;

  const averageAccuracy = useMemo(() => {
    const scored = completedList.filter((p) => p.totalQuestions > 0);
    if (scored.length === 0) return null;
    const sum = scored.reduce((acc, p) => acc + (p.score / p.totalQuestions) * 100, 0);
    return Math.round(sum / scored.length);
  }, [completedList]);

  const currentModuleObj = useMemo(
    () => CEFR_MODULES.find((m) => m.id === selectedModule) || null,
    [selectedModule]
  );

  const currentModuleLessons = useMemo(
    () => (selectedModule ? CEFR_LESSONS_MAP[selectedModule] || CEFR_LESSONS_MAP.a1 : CEFR_LESSONS_MAP.a1),
    [selectedModule]
  );

  const currentModuleExercises = useMemo(
    () => (selectedModule ? assignedExercises.filter((p) => getCefrModuleForExercise(p) === selectedModule) : assignedExercises),
    [assignedExercises, selectedModule]
  );

  const currentModuleCompleted = useMemo(
    () => currentModuleExercises.filter((p) => p.status === 'completed').length,
    [currentModuleExercises]
  );

  const currentModulePercent = currentModuleExercises.length > 0
    ? Math.round((currentModuleCompleted / currentModuleExercises.length) * 100)
    : 0;

  const filteredExercises = useMemo(() => {
    let list = currentModuleExercises;
    if (selectedLessonId !== 'all') {
      list = list.filter((p) => getCefrLessonForExercise(p) === selectedLessonId);
    }
    if (statusFilter === 'pending') list = list.filter((p) => p.status !== 'completed');
    if (statusFilter === 'completed') list = list.filter((p) => p.status === 'completed');

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          (p.exercise?.title || '').toLowerCase().includes(q) ||
          (p.exercise?.level || '').toLowerCase().includes(q) ||
          (TYPE_META[p.exercise?.type]?.label || p.exercise?.type || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [currentModuleExercises, selectedLessonId, statusFilter, searchTerm]);

  const currentLessonObj = useMemo(
    () => currentModuleLessons.find((l) => l.id === selectedLessonId) || currentModuleLessons[0],
    [currentModuleLessons, selectedLessonId]
  );

  const currentLessonPending = useMemo(
    () => currentModuleExercises.find((p) => p.status !== 'completed' && getCefrLessonForExercise(p) === currentLessonObj.id),
    [currentModuleExercises, currentLessonObj]
  );

  const handleExerciseComplete = async () => {
    await loadData(true);
  };

  const handleRedoExercise = async (entry) => {
    if (!window.confirm('Deseja refazer esta atividade? Seu resultado anterior será limpo.')) return;
    try {
      await apiClient.put('/progress/status', {
        userId: user.id,
        exerciseId: entry.exercise.id,
        status: 'assigned',
        score: 0,
        totalQuestions: 0,
        result: null,
      });
      await loadData(true);
      setActiveExerciseEntry((prev) => (prev ? { ...prev, status: 'assigned', score: 0, totalQuestions: 0, result: null } : null));
    } catch (err) {
      setError('Erro ao reiniciar atividade: ' + (err.response?.data?.error || err.message));
    }
  };

  const firstName = (user?.name || 'Aluno').split(' ')[0];

  const renderCompletedSummary = (entry) => {
    const questions = entry.exercise?.content?.questions;
    const answers = entry.result?.answers || {};

    return (
      <Box>
        <Alert
          severity={
            entry.exercise?.type === 'writing' || entry.totalQuestions === 0
              ? 'success'
              : entry.score === entry.totalQuestions
              ? 'success'
              : entry.score >= entry.totalQuestions / 2
              ? 'warning'
              : 'error'
          }
          sx={{
            mb: 3,
            borderRadius: 2.5,
            bgcolor: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.25)',
            color: '#e2e8f0',
          }}
        >
          {entry.exercise?.type === 'writing'
            ? 'Texto enviado com sucesso para o professor.'
            : entry.totalQuestions > 0
            ? `Atividade concluída — você acertou ${entry.score} de ${entry.totalQuestions} (${Math.round(
                (entry.score / entry.totalQuestions) * 100
              )}%).`
            : 'Atividade concluída com sucesso!'}
        </Alert>

        {entry.exercise?.type === 'writing' && entry.result?.text && (
          <Box
            sx={{
              p: 2.5,
              borderRadius: 2.5,
              bgcolor: 'rgba(8, 12, 18, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              mb: 3,
            }}
          >
            <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mb: 1 }}>
              Sua resposta enviada
            </Typography>
            <Typography variant="body2" sx={{ color: '#f1f5f9', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
              {entry.result.text}
            </Typography>
          </Box>
        )}

        {Array.isArray(questions) && questions.length > 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
            {questions.map((q, idx) => {
              const studentAns = answers[idx];
              const isRight = studentAns && String(studentAns).trim().toLowerCase() === String(q.correct || '').trim().toLowerCase();
              return (
                <Box
                  key={idx}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: 'rgba(8, 12, 18, 0.55)',
                    border: `1px solid ${isRight ? 'rgba(34,197,94,0.28)' : 'rgba(248,113,113,0.28)'}`,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#f8fafc', mb: 0.75 }}>
                    {idx + 1}. {q.question || q.q}
                  </Typography>
                  <Typography variant="caption" sx={{ color: isRight ? '#4ade80' : '#fca5a5', display: 'block' }}>
                    Sua resposta: {studentAns || '—'}
                  </Typography>
                  {!isRight && q.correct && (
                    <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.25 }}>
                      Correta: {q.correct}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            startIcon={<ReplayRoundedIcon />}
            onClick={() => handleRedoExercise(entry)}
            sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#cbd5e1' }}
          >
            Refazer atividade
          </Button>
          <Button variant="contained" onClick={() => setActiveExerciseEntry(null)}>
            Voltar às atividades
          </Button>
        </Box>
      </Box>
    );
  };

  return (
    <ThemeProvider theme={wiseTheme}>
      <Box
        sx={{
          minHeight: '100dvh',
          background:
            'radial-gradient(600px circle at 10% 0%, rgba(20, 184, 166, 0.08), transparent 55%), radial-gradient(500px circle at 90% 100%, rgba(14, 165, 233, 0.07), transparent 55%), #080c12',
          color: '#f8fafc',
          pb: 8,
        }}
      >
        {/* Topbar limpa */}
        <Box
          component="header"
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            bgcolor: 'rgba(8, 12, 18, 0.82)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
          }}
        >
          <Box
            sx={{
              maxWidth: 1000,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            {/* Marca WiseEnglish */}
            <Box
              onClick={() => {
                setActiveExerciseEntry(null);
                setActiveSlideLesson(null);
                setActiveExamLevel(null);
                setSelectedModule(null);
                setActiveTab('modules');
              }}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, cursor: 'pointer' }}
            >
              <Box
                component="img"
                src="/wiseenglish_logo.svg"
                alt="WiseEnglish"
                sx={{ width: 32, height: 32, borderRadius: '8px' }}
              />
              <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em', color: '#f8fafc' }}>
                Wise<span style={{ color: '#2dd4bf' }}>English</span>
              </Typography>
            </Box>

            {/* Indicadores discretos + usuário simples + sair */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
              <Chip
                icon={<LocalFireDepartmentRoundedIcon sx={{ fontSize: 16, color: '#fb923c !important' }} />}
                label={`${streak}d`}
                size="small"
                sx={{
                  bgcolor: 'rgba(251, 146, 60, 0.1)',
                  color: '#fdba74',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                  fontWeight: 600,
                }}
              />
              <Chip
                label={`${progressPercent}%`}
                size="small"
                sx={{
                  bgcolor: 'rgba(20, 184, 166, 0.12)',
                  color: '#5eead4',
                  border: '1px solid rgba(20, 184, 166, 0.22)',
                  fontWeight: 600,
                  display: { xs: 'none', sm: 'inline-flex' },
                }}
              />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 0.5 }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    bgcolor: 'rgba(20, 184, 166, 0.16)',
                    border: '1px solid rgba(45, 212, 191, 0.3)',
                    color: '#5eead4',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {getInitials(user?.name)}
                </Box>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: '#e2e8f0', display: { xs: 'none', sm: 'block' } }}
                >
                  {firstName}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={logout}
                title="Sair"
                sx={{
                  color: '#94a3b8',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 2,
                  '&:hover': { color: '#fca5a5', borderColor: 'rgba(248,113,113,0.35)' },
                }}
              >
                <LogoutRoundedIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* Conteúdo Principal */}
        <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 1.5, sm: 3 }, pt: { xs: 2.5, sm: 4 }, overflowX: 'hidden' }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
              <CircularProgress size={34} />
            </Box>
          ) : activeExamLevel ? (
            /* ==================== SIMULADO & CERTIFICADO CEFR ==================== */
            <CefrExamModal
              levelId={activeExamLevel}
              studentName={user?.name}
              existingCert={certifications[activeExamLevel] || null}
              onClose={() => setActiveExamLevel(null)}
              onPassCertification={handlePassCertification}
            />
          ) : activeSlideLesson ? (
            /* ==================== SLIDES INTERATIVOS DA LIÇÃO ==================== */
            <ModuleSlideDeck
              title={`Lição ${activeSlideLesson.number}: ${activeSlideLesson.title}`}
              slides={getSlidesForCefrLesson(activeSlideLesson.id)}
              onClose={() => setActiveSlideLesson(null)}
              onFinishSlides={() => handleFinishLessonSlides(activeSlideLesson.id)}
            />
          ) : activeExerciseEntry ? (
            /* ==================== MODO ESTUDO FOCADO ==================== */
            <Box sx={{ maxWidth: 780, mx: 'auto' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  mb: 2.5,
                }}
              >
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={() => setActiveExerciseEntry(null)}
                  sx={{ color: '#94a3b8', px: 1, '&:hover': { color: '#f8fafc', bgcolor: 'rgba(255,255,255,0.04)' } }}
                >
                  Voltar às atividades
                </Button>
                <Chip
                  size="small"
                  label={TYPE_META[activeExerciseEntry.exercise?.type]?.label || activeExerciseEntry.exercise?.type}
                  sx={{
                    bgcolor: 'rgba(20, 184, 166, 0.12)',
                    color: '#5eead4',
                    border: '1px solid rgba(20, 184, 166, 0.25)',
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Card sx={{ p: { xs: 1.75, sm: 3.5 } }}>
                <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em', mb: 0.5, fontSize: { xs: '1.1rem', sm: '1.35rem' } }}>
                  {activeExerciseEntry.exercise?.title}
                </Typography>
                <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mb: 3 }}>
                  Nível: {activeExerciseEntry.exercise?.level || 'Geral'}
                </Typography>

                {activeExerciseEntry.status === 'completed' ? (
                  renderCompletedSummary(activeExerciseEntry)
                ) : (
                  <ExerciseCard
                    exercise={{ ...(activeExerciseEntry.exercise || {}), userId: user?.id }}
                    onComplete={handleExerciseComplete}
                  />
                )}
              </Card>
            </Box>
          ) : selectedModule && currentModuleObj ? (
            /* ==================== DENTRO DO MÓDULO SELECIONADO (B1 / B2 / B3) ==================== */
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={() => setSelectedModule(null)}
                  sx={{ color: '#94a3b8', px: 1, '&:hover': { color: '#f8fafc', bgcolor: 'rgba(255,255,255,0.04)' } }}
                >
                  Voltar aos módulos
                </Button>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>
                  {currentModuleObj.code} • {currentModuleCompleted} de {currentModuleExercises.length} atividades concluídas ({currentModulePercent}%)
                </Typography>
              </Box>

              {/* Seletor visual das Lições do Nível CEFR */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr 1fr',
                    sm: 'repeat(3, 1fr)',
                    md: `repeat(${Math.min(currentModuleLessons.length, 4)}, 1fr)`,
                  },
                  gap: 1.25,
                  mb: 3,
                }}
              >
                {currentModuleLessons.map((lesson) => {
                  const isSelected = selectedLessonId === lesson.id;
                  const lessonEx = currentModuleExercises.filter((p) => getCefrLessonForExercise(p) === lesson.id);
                  const lessonDone = lessonEx.filter((p) => p.status === 'completed').length;
                  const allLessonDone = lessonEx.length > 0 && lessonDone === lessonEx.length;

                  return (
                    <Card
                      key={lesson.id}
                      onClick={() => {
                        setSelectedLessonId(lesson.id);
                        setStatusFilter('all');
                      }}
                      sx={{
                        p: 1.5,
                        cursor: 'pointer',
                        borderRadius: 3,
                        bgcolor: isSelected ? `${lesson.accent}22` : 'rgba(15, 23, 34, 0.78)',
                        border: isSelected
                          ? `1px solid ${lesson.accent}`
                          : '1px solid rgba(255, 255, 255, 0.07)',
                        transition: 'all 0.18s',
                        '&:hover': { borderColor: `${lesson.accent}88` },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: isSelected ? lesson.accent : '#94a3b8' }}>
                          Lição {lesson.number}
                        </Typography>
                        {allLessonDone && <CheckCircleRoundedIcon sx={{ fontSize: 15, color: '#22c55e' }} />}
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          fontWeight: 600,
                          color: '#f8fafc',
                          lineHeight: 1.3,
                          minHeight: 32,
                        }}
                      >
                        {lesson.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.68rem', mt: 0.5, display: 'block' }}>
                        {lessonDone}/{lessonEx.length} feitas
                      </Typography>
                    </Card>
                  );
                })}
              </Box>

              {/* Card de Destaque da Lição Selecionada (Passo 1: Slides + Passo 2: Praticar) */}
              <Card
                sx={{
                  p: { xs: 2.5, sm: 3.5 },
                  mb: 3,
                  background:
                    'linear-gradient(135deg, rgba(15, 23, 34, 0.95) 0%, rgba(15, 36, 44, 0.85) 100%)',
                  border: `1px solid ${currentLessonObj.accent}44`,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { xs: 'flex-start', md: 'center' },
                    justifyContent: 'space-between',
                    gap: 2.5,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        size="small"
                        label={`${currentModuleObj.code} • Lição ${currentLessonObj.number}`}
                        sx={{
                          height: 22,
                          fontWeight: 700,
                          bgcolor: `${currentLessonObj.accent}22`,
                          color: currentLessonObj.accent,
                        }}
                      />
                      {completedSlidesMap[currentLessonObj.id] && (
                        <Chip
                          size="small"
                          icon={<CheckCircleRoundedIcon sx={{ fontSize: 14, color: '#4ade80 !important' }} />}
                          label="Slides concluídos"
                          sx={{
                            height: 22,
                            fontWeight: 600,
                            bgcolor: 'rgba(34, 197, 94, 0.12)',
                            color: '#86efac',
                          }}
                        />
                      )}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.02em', mt: 1 }}>
                      {currentLessonObj.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.5 }}>
                      {currentLessonObj.subtitle}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, flexShrink: 0 }}>
                    <Button
                      variant={completedSlidesMap[currentLessonObj.id] ? 'outlined' : 'contained'}
                      startIcon={<SlideshowRoundedIcon />}
                      onClick={() => setActiveSlideLesson(currentLessonObj)}
                      sx={
                        completedSlidesMap[currentLessonObj.id]
                          ? { borderColor: 'rgba(45, 212, 191, 0.35)', color: '#5eead4' }
                          : {
                              px: 2.5,
                              background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
                              color: '#ffffff',
                              '&:hover': { background: 'linear-gradient(135deg, #115e59, #0d9488)' },
                            }
                      }
                    >
                      {completedSlidesMap[currentLessonObj.id]
                        ? `Rever ${currentLessonObj.slidesCount} slides`
                        : `Passo 1: Ver ${currentLessonObj.slidesCount} slides`}
                    </Button>

                    {/* Botão de Simulado de Certificação CEFR (desbloqueia ao concluir 100% do nível) */}
                    {(() => {
                      const hasCert = Boolean(certifications[currentModuleObj.id]);
                      const examUnlocked =
                        hasCert ||
                        (currentModuleExercises.length > 0 &&
                          currentModuleCompleted >= currentModuleExercises.length);

                      return (
                        <Tooltip
                          title={
                            hasCert
                              ? `Certificado CEFR ${currentModuleObj.code} emitido (Nota ${certifications[currentModuleObj.id].score.toFixed(1)})`
                              : examUnlocked
                              ? `Todas as atividades concluídas! Tire nota ≥ 8,0 para ganhar a certificação ${currentModuleObj.code}.`
                              : `Conclua todas as atividades do Nível ${currentModuleObj.code} (${currentModuleCompleted}/${currentModuleExercises.length}) para liberar o Simulado.`
                          }
                        >
                          <span>
                            <Button
                              variant={examUnlocked ? 'contained' : 'outlined'}
                              disabled={!examUnlocked}
                              startIcon={
                                hasCert ? (
                                  <WorkspacePremiumRoundedIcon />
                                ) : examUnlocked ? (
                                  <EmojiEventsRoundedIcon />
                                ) : (
                                  <LockRoundedIcon />
                                )
                              }
                              onClick={() => setActiveExamLevel(currentModuleObj.id)}
                              sx={
                                hasCert
                                  ? {
                                      px: 2.25,
                                      background: 'linear-gradient(135deg, #d97706, #f59e0b)',
                                      color: '#041214',
                                      fontWeight: 700,
                                      '&:hover': { filter: 'brightness(1.08)' },
                                    }
                                  : examUnlocked
                                  ? {
                                      px: 2.25,
                                      background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
                                      color: '#ffffff',
                                      fontWeight: 700,
                                    }
                                  : {
                                      borderColor: 'rgba(255,255,255,0.12)',
                                      color: '#64748b !important',
                                      '&.Mui-disabled': {
                                        borderColor: 'rgba(255,255,255,0.08)',
                                        color: '#64748b',
                                      },
                                    }
                              }
                            >
                              {hasCert
                                ? `Certificado ${currentModuleObj.code}`
                                : examUnlocked
                                ? `Simulado ${currentModuleObj.code}`
                                : `Simulado ${currentModuleObj.code} (${currentModuleCompleted}/${currentModuleExercises.length})`}
                            </Button>
                          </span>
                        </Tooltip>
                      );
                    })()}

                    {currentLessonPending && (
                      <Button
                        variant={completedSlidesMap[currentLessonObj.id] ? 'contained' : 'outlined'}
                        startIcon={<PlayArrowRoundedIcon />}
                        onClick={() => setActiveExerciseEntry(currentLessonPending)}
                        sx={
                          completedSlidesMap[currentLessonObj.id]
                            ? {
                                px: 2.5,
                                background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
                                color: '#ffffff',
                                '&:hover': { background: 'linear-gradient(135deg, #115e59, #0d9488)' },
                              }
                            : { borderColor: 'rgba(255,255,255,0.16)', color: '#e2e8f0' }
                        }
                      >
                        Passo 2: Praticar
                      </Button>
                    )}
                  </Box>
                </Box>

                {/* Barra de progresso do Módulo */}
                <Box sx={{ mt: 3 }}>
                  <LinearProgress
                    variant="determinate"
                    value={currentModulePercent}
                    sx={{
                      height: 6,
                      borderRadius: 99,
                      bgcolor: 'rgba(255,255,255,0.07)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 99,
                        background: `linear-gradient(90deg, ${currentModuleObj.accent}, #2dd4bf)`,
                      },
                    }}
                  />
                </Box>
              </Card>

              {/* Filtros das Atividades da Lição */}
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                  mb: 2.5,
                }}
              >
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {[
                    { key: 'all', label: 'Todas da lição' },
                    { key: 'pending', label: 'Pendentes' },
                    { key: 'completed', label: 'Concluídas' },
                  ].map((f) => (
                    <Chip
                      key={f.key}
                      label={f.label}
                      clickable
                      onClick={() => setStatusFilter(f.key)}
                      sx={{
                        fontWeight: 600,
                        bgcolor: statusFilter === f.key ? '#14b8a6' : 'rgba(15, 23, 34, 0.85)',
                        color: statusFilter === f.key ? '#041214' : '#cbd5e1',
                        border: '1px solid rgba(255,255,255,0.08)',
                        '&:hover': {
                          bgcolor: statusFilter === f.key ? '#2dd4bf' : 'rgba(255,255,255,0.06)',
                        },
                      }}
                    />
                  ))}
                  <Chip
                    label={selectedLessonId === 'all' ? `Mostrando todo o ${currentModuleObj.code}` : `Ver todas do ${currentModuleObj.code}`}
                    clickable
                    onClick={() => setSelectedLessonId(selectedLessonId === 'all' ? currentModuleLessons[0].id : 'all')}
                    sx={{
                      fontWeight: 600,
                      bgcolor: selectedLessonId === 'all' ? 'rgba(56,189,248,0.2)' : 'transparent',
                      color: selectedLessonId === 'all' ? '#7dd3fc' : '#94a3b8',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                </Box>

                <TextField
                  size="small"
                  placeholder="Buscar atividade..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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

              {filteredExercises.length === 0 ? (
                <Card sx={{ p: 5, textAlign: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#94a3b8' }}>
                    Nenhuma atividade encontrada neste filtro.
                  </Typography>
                </Card>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {filteredExercises.map((entry) => {
                    const isDone = entry.status === 'completed';
                    const typeInfo = TYPE_META[entry.exercise?.type] || { label: entry.exercise?.type || 'Atividade', color: '#94a3b8' };

                    return (
                      <Card
                        key={entry.id}
                        onClick={() => setActiveExerciseEntry(entry)}
                        sx={{
                          p: 2.25,
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: { xs: 'column', sm: 'row' },
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          justifyContent: 'space-between',
                          gap: 2,
                          transition: 'border-color 0.2s, transform 0.15s',
                          '&:hover': {
                            borderColor: 'rgba(45, 212, 191, 0.4)',
                            transform: 'translateY(-1px)',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.75 }}>
                          {isDone ? (
                            <CheckCircleRoundedIcon sx={{ color: '#22c55e', mt: 0.25 }} />
                          ) : (
                            <RadioButtonUncheckedRoundedIcon sx={{ color: '#475569', mt: 0.25 }} />
                          )}
                          <Box>
                            <Typography sx={{ fontWeight: 600, fontSize: '0.98rem', color: '#f8fafc' }}>
                              {entry.exercise?.title || 'Atividade sem título'}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.75, flexWrap: 'wrap' }}>
                              <Chip
                                size="small"
                                label={typeInfo.label}
                                sx={{
                                  height: 22,
                                  fontSize: '0.72rem',
                                  fontWeight: 600,
                                  bgcolor: 'rgba(255,255,255,0.05)',
                                  color: typeInfo.color,
                                }}
                              />
                              {entry.exercise?.level && (
                                <Typography variant="caption" sx={{ color: '#64748b' }}>
                                  {entry.exercise.level}
                                </Typography>
                              )}
                              {isDone && entry.totalQuestions > 0 && (
                                <Typography variant="caption" sx={{ color: '#4ade80', fontWeight: 600 }}>
                                  • Nota: {entry.score}/{entry.totalQuestions}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </Box>

                        <Button
                          size="small"
                          variant={isDone ? 'outlined' : 'contained'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveExerciseEntry(entry);
                          }}
                          sx={{
                            flexShrink: 0,
                            px: 2,
                            ...(isDone
                              ? { borderColor: 'rgba(255,255,255,0.14)', color: '#cbd5e1' }
                              : { bgcolor: '#14b8a6', color: '#041214', '&:hover': { bgcolor: '#2dd4bf' } }),
                          }}
                        >
                          {isDone ? 'Ver resultado' : 'Fazer'}
                        </Button>
                      </Card>
                    );
                  })}
                </Box>
              )}
            </Box>
          ) : (
            /* ==================== TELA INICIAL: TRILHA INTERNACIONAL CEFR (A1 → C2) ==================== */
            <>
              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" sx={{ color: '#2dd4bf', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Padrão Internacional CEFR • Cambridge / IELTS / TOEFL
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.02em', mt: 0.5 }}>
                  Olá, {firstName} — sua trilha de A1 até C2
                </Typography>
                <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.5 }}>
                  Evolua em Listening, Speaking, Reading e Writing seguindo a classificação internacional de proficiência.
                </Typography>
              </Box>

              {/* Navegação de 3 abas limpas */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                <Button
                  startIcon={<MenuBookRoundedIcon />}
                  onClick={() => setActiveTab('modules')}
                  sx={{
                    px: 2.25,
                    py: 1,
                    bgcolor: activeTab === 'modules' ? 'rgba(20, 184, 166, 0.15)' : 'transparent',
                    color: activeTab === 'modules' ? '#5eead4' : '#94a3b8',
                    border: `1px solid ${activeTab === 'modules' ? 'rgba(45, 212, 191, 0.35)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  Níveis CEFR (A1–C2)
                </Button>
                <Button
                  startIcon={<InsightsRoundedIcon />}
                  onClick={() => setActiveTab('progress')}
                  sx={{
                    px: 2.25,
                    py: 1,
                    bgcolor: activeTab === 'progress' ? 'rgba(20, 184, 166, 0.15)' : 'transparent',
                    color: activeTab === 'progress' ? '#5eead4' : '#94a3b8',
                    border: `1px solid ${activeTab === 'progress' ? 'rgba(45, 212, 191, 0.35)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  Meu Progresso
                </Button>
                <Button
                  startIcon={<TranslateRoundedIcon />}
                  onClick={() => setActiveTab('vocab')}
                  sx={{
                    px: 2.25,
                    py: 1,
                    bgcolor: activeTab === 'vocab' ? 'rgba(20, 184, 166, 0.15)' : 'transparent',
                    color: activeTab === 'vocab' ? '#5eead4' : '#94a3b8',
                    border: `1px solid ${activeTab === 'vocab' ? 'rgba(45, 212, 191, 0.35)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  Vocabulário em Geral
                </Button>
              </Box>

              {activeTab === 'vocab' ? (
                <VocabularyReadingHub />
              ) : activeTab === 'modules' ? (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 2.25,
                  }}
                >
                  {CEFR_MODULES.map((mod) => {
                    const isUnlocked = mod.unlocked;
                    const modLessons = CEFR_LESSONS_MAP[mod.id] || [];
                    const modExercises = assignedExercises.filter((p) => getCefrModuleForExercise(p) === mod.id);
                    const modDone = modExercises.filter((p) => p.status === 'completed').length;
                    const modPercent = modExercises.length > 0 ? Math.round((modDone / modExercises.length) * 100) : 0;

                    return (
                      <Card
                        key={mod.id}
                        onClick={() => {
                          if (isUnlocked) handleOpenModule(mod.id);
                        }}
                        sx={{
                          p: 2.75,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          minHeight: 280,
                          cursor: isUnlocked ? 'pointer' : 'default',
                          opacity: isUnlocked ? 1 : 0.65,
                          background: isUnlocked
                            ? 'linear-gradient(155deg, rgba(15, 23, 34, 0.96) 0%, rgba(15, 36, 44, 0.85) 100%)'
                            : 'rgba(15, 23, 34, 0.65)',
                          border: isUnlocked
                            ? `1px solid ${mod.accent}44`
                            : '1px solid rgba(255, 255, 255, 0.06)',
                          transition: 'transform 0.18s, border-color 0.2s',
                          ...(isUnlocked && {
                            '&:hover': {
                              transform: 'translateY(-3px)',
                              borderColor: `${mod.accent}99`,
                            },
                          }),
                        }}
                      >
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 1.5 }}>
                            <Chip
                              size="small"
                              label={mod.badge}
                              sx={{
                                fontWeight: 700,
                                bgcolor: isUnlocked ? `${mod.accent}22` : 'rgba(255,255,255,0.06)',
                                color: isUnlocked ? mod.accent : '#94a3b8',
                                border: isUnlocked ? `1px solid ${mod.accent}44` : 'none',
                              }}
                            />
                            {certifications[mod.id] ? (
                              <Chip
                                size="small"
                                icon={<WorkspacePremiumRoundedIcon sx={{ fontSize: 14, color: '#fbbf24 !important' }} />}
                                label={`Certificado (${certifications[mod.id].score.toFixed(1)})`}
                                sx={{
                                  height: 22,
                                  fontSize: '0.7rem',
                                  fontWeight: 700,
                                  bgcolor: 'rgba(251, 191, 36, 0.14)',
                                  color: '#fcd34d',
                                }}
                              />
                            ) : !isUnlocked && (
                              <Chip
                                size="small"
                                icon={<LockRoundedIcon sx={{ fontSize: 13, color: '#94a3b8 !important' }} />}
                                label="Em breve"
                                sx={{ height: 22, fontSize: '0.7rem', bgcolor: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}
                              />
                            )}
                          </Box>

                          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em', mb: 0.5 }}>
                            Nível {mod.code} — {mod.title}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#94a3b8', lineHeight: 1.5, mb: 1.5 }}>
                            {mod.objective}
                          </Typography>

                          {/* Principais tópicos CEFR */}
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mb: 1.5 }}>
                            {mod.grammar.slice(0, 4).map((g) => (
                              <Chip
                                key={g}
                                size="small"
                                label={g}
                                sx={{
                                  height: 20,
                                  fontSize: '0.67rem',
                                  bgcolor: 'rgba(255,255,255,0.04)',
                                  color: '#cbd5e1',
                                }}
                              />
                            ))}
                          </Box>

                          <Typography
                            variant="caption"
                            sx={{
                              display: 'block',
                              fontStyle: 'italic',
                              color: '#64748b',
                              lineHeight: 1.4,
                            }}
                          >
                            “{mod.example}”
                          </Typography>
                        </Box>

                        <Box sx={{ mt: 2.5 }}>
                          {isUnlocked ? (
                            <>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                                <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                                  {modLessons.length} lições • {modExercises.length} atividades
                                </Typography>
                                <Typography variant="caption" sx={{ color: mod.accent, fontWeight: 700 }}>
                                  {modPercent}%
                                </Typography>
                              </Box>
                              <LinearProgress
                                variant="determinate"
                                value={modPercent}
                                sx={{
                                  height: 6,
                                  borderRadius: 99,
                                  mb: 1.75,
                                  bgcolor: 'rgba(255,255,255,0.07)',
                                  '& .MuiLinearProgress-bar': {
                                    borderRadius: 99,
                                    background: `linear-gradient(90deg, ${mod.accent}, #2dd4bf)`,
                                  },
                                }}
                              />
                              <Button
                                fullWidth
                                variant="contained"
                                endIcon={<ArrowForwardRoundedIcon />}
                                sx={{
                                  background: `linear-gradient(135deg, ${mod.accent}, #14b8a6)`,
                                  color: '#ffffff',
                                  '&:hover': { filter: 'brightness(1.08)' },
                                }}
                              >
                                Acessar Nível {mod.code}
                              </Button>
                            </>
                          ) : (
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              Roteiro CEFR pronto • Em breve na trilha
                            </Typography>
                          )}
                        </Box>
                      </Card>
                    );
                  })}
                </Box>
              ) : (
                /* ==================== ABA 2: MEU PROGRESSO ==================== */
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {/* 3 métricas simples */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                      gap: 2,
                    }}
                  >
                    <Card sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                        Atividades concluídas
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                        {completedCount}
                        <Typography component="span" variant="body2" sx={{ color: '#64748b', ml: 0.75 }}>
                          / {totalCount}
                        </Typography>
                      </Typography>
                    </Card>
                    <Card sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                        Aproveitamento médio
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#2dd4bf' }}>
                        {averageAccuracy !== null ? `${averageAccuracy}%` : '—'}
                      </Typography>
                    </Card>
                    <Card sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                        Presenças registradas
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                        {attendanceRecords.length}
                      </Typography>
                    </Card>
                  </Box>

                  {/* Presenças */}
                  <Card sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <EventAvailableRoundedIcon sx={{ color: '#2dd4bf', fontSize: 20 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Frequência de aulas
                      </Typography>
                    </Box>
                    {attendanceRecords.length === 0 ? (
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        Nenhuma presença registrada até o momento.
                      </Typography>
                    ) : (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {attendanceRecords.slice(0, 16).map((att) => (
                          <Chip
                            key={att.id}
                            size="small"
                            label={`${new Date(att.date).toLocaleDateString('pt-BR')} • ${att.time || ''}`}
                            sx={{
                              bgcolor: 'rgba(20, 184, 166, 0.1)',
                              color: '#cbd5e1',
                              border: '1px solid rgba(20, 184, 166, 0.2)',
                            }}
                          />
                        ))}
                      </Box>
                    )}
                  </Card>
                </Box>
              )}
            </>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
