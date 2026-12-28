import { useState, useEffect, useRef } from 'react';
import { Box, Button, Card, Typography, Chip, LinearProgress, IconButton, Tooltip, useTheme } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import FullscreenExitRoundedIcon from '@mui/icons-material/FullscreenExitRounded';
import speechService from '../../utils/textToSpeech';
import { MODULE_1_INFO, MODULE_1_SLIDES } from '../../data/module1ToBeData';

// Ilustrações SVG criativas e leves para cada slide (adaptadas a Light / Dark Mode)
function SlideIllustration({ type, isDark = false }) {
  const c = {
    cardFill: isDark ? '#0f1722' : '#f8fafc',
    boxFill: isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
    boxStroke: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)',
    textMain: isDark ? '#f8fafc' : '#0f172a',
    textSub: isDark ? '#cbd5e1' : '#334155',
    textMute: isDark ? '#94a3b8' : '#475569',
    lineCol: isDark ? 'rgba(255,255,255,0.24)' : 'rgba(15,23,42,0.2)',
    accent: isDark ? '#818cf8' : '#4f46e5',
    accentBg: isDark ? 'rgba(99,102,241,0.18)' : 'rgba(79,70,229,0.1)',
    accentCyan: isDark ? '#38bdf8' : '#0284c7',
    accentCyanBg: isDark ? 'rgba(56,189,248,0.16)' : 'rgba(2,132,199,0.1)',
    accentAmber: isDark ? '#fbbf24' : '#b45309',
    accentAmberBg: isDark ? 'rgba(251,191,36,0.16)' : 'rgba(245,158,11,0.14)',
    accentGreen: isDark ? '#34d399' : '#047857',
    accentGreenBg: isDark ? 'rgba(16,185,129,0.16)' : 'rgba(16,185,129,0.1)',
    accentRed: isDark ? '#fca5a5' : '#b91c1c',
    accentRedBg: isDark ? 'rgba(248,113,113,0.18)' : 'rgba(239,68,68,0.1)',
    accentPurple: isDark ? '#c4b5fd' : '#6d28d9',
    accentPurpleBg: isDark ? 'rgba(167,139,250,0.16)' : 'rgba(124,58,237,0.1)',
  };

  switch (type) {
    case 'hero-to-be':
      return (
        <svg viewBox="0 0 460 190" width="100%" height="175" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <defs>
            <linearGradient id="bgGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity={isDark ? '0.24' : '0.1'} />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity={isDark ? '0.18' : '0.07'} />
            </linearGradient>
            <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="440" height="170" rx="22" fill="url(#bgGlow)" stroke={isDark ? 'rgba(129,140,248,0.35)' : 'rgba(79,70,229,0.22)'} />
          <circle cx="230" cy="76" r="24" fill={isDark ? '#1e293b' : '#ffffff'} stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx="222" cy="72" r="2.8" fill={c.textMain} />
          <circle cx="238" cy="72" r="2.8" fill={c.textMain} />
          <path d="M221 84 Q230 92 239 84" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M196 148 C196 118 264 118 264 148" fill="url(#indigoGrad)" />
          <rect x="34" y="34" width="128" height="44" rx="14" fill={c.cardFill} stroke="#10b981" strokeWidth="1.5" />
          <text x="98" y="54" textAnchor="middle" fill={c.accentGreen} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">I AM</text>
          <text x="98" y="69" textAnchor="middle" fill={c.textSub} fontSize="10.5" fontFamily="Inter, sans-serif">Eu sou / estou</text>
          <rect x="298" y="34" width="128" height="44" rx="14" fill={c.cardFill} stroke="#0284c7" strokeWidth="1.5" />
          <text x="362" y="54" textAnchor="middle" fill={c.accentCyan} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">YOU ARE</text>
          <text x="362" y="69" textAnchor="middle" fill={c.textSub} fontSize="10.5" fontFamily="Inter, sans-serif">Você é / está</text>
          <rect x="44" y="112" width="124" height="42" rx="14" fill={c.cardFill} stroke="#f59e0b" strokeWidth="1.5" />
          <text x="106" y="131" textAnchor="middle" fill={c.accentAmber} fontSize="12.5" fontWeight="800" fontFamily="Inter, sans-serif">HE / SHE IS</text>
          <text x="106" y="145" textAnchor="middle" fill={c.textSub} fontSize="10" fontFamily="Inter, sans-serif">Ele / Ela é / está</text>
          <rect x="292" y="112" width="126" height="42" rx="14" fill={c.cardFill} stroke="#7c3aed" strokeWidth="1.5" />
          <text x="355" y="131" textAnchor="middle" fill={c.accentPurple} fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">2 EM 1</text>
          <text x="355" y="145" textAnchor="middle" fill={c.textSub} fontSize="10" fontFamily="Inter, sans-serif">Ser + Estar</text>
          <line x1="162" y1="62" x2="204" y2="74" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="298" y1="62" x2="256" y2="74" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      );

    case 'three-forms':
      return (
        <svg viewBox="0 0 460 120" width="100%" height="110" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="180" y="8" width="100" height="32" rx="10" fill="#4f46e5" />
          <text x="230" y="29" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">TO BE</text>
          <path d="M205 40 L90 70 M230 40 L230 70 M255 40 L370 70" stroke={c.lineCol} strokeWidth="2" />
          <rect x="40" y="70" width="100" height="38" rx="12" fill={c.accentGreenBg} stroke="#10b981" strokeWidth="1.5" />
          <text x="90" y="94" textAnchor="middle" fill={c.accentGreen} fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">AM</text>
          <rect x="180" y="70" width="100" height="38" rx="12" fill={c.accentCyanBg} stroke="#0284c7" strokeWidth="1.5" />
          <text x="230" y="94" textAnchor="middle" fill={c.accentCyan} fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">IS</text>
          <rect x="320" y="70" width="100" height="38" rx="12" fill={c.accentAmberBg} stroke="#f59e0b" strokeWidth="1.5" />
          <text x="370" y="94" textAnchor="middle" fill={c.accentAmber} fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">ARE</text>
        </svg>
      );

    case 'affirmative-formula':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="118" height="50" rx="12" fill={c.accentBg} stroke="#4f46e5" />
          <text x="71" y="48" textAnchor="middle" fill={c.accent} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO</text>
          <text x="150" y="49" textAnchor="middle" fill={c.accent} fontSize="20" fontWeight="800">+</text>
          <rect x="170" y="18" width="120" height="50" rx="12" fill={c.accentCyanBg} stroke="#0284c7" />
          <text x="230" y="48" textAnchor="middle" fill={c.accentCyan} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">AM / IS / ARE</text>
          <text x="310" y="49" textAnchor="middle" fill={c.accent} fontSize="20" fontWeight="800">+</text>
          <rect x="330" y="18" width="118" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="389" y="48" textAnchor="middle" fill={c.textSub} fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">COMPLEMENTO</text>
        </svg>
      );

    case 'negative-formula':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="110" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="67" y="48" textAnchor="middle" fill={c.textMain} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO</text>
          <text x="142" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="162" y="18" width="122" height="50" rx="12" fill={c.accentCyanBg} stroke="#0284c7" />
          <text x="223" y="48" textAnchor="middle" fill={c.accentCyan} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">AM / IS / ARE</text>
          <text x="304" y="49" textAnchor="middle" fill="#ef4444" fontSize="18" fontWeight="800">+</text>
          <rect x="324" y="18" width="124" height="50" rx="12" fill={c.accentRedBg} stroke="#ef4444" strokeWidth="1.8" />
          <text x="386" y="48" textAnchor="middle" fill={c.accentRed} fontSize="15" fontWeight="900" fontFamily="Inter, sans-serif">NOT</text>
        </svg>
      );

    case 'question-swap':
      return (
        <svg viewBox="0 0 460 118" width="100%" height="110" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="26" y="18" width="90" height="36" rx="10" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="71" y="41" textAnchor="middle" fill={c.textMain} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">You</text>
          <rect x="130" y="18" width="90" height="36" rx="10" fill={c.accentBg} stroke="#4f46e5" />
          <text x="175" y="41" textAnchor="middle" fill={c.accent} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">are</text>
          <text x="246" y="42" textAnchor="middle" fill={c.accentAmber} fontSize="20" fontWeight="800">→</text>
          <rect x="274" y="18" width="76" height="36" rx="10" fill={c.accentBg} stroke="#4f46e5" strokeWidth="1.8" />
          <text x="312" y="41" textAnchor="middle" fill={c.accent} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">Are</text>
          <rect x="362" y="18" width="76" height="36" rx="10" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="400" y="41" textAnchor="middle" fill={c.textMain} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">you ...?</text>
          <path d="M175 58 C175 94 71 94 71 58" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
          <text x="123" y="102" textAnchor="middle" fill={c.accentAmber} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">INVERTE A POSIÇÃO</text>
        </svg>
      );

    case 'real-travel':
      return (
        <svg viewBox="0 0 460 95" width="100%" height="90" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="14" y="10" width="432" height="75" rx="18" fill={c.accentCyanBg} stroke={isDark ? 'rgba(56,189,248,0.32)' : 'rgba(2,132,199,0.28)'} />
          <path d="M62 52 L118 38 L104 52 L118 62 L62 52 Z" fill="#0284c7" />
          <path d="M135 50 Q230 22 330 50" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="350" cy="50" r="16" fill={c.accentBg} stroke="#4f46e5" strokeWidth="1.5" />
          <text x="350" y="54" textAnchor="middle" fill={c.accent} fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">NYC</text>
          <text x="230" y="74" textAnchor="middle" fill={c.textMute} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">GATE 12 • ON TIME • HOTEL CHECK-IN</text>
        </svg>
      );

    case 'summary-trophy':
      return (
        <svg viewBox="0 0 460 95" width="100%" height="90" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <circle cx="230" cy="48" r="34" fill={c.accentGreenBg} stroke="#10b981" strokeWidth="2" />
          <path d="M216 48 L226 58 L246 38" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'possessives-map':
      return (
        <svg viewBox="0 0 460 110" width="100%" height="104" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="14" y="16" width="98" height="76" rx="14" fill={c.accentGreenBg} stroke="#10b981" />
          <text x="63" y="45" textAnchor="middle" fill={c.textMute} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">I</text>
          <text x="63" y="71" textAnchor="middle" fill={c.accentGreen} fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">MY</text>

          <rect x="126" y="16" width="98" height="76" rx="14" fill={c.accentCyanBg} stroke="#0284c7" />
          <text x="175" y="45" textAnchor="middle" fill={c.textMute} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">HE / SHE</text>
          <text x="175" y="71" textAnchor="middle" fill={c.accentCyan} fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">HIS / HER</text>

          <rect x="238" y="16" width="98" height="76" rx="14" fill={c.accentPurpleBg} stroke="#7c3aed" />
          <text x="287" y="45" textAnchor="middle" fill={c.textMute} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">WE</text>
          <text x="287" y="71" textAnchor="middle" fill={c.accentPurple} fontSize="15" fontWeight="800" fontFamily="Inter, sans-serif">OUR</text>

          <rect x="350" y="16" width="96" height="76" rx="14" fill={c.accentAmberBg} stroke="#f59e0b" />
          <text x="398" y="45" textAnchor="middle" fill={c.textMute} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">THEY</text>
          <text x="398" y="71" textAnchor="middle" fill={c.accentAmber} fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">THEIR</text>
        </svg>
      );

    case 'wh-formula':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="122" height="50" rx="12" fill={c.accentAmberBg} stroke="#f59e0b" strokeWidth="1.5" />
          <text x="73" y="48" textAnchor="middle" fill={c.accentAmber} fontSize="12.5" fontWeight="800" fontFamily="Inter, sans-serif">WHAT / WHERE</text>
          <text x="154" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="174" y="18" width="112" height="50" rx="12" fill={c.accentBg} stroke="#4f46e5" strokeWidth="1.5" />
          <text x="230" y="48" textAnchor="middle" fill={c.accent} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">AM / IS / ARE</text>
          <text x="306" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="326" y="18" width="122" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="387" y="48" textAnchor="middle" fill={c.textMain} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO ... ?</text>
        </svg>
      );

    case 'present-simple-formula':
      return (
        <svg viewBox="0 0 460 96" width="100%" height="92" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="14" width="112" height="50" rx="12" fill={c.accentBg} stroke="#4f46e5" />
          <text x="68" y="44" textAnchor="middle" fill={c.accent} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO</text>
          <text x="144" y="45" textAnchor="middle" fill={c.accent} fontSize="20" fontWeight="800">+</text>
          <rect x="164" y="14" width="132" height="50" rx="12" fill={c.accentCyanBg} stroke="#0284c7" />
          <text x="230" y="37" textAnchor="middle" fill={c.accentCyan} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">VERBO (+S)</text>
          <text x="230" y="54" textAnchor="middle" fill={c.textMute} fontSize="10" fontFamily="Inter, sans-serif">work / works</text>
          <text x="316" y="45" textAnchor="middle" fill={c.accent} fontSize="20" fontWeight="800">+</text>
          <rect x="336" y="14" width="112" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="392" y="44" textAnchor="middle" fill={c.textSub} fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">ROTINA</text>
          <text x="230" y="84" textAnchor="middle" fill={c.textMute} fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Sem "am / is / are" — direto no verbo de ação!</text>
        </svg>
      );

    case 'do-does-aux':
      return (
        <svg viewBox="0 0 460 110" width="100%" height="104" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="20" y="14" width="195" height="82" rx="16" fill={c.accentGreenBg} stroke="#10b981" strokeWidth="1.5" />
          <text x="117" y="44" textAnchor="middle" fill={c.accentGreen} fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">DO / DON'T</text>
          <text x="117" y="70" textAnchor="middle" fill={c.textSub} fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">I • You • We • They</text>

          <rect x="245" y="14" width="195" height="82" rx="16" fill={c.accentCyanBg} stroke="#0284c7" strokeWidth="1.5" />
          <text x="342" y="44" textAnchor="middle" fill={c.accentCyan} fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">DOES / DOESN'T</text>
          <text x="342" y="70" textAnchor="middle" fill={c.textSub} fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">He • She • It</text>
        </svg>
      );

    case 'do-does-negative':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="102" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="63" y="48" textAnchor="middle" fill={c.textMain} fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO</text>
          <text x="132" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="150" y="18" width="146" height="50" rx="12" fill={c.accentRedBg} stroke="#ef4444" strokeWidth="1.6" />
          <text x="223" y="48" textAnchor="middle" fill={c.accentRed} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">DON'T / DOESN'T</text>
          <text x="314" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="332" y="18" width="116" height="50" rx="12" fill={c.accentGreenBg} stroke="#10b981" />
          <text x="390" y="48" textAnchor="middle" fill={c.accentGreen} fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">VERBO BASE</text>
        </svg>
      );

    case 'do-does-question':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="118" height="50" rx="12" fill={c.accentCyanBg} stroke="#0284c7" strokeWidth="1.6" />
          <text x="71" y="48" textAnchor="middle" fill={c.accentCyan} fontSize="13.5" fontWeight="800" fontFamily="Inter, sans-serif">DO / DOES</text>
          <text x="150" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="170" y="18" width="110" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="225" y="48" textAnchor="middle" fill={c.textMain} fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO</text>
          <text x="300" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="320" y="18" width="128" height="50" rx="12" fill={c.accentGreenBg} stroke="#10b981" />
          <text x="384" y="48" textAnchor="middle" fill={c.accentGreen} fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">VERBO BASE ?</text>
        </svg>
      );

    case 'past-simple-timeline':
      return (
        <svg viewBox="0 0 460 92" width="100%" height="88" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <line x1="40" y1="48" x2="420" y2="48" stroke={c.lineCol} strokeWidth="3" strokeLinecap="round" />
          <circle cx="140" cy="48" r="12" fill="#7c3aed" />
          <text x="140" y="24" textAnchor="middle" fill={c.accentPurple} fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">PASSADO (Concluído)</text>
          <text x="140" y="76" textAnchor="middle" fill={c.textMute} fontSize="10.5" fontFamily="Inter, sans-serif">yesterday • last week</text>
          <circle cx="340" cy="48" r="8" fill="#10b981" />
          <text x="340" y="24" textAnchor="middle" fill={c.accentGreen} fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">AGORA</text>
        </svg>
      );

    case 'present-perfect-bridge':
      return (
        <svg viewBox="0 0 460 92" width="100%" height="88" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <line x1="40" y1="52" x2="420" y2="52" stroke={c.lineCol} strokeWidth="3" />
          <line x1="120" y1="52" x2="340" y2="52" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="52" r="9" fill="#4f46e5" />
          <circle cx="340" cy="52" r="9" fill="#10b981" />
          <text x="120" y="28" textAnchor="middle" fill={c.accent} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">PASSADO (since 2021)</text>
          <text x="340" y="28" textAnchor="middle" fill={c.accentGreen} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">ATÉ AGORA</text>
          <text x="230" y="78" textAnchor="middle" fill={c.textMain} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">have / has + past participle</text>
        </svg>
      );

    case 'conditional-flow':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="18" y="18" width="185" height="50" rx="12" fill={c.accentAmberBg} stroke="#f59e0b" />
          <text x="110" y="48" textAnchor="middle" fill={c.accentAmber} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">IF + CONDIÇÃO</text>
          <text x="230" y="49" textAnchor="middle" fill={c.textMute} fontSize="20" fontWeight="800">→</text>
          <rect x="257" y="18" width="185" height="50" rx="12" fill={c.accentGreenBg} stroke="#10b981" />
          <text x="349" y="48" textAnchor="middle" fill={c.accentGreen} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">RESULTADO</text>
        </svg>
      );

    case 'inversion-impact':
      return (
        <svg viewBox="0 0 460 88" width="100%" height="84" style={{ display: 'block', maxWidth: 460, margin: '0 auto' }}>
          <rect x="12" y="18" width="128" height="50" rx="12" fill={c.accentPurpleBg} stroke="#7c3aed" />
          <text x="76" y="48" textAnchor="middle" fill={c.accentPurple} fontSize="12.5" fontWeight="800" fontFamily="Inter, sans-serif">NOT ONLY / RARELY</text>
          <text x="158" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="176" y="18" width="104" height="50" rx="12" fill={c.accentCyanBg} stroke="#0284c7" />
          <text x="228" y="48" textAnchor="middle" fill={c.accentCyan} fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">AUXILIAR</text>
          <text x="298" y="49" textAnchor="middle" fill={c.textMute} fontSize="18" fontWeight="800">+</text>
          <rect x="316" y="18" width="132" height="50" rx="12" fill={c.boxFill} stroke={c.boxStroke} />
          <text x="382" y="48" textAnchor="middle" fill={c.textMain} fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">SUJEITO + VERBO</text>
        </svg>
      );

    default:
      return null;
  }
}

export default function ModuleSlideDeck({
  title = MODULE_1_INFO.title,
  slides = MODULE_1_SLIDES,
  onClose,
  onFinishSlides,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const primary = isDark ? '#818cf8' : '#4f46e5';
  const primaryBg = isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.08)';
  const primaryBorder = isDark ? 'rgba(129, 140, 248, 0.32)' : 'rgba(79, 70, 229, 0.22)';
  const insetBg = isDark ? 'rgba(8, 12, 18, 0.65)' : '#f8fafc';
  const insetBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)';
  const greenText = isDark ? '#4ade80' : '#047857';
  const redText = isDark ? '#fca5a5' : '#b91c1c';
  const tipBg = isDark ? 'rgba(99, 102, 241, 0.12)' : 'rgba(79, 70, 229, 0.06)';
  const tipText = isDark ? '#c7d2fe' : '#312e81';

  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const deckRef = useRef(null);
  const touchStartX = useRef(0);
  const slide = slides[index] || slides[0];
  const total = slides.length;
  const progress = Math.round(((index + 1) / total) * 100);
  const isLast = index === total - 1;

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && deckRef.current?.requestFullscreen) {
      deckRef.current.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    setIndex(0);
  }, [title]);

  const handleTouchStart = (e) => {
    if (e.touches?.[0]) touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches?.[0]) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0 && index < total - 1) setIndex((i) => i + 1);
      if (diff < 0 && index > 0) setIndex((i) => i - 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight' && index < total - 1) setIndex((i) => i + 1);
      if (e.key === 'ArrowLeft' && index > 0) setIndex((i) => i - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, total]);

  const speak = (text) => {
    if (speechService?.speak) {
      speechService.speak(text, 0.85);
    }
  };

  const speakAllSlideExamples = () => {
    const phrases = [];
    if (slide.highlights) slide.highlights.forEach((h) => h.example && phrases.push(h.example));
    if (slide.groups) slide.groups.forEach((g) => g.example && phrases.push(g.example));
    if (slide.examples) slide.examples.forEach((ex) => ex.en && phrases.push(ex.en));
    if (slide.pairs) slide.pairs.forEach((p) => p.sample && phrases.push(p.sample));
    if (slide.swaps) slide.swaps.forEach((sw) => sw.question && phrases.push(sw.question));
    if (slide.dialogue) slide.dialogue.forEach((d) => d.en && phrases.push(d.en));
    if (slide.scenarios) slide.scenarios.forEach((sc) => sc.en && phrases.push(sc.en));
    if (slide.traps) slide.traps.forEach((t) => t.right && phrases.push(t.right));
    if (phrases.length > 0) {
      speak(phrases.slice(0, 6).join('. '));
    }
  };

  const hasRightContent = Boolean(
    slide.highlights ||
    slide.groups ||
    slide.examples ||
    slide.pairs ||
    slide.swaps ||
    slide.dialogue ||
    slide.scenarios ||
    slide.traps ||
    slide.summaryRows
  );

  return (
    <Box
      ref={deckRef}
      sx={{
        maxWidth: isFullscreen ? '100%' : 980,
        mx: 'auto',
        ...(isFullscreen
          ? {
              minHeight: '100vh',
              p: { xs: 2, sm: 3.5 },
              bgcolor: isDark ? '#0b1120' : '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }
          : {}),
      }}
    >
      {/* Barra superior compacta */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25, gap: 1.5 }}>
        <Button
          size="small"
          startIcon={<ArrowBackRoundedIcon />}
          onClick={onClose}
          sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary', bgcolor: primaryBg } }}
        >
          Voltar
        </Button>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textAlign: 'center' }}>
          {title} • Slide {index + 1}/{total}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title="Ouvir exemplos deste slide">
            <IconButton size="small" onClick={speakAllSlideExamples} sx={{ color: primary }}>
              <VolumeUpRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={isFullscreen ? 'Sair da tela cheia' : 'Modo tela cheia'}>
            <IconButton size="small" onClick={toggleFullscreen} sx={{ color: 'text.secondary' }}>
              {isFullscreen ? <FullscreenExitRoundedIcon fontSize="small" /> : <FullscreenRoundedIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
          <IconButton size="small" onClick={onClose} sx={{ color: 'text.secondary' }}>
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 5,
          borderRadius: 99,
          mb: 1.5,
          bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
          '& .MuiLinearProgress-bar': {
            borderRadius: 99,
            background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
          },
        }}
      />

      {/* Card Widescreen 16:9 (zero scroll em notebooks 1366x768+) */}
      <Card
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        sx={{
          p: { xs: 2, sm: 2.75 },
          minHeight: { xs: 'auto', md: 440 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: isDark
            ? 'linear-gradient(160deg, #111827 0%, #0f172a 100%)'
            : '#ffffff',
          color: 'text.primary',
          border: isDark ? '1px solid rgba(129, 140, 248, 0.28)' : '1px solid rgba(79, 70, 229, 0.16)',
          boxShadow: isDark ? 'none' : '0 10px 30px rgba(15, 23, 42, 0.06)',
          '@keyframes slideFadeIn': {
            '0%': { opacity: 0, transform: 'translateX(14px)' },
            '100%': { opacity: 1, transform: 'translateX(0)' },
          },
        }}
      >
        <Box
          key={index}
          sx={{
            animation: 'slideFadeIn 0.28s ease both',
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: hasRightContent ? 'minmax(270px, 38%) 1fr' : '1fr',
            },
            gap: { xs: 2, md: 3 },
            alignItems: 'center',
          }}
        >
          {/* COLUNA ESQUERDA: Tag + Título + Ilustração + Dica */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            <Box>
              <Chip
                size="small"
                label={`${index + 1}/${total} • ${slide.tag}`}
                sx={{
                  mb: 1,
                  height: 22,
                  fontSize: '0.7rem',
                  bgcolor: primaryBg,
                  color: primary,
                  border: `1px solid ${primaryBorder}`,
                  fontWeight: 700,
                }}
              />
              <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, color: 'text.primary', fontSize: { xs: '1.15rem', sm: '1.3rem' } }}>
                {slide.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.45, fontSize: '0.84rem' }}>
                {slide.subtitle}
              </Typography>
            </Box>

            {/* Ilustração SVG compacta */}
            {slide.illustration && (
              <Box sx={{ '& svg': { maxHeight: { xs: 140, md: 150 }, width: '100%' } }}>
                <SlideIllustration type={slide.illustration} isDark={isDark} />
              </Box>
            )}

            {/* Dica de ouro */}
            {slide.tip && (
              <Box
                sx={{
                  p: 1.25,
                  borderRadius: 2,
                  bgcolor: tipBg,
                  border: `1px solid ${primaryBorder}`,
                }}
              >
                <Typography variant="caption" sx={{ color: tipText, lineHeight: 1.45, display: 'block', fontWeight: 500 }}>
                  💡 {slide.tip}
                </Typography>
              </Box>
            )}
          </Box>

          {/* COLUNA DIREITA: Conteúdo prático compacto */}
          {hasRightContent && (
            <Box>
              {/* Slide 1: Highlights */}
              {slide.highlights && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.1 }}>
                  {slide.highlights.map((h, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 1.5,
                        borderRadius: 2.5,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                      }}
                    >
                      <Typography variant="caption" sx={{ color: primary, fontWeight: 700 }}>
                        {h.label}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.35 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                          {h.example}
                        </Typography>
                        <Tooltip title="Ouvir pronúncia">
                          <IconButton size="small" onClick={() => speak(h.example)} sx={{ color: primary, p: 0.4 }}>
                            <VolumeUpRoundedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {h.translation}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Slide 2: Groups AM / IS / ARE */}
              {slide.groups && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1.1 }}>
                  {slide.groups.map((g) => (
                    <Box
                      key={g.verb}
                      sx={{
                        p: 1.5,
                        borderRadius: 2.5,
                        bgcolor: insetBg,
                        border: `1px solid ${g.color}55`,
                      }}
                    >
                      <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: g.color, mb: 0.5 }}>
                        {g.verb}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                        {g.subjects.map((s) => (
                          <Chip
                            key={s}
                            size="small"
                            label={s}
                            sx={{
                              height: 22,
                              fontSize: '0.72rem',
                              bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
                              color: 'text.primary',
                              fontWeight: 600,
                            }}
                          />
                        ))}
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.82rem' }}>
                          {g.example}
                        </Typography>
                        <IconButton size="small" onClick={() => speak(g.example)} sx={{ color: g.color, p: 0.35 }}>
                          <VolumeUpRoundedIcon sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {g.translation}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Examples (2 colunas quando >= 4 itens para eliminar scroll) */}
              {slide.examples && (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: slide.examples.length >= 4 ? '1fr 1fr' : '1fr',
                    },
                    gap: 1,
                  }}
                >
                  {slide.examples.map((ex, i) => (
                    <Box
                      key={i}
                      sx={{
                        px: 1.5,
                        py: 1,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.85rem', lineHeight: 1.3 }}>
                          {ex.en}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.25 }}>
                          {ex.pt}
                        </Typography>
                      </Box>
                      <IconButton size="small" onClick={() => speak(ex.en)} sx={{ color: primary, p: 0.4, flexShrink: 0 }}>
                        <VolumeUpRoundedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Contractions */}
              {slide.pairs && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                  {slide.pairs.map((p) => (
                    <Box
                      key={p.full}
                      sx={{
                        px: 1.5,
                        py: 1,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.84rem' }}>
                          <span style={{ color: isDark ? '#94a3b8' : '#64748b' }}>{p.full}</span> →{' '}
                          <span style={{ color: primary }}>{p.short}</span>
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {p.sample}
                        </Typography>
                      </Box>
                      <IconButton size="small" onClick={() => speak(p.sample)} sx={{ color: primary, p: 0.4 }}>
                        <VolumeUpRoundedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Question Swaps */}
              {slide.swaps && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {slide.swaps.map((sw, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 1.4,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      }}
                    >
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {sw.statement} →
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: primary }}>
                          {sw.question}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Respostas curtas: <strong>{sw.shortYes}</strong> / <strong>{sw.shortNo}</strong>
                        </Typography>
                      </Box>
                      <IconButton size="small" onClick={() => speak(sw.question)} sx={{ color: primary, p: 0.4 }}>
                        <VolumeUpRoundedIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Real-life Dialogue */}
              {slide.dialogue && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {slide.dialogue.map((line, i) => (
                    <Box
                      key={i}
                      sx={{
                        alignSelf: line.side === 'left' ? 'flex-start' : 'flex-end',
                        maxWidth: '90%',
                        px: 1.6,
                        py: 1.1,
                        borderRadius: 2.5,
                        bgcolor: line.side === 'left'
                          ? (isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.08)')
                          : (isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.08)'),
                        border: `1px solid ${line.side === 'left' ? primaryBorder : 'rgba(16, 185, 129, 0.3)'}`,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.25 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: line.side === 'left' ? primary : greenText }}>
                          {line.speaker}
                        </Typography>
                        <IconButton size="small" onClick={() => speak(line.en)} sx={{ color: 'text.secondary', p: 0.2 }}>
                          <VolumeUpRoundedIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.84rem' }}>
                        {line.en}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {line.pt}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Travel Scenarios */}
              {slide.scenarios && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                  {slide.scenarios.map((sc, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 1.4,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Chip
                          size="small"
                          label={sc.place}
                          sx={{
                            height: 20,
                            fontSize: '0.68rem',
                            bgcolor: isDark ? 'rgba(56,189,248,0.16)' : 'rgba(2,132,199,0.1)',
                            color: isDark ? '#7dd3fc' : '#0369a1',
                            fontWeight: 700,
                          }}
                        />
                        <IconButton size="small" onClick={() => speak(sc.en)} sx={{ color: primary, p: 0.35 }}>
                          <VolumeUpRoundedIcon sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', mt: 0.6, fontSize: '0.84rem' }}>
                        {sc.en}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {sc.pt}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Common Traps */}
              {slide.traps && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {slide.traps.map((t, i) => (
                    <Box
                      key={i}
                      sx={{
                        p: 1.35,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${insetBorder}`,
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      }}
                    >
                      <Box>
                        <Typography variant="body2" sx={{ color: redText, textDecoration: 'line-through', fontSize: '0.82rem' }}>
                          ✗ {t.wrong}
                        </Typography>
                        <Typography variant="body2" sx={{ color: greenText, fontWeight: 700, fontSize: '0.84rem' }}>
                          ✓ {t.right}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.why}
                        </Typography>
                      </Box>
                      <IconButton size="small" onClick={() => speak(t.right)} sx={{ color: greenText, p: 0.4 }}>
                        <VolumeUpRoundedIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}

              {/* Summary Table */}
              {slide.summaryRows && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {slide.summaryRows.map((row) => (
                    <Box
                      key={row.type}
                      sx={{
                        p: 1.4,
                        borderRadius: 2,
                        bgcolor: insetBg,
                        border: `1px solid ${primaryBorder}`,
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <Box>
                        <Typography variant="caption" sx={{ color: primary, fontWeight: 700 }}>
                          {row.type}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.82rem' }}>
                          {row.rule}
                        </Typography>
                      </Box>
                      <Chip
                        size="small"
                        label={row.example}
                        sx={{
                          bgcolor: primaryBg,
                          color: isDark ? '#f8fafc' : '#312e81',
                          fontWeight: 700,
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          )}
        </Box>

        {/* Rodapé ultra-compacto (Anterior • Bolinhas • Próximo) */}
        <Box
          sx={{
            mt: 2.25,
            pt: 1.75,
            borderTop: `1px solid ${insetBorder}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Button
            size="small"
            variant="outlined"
            startIcon={<ArrowBackRoundedIcon />}
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            sx={{
              borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.2)',
              color: 'text.primary',
            }}
          >
            Anterior
          </Button>

          {/* Pontinhos clicáveis no centro */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.65 }}>
            {slides.map((s, idx) => (
              <Box
                key={s.id}
                onClick={() => setIndex(idx)}
                sx={{
                  width: idx === index ? 22 : 7,
                  height: 7,
                  borderRadius: 99,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  bgcolor: idx === index
                    ? '#4f46e5'
                    : idx < index
                    ? 'rgba(79, 70, 229, 0.45)'
                    : (isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.16)'),
                }}
              />
            ))}
          </Box>

          {isLast ? (
            <Button
              size="small"
              variant="contained"
              endIcon={<CheckCircleRoundedIcon />}
              onClick={onFinishSlides}
              sx={{
                px: 2.5,
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                color: '#ffffff',
                boxShadow: '0 6px 16px rgba(79, 70, 229, 0.25)',
                '&:hover': { filter: 'brightness(1.06)' },
              }}
            >
              Ir para as atividades
            </Button>
          ) : (
            <Button
              size="small"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
              sx={{
                px: 2.5,
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                color: '#ffffff',
                boxShadow: '0 6px 16px rgba(79, 70, 229, 0.25)',
                '&:hover': { filter: 'brightness(1.06)' },
              }}
            >
              Próximo
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}
