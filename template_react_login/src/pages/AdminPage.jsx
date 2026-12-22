import { useState, useEffect, useContext, useMemo } from 'react';
import {
  Box,
  Button,
  TextField,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Checkbox,
  ListItemText,
  IconButton,
  InputAdornment,
  ThemeProvider,
  createTheme,
  Tabs,
  Tab,
} from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../utils/apiClient';

const wiseAdminTheme = createTheme({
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
    success: { main: '#22c55e' },
    warning: { main: '#f59e0b' },
    error: { main: '#f87171' },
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
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0f1722',
          backgroundImage: 'none',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 16,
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

const TYPE_LABELS = {
  quiz: 'Quiz',
  writing: 'Escrita',
  'true-false': 'V ou F',
  'sentence-order': 'Frases',
  matching: 'Relacionar',
  flashcards: 'Flashcards',
  speaking: 'Pronúncia',
  text: 'Leitura',
};

const ACCESS_PLANS = {
  essential_b1: { label: 'Essencial A1–B1 (R$ 15/mês)', short: 'Essencial A1–B1', color: '#0284c7' },
  complete_c2: { label: 'Completo A1–C2 (R$ 20/mês)', short: 'Completo A1–C2', color: '#14b8a6' },
  live_classes: { label: 'Aulas ao Vivo + Completo (R$ 250/mês)', short: 'Aulas ao Vivo', color: '#f59e0b' },
};

function addDaysIso(days = 30, baseDateStr = '') {
  const base = baseDateStr ? new Date(`${baseDateStr}T12:00:00`) : new Date();
  const validBase = Number.isNaN(base.getTime()) ? new Date() : base;
  const start = validBase > new Date() ? validBase : new Date();
  start.setDate(start.getDate() + days);
  return start.toISOString().split('T')[0];
}

function getDaysRemaining(dateStr) {
  if (!dateStr) return null;
  const exp = new Date(`${dateStr}T23:59:59`);
  if (Number.isNaN(exp.getTime())) return null;
  return Math.ceil((exp.getTime() - Date.now()) / 86400000);
}

function generateReadablePassword() {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `Wise#${digits}`;
}

const JSON_TEMPLATES = {
  quiz: `{
  "title": "Quiz: Present Simple",
  "type": "quiz",
  "level": "Beginner",
  "content": {
    "text": "Texto de apoio opcional...",
    "questions": [
      {
        "question": "She ___ coffee every day.",
        "options": ["drink", "drinks", "drinking", "drank"],
        "correct": "drinks"
      }
    ]
  }
}`,
  writing: `{
  "title": "Write about your routine",
  "type": "writing",
  "level": "Intermediate",
  "content": {
    "prompt": "Write 5-8 sentences about your daily routine.",
    "minWords": 30,
    "tips": ["Use Present Simple", "Include time expressions"]
  }
}`,
  'true-false': `{
  "title": "True or False: London Life",
  "type": "true-false",
  "level": "Beginner",
  "content": {
    "text": "John lives in London and takes the subway...",
    "statements": [
      { "statement": "John lives in New York.", "correct": false },
      { "statement": "He uses public transport.", "correct": true }
    ]
  }
}`,
  flashcards: `{
  "title": "Vocabulário de Viagem",
  "type": "flashcards",
  "level": "Beginner",
  "content": {
    "instructions": "Clique no cartão para ver a tradução.",
    "cards": [
      { "front": "Airport", "back": "Aeroporto" },
      { "front": "Luggage", "back": "Bagagem", "example": "My luggage is too heavy." }
    ]
  }
}`,
};

export default function AdminPage() {
  const { user, logout } = useContext(AuthContext);

  // Tabs: 0 = Alunos, 1 = Atividades, 2 = Frequência, 3 = Acompanhamento
  const [tab, setTab] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [plans, setPlans] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [allExercises, setAllExercises] = useState([]);
  const [globalAttendance, setGlobalAttendance] = useState([]);

  const [studentSearch, setStudentSearch] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [exerciseSearch, setExerciseSearch] = useState('');
  const [exerciseLevelFilter, setExerciseLevelFilter] = useState('ALL');
  const [exercisePage, setExercisePage] = useState(1);
  const EXERCISES_PER_PAGE = 30;

  // Teacher / Admin Dialog
  const [openTeacherDialog, setOpenTeacherDialog] = useState(false);
  const [editTeacherId, setEditTeacherId] = useState(null);
  const [createdTeacherCreds, setCreatedTeacherCreds] = useState(null);
  const [teacherForm, setTeacherForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'teacher',
  });

  const isMainAdmin = user?.role === 'admin';

  // Student Dialog
  const [openStudentDialog, setOpenStudentDialog] = useState(false);
  const [editStudentId, setEditStudentId] = useState(null);
  const [editEnrollmentId, setEditEnrollmentId] = useState(null);
  const [createdCredentials, setCreatedCredentials] = useState(null);
  const [studentForm, setStudentForm] = useState({
    name: '',
    email: '',
    password: '',
    planId: '',
    studentLevel: 'Beginner',
    accessPlan: 'complete_c2',
    accessExpiresAt: addDaysIso(30),
    pricePerClass: 0,
    classesPerWeek: 1,
    lessonDescription: '',
    startDate: new Date().toISOString().split('T')[0],
  });

  // Exercise Import Dialog
  const [openImportDialog, setOpenImportDialog] = useState(false);
  const [importJson, setImportJson] = useState('');
  const [importType, setImportType] = useState('mixed');

  // Manual Exercise Dialog
  const [openManualDialog, setOpenManualDialog] = useState(false);
  const [manualEx, setManualEx] = useState({
    title: '',
    type: 'quiz',
    level: 'Beginner',
    text: '',
    question: '',
    options: ['', '', '', ''],
    correct: '',
    writingPrompt: '',
    writingMinWords: 30,
  });

  // JSON viewer
  const [selectedExerciseJson, setSelectedExerciseJson] = useState(null);

  // Attendance Dialog
  const [openAttendanceDialog, setOpenAttendanceDialog] = useState(false);
  const [editAttendanceId, setEditAttendanceId] = useState(null);
  const [attendanceForm, setAttendanceForm] = useState({
    userId: '',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
  });

  // Student Monitoring / Assignment
  const [selectedMonitorStudent, setSelectedMonitorStudent] = useState(null);
  const [studentProgress, setStudentProgress] = useState([]);
  const [openAssignDialog, setOpenAssignDialog] = useState(false);
  const [selectedExercisesToAssign, setSelectedExercisesToAssign] = useState([]);
  const [selectedProgressEntry, setSelectedProgressEntry] = useState(null);

  const loadAll = async () => {
    try {
      const [plansRes, usersRes, enrollRes, exRes, attRes] = await Promise.all([
        apiClient.get('/plans'),
        apiClient.get('/users'),
        apiClient.get('/enrollments'),
        apiClient.get('/exercises'),
        apiClient.get('/attendance'),
      ]);
      const allUsers = Array.isArray(usersRes.data) ? usersRes.data : [];
      setPlans(Array.isArray(plansRes.data) ? plansRes.data : []);
      setStudents(allUsers.filter((u) => u.role === 'student'));
      setTeachers(allUsers.filter((u) => u.role === 'teacher' || u.role === 'admin'));
      setEnrollments(Array.isArray(enrollRes.data) ? enrollRes.data : []);
      setAllExercises(Array.isArray(exRes.data) ? exRes.data : []);
      setGlobalAttendance(Array.isArray(attRes.data) ? attRes.data : []);
    } catch (err) {
      setError('Erro ao carregar dados do painel: ' + (err.response?.data?.error || err.message));
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flashNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3500);
  };

  // KPIs
  const classesThisMonth = useMemo(() => {
    const now = new Date();
    return globalAttendance.filter((a) => {
      const d = new Date(a.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
  }, [globalAttendance]);

  const filteredStudents = useMemo(() => {
    if (!studentSearch.trim()) return students;
    const q = studentSearch.toLowerCase();
    return students.filter(
      (s) => (s.name || '').toLowerCase().includes(q) || (s.email || '').toLowerCase().includes(q)
    );
  }, [students, studentSearch]);

  const filteredExercises = useMemo(() => {
    let list = allExercises;
    if (exerciseLevelFilter !== 'ALL') {
      const prefix = exerciseLevelFilter.toLowerCase();
      list = list.filter((ex) => {
        const title = (ex.title || '').toLowerCase();
        const level = (ex.level || '').toLowerCase();
        return title.startsWith(prefix) || title.includes(`[${prefix}`) || title.includes(`${prefix}.`) || level.includes(prefix);
      });
    }
    if (exerciseSearch.trim()) {
      const q = exerciseSearch.toLowerCase();
      list = list.filter(
        (ex) =>
          (ex.title || '').toLowerCase().includes(q) ||
          (ex.type || '').toLowerCase().includes(q) ||
          (ex.level || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [allExercises, exerciseSearch, exerciseLevelFilter]);

  const totalExercisePages = Math.max(1, Math.ceil(filteredExercises.length / EXERCISES_PER_PAGE));
  const safeExercisePage = Math.min(exercisePage, totalExercisePages);
  const paginatedExercises = useMemo(() => {
    const start = (safeExercisePage - 1) * EXERCISES_PER_PAGE;
    return filteredExercises.slice(start, start + EXERCISES_PER_PAGE);
  }, [filteredExercises, safeExercisePage]);

  // --- Student CRUD ---
  const handleOpenCreateStudent = () => {
    setEditStudentId(null);
    setEditEnrollmentId(null);
    setStudentForm({
      name: '',
      email: '',
      password: generateReadablePassword(),
      planId: plans[0]?.id || '',
      studentLevel: 'Beginner',
      accessPlan: 'complete_c2',
      accessExpiresAt: addDaysIso(30),
      pricePerClass: 0,
      classesPerWeek: 1,
      lessonDescription: '',
      startDate: new Date().toISOString().split('T')[0],
    });
    setOpenStudentDialog(true);
  };

  const handleOpenEditStudent = (student) => {
    const enrollment = enrollments.find((e) => e.userId === student.id);
    setEditStudentId(student.id);
    setEditEnrollmentId(enrollment?.id || null);
    setStudentForm({
      name: student.name || '',
      email: student.email || '',
      password: '',
      planId: enrollment?.planId || plans[0]?.id || '',
      studentLevel: enrollment?.studentLevel || 'Beginner',
      accessPlan: student.accessPlan || 'complete_c2',
      accessExpiresAt: student.accessExpiresAt || '',
      pricePerClass: enrollment?.pricePerClass || 0,
      classesPerWeek: enrollment?.classesPerWeek || 1,
      lessonDescription: enrollment?.lessonDescription || '',
      startDate: enrollment?.startDate
        ? new Date(enrollment.startDate).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
    });
    setOpenStudentDialog(true);
  };

  const handleRenewStudent30Days = async (student) => {
    try {
      setError('');
      const nextExp = addDaysIso(30, student.accessExpiresAt || '');
      await apiClient.put(`/student-meta/${student.id}`, {
        accessPlan: student.accessPlan || 'complete_c2',
        accessExpiresAt: nextExp,
      });
      flashNotice(`Acesso de ${student.name} renovado até ${new Date(`${nextExp}T12:00:00`).toLocaleDateString('pt-BR')}.`);
      await loadAll();
    } catch (err) {
      setError('Erro ao renovar acesso: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleSaveStudent = async () => {
    try {
      setError('');
      if (editStudentId) {
        const payload = { name: studentForm.name, email: studentForm.email };
        if (studentForm.password) payload.password = studentForm.password;
        await apiClient.put(`/users/${editStudentId}`, payload);

        if (editEnrollmentId) {
          await apiClient.put(`/enrollments/${editEnrollmentId}`, {
            studentLevel: studentForm.studentLevel,
            pricePerClass: parseFloat(studentForm.pricePerClass) || 0,
            classesPerWeek: parseInt(studentForm.classesPerWeek, 10) || 1,
            lessonDescription: studentForm.lessonDescription,
            startDate: studentForm.startDate,
          });
        }
        await apiClient.put(`/student-meta/${editStudentId}`, {
          accessPlan: studentForm.accessPlan || 'complete_c2',
          accessExpiresAt: studentForm.accessExpiresAt || '',
        });
        flashNotice('Aluno e plano atualizados com sucesso.');
      } else {
        let selectedPlanId = studentForm.planId;
        if (!selectedPlanId && plans.length === 0) {
          const planRes = await apiClient.post('/plans', { name: 'Plano Padrão', level: 'Beginner', price: 0 });
          selectedPlanId = planRes.data.plan.id;
        } else if (!selectedPlanId && plans.length > 0) {
          selectedPlanId = plans[0].id;
        }

        const userRes = await apiClient.post('/users', {
          name: studentForm.name,
          email: studentForm.email,
          password: studentForm.password,
          role: 'student',
        });
        const newUserId = userRes.data.user.id;

        await apiClient.post('/enrollments', {
          userId: newUserId,
          planId: parseInt(selectedPlanId, 10),
          studentLevel: studentForm.studentLevel,
          pricePerClass: parseFloat(studentForm.pricePerClass) || 0,
          classesPerWeek: parseInt(studentForm.classesPerWeek, 10) || 1,
          lessonDescription: studentForm.lessonDescription,
          startDate: studentForm.startDate,
        });
        await apiClient.put(`/student-meta/${newUserId}`, {
          accessPlan: studentForm.accessPlan || 'complete_c2',
          accessExpiresAt: studentForm.accessExpiresAt || '',
        });

        setCreatedCredentials({
          name: studentForm.name,
          email: studentForm.email,
          password: studentForm.password,
          planLabel: ACCESS_PLANS[studentForm.accessPlan]?.label || 'Completo A1–C2',
          expiresAt: studentForm.accessExpiresAt,
        });
        flashNotice('Aluno cadastrado e plano ativado com sucesso.');
      }
      setOpenStudentDialog(false);
      await loadAll();
    } catch (err) {
      setError('Erro ao salvar aluno: ' + (err.response?.data?.error || err.response?.data?.message || err.message));
    }
  };

  const handleDeleteStudent = async (student) => {
    if (!window.confirm(`Excluir o aluno ${student.name}? Todo o histórico dele será removido.`)) return;
    try {
      await apiClient.delete(`/users/${student.id}`);
      if (selectedMonitorStudent?.id === student.id) {
        setSelectedMonitorStudent(null);
        setStudentProgress([]);
      }
      flashNotice('Aluno excluído.');
      await loadAll();
    } catch (err) {
      setError('Erro ao excluir aluno: ' + err.message);
    }
  };

  // --- Progress & Assignments ---
  const handleSelectStudentProgress = async (student) => {
    try {
      setError('');
      setSelectedMonitorStudent(student);
      const res = await apiClient.get(`/progress/${student.id}`);
      setStudentProgress(Array.isArray(res.data) ? res.data : []);
      setTab(3);
    } catch (err) {
      setError('Erro ao carregar progresso: ' + err.message);
    }
  };

  const handleAssignAllToStudent = async (student) => {
    try {
      setError('');
      const res = await apiClient.post('/assignments/assign-all', { userId: student.id });
      flashNotice(`Trilha completa liberada para ${student.name} (${res.data?.totalAssigned || 'todas'} atividades).`);
      if (selectedMonitorStudent?.id === student.id) {
        await handleSelectStudentProgress(student);
      }
    } catch (err) {
      setError('Erro ao liberar trilha completa: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleAssignExercises = async () => {
    if (!selectedMonitorStudent || selectedExercisesToAssign.length === 0) return;
    try {
      await Promise.all(
        selectedExercisesToAssign.map((exId) =>
          apiClient.post('/assignments', {
            userId: selectedMonitorStudent.id,
            exerciseId: parseInt(exId, 10),
          })
        )
      );
      setSelectedExercisesToAssign([]);
      setOpenAssignDialog(false);
      flashNotice('Atividades atribuídas ao aluno.');
      await handleSelectStudentProgress(selectedMonitorStudent);
    } catch (err) {
      setError('Erro ao atribuir atividades: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleRestartProgress = async (entry) => {
    if (!window.confirm(`Reiniciar "${entry.exercise?.title}" para ${selectedMonitorStudent?.name}?`)) return;
    try {
      await apiClient.put('/progress/reset', {
        userId: selectedMonitorStudent.id,
        exerciseId: entry.exercise.id,
      });
      flashNotice('Atividade reiniciada.');
      await handleSelectStudentProgress(selectedMonitorStudent);
    } catch (err) {
      setError('Erro ao reiniciar atividade: ' + err.message);
    }
  };

  // --- Exercises ---
  const handleImportExercises = async () => {
    try {
      setError('');
      const parsed = JSON.parse(importJson);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      const processed = arr.map((ex) => ({
        ...ex,
        type: importType === 'mixed' ? ex.type || 'quiz' : importType,
        isRpg: false,
      }));
      const planId = plans[0]?.id || 1;
      await apiClient.post('/exercises/import', { exercises: processed, planId });
      setImportJson('');
      setOpenImportDialog(false);
      flashNotice(`${processed.length} atividade(s) importada(s).`);
      await loadAll();
    } catch (err) {
      setError('Erro ao importar JSON: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleCreateManualExercise = async () => {
    try {
      setError('');
      const planId = plans[0]?.id || 1;
      let content = { text: manualEx.text };
      if (manualEx.type === 'quiz') {
        content = {
          text: manualEx.text,
          questions: [
            {
              question: manualEx.question,
              options: manualEx.options.filter(Boolean),
              correct: manualEx.correct,
            },
          ],
        };
      } else if (manualEx.type === 'writing') {
        content = {
          prompt: manualEx.writingPrompt,
          minWords: parseInt(manualEx.writingMinWords, 10) || 30,
        };
      }

      await apiClient.post('/exercises', {
        title: manualEx.title,
        type: manualEx.type,
        level: manualEx.level,
        isRpg: false,
        planId,
        content,
      });

      setOpenManualDialog(false);
      setManualEx({
        title: '',
        type: 'quiz',
        level: 'Beginner',
        text: '',
        question: '',
        options: ['', '', '', ''],
        correct: '',
        writingPrompt: '',
        writingMinWords: 30,
      });
      flashNotice('Atividade criada com sucesso.');
      await loadAll();
    } catch (err) {
      setError('Erro ao criar atividade: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDeleteExercise = async (id) => {
    if (!window.confirm('Excluir esta atividade?')) return;
    try {
      await apiClient.delete(`/exercises/${id}`);
      flashNotice('Atividade removida.');
      await loadAll();
    } catch (err) {
      setError('Erro ao excluir atividade: ' + err.message);
    }
  };

  // --- Teachers / Staff ---
  const filteredTeachers = useMemo(() => {
    const q = teacherSearch.trim().toLowerCase();
    if (!q) return teachers;
    return teachers.filter(
      (t) =>
        (t.name || '').toLowerCase().includes(q) ||
        (t.email || '').toLowerCase().includes(q)
    );
  }, [teachers, teacherSearch]);

  const handleOpenCreateTeacher = () => {
    setEditTeacherId(null);
    setTeacherForm({
      name: '',
      email: '',
      password: generateReadablePassword(),
      role: 'teacher',
    });
    setOpenTeacherDialog(true);
  };

  const handleOpenEditTeacher = (t) => {
    setEditTeacherId(t.id);
    setTeacherForm({
      name: t.name || '',
      email: t.email || '',
      password: '',
      role: t.role || 'teacher',
    });
    setOpenTeacherDialog(true);
  };

  const handleSaveTeacher = async () => {
    try {
      setError('');
      if (!teacherForm.name.trim() || !teacherForm.email.trim()) {
        setError('Informe nome e e-mail do professor.');
        return;
      }
      if (!editTeacherId && !teacherForm.password.trim()) {
        setError('Defina uma senha para o novo professor.');
        return;
      }
      if (editTeacherId) {
        const payload = {
          name: teacherForm.name.trim(),
          email: teacherForm.email.trim(),
        };
        if (teacherForm.password.trim()) payload.password = teacherForm.password.trim();
        await apiClient.put(`/users/${editTeacherId}`, payload);
        flashNotice('Cadastro do professor atualizado!');
      } else {
        await apiClient.post('/users', {
          name: teacherForm.name.trim(),
          email: teacherForm.email.trim(),
          password: teacherForm.password.trim(),
          role: teacherForm.role === 'admin' ? 'admin' : 'teacher',
        });
        setCreatedTeacherCreds({
          name: teacherForm.name.trim(),
          email: teacherForm.email.trim(),
          password: teacherForm.password.trim(),
          roleLabel: teacherForm.role === 'admin' ? 'Administrador' : 'Professor',
        });
        flashNotice('Professor cadastrado com sucesso!');
      }
      setOpenTeacherDialog(false);
      await loadAll();
    } catch (err) {
      setError('Erro ao salvar professor: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDeleteTeacher = async (t) => {
    if (t.id === user?.id) {
      setError('Você não pode excluir sua própria conta.');
      return;
    }
    if (!window.confirm(`Excluir a conta de ${t.name} (${t.email})?`)) return;
    try {
      await apiClient.delete(`/users/${t.id}`);
      flashNotice('Conta removida.');
      await loadAll();
    } catch (err) {
      setError('Erro ao excluir: ' + (err.response?.data?.error || err.message));
    }
  };

  // --- Attendance ---
  const handleOpenAttendance = (att = null) => {
    if (att) {
      setEditAttendanceId(att.id);
      setAttendanceForm({
        userId: att.userId,
        date: new Date(att.date).toISOString().split('T')[0],
        time: att.time || '14:00',
      });
    } else {
      setEditAttendanceId(null);
      setAttendanceForm({
        userId: students[0]?.id || '',
        date: new Date().toISOString().split('T')[0],
        time: '14:00',
      });
    }
    setOpenAttendanceDialog(true);
  };

  const handleSaveAttendance = async () => {
    try {
      setError('');
      if (editAttendanceId) {
        await apiClient.put(`/attendance/${editAttendanceId}`, attendanceForm);
        flashNotice('Presença atualizada.');
      } else {
        await apiClient.post('/attendance', {
          ...attendanceForm,
          userId: parseInt(attendanceForm.userId, 10),
        });
        flashNotice('Presença registrada.');
      }
      setOpenAttendanceDialog(false);
      await loadAll();
    } catch (err) {
      setError('Erro ao salvar presença: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDeleteAttendance = async (id) => {
    if (!window.confirm('Remover este registro de presença?')) return;
    try {
      await apiClient.delete(`/attendance/${id}`);
      flashNotice('Registro removido.');
      await loadAll();
    } catch (err) {
      setError('Erro ao remover presença: ' + err.message);
    }
  };

  return (
    <ThemeProvider theme={wiseAdminTheme}>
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
            bgcolor: 'rgba(8, 12, 18, 0.84)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
          }}
        >
          <Box
            sx={{
              maxWidth: 1120,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box component="img" src="/wiseenglish_logo.svg" alt="WiseEnglish" sx={{ width: 32, height: 32, borderRadius: '8px' }} />
              <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em' }}>
                Wise<span style={{ color: '#2dd4bf' }}>English</span>
              </Typography>
              <Chip
                size="small"
                label={isMainAdmin ? 'Admin' : 'Professor'}
                sx={{
                  ml: 0.5,
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  bgcolor: isMainAdmin ? 'rgba(20, 184, 166, 0.14)' : 'rgba(14, 165, 233, 0.16)',
                  color: isMainAdmin ? '#5eead4' : '#38bdf8',
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="body2" sx={{ color: '#94a3b8', display: { xs: 'none', sm: 'block' } }}>
                {user?.name || 'Administrador'}
              </Typography>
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

        <Box sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, sm: 3 }, pt: 3.5 }}>
          {/* 3 KPIs limpos */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
              gap: 2,
              mb: 3,
            }}
          >
            <Card sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Total de alunos
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                {students.length}
              </Typography>
            </Card>
            <Card sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Atividades cadastradas
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#2dd4bf' }}>
                {allExercises.length}
              </Typography>
            </Card>
            <Card sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                Aulas este mês
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                {classesThisMonth}
              </Typography>
            </Card>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2.5 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}
          {notice && (
            <Alert severity="success" sx={{ mb: 2.5, borderRadius: 2.5 }} onClose={() => setNotice('')}>
              {notice}
            </Alert>
          )}

          {/* Container principal com 4 abas limpas */}
          <Card sx={{ overflow: 'hidden' }}>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                px: 2,
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                '& .MuiTabs-indicator': { bgcolor: '#14b8a6', height: 2.5 },
                '& .MuiTab-root': {
                  minHeight: 54,
                  fontWeight: 600,
                  color: '#94a3b8',
                  '&.Mui-selected': { color: '#5eead4' },
                },
              }}
            >
              <Tab icon={<PeopleRoundedIcon fontSize="small" />} iconPosition="start" label="Alunos" />
              <Tab icon={<MenuBookRoundedIcon fontSize="small" />} iconPosition="start" label="Atividades" />
              <Tab icon={<EventAvailableRoundedIcon fontSize="small" />} iconPosition="start" label="Frequência" />
              <Tab icon={<AssessmentRoundedIcon fontSize="small" />} iconPosition="start" label="Acompanhamento" />
              {isMainAdmin && (
                <Tab icon={<SchoolRoundedIcon fontSize="small" />} iconPosition="start" label={`Professores (${teachers.length})`} />
              )}
            </Tabs>

            <Box sx={{ p: { xs: 2, sm: 3 } }}>
              {/* ==================== ABA 0: ALUNOS ==================== */}
              {tab === 0 && (
                <Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
                    <TextField
                      size="small"
                      placeholder="Buscar aluno..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      sx={{ width: { xs: '100%', sm: 260 } }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchRoundedIcon sx={{ fontSize: 18, color: '#64748b' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleOpenCreateStudent}>
                      Novo aluno
                    </Button>
                  </Box>

                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Nome</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>E-mail</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Plano & Validade</TableCell>
                          <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>Ações</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredStudents.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4, color: '#64748b' }}>
                              Nenhum aluno cadastrado.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredStudents.map((st) => {
                            const planMeta = ACCESS_PLANS[st.accessPlan] || ACCESS_PLANS.complete_c2;
                            const daysLeft = getDaysRemaining(st.accessExpiresAt);
                            return (
                              <TableRow key={st.id} hover>
                                <TableCell sx={{ fontWeight: 600 }}>{st.name}</TableCell>
                                <TableCell sx={{ color: '#94a3b8' }}>{st.email}</TableCell>
                                <TableCell>
                                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
                                    <Chip
                                      size="small"
                                      label={planMeta.short}
                                      sx={{
                                        bgcolor: `${planMeta.color}22`,
                                        color: planMeta.color,
                                        fontWeight: 700,
                                        fontSize: '0.72rem',
                                      }}
                                    />
                                    <Chip
                                      size="small"
                                      label={
                                        daysLeft === null
                                          ? 'Sem venc.'
                                          : daysLeft < 0
                                          ? 'Expirado'
                                          : `${daysLeft}d`
                                      }
                                      sx={{
                                        bgcolor:
                                          daysLeft !== null && daysLeft < 0
                                            ? 'rgba(248,113,113,0.16)'
                                            : daysLeft !== null && daysLeft <= 5
                                            ? 'rgba(245,158,11,0.16)'
                                            : 'rgba(255,255,255,0.06)',
                                        color:
                                          daysLeft !== null && daysLeft < 0
                                            ? '#fca5a5'
                                            : daysLeft !== null && daysLeft <= 5
                                            ? '#fcd34d'
                                            : '#cbd5e1',
                                        fontSize: '0.72rem',
                                        fontWeight: 700,
                                      }}
                                    />
                                  </Box>
                                </TableCell>
                                <TableCell align="right">
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() => handleRenewStudent30Days(st)}
                                    sx={{
                                      mr: 0.75,
                                      minWidth: 'auto',
                                      px: 1.1,
                                      fontSize: '0.72rem',
                                      borderColor: 'rgba(20,184,166,0.35)',
                                      color: '#5eead4',
                                    }}
                                    title="Renovar acesso por +30 dias"
                                  >
                                    +30d
                                  </Button>
                                  <Button
                                    size="small"
                                    startIcon={<AssignmentRoundedIcon fontSize="small" />}
                                    onClick={() => handleSelectStudentProgress(st)}
                                    sx={{ mr: 0.5, color: '#5eead4' }}
                                  >
                                    Atividades
                                  </Button>
                                  <IconButton size="small" onClick={() => handleOpenEditStudent(st)} sx={{ color: '#94a3b8' }}>
                                    <EditRoundedIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small" onClick={() => handleDeleteStudent(st)} sx={{ color: '#f87171' }}>
                                    <DeleteOutlineRoundedIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}

              {/* ==================== ABA 1: ATIVIDADES ==================== */}
              {tab === 1 && (
                <Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, mb: 1.75 }}>
                    <TextField
                      size="small"
                      placeholder="Buscar atividade..."
                      value={exerciseSearch}
                      onChange={(e) => {
                        setExerciseSearch(e.target.value);
                        setExercisePage(1);
                      }}
                      sx={{ width: { xs: '100%', sm: 260 } }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchRoundedIcon sx={{ fontSize: 18, color: '#64748b' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Box sx={{ display: 'flex', gap: 1.25 }}>
                      <Button
                        variant="outlined"
                        startIcon={<CloudUploadRoundedIcon />}
                        onClick={() => setOpenImportDialog(true)}
                        sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#e2e8f0' }}
                      >
                        Importar JSON
                      </Button>
                      <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setOpenManualDialog(true)}>
                        Nova atividade
                      </Button>
                    </Box>
                  </Box>

                  {/* Filtros rápidos por nível CEFR */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 2 }}>
                    <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                      {['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                        <Chip
                          key={lvl}
                          size="small"
                          label={lvl === 'ALL' ? `Todos (${allExercises.length})` : lvl}
                          clickable
                          onClick={() => {
                            setExerciseLevelFilter(lvl);
                            setExercisePage(1);
                          }}
                          sx={{
                            fontWeight: 700,
                            bgcolor: exerciseLevelFilter === lvl ? '#14b8a6' : 'rgba(255,255,255,0.05)',
                            color: exerciseLevelFilter === lvl ? '#041214' : '#94a3b8',
                          }}
                        />
                      ))}
                    </Box>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>
                      {filteredExercises.length === 0
                        ? '0 atividades'
                        : `Exibindo ${(safeExercisePage - 1) * EXERCISES_PER_PAGE + 1}–${Math.min(
                            safeExercisePage * EXERCISES_PER_PAGE,
                            filteredExercises.length
                          )} de ${filteredExercises.length}`}
                    </Typography>
                  </Box>

                  <TableContainer
                    sx={{
                      maxHeight: 460,
                      overflowY: 'auto',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 2.5,
                    }}
                  >
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ bgcolor: '#0f1722', color: '#94a3b8', fontWeight: 600 }}>Título</TableCell>
                          <TableCell sx={{ bgcolor: '#0f1722', color: '#94a3b8', fontWeight: 600 }}>Tipo</TableCell>
                          <TableCell sx={{ bgcolor: '#0f1722', color: '#94a3b8', fontWeight: 600 }}>Nível</TableCell>
                          <TableCell align="right" sx={{ bgcolor: '#0f1722', color: '#94a3b8', fontWeight: 600 }}>Ações</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {paginatedExercises.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4, color: '#64748b' }}>
                              Nenhuma atividade encontrada.
                            </TableCell>
                          </TableRow>
                        ) : (
                          paginatedExercises.map((ex) => (
                            <TableRow key={ex.id} hover>
                              <TableCell sx={{ fontWeight: 600 }}>{ex.title}</TableCell>
                              <TableCell>
                                <Chip
                                  size="small"
                                  label={TYPE_LABELS[ex.type] || ex.type}
                                  sx={{ bgcolor: 'rgba(20, 184, 166, 0.12)', color: '#5eead4', fontSize: '0.75rem' }}
                                />
                              </TableCell>
                              <TableCell sx={{ color: '#94a3b8' }}>{ex.level || 'Beginner'}</TableCell>
                              <TableCell align="right">
                                <IconButton size="small" onClick={() => setSelectedExerciseJson(ex)} sx={{ color: '#94a3b8' }}>
                                  <CodeRoundedIcon fontSize="small" />
                                </IconButton>
                                <IconButton size="small" onClick={() => handleDeleteExercise(ex.id)} sx={{ color: '#f87171' }}>
                                  <DeleteOutlineRoundedIcon fontSize="small" />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {/* Paginação leve (30 por página) */}
                  {totalExercisePages > 1 && (
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mt: 2 }}>
                      <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                        Página <strong>{safeExercisePage}</strong> de <strong>{totalExercisePages}</strong> (30 por página)
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={safeExercisePage <= 1}
                          onClick={() => setExercisePage((p) => Math.max(1, p - 1))}
                          sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#e2e8f0' }}
                        >
                          ← Anterior
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={safeExercisePage >= totalExercisePages}
                          onClick={() => setExercisePage((p) => Math.min(totalExercisePages, p + 1))}
                          sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#e2e8f0' }}
                        >
                          Próxima →
                        </Button>
                      </Box>
                    </Box>
                  )}
                </Box>
              )}

              {/* ==================== ABA 2: FREQUÊNCIA ==================== */}
              {tab === 2 && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2.5 }}>
                    <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => handleOpenAttendance()}>
                      Marcar presença
                    </Button>
                  </Box>

                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Aluno</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Data</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Horário</TableCell>
                          <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>Ações</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {globalAttendance.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4, color: '#64748b' }}>
                              Nenhuma presença registrada.
                            </TableCell>
                          </TableRow>
                        ) : (
                          globalAttendance.map((att) => {
                            const st = students.find((s) => s.id === att.userId);
                            return (
                              <TableRow key={att.id} hover>
                                <TableCell sx={{ fontWeight: 600 }}>{att.user?.name || st?.name || `Aluno #${att.userId}`}</TableCell>
                                <TableCell sx={{ color: '#cbd5e1' }}>{new Date(att.date).toLocaleDateString('pt-BR')}</TableCell>
                                <TableCell sx={{ color: '#94a3b8' }}>{att.time}</TableCell>
                                <TableCell align="right">
                                  <IconButton size="small" onClick={() => handleOpenAttendance(att)} sx={{ color: '#94a3b8' }}>
                                    <EditRoundedIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small" onClick={() => handleDeleteAttendance(att.id)} sx={{ color: '#f87171' }}>
                                    <DeleteOutlineRoundedIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}

              {/* ==================== ABA 3: ACOMPANHAMENTO ==================== */}
              {tab === 3 && (
                <Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
                    <FormControl size="small" sx={{ minWidth: 260 }}>
                      <InputLabel>Selecionar aluno</InputLabel>
                      <Select
                        label="Selecionar aluno"
                        value={selectedMonitorStudent?.id || ''}
                        onChange={(e) => {
                          const st = students.find((s) => s.id === e.target.value);
                          if (st) handleSelectStudentProgress(st);
                        }}
                      >
                        {students.map((st) => (
                          <MenuItem key={st.id} value={st.id}>
                            {st.name} ({st.email})
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {selectedMonitorStudent && (
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Button
                          variant="outlined"
                          onClick={() => handleAssignAllToStudent(selectedMonitorStudent)}
                          sx={{ borderColor: 'rgba(20,184,166,0.45)', color: '#5eead4' }}
                        >
                          Liberar trilha completa (A1–C2)
                        </Button>
                        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setOpenAssignDialog(true)}>
                          Atribuir atividades
                        </Button>
                      </Box>
                    )}
                  </Box>

                  {!selectedMonitorStudent ? (
                    <Typography variant="body2" sx={{ color: '#64748b', py: 4, textAlign: 'center' }}>
                      Selecione um aluno acima para acompanhar o progresso e atribuir atividades.
                    </Typography>
                  ) : (
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Atividade</TableCell>
                            <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Status</TableCell>
                            <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Nota</TableCell>
                            <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>Ações</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {studentProgress.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={4} align="center" sx={{ py: 4, color: '#64748b' }}>
                                Nenhuma atividade atribuída a este aluno.
                              </TableCell>
                            </TableRow>
                          ) : (
                            studentProgress.map((p) => (
                              <TableRow key={p.id} hover>
                                <TableCell sx={{ fontWeight: 600 }}>{p.exercise?.title}</TableCell>
                                <TableCell>
                                  <Chip
                                    size="small"
                                    label={p.status === 'completed' ? 'Concluída' : 'Pendente'}
                                    sx={{
                                      bgcolor: p.status === 'completed' ? 'rgba(34,197,94,0.14)' : 'rgba(245,158,11,0.14)',
                                      color: p.status === 'completed' ? '#4ade80' : '#fbbf24',
                                      fontSize: '0.75rem',
                                    }}
                                  />
                                </TableCell>
                                <TableCell sx={{ color: '#cbd5e1' }}>
                                  {p.status === 'completed' && p.totalQuestions > 0 ? `${p.score}/${p.totalQuestions}` : '—'}
                                </TableCell>
                                <TableCell align="right">
                                  {p.status === 'completed' && (
                                    <>
                                      <IconButton size="small" onClick={() => setSelectedProgressEntry(p)} sx={{ color: '#5eead4' }} title="Ver respostas">
                                        <VisibilityRoundedIcon fontSize="small" />
                                      </IconButton>
                                      <IconButton size="small" onClick={() => handleRestartProgress(p)} sx={{ color: '#fbbf24' }} title="Reiniciar">
                                        <ReplayRoundedIcon fontSize="small" />
                                      </IconButton>
                                    </>
                                  )}
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Box>
              )}
              {/* ==================== ABA 4: PROFESSORES (SOMENTE ADMIN) ==================== */}
              {tab === 4 && isMainAdmin && (
                <Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
                    <TextField
                      size="small"
                      placeholder="Buscar professor..."
                      value={teacherSearch}
                      onChange={(e) => setTeacherSearch(e.target.value)}
                      sx={{ width: { xs: '100%', sm: 260 } }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchRoundedIcon sx={{ fontSize: 18, color: '#64748b' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleOpenCreateTeacher}>
                      Novo professor
                    </Button>
                  </Box>

                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Nome</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>E-mail</TableCell>
                          <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>Perfil</TableCell>
                          <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>Ações</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredTeachers.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4, color: '#64748b' }}>
                              Nenhum professor cadastrado.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredTeachers.map((t) => (
                            <TableRow key={t.id} hover>
                              <TableCell sx={{ fontWeight: 600 }}>
                                {t.name} {t.id === user?.id && <Typography component="span" variant="caption" sx={{ color: '#5eead4', ml: 0.5 }}>(você)</Typography>}
                              </TableCell>
                              <TableCell sx={{ color: '#94a3b8' }}>{t.email}</TableCell>
                              <TableCell>
                                <Chip
                                  size="small"
                                  label={t.role === 'admin' ? 'Administrador' : 'Professor'}
                                  sx={{
                                    bgcolor: t.role === 'admin' ? 'rgba(20, 184, 166, 0.16)' : 'rgba(14, 165, 233, 0.16)',
                                    color: t.role === 'admin' ? '#5eead4' : '#38bdf8',
                                    fontWeight: 700,
                                    fontSize: '0.72rem',
                                  }}
                                />
                              </TableCell>
                              <TableCell align="right">
                                <IconButton size="small" onClick={() => handleOpenEditTeacher(t)} title="Editar">
                                  <EditRoundedIcon fontSize="small" sx={{ color: '#94a3b8' }} />
                                </IconButton>
                                {t.id !== user?.id && (
                                  <IconButton size="small" onClick={() => handleDeleteTeacher(t)} title="Excluir">
                                    <DeleteOutlineRoundedIcon fontSize="small" sx={{ color: '#f87171' }} />
                                  </IconButton>
                                )}
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}
            </Box>
          </Card>
        </Box>

        {/* ==================== DIALOG: CADASTRAR / EDITAR PROFESSOR ==================== */}
        <Dialog open={openTeacherDialog} onClose={() => setOpenTeacherDialog(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {editTeacherId ? 'Editar Professor' : 'Cadastrar Novo Professor'}
          </DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
            <TextField
              label="Nome completo"
              fullWidth
              value={teacherForm.name}
              onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
            />
            <TextField
              label="E-mail de acesso"
              type="email"
              fullWidth
              value={teacherForm.email}
              onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
            />
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                label={editTeacherId ? 'Nova senha (opcional)' : 'Senha de acesso'}
                fullWidth
                value={teacherForm.password}
                onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
              />
              <Button
                variant="outlined"
                onClick={() => setTeacherForm({ ...teacherForm, password: generateReadablePassword() })}
                sx={{ flexShrink: 0, px: 1.5 }}
              >
                Gerar
              </Button>
            </Box>
            {!editTeacherId && (
              <FormControl fullWidth size="small">
                <InputLabel>Perfil de acesso</InputLabel>
                <Select
                  label="Perfil de acesso"
                  value={teacherForm.role}
                  onChange={(e) => setTeacherForm({ ...teacherForm, role: e.target.value })}
                >
                  <MenuItem value="teacher">Professor (gerencia alunos, atividades e frequência)</MenuItem>
                  <MenuItem value="admin">Administrador (acesso total + cadastro de professores)</MenuItem>
                </Select>
              </FormControl>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenTeacherDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleSaveTeacher}>Salvar</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: CREDENCIAIS DO PROFESSOR (COPIAR PRO WHATSAPP) ==================== */}
        <Dialog open={Boolean(createdTeacherCreds)} onClose={() => setCreatedTeacherCreds(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Acesso do Professor Criado!</DialogTitle>
          <DialogContent>
            {createdTeacherCreds && (
              <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: '#080c12', border: '1px solid rgba(20,184,166,0.35)' }}>
                <Typography variant="body2" sx={{ mb: 1, color: '#5eead4', fontWeight: 700 }}>
                  {createdTeacherCreds.roleLabel} — {createdTeacherCreds.name}
                </Typography>
                <Typography variant="caption" display="block" sx={{ color: '#cbd5e1', fontFamily: 'monospace' }}>
                  Link: https://plataforma-ingles-nine.vercel.app/login
                </Typography>
                <Typography variant="caption" display="block" sx={{ color: '#cbd5e1', fontFamily: 'monospace', mt: 0.5 }}>
                  E-mail: {createdTeacherCreds.email}
                </Typography>
                <Typography variant="caption" display="block" sx={{ color: '#cbd5e1', fontFamily: 'monospace', mt: 0.5 }}>
                  Senha: {createdTeacherCreds.password}
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setCreatedTeacherCreds(null)} sx={{ color: '#94a3b8' }}>Fechar</Button>
            <Button
              variant="contained"
              onClick={() => {
                if (!createdTeacherCreds) return;
                const txt = `Olá, ${createdTeacherCreds.name}! Seu acesso de ${createdTeacherCreds.roleLabel} na WiseEnglish foi criado:\n\n🔗 Link: https://plataforma-ingles-nine.vercel.app/login\n📧 E-mail: ${createdTeacherCreds.email}\n🔑 Senha: ${createdTeacherCreds.password}`;
                navigator.clipboard?.writeText(txt);
                flashNotice('Credenciais do professor copiadas para o WhatsApp!');
                setCreatedTeacherCreds(null);
              }}
            >
              Copiar pro WhatsApp
            </Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: CRIAR / EDITAR ALUNO ==================== */}
        <Dialog open={openStudentDialog} onClose={() => setOpenStudentDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>{editStudentId ? 'Editar aluno e plano' : 'Novo aluno'}</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
            <TextField
              label="Nome completo"
              fullWidth
              value={studentForm.name}
              onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
            />
            <TextField
              label="E-mail de acesso"
              type="email"
              fullWidth
              value={studentForm.email}
              onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
            />
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <TextField
                label={editStudentId ? 'Nova senha (opcional)' : 'Senha de acesso'}
                type="text"
                fullWidth
                value={studentForm.password}
                onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
              />
              <Button
                variant="outlined"
                onClick={() => setStudentForm({ ...studentForm, password: generateReadablePassword() })}
                sx={{ height: 54, flexShrink: 0, borderColor: 'rgba(20,184,166,0.45)', color: '#5eead4' }}
              >
                Gerar senha
              </Button>
            </Box>
            <FormControl fullWidth size="small">
              <InputLabel>Plano contratado</InputLabel>
              <Select
                label="Plano contratado"
                value={studentForm.accessPlan}
                onChange={(e) => setStudentForm({ ...studentForm, accessPlan: e.target.value })}
              >
                {Object.entries(ACCESS_PLANS).map(([k, info]) => (
                  <MenuItem key={k} value={k}>
                    {info.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <TextField
                label="Válido até"
                type="date"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={studentForm.accessExpiresAt}
                onChange={(e) => setStudentForm({ ...studentForm, accessExpiresAt: e.target.value })}
                sx={{ flex: 1, minWidth: 160 }}
              />
              <Button
                size="small"
                variant="outlined"
                onClick={() => setStudentForm({ ...studentForm, accessExpiresAt: addDaysIso(30) })}
                sx={{ borderColor: 'rgba(20,184,166,0.4)', color: '#5eead4' }}
              >
                +30 dias
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => setStudentForm({ ...studentForm, accessExpiresAt: '' })}
                sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#94a3b8' }}
              >
                Sem limite
              </Button>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenStudentDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleSaveStudent}>Salvar aluno</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: CREDENCIAIS CRIADAS (COPIAR PRO WHATSAPP) ==================== */}
        <Dialog open={Boolean(createdCredentials)} onClose={() => setCreatedCredentials(null)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Acesso liberado! 🎉</DialogTitle>
          <DialogContent>
            {createdCredentials && (
              <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: 'rgba(8,12,18,0.75)', border: '1px solid rgba(20,184,166,0.3)' }}>
                <Typography variant="body2" sx={{ color: '#e2e8f0', whiteSpace: 'pre-line', lineHeight: 1.7 }}>
                  {`Olá, ${createdCredentials.name}! Seu acesso à WiseEnglish foi liberado:\n\n🔗 Link: ${window.location.origin}/login\n📧 E-mail: ${createdCredentials.email}\n🔑 Senha: ${createdCredentials.password}\n📦 Plano: ${createdCredentials.planLabel}${createdCredentials.expiresAt ? `\n📅 Válido até: ${new Date(`${createdCredentials.expiresAt}T12:00:00`).toLocaleDateString('pt-BR')}` : ''}`}
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setCreatedCredentials(null)} sx={{ color: '#94a3b8' }}>Fechar</Button>
            <Button
              variant="contained"
              onClick={() => {
                if (!createdCredentials) return;
                const text = `Olá, ${createdCredentials.name}! Seu acesso à WiseEnglish foi liberado:\n\n🔗 Link: ${window.location.origin}/login\n📧 E-mail: ${createdCredentials.email}\n🔑 Senha: ${createdCredentials.password}\n📦 Plano: ${createdCredentials.planLabel}${createdCredentials.expiresAt ? `\n📅 Válido até: ${new Date(`${createdCredentials.expiresAt}T12:00:00`).toLocaleDateString('pt-BR')}` : ''}`;
                navigator.clipboard?.writeText(text);
                flashNotice('Mensagem de acesso copiada para colar no WhatsApp!');
                setCreatedCredentials(null);
              }}
            >
              Copiar pro WhatsApp
            </Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: IMPORTAR JSON ==================== */}
        <Dialog open={openImportDialog} onClose={() => setOpenImportDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Importar atividades via JSON</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel>Tipo</InputLabel>
                <Select label="Tipo" value={importType} onChange={(e) => setImportType(e.target.value)}>
                  <MenuItem value="mixed">Detectar do JSON</MenuItem>
                  <MenuItem value="quiz">Quiz</MenuItem>
                  <MenuItem value="writing">Escrita</MenuItem>
                  <MenuItem value="true-false">Verdadeiro ou Falso</MenuItem>
                  <MenuItem value="flashcards">Flashcards</MenuItem>
                  <MenuItem value="speaking">Pronúncia</MenuItem>
                </Select>
              </FormControl>
              <Button
                size="small"
                variant="outlined"
                onClick={() => setImportJson(JSON_TEMPLATES[importType] || JSON_TEMPLATES.quiz)}
                sx={{ borderColor: 'rgba(255,255,255,0.16)', color: '#cbd5e1' }}
              >
                Carregar exemplo
              </Button>
            </Box>
            <TextField
              multiline
              rows={10}
              fullWidth
              placeholder="Cole o JSON da atividade ou um array de atividades..."
              value={importJson}
              onChange={(e) => setImportJson(e.target.value)}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenImportDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleImportExercises}>Importar</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: NOVA ATIVIDADE MANUAL ==================== */}
        <Dialog open={openManualDialog} onClose={() => setOpenManualDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Nova atividade</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
            <TextField
              label="Título"
              fullWidth
              value={manualEx.title}
              onChange={(e) => setManualEx({ ...manualEx, title: e.target.value })}
            />
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
              <FormControl size="small" fullWidth>
                <InputLabel>Tipo</InputLabel>
                <Select label="Tipo" value={manualEx.type} onChange={(e) => setManualEx({ ...manualEx, type: e.target.value })}>
                  <MenuItem value="quiz">Quiz</MenuItem>
                  <MenuItem value="writing">Escrita</MenuItem>
                  <MenuItem value="text">Leitura</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" fullWidth>
                <InputLabel>Nível</InputLabel>
                <Select label="Nível" value={manualEx.level} onChange={(e) => setManualEx({ ...manualEx, level: e.target.value })}>
                  <MenuItem value="Beginner">Beginner</MenuItem>
                  <MenuItem value="Intermediate">Intermediate</MenuItem>
                  <MenuItem value="Advanced">Advanced</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {manualEx.type === 'writing' ? (
              <>
                <TextField
                  label="Tema / Enunciado"
                  multiline
                  rows={3}
                  fullWidth
                  value={manualEx.writingPrompt}
                  onChange={(e) => setManualEx({ ...manualEx, writingPrompt: e.target.value })}
                />
                <TextField
                  label="Mínimo de palavras"
                  type="number"
                  fullWidth
                  value={manualEx.writingMinWords}
                  onChange={(e) => setManualEx({ ...manualEx, writingMinWords: e.target.value })}
                />
              </>
            ) : (
              <>
                <TextField
                  label="Texto de apoio"
                  multiline
                  rows={3}
                  fullWidth
                  value={manualEx.text}
                  onChange={(e) => setManualEx({ ...manualEx, text: e.target.value })}
                />
                {manualEx.type === 'quiz' && (
                  <>
                    <TextField
                      label="Pergunta"
                      fullWidth
                      value={manualEx.question}
                      onChange={(e) => setManualEx({ ...manualEx, question: e.target.value })}
                    />
                    {manualEx.options.map((opt, idx) => (
                      <TextField
                        key={idx}
                        size="small"
                        label={`Opção ${idx + 1}`}
                        fullWidth
                        value={opt}
                        onChange={(e) => {
                          const next = [...manualEx.options];
                          next[idx] = e.target.value;
                          setManualEx({ ...manualEx, options: next });
                        }}
                      />
                    ))}
                    <TextField
                      label="Resposta correta (exatamente igual a uma das opções)"
                      fullWidth
                      value={manualEx.correct}
                      onChange={(e) => setManualEx({ ...manualEx, correct: e.target.value })}
                    />
                  </>
                )}
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenManualDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleCreateManualExercise}>Criar</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: PRESENÇA ==================== */}
        <Dialog open={openAttendanceDialog} onClose={() => setOpenAttendanceDialog(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>{editAttendanceId ? 'Editar presença' : 'Marcar presença'}</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
            <FormControl fullWidth size="small">
              <InputLabel>Aluno</InputLabel>
              <Select
                label="Aluno"
                value={attendanceForm.userId}
                onChange={(e) => setAttendanceForm({ ...attendanceForm, userId: e.target.value })}
              >
                {students.map((st) => (
                  <MenuItem key={st.id} value={st.id}>{st.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Data"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={attendanceForm.date}
              onChange={(e) => setAttendanceForm({ ...attendanceForm, date: e.target.value })}
            />
            <TextField
              label="Horário"
              type="time"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={attendanceForm.time}
              onChange={(e) => setAttendanceForm({ ...attendanceForm, time: e.target.value })}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenAttendanceDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleSaveAttendance}>Salvar</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: ATRIBUIR ATIVIDADES ==================== */}
        <Dialog open={openAssignDialog} onClose={() => setOpenAssignDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Atribuir para {selectedMonitorStudent?.name}</DialogTitle>
          <DialogContent sx={{ pt: '12px !important' }}>
            <FormControl fullWidth size="small">
              <InputLabel>Atividades</InputLabel>
              <Select
                multiple
                label="Atividades"
                value={selectedExercisesToAssign}
                onChange={(e) => setSelectedExercisesToAssign(e.target.value)}
                renderValue={(selected) => `${selected.length} selecionada(s)`}
              >
                {allExercises.map((ex) => (
                  <MenuItem key={ex.id} value={ex.id}>
                    <Checkbox checked={selectedExercisesToAssign.includes(ex.id)} />
                    <ListItemText primary={ex.title} secondary={TYPE_LABELS[ex.type] || ex.type} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpenAssignDialog(false)} sx={{ color: '#94a3b8' }}>Cancelar</Button>
            <Button variant="contained" onClick={handleAssignExercises}>Atribuir</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: VER JSON ==================== */}
        <Dialog open={Boolean(selectedExerciseJson)} onClose={() => setSelectedExerciseJson(null)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>{selectedExerciseJson?.title}</DialogTitle>
          <DialogContent>
            <Box
              component="pre"
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: '#080c12',
                color: '#cbd5e1',
                fontSize: '0.8rem',
                overflowX: 'auto',
                m: 0,
              }}
            >
              {JSON.stringify(selectedExerciseJson, null, 2)}
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setSelectedExerciseJson(null)}>Fechar</Button>
          </DialogActions>
        </Dialog>

        {/* ==================== DIALOG: VER RESPOSTAS DO ALUNO ==================== */}
        <Dialog open={Boolean(selectedProgressEntry)} onClose={() => setSelectedProgressEntry(null)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>
            Respostas — {selectedProgressEntry?.exercise?.title}
          </DialogTitle>
          <DialogContent>
            <Box
              component="pre"
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: '#080c12',
                color: '#cbd5e1',
                fontSize: '0.82rem',
                whiteSpace: 'pre-wrap',
                m: 0,
              }}
            >
              {JSON.stringify(selectedProgressEntry?.result || {}, null, 2)}
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setSelectedProgressEntry(null)}>Fechar</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}
