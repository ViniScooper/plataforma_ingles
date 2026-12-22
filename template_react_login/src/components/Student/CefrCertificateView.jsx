import { Box, Button, Chip, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';

const SKILL_META = {
  grammar: { label: 'Grammar', color: '#4f46e5' },
  vocabulary: { label: 'Vocabulary', color: '#0284c7' },
  reading: { label: 'Reading', color: '#059669' },
  listening: { label: 'Listening', color: '#7c3aed' },
  writing: { label: 'Writing', color: '#d97706' },
  speaking: { label: 'Speaking', color: '#dc2626' },
};

const LEVEL_NAMES = {
  A1: 'Beginner • Iniciante',
  A2: 'Elementary • Básico',
  B1: 'Intermediate • Intermediário',
  B2: 'Upper-Intermediate • Avançado',
  C1: 'Advanced • Proficiente',
  C2: 'Proficiency • Domínio Pleno',
};

function CornerOrnament({ flipX = false, flipY = false }) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      style={{
        transform: `scale(${sx}, ${sy})`,
        display: 'block',
        pointerEvents: 'none',
      }}
    >
      <path d="M4 52V14C4 8.477 8.477 4 14 4H52" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 44V18C12 14.686 14.686 12 18 12H44" stroke="#4f46e5" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
      <circle cx="12" cy="12" r="3" fill="#d97706" />
      <path d="M20 4L24 8L20 12L16 8L20 4Z" fill="#f59e0b" fillOpacity="0.85" />
    </svg>
  );
}

function GoldCefrSeal({ level = 'A1' }) {
  return (
    <svg width="104" height="122" viewBox="0 0 104 122" fill="none" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="wiseGoldMain" x1="0" y1="0" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="wiseGoldInner" x1="18" y1="18" x2="86" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="wiseRibbon" x1="0" y1="78" x2="0" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>

      {/* Fitas indigo atrás do selo */}
      <path d="M34 78L24 118L39 109L48 119L51 82Z" fill="url(#wiseRibbon)" />
      <path d="M70 78L80 118L65 109L56 119L53 82Z" fill="url(#wiseRibbon)" />

      {/* Roseta dourada */}
      <circle cx="52" cy="50" r="42" fill="url(#wiseGoldMain)" stroke="#92400e" strokeWidth="1.5" />
      <circle cx="52" cy="50" r="35" fill="none" stroke="#fffbeb" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="52" cy="50" r="30" fill="url(#wiseGoldInner)" stroke="#b45309" strokeWidth="1.2" />

      {/* Estrelas no topo */}
      <text x="52" y="34" textAnchor="middle" fill="#78350f" fontSize="8" fontWeight="800" letterSpacing="2">
        ★ CEFR ★
      </text>
      <text x="52" y="59" textAnchor="middle" fill="#451a03" fontSize="24" fontWeight="900" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
        {level}
      </text>
      <text x="52" y="71" textAnchor="middle" fill="#78350f" fontSize="7" fontWeight="800" letterSpacing="1.2">
        CERTIFIED
      </text>
    </svg>
  );
}

function SignatureSvg() {
  return (
    <svg width="168" height="44" viewBox="0 0 168 44" fill="none" style={{ display: 'block', margin: '0 auto' }}>
      <path
        d="M14 31C22 14 32 8 34 23C36 34 44 12 52 19C56 23 55 30 62 27C70 24 76 14 82 22C87 28 95 26 104 20C112 15 118 28 129 24C138 21 146 18 156 22"
        stroke="#1e1b4b"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 36C58 32 108 32 148 35" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.45" strokeLinecap="round" />
    </svg>
  );
}

export default function CefrCertificateView({
  studentName = 'Aluno WiseEnglish',
  cert,
  isPreview = false,
  onBack,
  onRetry,
}) {
  const levelCode = String(cert?.level || 'A1').toUpperCase();
  const levelSubtitle = LEVEL_NAMES[levelCode] || 'International English Proficiency';
  const scoreVal = typeof cert?.score === 'number' ? cert.score : 9.4;
  const issueDate = cert?.date || new Date().toLocaleDateString('pt-BR');
  const verifyCode = cert?.code || `WE-${levelCode}-PREVIEW`;
  const skills = cert?.skills || null;

  return (
    <Box
      sx={{
        maxWidth: 920,
        mx: 'auto',
        '@media print': {
          maxWidth: '100%',
          m: 0,
          '& .no-print': { display: 'none !important' },
        },
      }}
    >
      {/* Barra de ações (oculta na impressão) */}
      <Box
        className="no-print"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
          flexWrap: 'wrap',
          gap: 1.25,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {onBack && (
            <Button startIcon={<ArrowBackRoundedIcon />} onClick={onBack} sx={{ color: 'text.secondary' }}>
              Voltar
            </Button>
          )}
          {isPreview && (
            <Chip
              size="small"
              label="PRÉVIA LOCAL (DEV) — NÃO APARECE EM PRODUÇÃO"
              sx={{
                fontWeight: 800,
                fontSize: '0.68rem',
                bgcolor: 'rgba(245, 158, 11, 0.18)',
                color: '#b45309',
                border: '1px solid rgba(245, 158, 11, 0.45)',
              }}
            />
          )}
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          {onRetry && !isPreview && (
            <Button size="small" variant="outlined" startIcon={<ReplayRoundedIcon />} onClick={onRetry}>
              Refazer simulado
            </Button>
          )}
          <Button
            size="small"
            variant="contained"
            startIcon={<PrintRoundedIcon />}
            onClick={() => window.print()}
            sx={{
              background: 'linear-gradient(135deg, #312e81, #4f46e5)',
              color: '#ffffff',
              fontWeight: 700,
              px: 2.25,
              '&:hover': { filter: 'brightness(1.08)' },
            }}
          >
            Imprimir / Salvar PDF
          </Button>
        </Box>
      </Box>

      {/* ==================== DIPLOMA OFICIAL PREMIUM ==================== */}
      <Box
        sx={{
          position: 'relative',
          borderRadius: 4,
          p: { xs: 1.5, sm: 2.25 },
          background: 'linear-gradient(135deg, #312e81 0%, #4f46e5 48%, #d97706 100%)',
          boxShadow: '0 22px 60px rgba(15, 23, 42, 0.24)',
          overflow: 'hidden',
        }}
      >
        {/* Papel pergaminho claro (sempre legível e pronto para PDF) */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: 3,
            bgcolor: '#fffdf7',
            backgroundImage:
              'radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.07), transparent 55%), radial-gradient(circle at 100% 100%, rgba(245, 158, 11, 0.09), transparent 55%)',
            border: '2px solid #d97706',
            px: { xs: 2.5, sm: 5.5 },
            py: { xs: 3.5, sm: 5 },
            color: '#0f172a',
            overflow: 'hidden',
          }}
        >
          {/* Cantos ornamentais */}
          <Box sx={{ position: 'absolute', top: 10, left: 10 }}><CornerOrnament /></Box>
          <Box sx={{ position: 'absolute', top: 10, right: 10 }}><CornerOrnament flipX /></Box>
          <Box sx={{ position: 'absolute', bottom: 10, left: 10 }}><CornerOrnament flipY /></Box>
          <Box sx={{ position: 'absolute', bottom: 10, right: 10 }}><CornerOrnament flipX flipY /></Box>

          {/* Marca d'água sutil de fundo */}
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              userSelect: 'none',
              opacity: isPreview ? 0.11 : 0.04,
            }}
          >
            <Typography
              sx={{
                fontFamily: '"Plus Jakarta Sans", Georgia, serif',
                fontWeight: 900,
                fontSize: { xs: '3rem', sm: '5.5rem' },
                letterSpacing: '0.14em',
                color: isPreview ? '#b45309' : '#312e81',
                transform: 'rotate(-20deg)',
                whiteSpace: 'nowrap',
              }}
            >
              {isPreview ? 'MODELO • PRÉVIA' : 'WISEENGLISH'}
            </Typography>
          </Box>

          {/* Cabeçalho institucional + Selo Dourado */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              mb: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                component="img"
                src="/wiseenglish_logo.svg"
                alt="WiseEnglish"
                sx={{ width: 44, height: 44, borderRadius: '11px', boxShadow: '0 6px 16px rgba(79,70,229,0.22)' }}
              />
              <Box sx={{ textAlign: 'left' }}>
                <Typography
                  sx={{
                    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                    fontWeight: 900,
                    fontSize: '1.35rem',
                    letterSpacing: '-0.03em',
                    color: '#0f172a',
                    lineHeight: 1.1,
                  }}
                >
                  Wise<span style={{ color: '#4f46e5' }}>English</span>
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  International English Academy
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <GoldCefrSeal level={levelCode} />
            </Box>
          </Box>

          {/* Corpo central do Diploma */}
          <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', mt: { xs: 0, sm: -3 } }}>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.26em',
                color: '#b45309',
                textTransform: 'uppercase',
              }}
            >
              Certificado de Proficiência Internacional
            </Typography>

            <Typography
              sx={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: { xs: '1.55rem', sm: '2.15rem' },
                fontWeight: 700,
                color: '#1e1b4b',
                letterSpacing: '0.02em',
                mt: 0.75,
              }}
            >
              CERTIFICATE OF ACHIEVEMENT
            </Typography>

            <Box sx={{ width: 88, height: 3, mx: 'auto', my: 2, borderRadius: 99, background: 'linear-gradient(90deg, #4f46e5, #f59e0b)' }} />

            <Typography sx={{ fontSize: '0.92rem', color: '#475569' }}>
              Certificamos para os devidos fins que
            </Typography>

            <Typography
              sx={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: { xs: '1.9rem', sm: '2.65rem' },
                fontWeight: 700,
                color: '#0f172a',
                mt: 1,
                mb: 0.75,
                lineHeight: 1.15,
              }}
            >
              {studentName || 'Aluno WiseEnglish'}
            </Typography>

            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 2, py: 0.5, borderRadius: 99, bgcolor: 'rgba(79, 70, 229, 0.08)', border: '1px solid rgba(79, 70, 229, 0.22)', mb: 2 }}>
              <VerifiedRoundedIcon sx={{ fontSize: 16, color: '#4f46e5' }} />
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#312e81' }}>
                Nível CEFR {levelCode} — {levelSubtitle}
              </Typography>
            </Box>

            <Typography sx={{ fontSize: '0.94rem', color: '#334155', maxWidth: 620, mx: 'auto', lineHeight: 1.7 }}>
              concluiu integralmente a trilha de estudos e foi aprovado(a) na avaliação internacional de proficiência em inglês alinhada ao{' '}
              <strong>Quadro Europeu Comum de Referência (CEFR)</strong>, obtendo nota final ponderada de{' '}
              <strong style={{ color: '#b45309' }}>{scoreVal.toFixed(1)} / 10.0</strong>.
            </Typography>

            {/* Selo no mobile */}
            <Box sx={{ display: { xs: 'flex', sm: 'none' }, justifyContent: 'center', mt: 2 }}>
              <GoldCefrSeal level={levelCode} />
            </Box>

            {/* Grade das competências avaliadas */}
            {skills && (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(6, 1fr)' },
                  gap: 1,
                  mt: 3,
                  maxWidth: 680,
                  mx: 'auto',
                }}
              >
                {Object.entries(skills).map(([key, val]) => {
                  const meta = SKILL_META[key] || { label: key, color: '#4f46e5' };
                  return (
                    <Box
                      key={key}
                      sx={{
                        py: 1,
                        px: 1.25,
                        borderRadius: 2,
                        bgcolor: '#ffffff',
                        border: '1px solid rgba(15, 23, 42, 0.1)',
                        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
                      }}
                    >
                      <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                        {meta.label}
                      </Typography>
                      <Typography sx={{ fontSize: '1rem', fontWeight: 900, color: meta.color }}>
                        {val}%
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>

          {/* Rodapé: Assinatura + Data + Código de Verificação */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              mt: 4,
              pt: 2.5,
              borderTop: '1px solid rgba(15, 23, 42, 0.12)',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1.2fr 1fr' },
              alignItems: 'end',
              gap: 2.5,
              textAlign: 'center',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                Data de Emissão
              </Typography>
              <Typography sx={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', mt: 0.25 }}>
                {issueDate}
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: '#64748b', mt: 0.25 }}>
                Padrão CEFR • Cambridge / IELTS
              </Typography>
            </Box>

            <Box>
              <SignatureSvg />
              <Box sx={{ width: 180, height: '1px', bgcolor: 'rgba(15,23,42,0.28)', mx: 'auto', my: 0.5 }} />
              <Typography sx={{ fontSize: '0.76rem', fontWeight: 800, color: '#1e1b4b' }}>
                Coordenação Pedagógica
              </Typography>
              <Typography sx={{ fontSize: '0.68rem', color: '#64748b' }}>
                WiseEnglish Language Platform
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                Código de Autenticidade
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: '#312e81',
                  fontFamily: 'monospace',
                  mt: 0.35,
                  px: 1.25,
                  py: 0.35,
                  borderRadius: 1.5,
                  bgcolor: 'rgba(79, 70, 229, 0.08)',
                  display: 'inline-block',
                }}
              >
                {verifyCode}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
