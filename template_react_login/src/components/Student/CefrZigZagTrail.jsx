import { useMemo } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  LinearProgress,
  Typography,
  useTheme,
  Tooltip,
} from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SlideshowRoundedIcon from '@mui/icons-material/SlideshowRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import RecordVoiceOverRoundedIcon from '@mui/icons-material/RecordVoiceOverRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

// Deslocamento horizontal em % para formar o zigue-zague suave (funciona bem em desktop e mobile)
const ZIGZAG_OFFSETS = [0, 1, 0, -1, 0, 1, 0, -1];

function NodeRing({ percent = 0, size = 82, stroke = 5, color = '#4f46e5', trackColor = 'rgba(15,23,42,0.1)' }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dashOffset = c - (clamped / 100) * c;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        position: 'absolute',
        inset: 0,
        transform: 'rotate(-90deg)',
        pointerEvents: 'none',
      }}
    >
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={dashOffset}
        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
      />
    </svg>
  );
}

export default function CefrZigZagTrail({
  moduleObj,
  lessons = [],
  moduleExercises = [],
  getLessonForExercise,
  completedSlidesMap = {},
  certification = null,
  onSelectLesson,
  onOpenSlides,
  onOpenExam,
  onOpenSpeaking,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const lessonStats = useMemo(() => {
    return lessons.map((lesson) => {
      const exList = moduleExercises.filter((p) => getLessonForExercise(p) === lesson.id);
      const done = exList.filter((p) => p.status === 'completed').length;
      const total = exList.length;
      const percent = total > 0 ? Math.round((done / total) * 100) : 0;
      const isCompleted = total > 0 && done >= total;
      const slidesDone = Boolean(completedSlidesMap[lesson.id]);
      return { lesson, done, total, percent, isCompleted, slidesDone };
    });
  }, [lessons, moduleExercises, getLessonForExercise, completedSlidesMap]);

  // Próxima lição recomendada: primeira ainda não concluída (ou a última, se todas concluídas)
  const currentLessonIndex = useMemo(() => {
    const idx = lessonStats.findIndex((item) => !item.isCompleted);
    return idx === -1 ? Math.max(0, lessonStats.length - 1) : idx;
  }, [lessonStats]);

  const totalExercises = moduleExercises.length;
  const totalCompleted = useMemo(
    () => moduleExercises.filter((p) => p.status === 'completed').length,
    [moduleExercises]
  );
  const overallPercent = totalExercises > 0 ? Math.round((totalCompleted / totalExercises) * 100) : 0;
  const speakingCount = useMemo(
    () => moduleExercises.filter((p) => p.exercise?.type === 'speaking').length,
    [moduleExercises]
  );

  const hasCert = Boolean(certification);
  const examUnlocked = hasCert || (totalExercises > 0 && totalCompleted >= totalExercises);
  const recommendedLesson = lessonStats[currentLessonIndex]?.lesson || lessons[0];

  const accent = moduleObj?.accent || '#4f46e5';

  return (
    <Box>
      {/* Banner compacto do Nível + Ação Rápida */}
      <Card
        sx={{
          p: { xs: 2.25, sm: 3 },
          mb: 3.5,
          borderRadius: 4,
          background: isDark
            ? `linear-gradient(135deg, #111827 0%, ${accent}28 100%)`
            : `linear-gradient(135deg, #ffffff 0%, ${accent}14 100%)`,
          border: `1px solid ${accent}44`,
          borderLeft: `5px solid ${accent}`,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.75 }}>
              <Chip
                size="small"
                label={`Trilha ${moduleObj.code} • ${moduleObj.badge || 'CEFR'}`}
                sx={{
                  fontWeight: 800,
                  bgcolor: `${accent}20`,
                  color: accent,
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                {lessonStats.filter((s) => s.isCompleted).length}/{lessonStats.length} lições concluídas
              </Typography>
            </Box>

            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.025em', color: 'text.primary' }}>
              {moduleObj.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, maxWidth: 560 }}>
              Siga o percurso abaixo passo a passo. Ao concluir todas as lições, você desbloqueia o Simulado Oficial para emitir seu certificado {moduleObj.code}.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, flexShrink: 0 }}>
            {recommendedLesson && (
              <Button
                variant="contained"
                startIcon={<PlayArrowRoundedIcon />}
                onClick={() => onSelectLesson(recommendedLesson.id)}
                sx={{
                  px: 2.5,
                  py: 1,
                  background: `linear-gradient(135deg, ${accent}, #4f46e5)`,
                  color: '#ffffff',
                  fontWeight: 700,
                  boxShadow: `0 8px 20px ${accent}38`,
                  '&:hover': { filter: 'brightness(1.06)' },
                }}
              >
                {totalCompleted === 0
                  ? `Começar Lição ${recommendedLesson.number}`
                  : `Continuar Lição ${recommendedLesson.number}`}
              </Button>
            )}
            {speakingCount > 0 && (
              <Button
                variant="outlined"
                startIcon={<RecordVoiceOverRoundedIcon />}
                onClick={onOpenSpeaking}
                sx={{
                  borderColor: isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(217, 119, 6, 0.4)',
                  color: isDark ? '#fbbf24' : '#b45309',
                  fontWeight: 700,
                }}
              >
                Pronúncia ({speakingCount})
              </Button>
            )}
          </Box>
        </Box>

        {/* Barra de progresso do Nível */}
        <Box sx={{ mt: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.6 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Progresso da trilha {moduleObj.code}
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, color: accent }}>
              {totalCompleted}/{totalExercises} atividades ({overallPercent}%)
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={overallPercent}
            sx={{
              height: 8,
              borderRadius: 99,
              bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 99,
                background: `linear-gradient(90deg, ${accent}, #10b981)`,
              },
            }}
          />
        </Box>
      </Card>

      {/* ==================== PERCURSO EM ZIGUE-ZAGUE ==================== */}
      <Box
        sx={{
          position: 'relative',
          maxWidth: 680,
          mx: 'auto',
          py: { xs: 1.5, sm: 2.5 },
          px: { xs: 1, sm: 2 },
          '@keyframes wisePulse': {
            '0%': { boxShadow: `0 0 0 0 ${accent}66` },
            '70%': { boxShadow: `0 0 0 16px ${accent}00` },
            '100%': { boxShadow: `0 0 0 0 ${accent}00` },
          },
          '@keyframes wiseFloat': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-6px)' },
          },
          '@keyframes wiseNodeIn': {
            '0%': { opacity: 0, transform: 'translateY(14px)' },
            '100%': { opacity: 1, transform: 'translateY(0px)' },
          },
          '@keyframes wiseDashFlow': {
            '0%': { strokeDashoffset: 28 },
            '100%': { strokeDashoffset: 0 },
          },
        }}
      >
        {lessonStats.map((item, idx) => {
          const { lesson, done, total, percent, isCompleted, slidesDone } = item;
          const isCurrent = idx === currentLessonIndex && !isCompleted;
          const dir = ZIGZAG_OFFSETS[idx % ZIGZAG_OFFSETS.length]; // -1 (esq), 0 (centro), +1 (dir)
          const nextDir =
            idx < lessonStats.length - 1
              ? ZIGZAG_OFFSETS[(idx + 1) % ZIGZAG_OFFSETS.length]
              : 0; // nó final (Simulado) fica centralizado

          const nodeColor = isCompleted ? '#10b981' : isCurrent ? accent : lesson.accent || accent;
          const isMuted = !isCompleted && !isCurrent && done === 0;

          // Posição horizontal do nó em pixels relativos ao centro
          const shiftSm = dir * 92;
          const shiftXs = dir * 48;

          // Coordenadas SVG do conector entre o nó atual e o próximo (viewBox 0 0 320 68)
          const x1 = 160 + dir * 72;
          const x2 = 160 + nextDir * 72;
          const connectorDone = isCompleted;
          const connectorActive = isCurrent;

          return (
            <Box
              key={lesson.id}
              sx={{
                position: 'relative',
                animation: 'wiseNodeIn 0.42s ease both',
                animationDelay: `${Math.min(idx * 55, 360)}ms`,
              }}
            >
              {/* Linha do Nó + Card descritivo */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: dir > 0 ? 'row-reverse' : 'row' },
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: { xs: 1.25, sm: 2.5 },
                  transform: {
                    xs: `translateX(${shiftXs}px)`,
                    sm: `translateX(${shiftSm}px)`,
                  },
                  transition: 'transform 0.25s ease',
                }}
              >
                {/* Medalhão circular com anel de progresso */}
                <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {isCurrent && (
                    <Box
                      sx={{
                        mb: 1.1,
                        position: 'relative',
                        animation: 'wiseFloat 2s ease-in-out infinite',
                      }}
                    >
                      <Chip
                        size="small"
                        label={done > 0 ? '📍 VOCÊ ESTÁ AQUI' : '✨ COMEÇAR AQUI'}
                        sx={{
                          height: 24,
                          fontSize: '0.67rem',
                          fontWeight: 800,
                          letterSpacing: '0.04em',
                          background: `linear-gradient(135deg, ${accent}, #6366f1)`,
                          color: '#ffffff',
                          boxShadow: `0 6px 16px ${accent}55`,
                        }}
                      />
                    </Box>
                  )}

                  <Box
                    onClick={() => onSelectLesson(lesson.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectLesson(lesson.id);
                      }
                    }}
                    sx={{
                      position: 'relative',
                      width: 82,
                      height: 82,
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      animation: isCurrent ? 'wisePulse 2.2s infinite' : 'none',
                      transition: 'transform 0.18s ease',
                      '&:hover': { transform: 'scale(1.06)' },
                      '&:active': { transform: 'scale(0.97)' },
                    }}
                  >
                    <NodeRing
                      percent={percent}
                      size={82}
                      stroke={5}
                      color={nodeColor}
                      trackColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)'}
                    />
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: isCompleted
                          ? 'linear-gradient(135deg, #10b981, #059669)'
                          : isCurrent
                          ? `linear-gradient(135deg, ${accent}, #6366f1)`
                          : isDark
                          ? '#1e293b'
                          : '#ffffff',
                        color: isCompleted || isCurrent ? '#ffffff' : isMuted ? 'text.secondary' : nodeColor,
                        border: isCompleted || isCurrent
                          ? 'none'
                          : `2px solid ${isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'}`,
                        boxShadow: isCompleted
                          ? '0 6px 0 #047857, 0 10px 20px rgba(16, 185, 129, 0.28)'
                          : isCurrent
                          ? `0 6px 0 #3730a3, 0 10px 22px ${accent}44`
                          : isDark
                          ? '0 5px 0 #0f172a'
                          : '0 5px 0 #cbd5e1',
                      }}
                    >
                      {isCompleted ? (
                        <CheckRoundedIcon sx={{ fontSize: 30 }} />
                      ) : isCurrent ? (
                        <PlayArrowRoundedIcon sx={{ fontSize: 32 }} />
                      ) : (
                        <>
                          <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', lineHeight: 1 }}>
                            {lesson.number}
                          </Typography>
                          <Typography sx={{ fontSize: '0.58rem', fontWeight: 700, opacity: 0.8, mt: 0.2 }}>
                            LIÇÃO
                          </Typography>
                        </>
                      )}
                    </Box>
                  </Box>
                </Box>

                {/* Card limpo com resumo da Lição */}
                <Card
                  onClick={() => onSelectLesson(lesson.id)}
                  sx={{
                    p: { xs: 1.5, sm: 1.75 },
                    width: { xs: 248, sm: 290 },
                    cursor: 'pointer',
                    borderRadius: 3,
                    bgcolor: isCurrent
                      ? isDark
                        ? `${accent}1e`
                        : `${accent}0c`
                      : 'background.paper',
                    border: isCurrent
                      ? `1.5px solid ${accent}`
                      : isCompleted
                      ? '1.5px solid rgba(16, 185, 129, 0.45)'
                      : isDark
                      ? '1px solid rgba(255,255,255,0.08)'
                      : '1px solid rgba(15,23,42,0.09)',
                    transition: 'all 0.18s ease',
                    '&:hover': {
                      borderColor: nodeColor,
                      transform: 'translateY(-2px)',
                      boxShadow: isDark ? 'none' : '0 10px 24px rgba(15, 23, 42, 0.08)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.4 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: isCompleted ? '#10b981' : isCurrent ? accent : 'text.secondary',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      Lição {lesson.number} • {done}/{total}
                    </Typography>
                    {slidesDone && (
                      <Chip
                        size="small"
                        label="Slides ✓"
                        sx={{
                          height: 18,
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          bgcolor: 'rgba(16, 185, 129, 0.14)',
                          color: isDark ? '#6ee7b7' : '#047857',
                        }}
                      />
                    )}
                  </Box>

                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 800,
                      color: 'text.primary',
                      lineHeight: 1.25,
                      mb: 0.4,
                    }}
                  >
                    {lesson.title}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      lineHeight: 1.35,
                    }}
                  >
                    {lesson.subtitle}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.25, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Button
                      size="small"
                      startIcon={<SlideshowRoundedIcon sx={{ fontSize: 15 }} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenSlides(lesson);
                      }}
                      sx={{
                        fontSize: '0.72rem',
                        px: 1,
                        py: 0.25,
                        minWidth: 0,
                        color: 'text.secondary',
                        '&:hover': { color: accent },
                      }}
                    >
                      Slides ({lesson.slidesCount})
                    </Button>

                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.35,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: isCompleted ? '#10b981' : accent,
                      }}
                    >
                      <span>{isCompleted ? 'Revisar' : done > 0 ? 'Continuar' : 'Abrir'}</span>
                      <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
                    </Box>
                  </Box>
                </Card>
              </Box>

              {/* Curva SVG conectando ao próximo nó do zigue-zague */}
              <Box sx={{ display: 'flex', justifyContent: 'center', my: -0.5, pointerEvents: 'none' }}>
                <svg width="320" height="58" viewBox="0 0 320 58" fill="none">
                  <path
                    d={`M ${x1} 4 C ${x1} 30, ${x2} 28, ${x2} 54`}
                    stroke={
                      connectorDone
                        ? '#10b981'
                        : connectorActive
                        ? accent
                        : isDark
                        ? 'rgba(148, 163, 184, 0.28)'
                        : 'rgba(100, 116, 139, 0.3)'
                    }
                    strokeWidth={connectorDone ? 4.5 : connectorActive ? 3.5 : 3}
                    strokeDasharray={connectorDone ? 'none' : '7 7'}
                    strokeLinecap="round"
                    style={
                      !connectorDone && connectorActive
                        ? { animation: 'wiseDashFlow 1.4s linear infinite' }
                        : undefined
                    }
                  />
                </svg>
              </Box>
            </Box>
          );
        })}

        {/* ==================== NÓ FINAL: SIMULADO & CERTIFICADO CEFR ==================== */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 0.5 }}>
          <Tooltip
            title={
              hasCert
                ? `Certificado CEFR ${moduleObj.code} emitido com nota ${certification.score.toFixed(1)}`
                : examUnlocked
                ? `Todas as lições concluídas! Clique para fazer o Simulado ${moduleObj.code}.`
                : `Conclua todas as atividades do ${moduleObj.code} (${totalCompleted}/${totalExercises}) para desbloquear.`
            }
          >
            <Card
              onClick={() => {
                if (examUnlocked) onOpenExam();
              }}
              sx={{
                p: 2.5,
                width: '100%',
                maxWidth: 420,
                textAlign: 'center',
                borderRadius: 4,
                cursor: examUnlocked ? 'pointer' : 'not-allowed',
                opacity: examUnlocked ? 1 : 0.82,
                background: hasCert
                  ? isDark
                    ? 'linear-gradient(135deg, rgba(217, 119, 6, 0.26), rgba(16, 185, 129, 0.16))'
                    : 'linear-gradient(135deg, #fffbeb, #ecfdf5)'
                  : examUnlocked
                  ? isDark
                    ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(234, 88, 12, 0.18))'
                    : 'linear-gradient(135deg, #fffbeb, #ffedd5)'
                  : 'background.paper',
                border: hasCert
                  ? '2px solid #10b981'
                  : examUnlocked
                  ? '2px solid #f59e0b'
                  : isDark
                  ? '1.5px dashed rgba(255,255,255,0.16)'
                  : '1.5px dashed rgba(15,23,42,0.18)',
                transition: 'transform 0.18s ease',
                '&:hover': examUnlocked ? { transform: 'translateY(-2px)' } : {},
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  mx: 'auto',
                  mb: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: hasCert
                    ? 'linear-gradient(135deg, #10b981, #059669)'
                    : examUnlocked
                    ? 'linear-gradient(135deg, #f59e0b, #ea580c)'
                    : isDark
                    ? '#1e293b'
                    : '#f1f5f9',
                  color: hasCert || examUnlocked ? '#ffffff' : 'text.secondary',
                  boxShadow: hasCert
                    ? '0 6px 0 #047857'
                    : examUnlocked
                    ? '0 6px 0 #c2410c'
                    : 'none',
                }}
              >
                {hasCert ? (
                  <WorkspacePremiumRoundedIcon sx={{ fontSize: 34 }} />
                ) : examUnlocked ? (
                  <EmojiEventsRoundedIcon sx={{ fontSize: 34 }} />
                ) : (
                  <LockRoundedIcon sx={{ fontSize: 28 }} />
                )}
              </Box>

              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
                {hasCert
                  ? `Certificado CEFR ${moduleObj.code} Conquistado!`
                  : examUnlocked
                  ? `Simulado Oficial ${moduleObj.code} Liberado!`
                  : `Simulado & Certificado ${moduleObj.code}`}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 1.75 }}>
                {hasCert
                  ? `Aprovado com nota ${certification.score.toFixed(1)}/10. Clique para visualizar ou baixar seu certificado.`
                  : examUnlocked
                  ? 'Você completou toda a trilha! Tire nota ≥ 8,0 para emitir seu certificado.'
                  : `Complete todas as atividades da trilha (${totalCompleted}/${totalExercises}) para liberar a prova final.`}
              </Typography>

              <Button
                variant={examUnlocked ? 'contained' : 'outlined'}
                disabled={!examUnlocked}
                startIcon={
                  hasCert ? (
                    <WorkspacePremiumRoundedIcon />
                  ) : examUnlocked ? (
                    <EmojiEventsRoundedIcon />
                  ) : (
                    <MenuBookRoundedIcon />
                  )
                }
                onClick={(e) => {
                  e.stopPropagation();
                  if (examUnlocked) onOpenExam();
                }}
                sx={
                  examUnlocked
                    ? {
                        px: 3,
                        background: hasCert
                          ? 'linear-gradient(135deg, #10b981, #059669)'
                          : 'linear-gradient(135deg, #f59e0b, #ea580c)',
                        color: '#ffffff',
                        fontWeight: 700,
                      }
                    : {}
                }
              >
                {hasCert
                  ? `Ver Certificado ${moduleObj.code}`
                  : examUnlocked
                  ? `Iniciar Simulado ${moduleObj.code}`
                  : `Bloqueado (${overallPercent}%)`}
              </Button>
            </Card>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}
