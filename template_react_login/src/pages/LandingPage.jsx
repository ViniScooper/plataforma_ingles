import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  Chip,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ThemeProvider,
  createTheme,
  IconButton,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import SlideshowRoundedIcon from '@mui/icons-material/SlideshowRounded';
import QuizRoundedIcon from '@mui/icons-material/QuizRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import FlashOnRoundedIcon from '@mui/icons-material/FlashOnRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import { AuthContext } from '../context/AuthContext';
import { CEFR_MODULES } from '../data/cefrCatalog';
import speechService from '../utils/textToSpeech';

// Edite aqui o número de WhatsApp e os preços quando desejar
const WHATSAPP_NUMBER = '5581995126839';

const PLANS = [
  {
    id: 'essential_b1',
    badge: 'Para começar',
    title: 'Essencial (A1 → B1)',
    subtitle: 'Ideal para sair do zero até conversar no nível intermediário.',
    price: '15,00',
    period: '/mês',
    dailyNote: 'R$ 0,50 por dia',
    highlight: false,
    cta: 'Quero o Essencial (R$ 15/mês)',
    features: [
      'Acesso completo aos níveis A1, A2 e B1',
      '24 lições com slides ilustrados e áudio nativo',
      '210 atividades interativas em 7 formatos',
      'Teste de Nivelamento Adaptativo (Cambridge)',
      'Simulados e Certificados dos níveis A1, A2 e B1',
      'Textos de interpretação, vocabulário e Caderno de Erros',
    ],
  },
  {
    id: 'complete_c2',
    badge: 'Mais escolhido',
    title: 'Completo (A1 → C2)',
    subtitle: 'Por só +R$ 5, libere todos os 6 níveis e 420 atividades por 1 mês.',
    price: '20,00',
    period: '/mês',
    dailyNote: 'Só +R$ 5 libera até o C2',
    highlight: true,
    cta: 'Quero o Completo (R$ 20/mês)',
    features: [
      'Acesso total aos 6 níveis CEFR (A1 → C2)',
      '48 lições com slides ilustrados e áudio nativo',
      'Banco completo com 420 atividades em 7 formatos',
      'Teste de Nivelamento Adaptativo (Cambridge)',
      'Simulados e Certificados do A1 até o C2',
      '30 textos longos (150 questões) + Roleplay + Caderno de Erros',
    ],
  },
  {
    id: 'live_classes',
    badge: 'Curso e Mentoria',
    title: 'Completo + Aulas ao Vivo',
    subtitle: 'Acelere sua fala com professor ao vivo e acompanhamento semanal.',
    price: '250,00',
    period: '/mês',
    dailyNote: '2 aulas/semana (8 aulas/mês)',
    highlight: false,
    cta: 'Quero com Aulas ao Vivo',
    features: [
      'Tudo do Plano Completo (A1 → C2) incluso',
      '2 aulas ao vivo por semana durante o mês (8 aulas/mês)',
      'Foco total em conversação, pronúncia e fluência',
      'Correção personalizada de Writing e pronúncia',
      'Plano de estudo guiado conforme seu objetivo',
      'Frequência acompanhada direto na plataforma',
    ],
  },
];

const FEATURES = [
  {
    icon: <SlideshowRoundedIcon />,
    color: '#4F46E5',
    title: 'Aulas em Slides Ilustrados',
    desc: 'Explicações visuais e diretas com áudio nativo em velocidade normal e lenta para você entender antes de praticar.',
  },
  {
    icon: <QuizRoundedIcon />,
    color: '#0284C7',
    title: '420 Atividades em 7 Formatos',
    desc: 'Quiz, Verdadeiro ou Falso, Monte a Frase, Relacionar, Flashcards, Escrita com resposta-modelo e Speaking com microfone.',
  },
  {
    icon: <FactCheckRoundedIcon />,
    color: '#10B981',
    title: 'Nivelamento Adaptativo',
    desc: 'Avaliação inspirada no modelo Cambridge que ajusta a dificuldade em tempo real e indica seu nível exato de A1 a C2.',
  },
  {
    icon: <WorkspacePremiumRoundedIcon />,
    color: '#D97706',
    title: 'Simulados com Certificado',
    desc: 'Conclua cada nível para liberar o simulado avaliando 5 habilidades (Grammar, Vocabulary, Reading, Listening, Writing/Speaking).',
  },
  {
    icon: <TranslateRoundedIcon />,
    color: '#7C3AED',
    title: 'Textos, Viagem e Roleplay',
    desc: '30 textos longos com 150 questões, vocabulário ilustrado de aeroporto, hotel e restaurante e diálogos simulados.',
  },
  {
    icon: <PsychologyRoundedIcon />,
    color: '#2563EB',
    title: 'Caderno de Erros e Meta Diária',
    desc: 'Cada erro ganha explicação imediata e vai automaticamente para revisão inteligente, sincronizada na nuvem.',
  },
];

const FAQS = [
  {
    q: 'Sou iniciante total. A plataforma funciona para mim?',
    a: 'Sim! O Nível A1 começa do zero absoluto (Verbo To Be, pronomes, saudações, rotina e vocabulário básico) com explicações em português, slides ilustrados e áudio devagar.',
  },
  {
    q: 'Qual a diferença entre os planos de R$ 15, R$ 20 e R$ 250?',
    a: 'O Essencial (R$ 15/mês) libera toda a base do A1 até o B1 (24 lições e 210 atividades). O Completo (R$ 20/mês) libera todos os 6 níveis do A1 ao C2 (48 lições e 420 atividades) por 30 dias. Já o plano de R$ 250/mês inclui a plataforma completa (A1–C2) + 2 aulas ao vivo por semana durante o mês (8 aulas/mês) com professor.',
  },
  {
    q: 'Posso estudar pelo celular e pelo computador?',
    a: 'Sim! A WiseEnglish funciona direto no navegador do celular, tablet ou computador, e ainda permite instalar como aplicativo na tela inicial.',
  },
  {
    q: 'Como funciona a liberação do meu acesso após o pagamento?',
    a: 'Assim que o pagamento é confirmado no WhatsApp (PIX ou Cartão), seu usuário, senha e plano escolhido são liberados na hora com validade de 30 dias — e você pode renovar ou fazer upgrade de plano quando quiser.',
  },
  {
    q: 'Tem fidelidade ou multa para cancelar?',
    a: 'Não! Você tem garantia de 7 dias e pode cancelar sua assinatura a qualquer momento, sem burocracia e sem multa.',
  },
];

const DEMO_QUESTION = {
  question: 'She ___ my sister and we live in Recife.',
  translation: 'Ela é minha irmã e nós moramos em Recife.',
  options: ['am', 'is', 'are', 'be'],
  correct: 'is',
  explanation: 'Com "She" (terceira pessoa do singular), usamos sempre "is" no verbo To Be.',
};

const landingTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#4F46E5', contrastText: '#ffffff' },
    secondary: { main: '#F59E0B', contrastText: '#ffffff' },
    success: { main: '#10B981' },
    background: { default: '#F8FAFC', paper: '#ffffff' },
    text: { primary: '#0F172A', secondary: '#475569' },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    h4: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    h5: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    h6: { fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif', fontWeight: 800 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 11 } } },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          border: '1px solid rgba(15, 23, 42, 0.08)',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
        },
      },
    },
  },
});

export default function LandingPage() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [demoAnswer, setDemoAnswer] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');

  const handleGoToLogin = () => {
    if (user?.role === 'admin') return navigate('/admin');
    if (user?.role === 'student') return navigate('/student');
    return navigate('/login');
  };

  const handleOpenEnroll = (plan) => {
    setSelectedPlan(plan);
  };

  const handleSendWhatsApp = () => {
    if (!selectedPlan) return;
    const namePart = leadName.trim() ? ` Meu nome é ${leadName.trim()}.` : '';
    const emailPart = leadEmail.trim() ? ` Meu e-mail para acesso: ${leadEmail.trim()}.` : '';
    const msg = `Olá! Quero assinar o plano *${selectedPlan.title}* (R$ ${selectedPlan.price}${selectedPlan.period}) da *WiseEnglish*.${namePart}${emailPart} Como faço para liberar meu acesso?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const demoIsRight = demoAnswer === DEMO_QUESTION.correct;

  return (
    <ThemeProvider theme={landingTheme}>
      <Box
        sx={{
          minHeight: '100dvh',
          bgcolor: '#F8FAFC',
          color: '#0F172A',
          overflowX: 'hidden',
        }}
      >
        {/* ── 1. NAVBAR FIXA ───────────────────────────────────────────── */}
        <Box
          component="header"
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 40,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
          }}
        >
          <Box
            sx={{
              maxWidth: 1120,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              height: 68,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, cursor: 'pointer', flexShrink: 0 }}
            >
              <Box
                component="img"
                src="/wiseenglish_logo.svg"
                alt="WiseEnglish"
                sx={{ width: 34, height: 34, borderRadius: '10px' }}
              />
              <Typography
                sx={{
                  fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  letterSpacing: '-0.03em',
                }}
              >
                Wise<span style={{ color: '#4F46E5' }}>English</span>
              </Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
              {[
                { label: 'Recursos', id: 'recursos' },
                { label: 'Trilha A1–C2', id: 'trilha' },
                { label: 'Planos', id: 'planos' },
                { label: 'Dúvidas', id: 'duvidas' },
              ].map((item) => (
                <Typography
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  sx={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: '#475569',
                    cursor: 'pointer',
                    transition: 'color 0.15s',
                    '&:hover': { color: '#4F46E5' },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<LoginRoundedIcon />}
                onClick={handleGoToLogin}
                sx={{
                  px: { xs: 1.5, sm: 2.2 },
                  py: 0.8,
                  borderColor: 'rgba(79, 70, 229, 0.35)',
                  color: '#4F46E5',
                  fontSize: { xs: '0.8rem', sm: '0.86rem' },
                  '&:hover': { borderColor: '#4F46E5', bgcolor: 'rgba(79, 70, 229, 0.06)' },
                }}
              >
                {user ? 'Ir para o painel' : 'Já sou aluno'}
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={() => scrollTo('planos')}
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  px: 2.25,
                  py: 0.85,
                  background: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
                  color: '#ffffff',
                  boxShadow: '0 6px 18px rgba(245, 158, 11, 0.3)',
                  '&:hover': { filter: 'brightness(1.06)' },
                }}
              >
                Começar agora
              </Button>
            </Box>
          </Box>
        </Box>

        {/* ── 2. HERO SECTION + PREVIEW INTERATIVO ─────────────────────── */}
        <Box
          sx={{
            position: 'relative',
            background:
              'radial-gradient(760px circle at 10% 10%, rgba(79, 70, 229, 0.12), transparent 60%), radial-gradient(640px circle at 92% 85%, rgba(245, 158, 11, 0.12), transparent 60%), #F8FAFC',
            pt: { xs: 5, md: 9 },
            pb: { xs: 6, md: 10 },
          }}
        >
          <Box
            sx={{
              maxWidth: 1120,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.15fr 0.85fr' },
              alignItems: 'center',
              gap: { xs: 4, lg: 6 },
            }}
          >
            {/* Coluna Esquerda — Copy */}
            <Box>
              <Chip
                icon={<StarRoundedIcon sx={{ fontSize: 16, color: '#D97706 !important' }} />}
                label="Padrão Internacional CEFR • Do A1 ao C2"
                sx={{
                  mb: 2.25,
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  bgcolor: 'rgba(79, 70, 229, 0.08)',
                  color: '#4F46E5',
                  border: '1px solid rgba(79, 70, 229, 0.18)',
                }}
              />

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.85rem', md: '3.25rem' },
                  lineHeight: 1.12,
                  letterSpacing: '-0.035em',
                  color: '#0F172A',
                  mb: 2,
                }}
              >
                Aprenda inglês do zero à fluência no seu ritmo —{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  a partir de R$ 15 por mês.
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.98rem', sm: '1.08rem' },
                  lineHeight: 1.65,
                  color: '#475569',
                  maxWidth: 540,
                  mb: 3.5,
                }}
              >
                Tenha acesso imediato a <strong>48 lições em slides</strong>,{' '}
                <strong>420 atividades interativas</strong> com áudio e microfone,{' '}
                <strong>simulados com certificado A1–C2</strong>, nivelamento adaptativo e{' '}
                <strong>30 textos longos</strong> para praticar todos os dias.
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => scrollTo('planos')}
                  sx={{
                    px: 3.25,
                    py: 1.45,
                    fontSize: '0.98rem',
                    background: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
                    color: '#ffffff',
                    boxShadow: '0 12px 28px rgba(245, 158, 11, 0.34)',
                    '&:hover': { filter: 'brightness(1.06)', transform: 'translateY(-1px)' },
                  }}
                >
                  Ver planos a partir de R$ 15/mês
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<LoginRoundedIcon />}
                  onClick={handleGoToLogin}
                  sx={{
                    px: 3,
                    py: 1.45,
                    fontSize: '0.96rem',
                    bgcolor: '#ffffff',
                    borderColor: 'rgba(15, 23, 42, 0.16)',
                    color: '#0F172A',
                    '&:hover': { borderColor: '#4F46E5', color: '#4F46E5', bgcolor: 'rgba(79,70,229,0.04)' },
                  }}
                >
                  {user ? 'Acessar minha conta' : 'Já sou aluno'}
                </Button>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, color: '#475569', fontSize: '0.82rem', fontWeight: 600 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <FlashOnRoundedIcon sx={{ fontSize: 17, color: '#10B981' }} />
                  Liberação imediata
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <VerifiedUserRoundedIcon sx={{ fontSize: 17, color: '#4F46E5' }} />
                  Sem fidelidade • Garantia 7 dias
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <DevicesRoundedIcon sx={{ fontSize: 17, color: '#0284C7' }} />
                  Celular e computador
                </Box>
              </Box>
            </Box>

            {/* Coluna Direita — Amostra Interativa Real */}
            <Card
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 4,
                border: '1px solid rgba(79, 70, 229, 0.18)',
                boxShadow: '0 24px 60px rgba(15, 23, 42, 0.1)',
                bgcolor: '#ffffff',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, gap: 1 }}>
                <Chip
                  size="small"
                  label="Experimente agora • A1"
                  sx={{ fontWeight: 800, bgcolor: 'rgba(16, 185, 129, 0.12)', color: '#047857' }}
                />
                <Button
                  size="small"
                  startIcon={<VolumeUpRoundedIcon />}
                  onClick={() => speechService?.speak && speechService.speak('She is my sister and we live in Recife.', 0.85)}
                  sx={{ color: '#4F46E5', bgcolor: 'rgba(79,70,229,0.08)', fontSize: '0.75rem', px: 1.5 }}
                >
                  Ouvir frase
                </Button>
              </Box>

              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0F172A', mb: 0.5 }}>
                1. {DEMO_QUESTION.question}
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748B', fontStyle: 'italic', display: 'block', mb: 2 }}>
                🇧🇷 {DEMO_QUESTION.translation}
              </Typography>

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.1, mb: 2 }}>
                {DEMO_QUESTION.options.map((opt) => {
                  const chosen = demoAnswer === opt;
                  const isCorrect = opt === DEMO_QUESTION.correct;
                  let bg = '#F8FAFC';
                  let border = 'rgba(15, 23, 42, 0.12)';
                  let color = '#1E293B';

                  if (demoAnswer) {
                    if (isCorrect) {
                      bg = 'rgba(16, 185, 129, 0.12)';
                      border = '#10B981';
                      color = '#065F46';
                    } else if (chosen) {
                      bg = 'rgba(239, 68, 68, 0.1)';
                      border = '#EF4444';
                      color = '#991B1B';
                    }
                  }

                  return (
                    <Box
                      key={opt}
                      role="button"
                      tabIndex={0}
                      onClick={() => setDemoAnswer(opt)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setDemoAnswer(opt);
                      }}
                      sx={{
                        py: 1.2,
                        px: 1.5,
                        borderRadius: 2.5,
                        bgcolor: demoAnswer ? bg : '#ffffff',
                        border: `1.5px solid ${border}`,
                        color,
                        fontWeight: chosen || (demoAnswer && isCorrect) ? 800 : 600,
                        fontSize: '0.94rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        boxShadow: demoAnswer ? 'none' : '0 2px 8px rgba(15,23,42,0.05)',
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          borderColor: demoAnswer ? border : '#4F46E5',
                          bgcolor: demoAnswer ? bg : 'rgba(79,70,229,0.05)',
                        },
                      }}
                    >
                      <span>{opt}</span>
                      {demoAnswer ? (
                        isCorrect ? <span>✓</span> : chosen ? <span>✗</span> : null
                      ) : (
                        <Box
                          sx={{
                            width: 15,
                            height: 15,
                            borderRadius: '50%',
                            border: '2px solid rgba(79, 70, 229, 0.35)',
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>

              {demoAnswer ? (
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2.5,
                    bgcolor: demoIsRight ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.12)',
                    border: `1px solid ${demoIsRight ? 'rgba(16, 185, 129, 0.35)' : 'rgba(217, 119, 6, 0.35)'}`,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: demoIsRight ? '#065F46' : '#92400E' }}>
                      {demoIsRight ? 'Acertou! Assim funciona na plataforma:' : 'Por que errei?'}
                    </Typography>
                    <Button size="small" onClick={() => setDemoAnswer('')} sx={{ minWidth: 'auto', py: 0, px: 0.75, fontSize: '0.7rem' }}>
                      Testar outra
                    </Button>
                  </Box>
                  <Typography variant="body2" sx={{ color: demoIsRight ? '#065F46' : '#78350F', fontSize: '0.82rem', mt: 0.25 }}>
                    {DEMO_QUESTION.explanation}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="caption" sx={{ color: '#4F46E5', fontWeight: 700, display: 'block', textAlign: 'center', mb: 0.5 }}>
                  👆 Toque em uma das 4 opções acima para ver o feedback imediato!
                </Typography>
              )}

              {/* Barra dos 6 níveis */}
              <Box sx={{ mt: 2.5, pt: 2, borderTop: '1px solid rgba(15, 23, 42, 0.08)' }}>
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', display: 'block', mb: 1 }}>
                  Sua jornada completa dentro da plataforma:
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                  {CEFR_MODULES.map((m) => (
                    <Chip
                      key={m.id}
                      size="small"
                      label={`${m.code} • 70`}
                      sx={{
                        height: 24,
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        bgcolor: `${m.accent}18`,
                        color: m.accent,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Card>
          </Box>
        </Box>

        {/* ── 3. BARRA DE NÚMEROS REAIS ────────────────────────────────── */}
        <Box sx={{ bgcolor: '#ffffff', borderTop: '1px solid rgba(15,23,42,0.06)', borderBottom: '1px solid rgba(15,23,42,0.06)' }}>
          <Box
            sx={{
              maxWidth: 1120,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              py: 3.5,
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 2.5,
              textAlign: 'center',
            }}
          >
            {[
              { value: '420', label: 'Atividades interativas', color: '#4F46E5' },
              { value: '48', label: 'Lições com slides ilustrados', color: '#10B981' },
              { value: 'A1 → C2', label: '6 níveis padrão internacional', color: '#0284C7' },
              { value: '30 + 150', label: 'Textos longos e questões', color: '#D97706' },
            ].map((stat) => (
              <Box key={stat.label}>
                <Typography
                  sx={{
                    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: '1.65rem', sm: '2rem' },
                    color: stat.color,
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: '#475569', fontWeight: 600, mt: 0.5 }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ── 4. RECURSOS INCLUSOS ─────────────────────────────────────── */}
        <Box id="recursos" sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, sm: 3 }, py: { xs: 7, md: 9 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 5 }}>
            <Chip
              label="TUDO EM UM SÓ LUGAR"
              size="small"
              sx={{ mb: 1.5, fontWeight: 800, bgcolor: 'rgba(79, 70, 229, 0.08)', color: '#4F46E5' }}
            />
            <Typography variant="h4" sx={{ fontSize: { xs: '1.65rem', sm: '2.15rem' }, letterSpacing: '-0.025em', mb: 1.25 }}>
              Mais que um banco de exercícios — uma plataforma completa
            </Typography>
            <Typography variant="body1" sx={{ color: '#475569' }}>
              Cada detalhe foi pensado para você praticar leitura, escuta, escrita e fala sem precisar de vários aplicativos separados.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 2.5,
            }}
          >
            {FEATURES.map((f) => (
              <Card
                key={f.title}
                sx={{
                  p: 3,
                  transition: 'transform 0.18s ease, box-shadow 0.2s ease',
                  '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)' },
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    bgcolor: `${f.color}16`,
                    color: f.color,
                    display: 'grid',
                    placeItems: 'center',
                    mb: 2,
                  }}
                >
                  {f.icon}
                </Box>
                <Typography variant="h6" sx={{ fontSize: '1.05rem', mb: 0.75 }}>
                  {f.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
                  {f.desc}
                </Typography>
              </Card>
            ))}
          </Box>
        </Box>

        {/* ── 5. TRILHA CEFR A1 → C2 ───────────────────────────────────── */}
        <Box id="trilha" sx={{ bgcolor: '#ffffff', py: { xs: 7, md: 9 }, borderTop: '1px solid rgba(15,23,42,0.06)', borderBottom: '1px solid rgba(15,23,42,0.06)' }}>
          <Box sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, sm: 3 } }}>
            <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 5 }}>
              <Chip
                label="ROTEIRO INTERNACIONAL"
                size="small"
                sx={{ mb: 1.5, fontWeight: 800, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#047857' }}
              />
              <Typography variant="h4" sx={{ fontSize: { xs: '1.65rem', sm: '2.15rem' }, letterSpacing: '-0.025em', mb: 1.25 }}>
                Evolua passo a passo do A1 até o C2
              </Typography>
              <Typography variant="body1" sx={{ color: '#475569' }}>
                Cada nível traz <strong>8 lições em slides e 70 atividades</strong> com simulado de certificação no final.
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 2.25,
              }}
            >
              {CEFR_MODULES.map((mod) => (
                <Card
                  key={mod.id}
                  sx={{
                    p: 2.75,
                    borderTop: `4px solid ${mod.accent}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                      <Chip
                        size="small"
                        label={mod.badge}
                        sx={{ fontWeight: 800, bgcolor: `${mod.accent}18`, color: mod.accent }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#64748B' }}>
                        8 lições • 70 ativ.
                      </Typography>
                    </Box>
                    <Typography variant="h6" sx={{ fontSize: '1.08rem', mb: 0.75 }}>
                      Nível {mod.code} — {mod.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.55, mb: 1.5 }}>
                      {mod.objective}
                    </Typography>
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#64748B',
                      fontStyle: 'italic',
                      pt: 1.25,
                      borderTop: '1px solid rgba(15, 23, 42, 0.06)',
                    }}
                  >
                    "{mod.example}"
                  </Typography>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>

        {/* ── 6. PLANOS E PREÇOS ───────────────────────────────────────── */}
        <Box id="planos" sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 660, mx: 'auto', mb: 5 }}>
            <Chip
              label="INVISTA NO SEU INGLÊS"
              size="small"
              sx={{ mb: 1.5, fontWeight: 800, bgcolor: 'rgba(245, 158, 11, 0.14)', color: '#B45309' }}
            />
            <Typography variant="h4" sx={{ fontSize: { xs: '1.75rem', sm: '2.25rem' }, letterSpacing: '-0.025em', mb: 1.25 }}>
              Escolha o plano ideal para o seu momento
            </Typography>
            <Typography variant="body1" sx={{ color: '#475569' }}>
              Comece por <strong>R$ 15/mês (A1 → B1)</strong>, libere tudo até o C2 por <strong>R$ 20/mês</strong> ou estude com <strong>2 aulas ao vivo por semana</strong>.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2.5,
              alignItems: 'stretch',
            }}
          >
            {PLANS.map((plan) => (
              <Card
                key={plan.id}
                sx={{
                  p: { xs: 3, sm: 4 },
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: plan.highlight ? '2px solid #4F46E5' : '1px solid rgba(15, 23, 42, 0.1)',
                  boxShadow: plan.highlight
                    ? '0 22px 50px rgba(79, 70, 229, 0.16)'
                    : '0 6px 24px rgba(15, 23, 42, 0.05)',
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5, gap: 1 }}>
                    <Chip
                      size="small"
                      icon={plan.highlight ? <StarRoundedIcon sx={{ fontSize: 15, color: '#ffffff !important' }} /> : <GroupsRoundedIcon sx={{ fontSize: 15, color: '#4F46E5 !important' }} />}
                      label={plan.badge}
                      sx={{
                        fontWeight: 800,
                        bgcolor: plan.highlight ? '#4F46E5' : 'rgba(79, 70, 229, 0.1)',
                        color: plan.highlight ? '#ffffff' : '#4F46E5',
                      }}
                    />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#10B981' }}>
                      {plan.dailyNote}
                    </Typography>
                  </Box>

                  <Typography variant="h5" sx={{ fontSize: '1.45rem', mb: 0.75 }}>
                    {plan.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#475569', mb: 2.5 }}>
                    {plan.subtitle}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mb: 3 }}>
                    <Typography sx={{ fontWeight: 700, color: '#475569', fontSize: '1.1rem' }}>R$</Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                        fontWeight: 800,
                        fontSize: '2.9rem',
                        letterSpacing: '-0.04em',
                        color: '#0F172A',
                        lineHeight: 1,
                      }}
                    >
                      {plan.price}
                    </Typography>
                    <Typography sx={{ fontWeight: 600, color: '#64748B' }}>{plan.period}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.35, mb: 3.5 }}>
                    {plan.features.map((feat) => (
                      <Box key={feat} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.1 }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: 19, color: '#10B981', mt: 0.15, flexShrink: 0 }} />
                        <Typography variant="body2" sx={{ color: '#1E293B', fontWeight: 500, lineHeight: 1.45 }}>
                          {feat}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <Button
                  fullWidth
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => handleOpenEnroll(plan)}
                  sx={{
                    py: 1.45,
                    fontSize: '0.96rem',
                    background: plan.highlight
                      ? 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)'
                      : 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    color: '#ffffff',
                    boxShadow: plan.highlight
                      ? '0 10px 24px rgba(245, 158, 11, 0.32)'
                      : '0 10px 24px rgba(79, 70, 229, 0.25)',
                    '&:hover': { filter: 'brightness(1.06)' },
                  }}
                >
                  {plan.cta}
                </Button>
              </Card>
            ))}
          </Box>

          <Typography variant="body2" sx={{ textAlign: 'center', color: '#64748B', mt: 3, fontWeight: 600 }}>
            Garantia de 7 dias • Pagamento via PIX ou Cartão • Cancele quando quiser
          </Typography>
        </Box>

        {/* ── 7. FAQ ───────────────────────────────────────────────────── */}
        <Box id="duvidas" sx={{ bgcolor: '#ffffff', py: { xs: 7, md: 9 }, borderTop: '1px solid rgba(15,23,42,0.06)' }}>
          <Box sx={{ maxWidth: 820, mx: 'auto', px: { xs: 2, sm: 3 } }}>
            <Box sx={{ textAlign: 'center', mb: 4.5 }}>
              <Typography variant="h4" sx={{ fontSize: { xs: '1.65rem', sm: '2.1rem' }, letterSpacing: '-0.025em', mb: 1 }}>
                Perguntas frequentes
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B' }}>
                Tire suas dúvidas antes de começar sua jornada na WiseEnglish.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {FAQS.map((item) => (
                <Accordion
                  key={item.q}
                  disableGutters
                  elevation={0}
                  sx={{
                    borderRadius: '14px !important',
                    border: '1px solid rgba(15, 23, 42, 0.08)',
                    bgcolor: '#F8FAFC',
                    '&:before': { display: 'none' },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreRoundedIcon sx={{ color: '#4F46E5' }} />}>
                    <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.96rem' }}>
                      {item.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.65 }}>
                      {item.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Box>
        </Box>

        {/* ── 8. CTA FINAL + RODAPÉ ────────────────────────────────────── */}
        <Box sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, sm: 3 }, pt: 6, pb: 5 }}>
          <Box
            sx={{
              p: { xs: 3.5, sm: 5 },
              borderRadius: 5,
              background: 'linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #7C3AED 100%)',
              color: '#ffffff',
              textAlign: 'center',
              boxShadow: '0 22px 50px rgba(79, 70, 229, 0.28)',
            }}
          >
            <Typography variant="h4" sx={{ fontSize: { xs: '1.6rem', sm: '2.2rem' }, color: '#ffffff', mb: 1.25 }}>
              Pronto para destravar seu inglês hoje?
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.88)', maxWidth: 560, mx: 'auto', mb: 3.25 }}>
              Entre agora para a WiseEnglish e tenha 48 lições, 420 atividades e certificados A1–C2 na palma da mão.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => handleOpenEnroll(PLANS[1])}
                sx={{
                  px: 3.5,
                  py: 1.4,
                  background: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
                  color: '#ffffff',
                  boxShadow: '0 10px 24px rgba(245, 158, 11, 0.38)',
                  '&:hover': { filter: 'brightness(1.06)' },
                }}
              >
                Começar agora (A1–C2 por R$ 20/mês)
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<LoginRoundedIcon />}
                onClick={handleGoToLogin}
                sx={{
                  px: 3,
                  py: 1.4,
                  borderColor: 'rgba(255,255,255,0.4)',
                  color: '#ffffff',
                  '&:hover': { borderColor: '#ffffff', bgcolor: 'rgba(255,255,255,0.1)' },
                }}
              >
                {user ? 'Ir para o painel' : 'Já sou aluno'}
              </Button>
            </Box>
          </Box>

          <Box
            component="footer"
            sx={{
              mt: 4,
              pt: 3,
              borderTop: '1px solid rgba(15, 23, 42, 0.08)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
              color: '#64748B',
              fontSize: '0.84rem',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box component="img" src="/wiseenglish_logo.svg" alt="WiseEnglish" sx={{ width: 24, height: 24, borderRadius: '7px' }} />
              <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.9rem' }}>
                Wise<span style={{ color: '#4F46E5' }}>English</span>
              </Typography>
              <span>• © 2026</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Typography
                onClick={() => scrollTo('planos')}
                sx={{ cursor: 'pointer', fontSize: '0.84rem', fontWeight: 600, '&:hover': { color: '#4F46E5' } }}
              >
                Planos
              </Typography>
              <Typography
                onClick={handleGoToLogin}
                sx={{ cursor: 'pointer', fontSize: '0.84rem', fontWeight: 700, color: '#4F46E5', '&:hover': { textDecoration: 'underline' } }}
              >
                Área do Aluno
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* ── 9. MODAL DE MATRÍCULA RÁPIDA ─────────────────────────────── */}
        <Dialog
          open={Boolean(selectedPlan)}
          onClose={() => setSelectedPlan(null)}
          maxWidth="xs"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4, p: 0.5 } }}
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
            <Typography variant="h6" sx={{ fontSize: '1.15rem' }}>
              Garantir minha vaga
            </Typography>
            <IconButton size="small" onClick={() => setSelectedPlan(null)}>
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ pt: 1 }}>
            {selectedPlan && (
              <>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: 'rgba(79, 70, 229, 0.07)',
                    border: '1px solid rgba(79, 70, 229, 0.2)',
                    mb: 2.25,
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase' }}>
                    Plano selecionado
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mt: 0.25 }}>
                    <Typography sx={{ fontWeight: 800, color: '#0F172A' }}>{selectedPlan.title}</Typography>
                    <Typography sx={{ fontWeight: 800, color: '#4F46E5' }}>
                      R$ {selectedPlan.price}{selectedPlan.period}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <TextField
                    size="small"
                    label="Seu nome (opcional)"
                    placeholder="Ex.: Maria Silva"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    fullWidth
                  />
                  <TextField
                    size="small"
                    label="Seu e-mail para liberar o acesso (opcional)"
                    placeholder="voce@exemplo.com"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    fullWidth
                  />
                </Box>

                <Typography variant="caption" sx={{ display: 'block', color: '#64748B', mt: 1.5, lineHeight: 1.45 }}>
                  Ao clicar abaixo, abriremos o WhatsApp já com o seu plano selecionado para confirmar o pagamento (PIX ou Cartão) e liberar seu login na hora.
                </Typography>
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ flexDirection: 'column', gap: 1, px: 3, pb: 2.5 }}>
            <Button
              fullWidth
              size="large"
              variant="contained"
              startIcon={<WhatsAppIcon />}
              onClick={handleSendWhatsApp}
              sx={{
                py: 1.25,
                bgcolor: '#10B981',
                color: '#ffffff',
                '&:hover': { bgcolor: '#059669' },
              }}
            >
              Finalizar matrícula pelo WhatsApp
            </Button>
            <Button
              fullWidth
              size="small"
              onClick={() => {
                setSelectedPlan(null);
                handleGoToLogin();
              }}
              sx={{ color: '#4F46E5' }}
            >
              Já tenho login? Entrar agora
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}
