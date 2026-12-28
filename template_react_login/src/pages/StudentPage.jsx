import { useState, useEffect, useContext, useMemo, lazy, Suspense } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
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
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import VolumeOffRoundedIcon from '@mui/icons-material/VolumeOffRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import MilitaryTechRoundedIcon from '@mui/icons-material/MilitaryTechRounded';
import RecordVoiceOverRoundedIcon from '@mui/icons-material/RecordVoiceOverRounded';
import HeadphonesRoundedIcon from '@mui/icons-material/HeadphonesRounded';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../utils/apiClient';
import soundEffects from '../utils/soundEffects';
import speechService from '../utils/textToSpeech';
import { launchConfetti } from '../utils/confettiFx';
// Code splitting sob demanda para módulos pesados da área do aluno
const ExerciseCard = lazy(() => import('../components/Student/ExerciseCard'));
const ModuleSlideDeck = lazy(() => import('../components/Student/ModuleSlideDeck'));
const CefrExamModal = lazy(() => import('../components/Student/CefrExamModal'));
const CefrCertificateView = lazy(() => import('../components/Student/CefrCertificateView'));
const CefrZigZagTrail = lazy(() => import('../components/Student/CefrZigZagTrail'));
const VocabularyReadingHub = lazy(() => import('../components/Student/VocabularyReadingHub'));
const PlacementTestModal = lazy(() => import('../components/Student/PlacementTestModal'));
const ConversationRoleplay = lazy(() => import('../components/Student/ConversationRoleplay'));
const ListeningPractice = lazy(() => import('../components/Student/ListeningPractice'));
import {
  CEFR_MODULES,
  CEFR_LESSONS_MAP,
  getSlidesForCefrLesson,
  getCefrModuleForExercise,
  getCefrLessonForExercise,
} from '../data/cefrCatalog';

const createWiseTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'dark' ? '#6366f1' : '#4f46e5',
        light: '#818cf8',
        dark: '#4338ca',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#f59e0b',
        contrastText: '#ffffff',
      },
      success: { main: '#10b981' },
      warning: { main: '#f59e0b' },
      error: { main: mode === 'dark' ? '#f87171' : '#ef4444' },
      background: {
        default: mode === 'dark' ? '#0b1120' : '#f8fafc',
        paper: mode === 'dark' ? '#111827' : '#ffffff',
      },
      text: {
        primary: mode === 'dark' ? '#f8fafc' : '#0f172a',
        secondary: mode === 'dark' ? '#94a3b8' : '#475569',
      },
      divider: mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.09)',
    },
    typography: {
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      h4: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
      h5: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
      h6: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            background: mode === 'dark' ? 'rgba(17, 24, 39, 0.92)' : '#ffffff',
            border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(15, 23, 42, 0.08)',
            borderRadius: 16,
            boxShadow: mode === 'dark' ? 'none' : '0 4px 20px rgba(15, 23, 42, 0.05)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10, fontWeight: 600 },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              backgroundColor: mode === 'dark' ? 'rgba(11, 17, 32, 0.7)' : '#f8fafc',
              '& fieldset': { borderColor: mode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.16)' },
              '&:hover fieldset': { borderColor: 'rgba(79, 70, 229, 0.45)' },
              '&.Mui-focused fieldset': { borderColor: '#4f46e5' },
            },
          },
        },
      },
    },
  });

const DAILY_EXPRESSIONS = [
  { phrase: 'Break a leg!', pt: 'Boa sorte! (expressão muito usada antes de apresentações ou provas)', example: 'You have your interview today? Break a leg!' },
  { phrase: 'Piece of cake', pt: 'Moleza / Muito fácil', example: 'That English quiz was a piece of cake.' },
  { phrase: 'Call it a day', pt: 'Encerrar por hoje / Dar o dia por encerrado', example: "We've studied for two hours. Let's call it a day." },
  { phrase: 'Hang in there', pt: 'Aguenta firme / Não desista', example: 'Learning takes time — hang in there!' },
  { phrase: 'On the same page', pt: 'Na mesma sintonia / De acordo', example: 'Let me check if we are all on the same page.' },
  { phrase: 'Under the weather', pt: 'Indisposto / Meio doente', example: "I'm feeling a bit under the weather today." },
  { phrase: 'Hit the road', pt: 'Pegar a estrada / Partir', example: "It's getting late. We should hit the road." },
  { phrase: 'Make up your mind', pt: 'Decidir-se / Tomar uma decisão', example: 'Coffee or tea? Make up your mind!' },
  { phrase: 'Once in a blue moon', pt: 'Raramente / De vez em nunca', example: 'He visits his hometown once in a blue moon.' },
  { phrase: 'So far, so good', pt: 'Até agora, tudo bem', example: 'How is the new course going? So far, so good!' },
  { phrase: 'Keep in touch', pt: 'Manter contato', example: 'It was great meeting you — please keep in touch!' },
  { phrase: 'Better late than never', pt: 'Antes tarde do que nunca', example: 'You finally started practicing speaking — better late than never!' },
];

const TYPE_META = {
  quiz: { label: 'Quiz', color: '#818cf8' },
  writing: { label: 'Escrita', color: '#38bdf8' },
  'true-false': { label: 'V ou F', color: '#a78bfa' },
  'sentence-order': { label: 'Frases', color: '#f59e0b' },
  matching: { label: 'Relacionar', color: '#f472b6' },
  flashcards: { label: 'Flashcards', color: '#10b981' },
  speaking: { label: 'Pronúncia', color: '#60a5fa' },
  'gap-fill': { label: 'Completar', color: '#fb923c' },
  text: { label: 'Leitura', color: '#94a3b8' },
};

function getTodayIso() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getTodayKey(userId) {
  return `wise_daily_${userId || 'guest'}_${getTodayIso()}`;
}

function getLast30Days() {
  const arr = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    arr.push({ iso, label: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) });
  }
  return arr;
}

function ProgressRing({ value = 0, size = 46, stroke = 4.5, color = '#4f46e5', trackColor = 'rgba(15,23,42,0.09)', textColor = '#0f172a', label }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.35s ease' }}
        />
      </svg>
      <Typography
        component="span"
        sx={{
          position: 'absolute',
          fontSize: size >= 46 ? '0.68rem' : '0.64rem',
          fontWeight: 800,
          color: textColor,
          lineHeight: 1,
        }}
      >
        {label !== undefined ? label : `${clamped}%`}
      </Typography>
    </Box>
  );
}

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

  // Navigation: 'modules' | 'practice' | 'progress' | 'vocab'
  const [activeTab, setActiveTab] = useState('modules');
  const [practiceMode, setPracticeMode] = useState('roleplay'); // 'roleplay' | 'listening'
  // Calendário de atividade (últimos 30 dias)
  const [activityDays, setActivityDays] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_activity_days_${user?.id || 'guest'}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const recordStudyDay = () => {
    const today = getTodayIso();
    setActivityDays((prev) => {
      const next = { ...prev, [today]: (prev[today] || 0) + 1 };
      try {
        localStorage.setItem(`wise_activity_days_${user?.id || 'guest'}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };
  // Selected module: null (grid of CEFR levels) | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2'
  const [selectedModule, setSelectedModule] = useState(null);
  // Selected lesson inside module: null (trilha em zigue-zague) | lesson.id | 'all'
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  // Filter: 'all' | 'pending' | 'completed'
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Focused study mode
  const [activeExerciseEntry, setActiveExerciseEntry] = useState(null);
  // Theme mode: 'light' (padrão EdTech Moderna) | 'dark'
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('wise_theme_mode_v2') || 'light');
  const wiseTheme = useMemo(() => createWiseTheme(themeMode), [themeMode]);
  const isDark = themeMode === 'dark';

  // Som (🔊/🔇) sincronizado com soundEffects
  const [soundMuted, setSoundMuted] = useState(() => soundEffects.isMuted());
  const toggleSoundMuted = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    soundEffects.setMuted(next);
    if (!next) soundEffects.playSuccess();
  };

  // Expressão do Dia (rotativa)
  const [exprIndex, setExprIndex] = useState(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return dayOfYear % DAILY_EXPRESSIONS.length;
  });
  const dailyExpression = DAILY_EXPRESSIONS[exprIndex % DAILY_EXPRESSIONS.length];

  const toggleThemeMode = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('wise_theme_mode_v2', next);
      return next;
    });
  };

  // Meta diária (atividades concluídas hoje)
  const DAILY_GOAL = 3;
  const [dailyDoneCount, setDailyDoneCount] = useState(() => {
    try {
      return Number(localStorage.getItem(getTodayKey(user?.id)) || 0);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      setDailyDoneCount(Number(localStorage.getItem(getTodayKey(user?.id)) || 0));
    } catch {
      setDailyDoneCount(0);
    }
  }, [user?.id]);

  // Placement test modal & saved level (sincronizado com Oracle ATP)
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const [placementLevel, setPlacementLevel] = useState(() => localStorage.getItem(`wise_placement_${user?.id || 'guest'}`) || '');
  const [placementSkills, setPlacementSkills] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_placement_skills_${user?.id || 'guest'}`);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [mistakeBook, setMistakeBook] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_mistakes_${user?.id || 'guest'}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeReviewMistake, setActiveReviewMistake] = useState(null);
  const [reviewFeedback, setReviewFeedback] = useState(null); // { isCorrect, message }

  const syncMetaToCloud = async (patch) => {
    if (!user?.id) return;
    try {
      await apiClient.put(`/student-meta/${user.id}`, patch);
    } catch {
      // Falha silenciosa — mantém cópia local no localStorage
    }
  };

  const handleSavePlacementResult = (lvlId, skills = null) => {
    setPlacementLevel(lvlId);
    try {
      localStorage.setItem(`wise_placement_${user?.id || 'guest'}`, lvlId);
    } catch {}
    const patch = { placementLevel: lvlId };
    if (Array.isArray(skills)) {
      setPlacementSkills(skills);
      patch.placementSkills = skills;
      try {
        localStorage.setItem(`wise_placement_skills_${user?.id || 'guest'}`, JSON.stringify(skills));
      } catch {}
    }
    syncMetaToCloud(patch);
  };

  const handleRecordMistakes = (newMistakes) => {
    if (!Array.isArray(newMistakes) || newMistakes.length === 0) return;
    setMistakeBook((prev) => {
      const map = new Map(prev.map((m) => [m.id, m]));
      newMistakes.forEach((m) => map.set(m.id, m));
      const updated = Array.from(map.values()).slice(0, 60);
      try {
        localStorage.setItem(`wise_mistakes_${user?.id || 'guest'}`, JSON.stringify(updated));
      } catch {}
      syncMetaToCloud({ mistakeBook: updated });
      return updated;
    });
  };

  const handleResolveMistake = (mistakeId) => {
    setMistakeBook((prev) => {
      const updated = prev.filter((m) => m.id !== mistakeId);
      try {
        localStorage.setItem(`wise_mistakes_${user?.id || 'guest'}`, JSON.stringify(updated));
      } catch {}
      syncMetaToCloud({ mistakeBook: updated });
      return updated;
    });
  };

  // Active slide deck lesson (null | lesson object)
  const [activeSlideLesson, setActiveSlideLesson] = useState(null);
  // Active CEFR certification exam level (null | 'a1'..'c2')
  const [activeExamLevel, setActiveExamLevel] = useState(null);
  // Prévia local do certificado (somente em desenvolvimento local: import.meta.env.DEV)
  const [devPreviewCertLevel, setDevPreviewCertLevel] = useState(null);
  // Plano & Validade do aluno (definidos no Admin via Oracle ATP)
  const [accessPlan, setAccessPlan] = useState('complete_c2');
  const [accessExpiresAt, setAccessExpiresAt] = useState('');
  const [upgradeModalMod, setUpgradeModalMod] = useState(null);
  const [speakingOnly, setSpeakingOnly] = useState(false);

  const daysUntilExpiry = useMemo(() => {
    if (!accessExpiresAt) return null;
    const exp = new Date(`${accessExpiresAt}T23:59:59`);
    if (Number.isNaN(exp.getTime())) return null;
    return Math.ceil((exp.getTime() - Date.now()) / 86400000);
  }, [accessExpiresAt]);

  const isAccessExpired = daysUntilExpiry !== null && daysUntilExpiry < 0;

  const isModuleAllowedByPlan = (modId) => {
    if (accessPlan === 'essential_b1') {
      return modId === 'a1' || modId === 'a2' || modId === 'b1';
    }
    return true;
  };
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
    syncMetaToCloud({ certifications: updated });
    soundEffects.playFanfare();
    launchConfetti({ count: 100, duration: 2200 });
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
    if (!isModuleAllowedByPlan(modId)) {
      const mod = CEFR_MODULES.find((m) => m.id === modId);
      setUpgradeModalMod(mod || { code: modId.toUpperCase(), title: 'Nível Avançado' });
      return;
    }
    setSelectedModule(modId);
    setSelectedLessonId(null); // Abre primeiro a Trilha em Zigue-Zague do nível
    setStatusFilter('all');
    setSpeakingOnly(false);
    setSearchTerm('');
  };

  const handleFinishLessonSlides = (lessonId) => {
    const updated = { ...completedSlidesMap, [lessonId]: true };
    setCompletedSlidesMap(updated);
    try {
      localStorage.setItem(`wise_cefr_slides_done_${user?.id || 'guest'}`, JSON.stringify(updated));
    } catch {}
    syncMetaToCloud({ completedSlides: updated });
    soundEffects.playSuccess();
    launchConfetti({ count: 55, duration: 1500 });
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
      const [progRes, attRes, userRes, metaRes] = await Promise.all([
        apiClient.get(`/progress/${user.id}`),
        apiClient.get(`/attendance/${user.id}`),
        apiClient.get(`/users/${user.id}`),
        apiClient.get(`/student-meta/${user.id}`).catch(() => ({ data: {} })),
      ]);
      const progress = Array.isArray(progRes.data) ? progRes.data : [];
      setAssignedExercises(progress);
      setAttendanceRecords(Array.isArray(attRes.data) ? attRes.data : []);
      setStreak(userRes.data?.streak || 0);

      // Sincroniza metadados do Oracle ATP (ou envia backup local se o banco ainda estiver vazio)
      const cloudMeta = metaRes?.data || {};
      if (cloudMeta.accessPlan) setAccessPlan(cloudMeta.accessPlan);
      if (cloudMeta.accessExpiresAt !== undefined) setAccessExpiresAt(cloudMeta.accessExpiresAt || '');
      const localPatch = {};
      if (cloudMeta.placementLevel) {
        setPlacementLevel(cloudMeta.placementLevel);
        try { localStorage.setItem(`wise_placement_${user.id}`, cloudMeta.placementLevel); } catch {}
      } else {
        const localLvl = localStorage.getItem(`wise_placement_${user.id}`);
        if (localLvl) localPatch.placementLevel = localLvl;
      }

      if (Array.isArray(cloudMeta.placementSkills) && cloudMeta.placementSkills.length > 0) {
        setPlacementSkills(cloudMeta.placementSkills);
        try { localStorage.setItem(`wise_placement_skills_${user.id}`, JSON.stringify(cloudMeta.placementSkills)); } catch {}
      }

      if (cloudMeta.completedSlides && Object.keys(cloudMeta.completedSlides).length > 0) {
        setCompletedSlidesMap(cloudMeta.completedSlides);
        try { localStorage.setItem(`wise_cefr_slides_done_${user.id}`, JSON.stringify(cloudMeta.completedSlides)); } catch {}
      } else if (Object.keys(completedSlidesMap).length > 0) {
        localPatch.completedSlides = completedSlidesMap;
      }

      if (cloudMeta.certifications && Object.keys(cloudMeta.certifications).length > 0) {
        setCertifications(cloudMeta.certifications);
        try { localStorage.setItem(`wise_cefr_certs_${user.id}`, JSON.stringify(cloudMeta.certifications)); } catch {}
      } else if (Object.keys(certifications).length > 0) {
        localPatch.certifications = certifications;
      }

      if (Array.isArray(cloudMeta.mistakeBook) && cloudMeta.mistakeBook.length > 0) {
        setMistakeBook(cloudMeta.mistakeBook);
        try { localStorage.setItem(`wise_mistakes_${user.id}`, JSON.stringify(cloudMeta.mistakeBook)); } catch {}
      } else if (mistakeBook.length > 0) {
        localPatch.mistakeBook = mistakeBook;
      }

      if (!silent && Object.keys(localPatch).length > 0) {
        apiClient.put(`/student-meta/${user.id}`, localPatch).catch(() => {});
      }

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
    if (speakingOnly) {
      list = list.filter((p) => p.exercise?.type === 'speaking');
    } else if (selectedLessonId !== 'all') {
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
  }, [currentModuleExercises, selectedLessonId, statusFilter, speakingOnly, searchTerm]);

  const currentLessonObj = useMemo(
    () => currentModuleLessons.find((l) => l.id === selectedLessonId) || currentModuleLessons[0],
    [currentModuleLessons, selectedLessonId]
  );

  const currentLessonPending = useMemo(
    () => currentModuleExercises.find((p) => p.status !== 'completed' && getCefrLessonForExercise(p) === currentLessonObj.id),
    [currentModuleExercises, currentLessonObj]
  );

  const handleExerciseComplete = async () => {
    try {
      const key = getTodayKey(user?.id);
      const next = Number(localStorage.getItem(key) || 0) + 1;
      localStorage.setItem(key, String(next));
      setDailyDoneCount(next);
    } catch {}
    recordStudyDay();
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
            bgcolor: isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.28)',
            color: isDark ? '#e2e8f0' : '#0f172a',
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
              bgcolor: isDark ? 'rgba(15, 23, 42, 0.7)' : '#f8fafc',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(15, 23, 42, 0.1)',
              mb: 3,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
              Sua resposta enviada
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.primary', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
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
                    bgcolor: isDark ? 'rgba(15, 23, 42, 0.55)' : (isRight ? 'rgba(16, 185, 129, 0.06)' : 'rgba(239, 68, 68, 0.05)'),
                    border: `1px solid ${isRight ? 'rgba(16,185,129,0.32)' : 'rgba(239,68,68,0.32)'}`,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.75 }}>
                    {idx + 1}. {q.question || q.q}
                  </Typography>
                  <Typography variant="caption" sx={{ color: isRight ? (isDark ? '#4ade80' : '#059669') : (isDark ? '#fca5a5' : '#dc2626'), fontWeight: 600, display: 'block' }}>
                    Sua resposta: {studentAns || '—'}
                  </Typography>
                  {!isRight && q.correct && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.25 }}>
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
            sx={{
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.22)',
              color: 'text.primary',
            }}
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
          background: isDark
            ? 'radial-gradient(640px circle at 10% 0%, rgba(99, 102, 241, 0.14), transparent 55%), radial-gradient(520px circle at 90% 100%, rgba(245, 158, 11, 0.08), transparent 55%), #0b1120'
            : 'radial-gradient(640px circle at 8% 0%, rgba(79, 70, 229, 0.06), transparent 55%), radial-gradient(520px circle at 92% 100%, rgba(245, 158, 11, 0.05), transparent 55%), #f8fafc',
          color: 'text.primary',
          pb: 8,
          transition: 'background 0.25s ease',
        }}
      >
        {/* Topbar limpa */}
        <Box
          component="header"
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            bgcolor: isDark ? 'rgba(11, 17, 32, 0.88)' : 'rgba(255, 255, 255, 0.92)',
            borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(15, 23, 42, 0.08)',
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
                setSelectedLessonId(null);
                setActiveTab('modules');
              }}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, cursor: 'pointer' }}
            >
              <Box
                component="img"
                src="/wiseenglish_logo.svg"
                alt="WiseEnglish"
                sx={{ width: 32, height: 32, borderRadius: '9px' }}
              />
              <Typography sx={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800, fontSize: '1.08rem', letterSpacing: '-0.03em', color: 'text.primary' }}>
                Wise<span style={{ color: isDark ? '#818cf8' : '#4f46e5' }}>English</span>
              </Typography>
            </Box>

            {/* Indicadores discretos + usuário simples + sair */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
              <Chip
                icon={<LocalFireDepartmentRoundedIcon sx={{ fontSize: 16, color: '#f59e0b !important' }} />}
                label={`${streak}d`}
                size="small"
                sx={{
                  bgcolor: isDark ? 'rgba(245, 158, 11, 0.14)' : 'rgba(245, 158, 11, 0.12)',
                  color: isDark ? '#fcd34d' : '#b45309',
                  border: isDark ? '1px solid rgba(245, 158, 11, 0.28)' : '1px solid rgba(245, 158, 11, 0.3)',
                  fontWeight: 700,
                }}
              />
              <Chip
                label={`${progressPercent}%`}
                size="small"
                sx={{
                  bgcolor: isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.12)',
                  color: isDark ? '#34d399' : '#047857',
                  border: isDark ? '1px solid rgba(16, 185, 129, 0.28)' : '1px solid rgba(16, 185, 129, 0.28)',
                  fontWeight: 700,
                  display: { xs: 'none', sm: 'inline-flex' },
                }}
              />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 0.5 }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    bgcolor: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(79, 70, 229, 0.12)',
                    border: isDark ? '1px solid rgba(129, 140, 248, 0.4)' : '1px solid rgba(79, 70, 229, 0.3)',
                    color: isDark ? '#a5b4fc' : '#4f46e5',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {getInitials(user?.name)}
                </Box>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: 'text.primary', display: { xs: 'none', sm: 'block' } }}
                >
                  {firstName}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={toggleSoundMuted}
                title={soundMuted ? 'Ativar sons de feedback' : 'Silenciar sons'}
                sx={{
                  color: soundMuted ? 'text.secondary' : (isDark ? '#818cf8' : '#4f46e5'),
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(15,23,42,0.12)',
                  borderRadius: 2,
                }}
              >
                {soundMuted ? <VolumeOffRoundedIcon fontSize="small" /> : <VolumeUpRoundedIcon fontSize="small" />}
              </IconButton>
              <IconButton
                size="small"
                onClick={toggleThemeMode}
                title={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                sx={{
                  color: 'text.secondary',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(15,23,42,0.12)',
                  borderRadius: 2,
                }}
              >
                {isDark ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
              </IconButton>
              <IconButton
                size="small"
                onClick={logout}
                title="Sair"
                sx={{
                  color: 'text.secondary',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(15,23,42,0.12)',
                  borderRadius: 2,
                  '&:hover': { color: '#f87171', borderColor: 'rgba(248,113,113,0.35)' },
                }}
              >
                <LogoutRoundedIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* Conteúdo Principal */}
        <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 1.5, sm: 3 }, pt: { xs: 2.5, sm: 4 }, overflowX: 'hidden' }}>
          <Suspense fallback={<Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}><CircularProgress size={30} /></Box>}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {!loading && !isAccessExpired && daysUntilExpiry !== null && daysUntilExpiry <= 5 && (
            <Alert
              severity="warning"
              sx={{ mb: 2.5, borderRadius: 3, alignItems: 'center' }}
              action={
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => {
                    const msg = `Olá! Sou ${user?.name || 'aluno'} (${user?.email || ''}) e quero renovar meu acesso mensal à WiseEnglish antes de vencer.`;
                    window.open(`https://wa.me/5581995126839?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                  }}
                  sx={{ bgcolor: '#d97706', color: '#ffffff', fontWeight: 700, '&:hover': { bgcolor: '#b45309' } }}
                >
                  Renovar +30d
                </Button>
              }
            >
              Seu acesso mensal vence em <strong>{daysUntilExpiry === 0 ? 'hoje' : `${daysUntilExpiry} dia(s)`}</strong> ({new Date(`${accessExpiresAt}T12:00:00`).toLocaleDateString('pt-BR')}). Renove pelo WhatsApp para não perder o ritmo!
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Skeleton variant="rounded" height={170} sx={{ borderRadius: 4 }} />
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Skeleton variant="rounded" width={160} height={40} sx={{ borderRadius: 99 }} />
                <Skeleton variant="rounded" width={140} height={40} sx={{ borderRadius: 99 }} />
                <Skeleton variant="rounded" width={170} height={40} sx={{ borderRadius: 99 }} />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 2.25 }}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} variant="rounded" height={224} sx={{ borderRadius: 4 }} />
                ))}
              </Box>
            </Box>
          ) : isAccessExpired ? (
            /* ==================== TELA DE ACESSO MENSAL VENCIDO ==================== */
            <Card sx={{ maxWidth: 540, mx: 'auto', p: { xs: 3, sm: 4 }, textAlign: 'center', borderTop: '4px solid #f59e0b' }}>
              <LockRoundedIcon sx={{ fontSize: 44, color: '#f59e0b', mb: 1.5 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                Seu acesso mensal venceu
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.65 }}>
                Sua assinatura expirou em{' '}
                <strong>{new Date(`${accessExpiresAt}T12:00:00`).toLocaleDateString('pt-BR')}</strong>. Fique tranquilo(a): todo o seu progresso, certificados e Caderno de Erros continuam salvos! Renove pelo WhatsApp para continuar de onde parou.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => {
                    const msg = `Olá! Sou ${user?.name || 'aluno'} (${user?.email || ''}) e quero renovar meu acesso mensal à WiseEnglish.`;
                    window.open(`https://wa.me/5581995126839?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                  }}
                  sx={{
                    py: 1.25,
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: '#ffffff',
                  }}
                >
                  Renovar acesso pelo WhatsApp
                </Button>
                <Button variant="outlined" onClick={logout} sx={{ color: 'text.secondary' }}>
                  Sair da conta
                </Button>
              </Box>
            </Card>
          ) : showPlacementTest ? (
            /* ==================== TESTE DE NIVELAMENTO ADAPTATIVO (CAMBRIDGE) ==================== */
            <PlacementTestModal
              onClose={() => setShowPlacementTest(false)}
              onSaveResult={handleSavePlacementResult}
              onSelectRecommendedLevel={(lvlId) => {
                setShowPlacementTest(false);
                handleOpenModule(lvlId);
              }}
            />
          ) : import.meta.env.DEV && devPreviewCertLevel ? (
            /* ==================== PRÉVIA DO CERTIFICADO (APENAS EM DEV LOCAL) ==================== */
            <CefrCertificateView
              studentName={user?.name || 'Aluno WiseEnglish'}
              isPreview
              cert={{
                level: devPreviewCertLevel.toUpperCase(),
                score: 9.4,
                date: new Date().toLocaleDateString('pt-BR'),
                code: `WE-${devPreviewCertLevel.toUpperCase()}-2026-DEMO`,
                skills: {
                  grammar: 95,
                  vocabulary: 92,
                  reading: 94,
                  listening: 90,
                  writing: 96,
                  speaking: 91,
                },
              }}
              onBack={() => setDevPreviewCertLevel(null)}
            />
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
            /* ==================== MODO ESTUDO FOCADO (COMPACTO SEM SCROLL) ==================== */
            <Box sx={{ maxWidth: 780, mx: 'auto' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                  mb: 1.25,
                }}
              >
                <Button
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => setActiveExerciseEntry(null)}
                  sx={{ color: 'text.secondary', px: 1 }}
                >
                  Voltar às atividades
                </Button>
                <Chip
                  size="small"
                  label={TYPE_META[activeExerciseEntry.exercise?.type]?.label || activeExerciseEntry.exercise?.type}
                  sx={{
                    bgcolor: isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.1)',
                    color: isDark ? '#a5b4fc' : '#4f46e5',
                    border: isDark ? '1px solid rgba(129, 140, 248, 0.32)' : '1px solid rgba(79, 70, 229, 0.22)',
                    fontWeight: 700,
                  }}
                />
              </Box>

              <Card
                sx={{
                  p: { xs: 1.5, sm: 2.5 },
                  bgcolor: 'background.paper',
                  color: 'text.primary',
                  border: isDark ? '1px solid rgba(99, 102, 241, 0.28)' : '1px solid rgba(15, 23, 42, 0.09)',
                  boxShadow: isDark ? 'none' : '0 8px 30px rgba(15, 23, 42, 0.06)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '1.02rem', sm: '1.2rem' } }}>
                    {activeExerciseEntry.exercise?.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {activeExerciseEntry.exercise?.level || 'Geral'}
                  </Typography>
                </Box>

                {activeExerciseEntry.status === 'completed' ? (
                  renderCompletedSummary(activeExerciseEntry)
                ) : (
                  <ExerciseCard
                    exercise={{ ...(activeExerciseEntry.exercise || {}), userId: user?.id }}
                    onComplete={handleExerciseComplete}
                    onMistakes={handleRecordMistakes}
                  />
                )}
              </Card>
            </Box>
          ) : selectedModule && currentModuleObj && !selectedLessonId && !speakingOnly ? (
            /* ==================== TRILHA EM ZIGUE-ZAGUE DO NÍVEL CEFR ==================== */
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={() => {
                    setSelectedModule(null);
                    setSelectedLessonId(null);
                  }}
                  sx={{
                    color: 'text.secondary',
                    px: 1,
                    '&:hover': {
                      color: 'text.primary',
                      bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)',
                    },
                  }}
                >
                  Voltar aos níveis
                </Button>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {currentModuleObj.code} • {currentModuleCompleted} de {currentModuleExercises.length} atividades ({currentModulePercent}%)
                </Typography>
              </Box>

              <CefrZigZagTrail
                moduleObj={currentModuleObj}
                lessons={currentModuleLessons}
                moduleExercises={currentModuleExercises}
                getLessonForExercise={getCefrLessonForExercise}
                completedSlidesMap={completedSlidesMap}
                certification={certifications[currentModuleObj.id] || null}
                onSelectLesson={(lessonId) => {
                  setSpeakingOnly(false);
                  setSelectedLessonId(lessonId);
                  setStatusFilter('all');
                  setSearchTerm('');
                }}
                onOpenSlides={(lesson) => setActiveSlideLesson(lesson)}
                onOpenExam={() => setActiveExamLevel(currentModuleObj.id)}
                onOpenSpeaking={() => {
                  setSpeakingOnly(true);
                  setSelectedLessonId('all');
                  setStatusFilter('all');
                }}
              />
            </Box>
          ) : selectedModule && currentModuleObj ? (
            /* ==================== DENTRO DA LIÇÃO SELECIONADA ==================== */
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => {
                      setSelectedLessonId(null);
                      setSpeakingOnly(false);
                    }}
                    sx={{
                      color: 'text.primary',
                      fontWeight: 700,
                      px: 1.25,
                      bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)',
                      '&:hover': {
                        bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)',
                      },
                    }}
                  >
                    Voltar à Trilha {currentModuleObj.code}
                  </Button>
                  <Button
                    size="small"
                    onClick={() => {
                      setSelectedModule(null);
                      setSelectedLessonId(null);
                      setSpeakingOnly(false);
                    }}
                    sx={{ color: 'text.secondary' }}
                  >
                    Todos os níveis
                  </Button>
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {currentModuleObj.code} • {currentModuleCompleted} de {currentModuleExercises.length} atividades concluídas ({currentModulePercent}%)
                </Typography>
              </Box>

              {/* Seletor visual das Lições do Nível CEFR (faixa horizontal no mobile para reduzir scroll) */}
              <Box
                sx={{
                  display: { xs: 'flex', sm: 'grid' },
                  overflowX: { xs: 'auto', sm: 'visible' },
                  pb: { xs: 1, sm: 0 },
                  gridTemplateColumns: {
                    sm: 'repeat(3, 1fr)',
                    md: `repeat(${Math.min(currentModuleLessons.length, 4)}, 1fr)`,
                  },
                  gap: 1.25,
                  mb: 3,
                }}
              >
                {currentModuleLessons.map((lesson) => {
                  const isSelected = selectedLessonId === lesson.id && !speakingOnly;
                  const lessonEx = currentModuleExercises.filter((p) => getCefrLessonForExercise(p) === lesson.id);
                  const lessonDone = lessonEx.filter((p) => p.status === 'completed').length;
                  const allLessonDone = lessonEx.length > 0 && lessonDone === lessonEx.length;

                  return (
                    <Card
                      key={lesson.id}
                      onClick={() => {
                        setSpeakingOnly(false);
                        setSelectedLessonId(lesson.id);
                        setStatusFilter('all');
                      }}
                      sx={{
                        p: 1.5,
                        minWidth: { xs: 168, sm: 'auto' },
                        flexShrink: 0,
                        cursor: 'pointer',
                        borderRadius: 3,
                        bgcolor: isSelected ? `${lesson.accent}1f` : 'background.paper',
                        border: isSelected
                          ? `1.5px solid ${lesson.accent}`
                          : isDark ? '1px solid rgba(255, 255, 255, 0.07)' : '1px solid rgba(15, 23, 42, 0.1)',
                        transition: 'all 0.18s',
                        '&:hover': { borderColor: `${lesson.accent}88` },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: isSelected ? lesson.accent : 'text.secondary' }}>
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
                          color: 'text.primary',
                          lineHeight: 1.3,
                          minHeight: 32,
                        }}
                      >
                        {lesson.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.68rem', mt: 0.5, display: 'block' }}>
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
                  background: isDark
                    ? `linear-gradient(135deg, #111827 0%, ${currentLessonObj.accent}26 100%)`
                    : `linear-gradient(135deg, #ffffff 0%, ${currentLessonObj.accent}12 100%)`,
                  border: `1px solid ${currentLessonObj.accent}44`,
                  borderLeft: `4px solid ${currentLessonObj.accent}`,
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
                          bgcolor: `${currentLessonObj.accent}20`,
                          color: currentLessonObj.accent,
                        }}
                      />
                      {completedSlidesMap[currentLessonObj.id] && (
                        <Chip
                          size="small"
                          icon={<CheckCircleRoundedIcon sx={{ fontSize: 14, color: '#10b981 !important' }} />}
                          label="Slides concluídos"
                          sx={{
                            height: 22,
                            fontWeight: 700,
                            bgcolor: 'rgba(16, 185, 129, 0.14)',
                            color: isDark ? '#6ee7b7' : '#047857',
                          }}
                        />
                      )}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mt: 1, color: 'text.primary' }}>
                      {currentLessonObj.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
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
                          ? {
                              borderColor: isDark ? 'rgba(129, 140, 248, 0.45)' : 'rgba(79, 70, 229, 0.35)',
                              color: isDark ? '#a5b4fc' : '#4f46e5',
                            }
                          : {
                              px: 2.5,
                              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                              color: '#ffffff',
                              boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
                              '&:hover': { filter: 'brightness(1.06)' },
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
                                      color: '#ffffff',
                                      fontWeight: 700,
                                      boxShadow: '0 8px 18px rgba(217, 119, 6, 0.28)',
                                      '&:hover': { filter: 'brightness(1.08)' },
                                    }
                                  : examUnlocked
                                  ? {
                                      px: 2.25,
                                      background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                                      color: '#ffffff',
                                      fontWeight: 700,
                                      boxShadow: '0 8px 18px rgba(245, 158, 11, 0.28)',
                                    }
                                  : {
                                      borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.16)',
                                      color: isDark ? '#64748b !important' : '#64748b !important',
                                      '&.Mui-disabled': {
                                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)',
                                        color: isDark ? '#64748b' : '#64748b',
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
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                color: '#ffffff',
                                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
                                '&:hover': { filter: 'brightness(1.06)' },
                              }
                            : {
                                borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.22)',
                                color: 'text.primary',
                              }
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
                      height: 7,
                      borderRadius: 99,
                      bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 99,
                        background: `linear-gradient(90deg, ${currentModuleObj.accent}, #10b981)`,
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
                        bgcolor: statusFilter === f.key ? (isDark ? '#6366f1' : '#4f46e5') : isDark ? 'rgba(17, 24, 39, 0.9)' : '#ffffff',
                        color: statusFilter === f.key ? '#ffffff' : 'text.primary',
                        border: '1px solid',
                        borderColor: statusFilter === f.key ? 'transparent' : 'divider',
                      }}
                    />
                  ))}
                  <Chip
                    label={selectedLessonId === 'all' ? `Mostrando todo o ${currentModuleObj.code}` : `Ver todas do ${currentModuleObj.code}`}
                    clickable
                    onClick={() => {
                      setSpeakingOnly(false);
                      setSelectedLessonId(selectedLessonId === 'all' ? currentModuleLessons[0].id : 'all');
                    }}
                    sx={{
                      fontWeight: 600,
                      bgcolor: selectedLessonId === 'all' && !speakingOnly ? (isDark ? 'rgba(99, 102, 241, 0.22)' : 'rgba(79, 70, 229, 0.1)') : 'background.paper',
                      color: selectedLessonId === 'all' && !speakingOnly ? (isDark ? '#a5b4fc' : '#4f46e5') : 'text.secondary',
                      border: '1px solid',
                      borderColor: selectedLessonId === 'all' && !speakingOnly ? 'rgba(79, 70, 229, 0.35)' : 'divider',
                    }}
                  />
                  <Chip
                    label="🎙️ Pronúncia (Speaking)"
                    clickable
                    onClick={() => setSpeakingOnly((v) => !v)}
                    sx={{
                      fontWeight: 700,
                      bgcolor: speakingOnly ? '#f59e0b' : 'background.paper',
                      color: speakingOnly ? '#ffffff' : 'text.secondary',
                      border: '1px solid',
                      borderColor: speakingOnly ? 'transparent' : 'divider',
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
                  <Typography variant="body1" color="text.secondary">
                    Nenhuma atividade encontrada neste filtro.
                  </Typography>
                </Card>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {filteredExercises.map((entry) => {
                    const isDone = entry.status === 'completed';
                    const typeInfo = TYPE_META[entry.exercise?.type] || { label: entry.exercise?.type || 'Atividade', color: '#64748b' };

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
                          transition: 'border-color 0.2s, transform 0.15s, box-shadow 0.2s',
                          '&:hover': {
                            borderColor: `${currentModuleObj.accent}88`,
                            transform: 'translateY(-1px)',
                            boxShadow: isDark ? 'none' : '0 8px 24px rgba(15, 23, 42, 0.08)',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.75 }}>
                          {isDone ? (
                            <CheckCircleRoundedIcon sx={{ color: '#10b981', mt: 0.25 }} />
                          ) : (
                            <RadioButtonUncheckedRoundedIcon sx={{ color: isDark ? '#475569' : '#94a3b8', mt: 0.25 }} />
                          )}
                          <Box>
                            <Typography sx={{ fontWeight: 600, fontSize: '0.98rem', color: 'text.primary' }}>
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
                                  bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(79, 70, 229, 0.08)',
                                  color: isDark ? typeInfo.color : '#4f46e5',
                                }}
                              />
                              {entry.exercise?.level && (
                                <Typography variant="caption" color="text.secondary">
                                  {entry.exercise.level}
                                </Typography>
                              )}
                              {isDone && entry.totalQuestions > 0 && (
                                <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700 }}>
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
                            px: 2.25,
                            ...(isDone
                              ? {
                                  borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)',
                                  color: 'text.primary',
                                }
                              : {
                                  bgcolor: currentModuleObj.accent,
                                  color: '#ffffff',
                                  '&:hover': { bgcolor: currentModuleObj.accent, filter: 'brightness(0.92)' },
                                }),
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
              {/* Hero Banner unificado + Card de Meta Diária */}
              <Box
                sx={{
                  mb: 3,
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 4,
                  background: isDark
                    ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #4c1d95 100%)'
                    : 'linear-gradient(135deg, #312e81 0%, #4f46e5 55%, #7c3aed 100%)',
                  color: '#ffffff',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: isDark
                    ? '0 16px 40px rgba(0, 0, 0, 0.35)'
                    : '0 16px 36px rgba(79, 70, 229, 0.24)',
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'stretch', md: 'center' },
                  justifyContent: 'space-between',
                  gap: 2.5,
                }}
              >
                {/* Brilho decorativo sutil */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    right: -60,
                    top: -60,
                    width: 220,
                    height: 220,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(251, 191, 36, 0.22), transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />

                <Box sx={{ position: 'relative', zIndex: 1, flex: 1 }}>
                  <Chip
                    size="small"
                    label="Padrão Internacional CEFR • Cambridge / IELTS / TOEFL"
                    sx={{
                      height: 24,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.03em',
                      bgcolor: 'rgba(255, 255, 255, 0.16)',
                      color: '#fef3c7',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      mb: 1.25,
                    }}
                  />
                  <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.025em', color: '#ffffff', lineHeight: 1.2 }}>
                    Olá, {firstName} — sua trilha de A1 até C2
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', mt: 0.75, maxWidth: 520, lineHeight: 1.55 }}>
                    Evolua em Listening, Speaking, Reading e Writing seguindo a classificação internacional de proficiência.
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.25, mt: 2.25 }}>
                    <Button
                      variant="contained"
                      startIcon={<FactCheckRoundedIcon />}
                      onClick={() => setShowPlacementTest(true)}
                      sx={{
                        px: 2.5,
                        py: 1,
                        background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        boxShadow: '0 8px 22px rgba(245, 158, 11, 0.38)',
                        '&:hover': { filter: 'brightness(1.06)', transform: 'translateY(-1px)' },
                      }}
                    >
                      {placementLevel ? 'Refazer Nivelamento (A1–C2)' : 'Fazer Teste de Nivelamento (A1–C2)'}
                    </Button>
                    {placementLevel && (
                      <Chip
                        size="small"
                        label={`Seu nível: ${placementLevel.toUpperCase()}`}
                        sx={{
                          height: 30,
                          fontWeight: 800,
                          bgcolor: 'rgba(255, 255, 255, 0.18)',
                          color: '#ffffff',
                          border: '1px solid rgba(255, 255, 255, 0.28)',
                        }}
                      />
                    )}
                  </Box>
                </Box>

                {/* Card compacto de Meta Diária */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    minWidth: { xs: 'auto', md: 220 },
                    borderRadius: 3,
                    bgcolor: 'rgba(255, 255, 255, 0.12)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <ProgressRing
                    value={Math.min(100, Math.round((dailyDoneCount / DAILY_GOAL) * 100))}
                    size={56}
                    stroke={5}
                    color={dailyDoneCount >= DAILY_GOAL ? '#10b981' : '#fbbf24'}
                    trackColor="rgba(255, 255, 255, 0.22)"
                    textColor="#ffffff"
                    label={`${Math.min(dailyDoneCount, DAILY_GOAL)}/${DAILY_GOAL}`}
                  />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.78)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Meta Diária
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ffffff', lineHeight: 1.25, mt: 0.25 }}>
                      {dailyDoneCount >= DAILY_GOAL ? 'Meta batida!' : `${dailyDoneCount}/${DAILY_GOAL} hoje`}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block' }}>
                      {dailyDoneCount >= DAILY_GOAL
                        ? 'Excelente ritmo!'
                        : `Faltam ${Math.max(0, DAILY_GOAL - dailyDoneCount)} atividade(s)`}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Navegação de 4 abas em estilo pill moderno */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                {[
                  { key: 'modules', label: 'Níveis CEFR (A1–C2)', icon: <MenuBookRoundedIcon /> },
                  { key: 'practice', label: 'Conversação & Ouvido', icon: <RecordVoiceOverRoundedIcon /> },
                  { key: 'vocab', label: 'Vocabulário & Textos', icon: <TranslateRoundedIcon /> },
                  { key: 'progress', label: 'Meu Progresso', icon: <InsightsRoundedIcon /> },
                ].map((t) => {
                  const isActive = activeTab === t.key;
                  return (
                    <Button
                      key={t.key}
                      startIcon={t.icon}
                      onClick={() => setActiveTab(t.key)}
                      sx={{
                        px: 2.25,
                        py: 0.95,
                        borderRadius: 99,
                        fontWeight: 700,
                        bgcolor: isActive ? (isDark ? '#6366f1' : '#4f46e5') : 'background.paper',
                        color: isActive ? '#ffffff' : 'text.secondary',
                        border: `1px solid ${isActive ? 'transparent' : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
                        boxShadow: isActive ? '0 6px 18px rgba(79, 70, 229, 0.24)' : 'none',
                        '&:hover': {
                          bgcolor: isActive ? (isDark ? '#6366f1' : '#4338ca') : isDark ? 'rgba(255,255,255,0.06)' : 'rgba(79, 70, 229, 0.06)',
                        },
                      }}
                    >
                      {t.label}
                    </Button>
                  );
                })}
              </Box>

              {activeTab === 'vocab' ? (
                <VocabularyReadingHub />
              ) : activeTab === 'practice' ? (
                <Box>
                  <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                    <Button
                      variant={practiceMode === 'roleplay' ? 'contained' : 'outlined'}
                      startIcon={<RecordVoiceOverRoundedIcon />}
                      onClick={() => setPracticeMode('roleplay')}
                      sx={{
                        borderRadius: 99,
                        px: 2.25,
                        fontWeight: 700,
                        ...(practiceMode === 'roleplay' ? { bgcolor: '#4f46e5', color: '#ffffff' } : {}),
                      }}
                    >
                      Roleplay de Diálogos (18 cenários)
                    </Button>
                    <Button
                      variant={practiceMode === 'listening' ? 'contained' : 'outlined'}
                      startIcon={<HeadphonesRoundedIcon />}
                      onClick={() => setPracticeMode('listening')}
                      sx={{
                        borderRadius: 99,
                        px: 2.25,
                        fontWeight: 700,
                        ...(practiceMode === 'listening' ? { bgcolor: '#10b981', color: '#ffffff' } : {}),
                      }}
                    >
                      Treino de Ouvido / Ditado (5 min)
                    </Button>
                  </Box>
                  {practiceMode === 'roleplay' ? (
                    <ConversationRoleplay userId={user?.id} onScenarioComplete={recordStudyDay} />
                  ) : (
                    <ListeningPractice onFinishPack={recordStudyDay} />
                  )}
                </Box>
              ) : activeTab === 'modules' ? (
                <>
                  {/* Faixa interativa: Expressão do Dia com áudio */}
                  <Card
                    sx={{
                      p: { xs: 1.75, sm: 2.25 },
                      mb: 2.5,
                      borderRadius: 3.5,
                      background: isDark
                        ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.14), rgba(16, 185, 129, 0.08))'
                        : 'linear-gradient(135deg, #eef2ff 0%, #f0fdf4 100%)',
                      border: isDark ? '1px solid rgba(129, 140, 248, 0.24)' : '1px solid rgba(79, 70, 229, 0.16)',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      justifyContent: 'space-between',
                      gap: 1.5,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, flex: 1 }}>
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: 2.5,
                          flexShrink: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'linear-gradient(135deg, #4f46e5, #10b981)',
                          color: '#ffffff',
                          boxShadow: '0 6px 14px rgba(79, 70, 229, 0.25)',
                        }}
                      >
                        <AutoAwesomeRoundedIcon sx={{ fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <Typography variant="caption" sx={{ fontWeight: 800, color: isDark ? '#a5b4fc' : '#4f46e5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Expressão do Dia
                          </Typography>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>
                            “{dailyExpression.phrase}”
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            — {dailyExpression.pt}
                          </Typography>
                        </Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic', display: 'block', mt: 0.35 }}>
                          Ex.: {dailyExpression.example}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexShrink: 0 }}>
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<VolumeUpRoundedIcon sx={{ fontSize: 16 }} />}
                        onClick={() => speechService.speak(`${dailyExpression.phrase}. ${dailyExpression.example}`, 0.85)}
                        sx={{
                          borderRadius: 99,
                          px: 1.75,
                          bgcolor: '#4f46e5',
                          color: '#ffffff',
                          fontWeight: 700,
                          '&:hover': { bgcolor: '#4338ca' },
                        }}
                      >
                        Ouvir
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setExprIndex((i) => (i + 1) % DAILY_EXPRESSIONS.length)}
                        sx={{
                          borderRadius: 99,
                          px: 1.5,
                          borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(79,70,229,0.28)',
                          color: 'text.primary',
                        }}
                      >
                        Outra
                      </Button>
                    </Box>
                  </Card>

                  {/* Grade dos 6 níveis CEFR com faixa colorida, entrada suave e anel circular */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                      gap: 2.25,
                      '@keyframes wiseCardIn': {
                        '0%': { opacity: 0, transform: 'translateY(14px)' },
                        '100%': { opacity: 1, transform: 'translateY(0)' },
                      },
                    }}
                  >
                    {CEFR_MODULES.map((mod, modIdx) => {
                      const isUnlocked = mod.unlocked && isModuleAllowedByPlan(mod.id);
                      const modLessons = CEFR_LESSONS_MAP[mod.id] || [];
                      const modExercises = assignedExercises.filter((p) => getCefrModuleForExercise(p) === mod.id);
                      const modDone = modExercises.filter((p) => p.status === 'completed').length;
                      const modPercent = modExercises.length > 0 ? Math.round((modDone / modExercises.length) * 100) : 0;

                      return (
                        <Card
                          key={mod.id}
                          onClick={() => handleOpenModule(mod.id)}
                          sx={{
                            p: 2.5,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: 224,
                            cursor: 'pointer',
                            opacity: isUnlocked ? 1 : 0.82,
                            borderTop: `4px solid ${isUnlocked ? mod.accent : '#94a3b8'}`,
                            animation: 'wiseCardIn 0.38s ease both',
                            animationDelay: `${modIdx * 55}ms`,
                            transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, border-color 0.2s ease',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              boxShadow: isDark
                                ? `0 14px 32px rgba(0, 0, 0, 0.4)`
                                : `0 14px 30px rgba(15, 23, 42, 0.1)`,
                              borderColor: `${mod.accent}88`,
                              borderTopColor: isUnlocked ? mod.accent : '#f59e0b',
                            },
                          }}
                        >
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 1.5 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                                <Chip
                                  size="small"
                                  label={mod.badge}
                                  sx={{
                                    fontWeight: 800,
                                    bgcolor: `${mod.accent}1a`,
                                    color: mod.accent,
                                  }}
                                />
                                {!isUnlocked && (
                                  <Chip
                                    size="small"
                                    icon={<LockRoundedIcon sx={{ fontSize: 13, color: '#d97706 !important' }} />}
                                    label="Plano Completo"
                                    sx={{ height: 22, fontSize: '0.68rem', fontWeight: 700, bgcolor: 'rgba(245, 158, 11, 0.14)', color: isDark ? '#fcd34d' : '#b45309' }}
                                  />
                                )}
                                {certifications[mod.id] && (
                                  <Chip
                                    size="small"
                                    icon={<WorkspacePremiumRoundedIcon sx={{ fontSize: 14, color: '#d97706 !important' }} />}
                                    label={`${certifications[mod.id].score.toFixed(1)}`}
                                    sx={{ height: 22, fontSize: '0.7rem', fontWeight: 700, bgcolor: 'rgba(245, 158, 11, 0.16)', color: isDark ? '#fcd34d' : '#b45309' }}
                                  />
                                )}
                              </Box>
                              <ProgressRing
                                value={modPercent}
                                size={44}
                                stroke={4}
                                color={isUnlocked ? mod.accent : '#94a3b8'}
                                trackColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)'}
                                textColor={isDark ? '#f8fafc' : '#0f172a'}
                              />
                            </Box>

                            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.5, fontSize: '1.08rem' }}>
                              Nível {mod.code} — {mod.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                lineHeight: 1.5,
                              }}
                            >
                              {mod.objective}
                            </Typography>
                          </Box>

                          <Box sx={{ mt: 2.25 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                                {modLessons.length} lições • {modExercises.length} atividades
                              </Typography>
                              <Typography variant="caption" sx={{ color: isUnlocked ? mod.accent : 'text.secondary', fontWeight: 800 }}>
                                {modDone}/{modExercises.length}
                              </Typography>
                            </Box>
                            <Button
                              fullWidth
                              size="small"
                              variant={isUnlocked ? 'contained' : 'outlined'}
                              startIcon={!isUnlocked ? <LockRoundedIcon /> : undefined}
                              endIcon={isUnlocked ? <ArrowForwardRoundedIcon /> : undefined}
                              sx={
                                isUnlocked
                                  ? {
                                      py: 0.85,
                                      bgcolor: mod.accent,
                                      color: '#ffffff',
                                      fontWeight: 700,
                                      '&:hover': { bgcolor: mod.accent, filter: 'brightness(0.92)' },
                                    }
                                  : {
                                      py: 0.85,
                                      borderColor: 'rgba(245, 158, 11, 0.5)',
                                      color: isDark ? '#fcd34d' : '#b45309',
                                      fontWeight: 700,
                                    }
                              }
                            >
                              {isUnlocked ? `Acessar Nível ${mod.code}` : `Desbloquear Nível ${mod.code} (+R$ 5)`}
                            </Button>
                          </Box>
                        </Card>
                      );
                    })}
                  </Box>
                </>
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
                    <Card sx={{ p: 2.5, borderTop: '3px solid #4f46e5' }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Atividades concluídas
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                        {completedCount}
                        <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 0.75 }}>
                          / {totalCount}
                        </Typography>
                      </Typography>
                    </Card>
                    <Card sx={{ p: 2.5, borderTop: '3px solid #10b981' }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Aproveitamento médio
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5, color: '#10b981' }}>
                        {averageAccuracy !== null ? `${averageAccuracy}%` : '—'}
                      </Typography>
                    </Card>
                    <Card sx={{ p: 2.5, borderTop: '3px solid #f59e0b' }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Presenças registradas
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                        {attendanceRecords.length}
                      </Typography>
                    </Card>
                  </Box>

                  {/* Calendário Visual de Ofensiva (Últimos 30 dias) */}
                  {(() => {
                    const last30 = getLast30Days();
                    const activeCount = last30.filter((d) => (activityDays[d.iso] || 0) > 0).length;
                    return (
                      <Card sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LocalFireDepartmentRoundedIcon sx={{ color: '#f59e0b', fontSize: 22 }} />
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                              Calendário de Estudo (Últimos 30 dias)
                            </Typography>
                          </Box>
                          <Chip
                            size="small"
                            label={`${activeCount} dia(s) ativo(s) no mês`}
                            sx={{
                              fontWeight: 700,
                              bgcolor: 'rgba(16, 185, 129, 0.14)',
                              color: isDark ? '#6ee7b7' : '#047857',
                            }}
                          />
                        </Box>
                        <Box
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(10, 1fr)',
                            gap: 0.85,
                          }}
                        >
                          {last30.map((day) => {
                            const count = activityDays[day.iso] || 0;
                            const isToday = day.iso === getTodayIso();
                            const bg =
                              count >= 3
                                ? '#10b981'
                                : count >= 1
                                ? isDark
                                  ? 'rgba(16, 185, 129, 0.5)'
                                  : '#6ee7b7'
                                : isDark
                                ? 'rgba(255,255,255,0.06)'
                                : '#f1f5f9';
                            return (
                              <Tooltip key={day.iso} title={`${day.label}: ${count} atividade(s)`}>
                                <Box
                                  sx={{
                                    height: 30,
                                    borderRadius: 1.5,
                                    bgcolor: bg,
                                    border: isToday ? '2px solid #4f46e5' : '1px solid transparent',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.66rem',
                                    fontWeight: 700,
                                    color: count >= 3 ? '#ffffff' : 'text.secondary',
                                  }}
                                >
                                  {day.label.slice(0, 2)}
                                </Box>
                              </Tooltip>
                            );
                          })}
                        </Box>
                      </Card>
                    );
                  })()}

                  {/* Galeria de Conquistas / Medalhas */}
                  {(() => {
                    const certsCount = Object.keys(certifications || {}).length;
                    const slidesCount = Object.keys(completedSlidesMap || {}).length;
                    const badges = [
                      {
                        id: 'first',
                        emoji: '🚀',
                        title: 'Primeiro Passo',
                        desc: 'Concluiu sua 1ª atividade',
                        unlocked: completedCount >= 1,
                        progress: `${Math.min(completedCount, 1)}/1`,
                        color: '#4f46e5',
                      },
                      {
                        id: 'daily',
                        emoji: '🎯',
                        title: 'Meta Diária',
                        desc: `Fez ${DAILY_GOAL} atividades no mesmo dia`,
                        unlocked: dailyDoneCount >= DAILY_GOAL,
                        progress: `${Math.min(dailyDoneCount, DAILY_GOAL)}/${DAILY_GOAL}`,
                        color: '#10b981',
                      },
                      {
                        id: 'slides',
                        emoji: '🎬',
                        title: 'Estudante Visual',
                        desc: 'Completou slides de 3 lições',
                        unlocked: slidesCount >= 3,
                        progress: `${Math.min(slidesCount, 3)}/3`,
                        color: '#0284c7',
                      },
                      {
                        id: 'marathon',
                        emoji: '⚡',
                        title: 'Ritmo Forte',
                        desc: 'Concluiu 10+ atividades',
                        unlocked: completedCount >= 10,
                        progress: `${Math.min(completedCount, 10)}/10`,
                        color: '#7c3aed',
                      },
                      {
                        id: 'streak',
                        emoji: '🔥',
                        title: 'Ofensiva 3+ Dias',
                        desc: 'Estudou 3 dias seguidos',
                        unlocked: streak >= 3,
                        progress: `${Math.min(streak, 3)}/3d`,
                        color: '#f59e0b',
                      },
                      {
                        id: 'cert',
                        emoji: '🏆',
                        title: 'Certificado CEFR',
                        desc: 'Aprovado em um Simulado Oficial',
                        unlocked: certsCount >= 1,
                        progress: `${Math.min(certsCount, 1)}/1`,
                        color: '#d97706',
                      },
                    ];
                    const unlockedTotal = badges.filter((b) => b.unlocked).length;

                    return (
                      <Card sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <MilitaryTechRoundedIcon sx={{ color: '#4f46e5', fontSize: 22 }} />
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                              Conquistas & Medalhas
                            </Typography>
                          </Box>
                          <Chip
                            size="small"
                            label={`${unlockedTotal}/${badges.length} desbloqueadas`}
                            sx={{
                              fontWeight: 700,
                              bgcolor: 'rgba(79, 70, 229, 0.12)',
                              color: isDark ? '#a5b4fc' : '#4f46e5',
                            }}
                          />
                        </Box>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' }, gap: 1.5 }}>
                          {badges.map((b) => (
                            <Box
                              key={b.id}
                              sx={{
                                p: 1.75,
                                borderRadius: 3,
                                textAlign: 'center',
                                bgcolor: b.unlocked
                                  ? isDark
                                    ? `${b.color}22`
                                    : `${b.color}0f`
                                  : isDark
                                  ? 'rgba(255,255,255,0.03)'
                                  : '#f8fafc',
                                border: b.unlocked
                                  ? `1.5px solid ${b.color}66`
                                  : '1px dashed',
                                borderColor: b.unlocked ? `${b.color}66` : 'divider',
                                opacity: b.unlocked ? 1 : 0.62,
                                transition: 'transform 0.18s ease',
                                '&:hover': b.unlocked ? { transform: 'translateY(-2px)' } : {},
                              }}
                            >
                              <Typography sx={{ fontSize: '1.75rem', lineHeight: 1.1, filter: b.unlocked ? 'none' : 'grayscale(1)' }}>
                                {b.emoji}
                              </Typography>
                              <Typography variant="subtitle2" sx={{ fontWeight: 800, mt: 0.75, fontSize: '0.84rem', color: 'text.primary' }}>
                                {b.title}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.3, mt: 0.25 }}>
                                {b.desc}
                              </Typography>
                              <Chip
                                size="small"
                                label={b.unlocked ? 'Conquistada ✓' : b.progress}
                                sx={{
                                  mt: 1,
                                  height: 20,
                                  fontSize: '0.65rem',
                                  fontWeight: 800,
                                  bgcolor: b.unlocked ? b.color : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                                  color: b.unlocked ? '#ffffff' : 'text.secondary',
                                }}
                              />
                            </Box>
                          ))}
                        </Box>
                      </Card>
                    );
                  })()}

                  {/* Competências por Habilidade (do Teste de Nivelamento ou Certificado) */}
                  {(() => {
                    const certList = Object.values(certifications || {});
                    const latestCertSkills = certList.length > 0 && certList[certList.length - 1]?.skills
                      ? Object.entries(certList[certList.length - 1].skills).map(([k, v]) => ({
                          skill: k.charAt(0).toUpperCase() + k.slice(1),
                          pct: v,
                        }))
                      : null;
                    const displaySkills = Array.isArray(placementSkills) && placementSkills.length > 0
                      ? placementSkills
                      : latestCertSkills;
                    if (!displaySkills) return null;
                    return (
                      <Card sx={{ p: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                          Competências por Habilidade
                        </Typography>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                          {displaySkills.map((s) => (
                            <Box key={s.skill}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Typography variant="body2" fontWeight={600}>{s.skill}</Typography>
                                <Typography variant="body2" fontWeight={700} color={s.pct !== null && s.pct < 60 ? 'error.main' : 'success.main'}>
                                  {s.pct !== null ? `${s.pct}%` : '—'}
                                </Typography>
                              </Box>
                              <LinearProgress
                                variant="determinate"
                                value={s.pct ?? 0}
                                sx={{
                                  height: 7,
                                  borderRadius: 99,
                                  bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
                                  '& .MuiLinearProgress-bar': {
                                    borderRadius: 99,
                                    bgcolor: s.pct !== null && s.pct < 60 ? '#ef4444' : '#4f46e5',
                                  },
                                }}
                              />
                            </Box>
                          ))}
                        </Box>
                      </Card>
                    );
                  })()}

                  {/* Caderno de Erros (Revisão Inteligente sincronizada no Oracle ATP) */}
                  <Card sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Caderno de Erros (Revisão Inteligente)
                      </Typography>
                      <Chip
                        size="small"
                        label={mistakeBook.length === 0 ? 'Em dia' : `${mistakeBook.length} para revisar`}
                        color={mistakeBook.length === 0 ? 'success' : 'warning'}
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>

                    {activeReviewMistake ? (
                      <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? 'rgba(8,12,18,0.65)' : '#f8fafc', border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
                          {activeReviewMistake.exerciseTitle}
                        </Typography>
                        <Typography variant="body1" fontWeight={700} mb={1.5}>
                          {activeReviewMistake.question}
                        </Typography>
                        {Array.isArray(activeReviewMistake.options) && activeReviewMistake.options.length > 0 ? (
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1, mb: 1.5 }}>
                            {activeReviewMistake.options.map((opt) => (
                              <Button
                                key={opt}
                                variant="outlined"
                                size="small"
                                onClick={() => {
                                  const ok = String(opt).trim().toLowerCase() === String(activeReviewMistake.correctAnswer).trim().toLowerCase();
                                  if (ok) {
                                    setReviewFeedback({ isCorrect: true, message: 'Acertou! Esta questão foi removida do seu Caderno de Erros.' });
                                    handleResolveMistake(activeReviewMistake.id);
                                    setTimeout(() => {
                                      setActiveReviewMistake(null);
                                      setReviewFeedback(null);
                                    }, 1200);
                                  } else {
                                    setReviewFeedback({
                                      isCorrect: false,
                                      message: `Ainda não. Resposta correta: "${activeReviewMistake.correctAnswer}". ${activeReviewMistake.explanation || ''}`,
                                    });
                                  }
                                }}
                                sx={{ justifyContent: 'flex-start', textAlign: 'left', whiteSpace: 'normal', py: 1 }}
                              >
                                {opt}
                              </Button>
                            ))}
                          </Box>
                        ) : (
                          <Alert severity="info" sx={{ mb: 1.5 }}>
                            Resposta correta: <strong>{activeReviewMistake.correctAnswer}</strong>
                            <Button
                              size="small"
                              sx={{ ml: 2 }}
                              onClick={() => {
                                handleResolveMistake(activeReviewMistake.id);
                                setActiveReviewMistake(null);
                              }}
                            >
                              Marcar como revisado
                            </Button>
                          </Alert>
                        )}
                        {reviewFeedback && (
                          <Alert severity={reviewFeedback.isCorrect ? 'success' : 'warning'} sx={{ mb: 1 }}>
                            {reviewFeedback.message}
                          </Alert>
                        )}
                        <Button size="small" onClick={() => { setActiveReviewMistake(null); setReviewFeedback(null); }}>
                          Fechar revisão
                        </Button>
                      </Box>
                    ) : mistakeBook.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        Nenhum erro pendente para revisar! Sempre que errar uma questão nos exercícios, ela aparece aqui automaticamente até você acertar.
                      </Typography>
                    ) : (
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                        {mistakeBook.slice(0, 12).map((m) => (
                          <Box
                            key={m.id}
                            sx={{
                              p: 1.75,
                              borderRadius: 2,
                              bgcolor: isDark ? 'rgba(8,12,18,0.5)' : '#f8fafc',
                              border: '1px solid',
                              borderColor: 'divider',
                              display: 'flex',
                              flexDirection: { xs: 'column', sm: 'row' },
                              alignItems: { xs: 'flex-start', sm: 'center' },
                              justifyContent: 'space-between',
                              gap: 1.5,
                            }}
                          >
                            <Box sx={{ minWidth: 0 }}>
                              <Typography variant="caption" color="text.secondary" display="block">
                                {m.exerciseTitle}
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {m.question}
                              </Typography>
                              <Typography variant="caption" color="error.main">
                                Sua resposta: {m.userAnswer || '—'}
                              </Typography>
                            </Box>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => { setActiveReviewMistake(m); setReviewFeedback(null); }}
                              sx={{ flexShrink: 0 }}
                            >
                              Revisar
                            </Button>
                          </Box>
                        ))}
                      </Box>
                    )}
                  </Card>

                  {/* Meus Certificados (A1 → C2) */}
                  <Card sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <WorkspacePremiumRoundedIcon sx={{ color: '#f59e0b', fontSize: 22 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          Meus Certificados CEFR (A1 → C2)
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                        {import.meta.env.DEV && (
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => setDevPreviewCertLevel('a1')}
                            sx={{
                              borderColor: 'rgba(245, 158, 11, 0.5)',
                              color: isDark ? '#fcd34d' : '#b45309',
                              fontWeight: 700,
                              fontSize: '0.74rem',
                            }}
                          >
                            👀 Prévia do Certificado (DEV)
                          </Button>
                        )}
                        <Chip
                          size="small"
                          label={`${Object.keys(certifications || {}).length}/6 conquistados`}
                          sx={{ fontWeight: 700, bgcolor: 'rgba(245,158,11,0.14)', color: isDark ? '#fcd34d' : '#b45309' }}
                        />
                      </Box>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 1.5 }}>
                      {CEFR_MODULES.map((mod) => {
                        const cert = certifications?.[mod.id];
                        const modEx = assignedExercises.filter((p) => getCefrModuleForExercise(p) === mod.id);
                        const modDone = modEx.filter((p) => p.status === 'completed').length;
                        const unlocked = Boolean(cert) || (modEx.length > 0 && modDone >= modEx.length && isModuleAllowedByPlan(mod.id));

                        return (
                          <Box
                            key={mod.id}
                            sx={{
                              p: 2,
                              borderRadius: 2.5,
                              bgcolor: isDark ? 'rgba(8,12,18,0.55)' : '#f8fafc',
                              border: `1px solid ${cert ? 'rgba(245,158,11,0.45)' : 'divider'}`,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: 1.25,
                            }}
                          >
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Chip size="small" label={`CEFR ${mod.code}`} sx={{ fontWeight: 800, bgcolor: `${mod.accent}1f`, color: mod.accent }} />
                              {cert ? (
                                <Typography variant="caption" sx={{ fontWeight: 800, color: '#f59e0b' }}>
                                  Nota {cert.score.toFixed(1)}
                                </Typography>
                              ) : (
                                <Typography variant="caption" color="text.secondary">
                                  {modDone}/{modEx.length}
                                </Typography>
                              )}
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {cert ? `Emitido em ${cert.date}` : unlocked ? 'Simulado liberado!' : 'Conclua 100% do nível para liberar'}
                            </Typography>
                            <Button
                              size="small"
                              variant={cert || unlocked ? 'contained' : 'outlined'}
                              disabled={!cert && !unlocked}
                              onClick={() => setActiveExamLevel(mod.id)}
                              sx={
                                cert
                                  ? { bgcolor: '#f59e0b', color: '#ffffff', '&:hover': { bgcolor: '#d97706' } }
                                  : unlocked
                                  ? { bgcolor: '#4f46e5', color: '#ffffff' }
                                  : {}
                              }
                            >
                              {cert ? 'Abrir / Imprimir PDF' : unlocked ? 'Fazer Simulado' : 'Bloqueado'}
                            </Button>
                          </Box>
                        );
                      })}
                    </Box>
                  </Card>

                  {/* Presenças */}
                  <Card sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <EventAvailableRoundedIcon sx={{ color: '#4f46e5', fontSize: 20 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Frequência de aulas
                      </Typography>
                    </Box>
                    {attendanceRecords.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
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
                              bgcolor: isDark ? 'rgba(99, 102, 241, 0.14)' : 'rgba(79, 70, 229, 0.08)',
                              color: 'text.primary',
                              border: isDark ? '1px solid rgba(129, 140, 248, 0.28)' : '1px solid rgba(79, 70, 229, 0.2)',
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
          </Suspense>
        </Box>

        {/* Modal de Upgrade de Plano (Essencial A1–B1 → Completo A1–C2) */}
        <Dialog open={Boolean(upgradeModalMod)} onClose={() => setUpgradeModalMod(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 800 }}>
            Desbloqueie o Nível {upgradeModalMod?.code} 🚀
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
              Seu plano atual (<strong>Essencial • R$ 15/mês</strong>) libera os níveis <strong>A1, A2 e B1</strong>. Por apenas <strong>+R$ 5/mês</strong> (Plano Completo — R$ 20/mês), você desbloqueia <strong>B2, C1 e C2</strong> com todas as 420 atividades e certificados internacionais!
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setUpgradeModalMod(null)} sx={{ color: 'text.secondary' }}>
              Agora não
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                const msg = `Olá! Sou ${user?.name || 'aluno'} (${user?.email || ''}) e quero fazer upgrade do Plano Essencial (R$ 15) para o Plano Completo A1–C2 (R$ 20/mês)!`;
                window.open(`https://wa.me/5581995126839?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                setUpgradeModalMod(null);
              }}
              sx={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c)', color: '#ffffff' }}
            >
              Liberar por +R$ 5 no WhatsApp
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}
