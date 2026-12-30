import { CardThemeId, VibeId } from '../types/betself';

export interface CardThemeConfig {
  id: CardThemeId;
  name: string;
  swatch: string;
  bg: string;
  cardBg: string;
  tileBg: string;
  tileBorder: string;
  tileDoneBg: string;
  ink: string;
  mutedInk: string;
  accent: string;
  stampBg: string;
  stampInk: string;
  badgeBg: string;
  badgeInk: string;
}

export const CARD_THEMES: Record<CardThemeId, CardThemeConfig> = {
  'warm-cream': {
    id: 'warm-cream',
    name: 'Warm Cream',
    swatch: '#FAF7F2',
    bg: '#FAF7F2',
    cardBg: '#FFFFFF',
    tileBg: '#FAF7F2',
    tileBorder: 'rgba(24, 24, 27, 0.09)',
    tileDoneBg: '#FFF1EC',
    ink: '#18181B',
    mutedInk: '#71717A',
    accent: '#FF5A36',
    stampBg: '#FF5A36',
    stampInk: '#FFFFFF',
    badgeBg: 'rgba(255, 90, 54, 0.12)',
    badgeInk: '#FF5A36',
  },
  'sunset-coral': {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    swatch: '#FF5A36',
    bg: '#FFF0EA',
    cardBg: '#FFFFFF',
    tileBg: '#FFF6F2',
    tileBorder: 'rgba(255, 90, 54, 0.18)',
    tileDoneBg: '#FFE3D8',
    ink: '#2A1410',
    mutedInk: '#8C5B51',
    accent: '#FF5A36',
    stampBg: '#18181B',
    stampInk: '#FAF7F2',
    badgeBg: 'rgba(255, 90, 54, 0.16)',
    badgeInk: '#D9411F',
  },
  'matcha-calm': {
    id: 'matcha-calm',
    name: 'Matcha Calm',
    swatch: '#2D8A68',
    bg: '#EFF5F0',
    cardBg: '#FFFFFF',
    tileBg: '#F4F9F5',
    tileBorder: 'rgba(45, 138, 104, 0.16)',
    tileDoneBg: '#DFF0E5',
    ink: '#142920',
    mutedInk: '#557567',
    accent: '#2D8A68',
    stampBg: '#2D8A68',
    stampInk: '#FFFFFF',
    badgeBg: 'rgba(45, 138, 104, 0.14)',
    badgeInk: '#216C50',
  },
  'midnight-ink': {
    id: 'midnight-ink',
    name: 'Midnight Ink',
    swatch: '#18181B',
    bg: '#161619',
    cardBg: '#222226',
    tileBg: '#2A2A2F',
    tileBorder: 'rgba(250, 247, 242, 0.12)',
    tileDoneBg: '#3A2622',
    ink: '#FAF7F2',
    mutedInk: '#A1A1AA',
    accent: '#FF6B4A',
    stampBg: '#F5C451',
    stampInk: '#18181B',
    badgeBg: 'rgba(245, 196, 81, 0.18)',
    badgeInk: '#F5C451',
  },
};

export interface VibeOption {
  id: VibeId;
  emoji: string;
  label: string;
  tagline: string;
}

export const VIBE_OPTIONS: VibeOption[] = [
  { id: 'career', emoji: '💼', label: 'Career Mode', tagline: 'Promoted & unbothered' },
  { id: 'soft-life', emoji: '🧘', label: 'Soft Life', tagline: 'Calm nervous system' },
  { id: 'fitness', emoji: '💪', label: 'Fitness', tagline: 'Actually use the gym pass' },
  { id: 'money', emoji: '💸', label: 'Money Reset', tagline: 'Stop impulse ordering' },
  { id: 'builder', emoji: '💻', label: 'Builder / Tech', tagline: 'Ship, don’t just buy domains' },
  { id: 'chaos', emoji: '🎲', label: 'Chaos Mode', tagline: 'Plot twists welcome' },
];
