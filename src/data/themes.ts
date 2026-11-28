export interface AppTheme {
  id: string;
  name: string;
  subtitle: string;
  isDark: boolean;
  primary: string;
  secondary: string;
  bg: string;
  surface: string;
  card: string;
  border: string;
  text: string;
  textMuted: string;
  glow: string;
}

export const APP_THEMES: AppTheme[] = [
  {
    id: 'obsidian_emerald',
    name: 'Obsidian Émeraude',
    subtitle: 'Noir profond · Verre émeraude',
    isDark: true,
    primary: '#10B981',
    secondary: '#34D399',
    bg: '#000000',
    surface: '#0B110E',
    card: 'rgba(20, 30, 26, 0.78)',
    border: 'rgba(52, 211, 153, 0.20)',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    glow: 'rgba(16, 185, 129, 0.28)',
  },
  {
    id: 'cupertino_midnight',
    name: 'Cupertino Midnight',
    subtitle: 'Bleu système iOS · Sombre',
    isDark: true,
    primary: '#0A84FF',
    secondary: '#64D2FF',
    bg: '#020611',
    surface: '#0A1020',
    card: 'rgba(19, 28, 49, 0.80)',
    border: 'rgba(100, 210, 255, 0.22)',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    glow: 'rgba(10, 132, 255, 0.28)',
  },
  {
    id: 'titanium_light',
    name: 'Titanium Silver',
    subtitle: 'Clair Apple HIG · Bleu saphir',
    isDark: false,
    primary: '#007AFF',
    secondary: '#5E5CE6',
    bg: '#F2F2F7',
    surface: '#FFFFFF',
    card: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(0, 0, 0, 0.08)',
    text: '#0F172A',
    textMuted: '#636366',
    glow: 'rgba(0, 122, 255, 0.16)',
  },
  {
    id: 'pro_amber_gold',
    name: 'Desert Titanium',
    subtitle: 'Titane or · Contraste studio',
    isDark: true,
    primary: '#FFB340',
    secondary: '#FFD60A',
    bg: '#090705',
    surface: '#14110D',
    card: 'rgba(30, 25, 19, 0.82)',
    border: 'rgba(255, 179, 64, 0.22)',
    text: '#FAF7F2',
    textMuted: '#A89F91',
    glow: 'rgba(255, 179, 64, 0.26)',
  },
  {
    id: 'cyber_crimson',
    name: 'Crimson Pro',
    subtitle: 'Carbone · Rubis iOS',
    isDark: true,
    primary: '#FF375F',
    secondary: '#FF6482',
    bg: '#080406',
    surface: '#140B0F',
    card: 'rgba(30, 17, 23, 0.82)',
    border: 'rgba(255, 55, 95, 0.24)',
    text: '#FCF7F8',
    textMuted: '#A38F96',
    glow: 'rgba(255, 55, 95, 0.26)',
  },
  {
    id: 'ultraviolet_pro',
    name: 'Ultraviolet Studio',
    subtitle: 'Espace profond · Pourpre néon',
    isDark: true,
    primary: '#BF5AF2',
    secondary: '#DA8FFF',
    bg: '#06040D',
    surface: '#100C1C',
    card: 'rgba(25, 20, 43, 0.82)',
    border: 'rgba(191, 90, 242, 0.24)',
    text: '#F9F7FF',
    textMuted: '#9C94B8',
    glow: 'rgba(191, 90, 242, 0.26)',
  },
];
