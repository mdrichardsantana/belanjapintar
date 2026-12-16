import '@/global.css';

import type { SymbolViewProps } from 'expo-symbols';
import { Platform } from 'react-native';

export const Colors = {
  light: {
    primary: '#15803D',
    primaryPressed: '#166534',
    primarySoft: '#DCFCE7',
    navy: '#0F172A',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#111827',
    textMuted: '#64748B',
    border: '#E2E8F0',
    success: '#16A34A',
    warning: '#D97706',
    warningSoft: '#FEF3C7',
    warningText: '#92400E',
    danger: '#DC2626',
    dangerSoft: '#FEE2E2',
    dangerText: '#991B1B',
    onPrimary: '#FFFFFF',
  },
} as const;

export type ThemeTokens = typeof Colors.light;
export type ThemeColor = keyof ThemeTokens;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-sans)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
} as const;

export const Radius = {
  control: 12,
  card: 16,
  featured: 20,
  full: 9999,
} as const;

export const Layout = {
  maxContentWidth: 960,
  sidebarWidth: 240,
  railWidth: 200,
  mobileTabBarHeight: 64,
  minTouchTarget: 44,
  tabletBreakpoint: 768,
  desktopBreakpoint: 1024,
} as const;

export type TabRouteName = 'index' | 'daftar-belanja' | 'riwayat' | 'pengaturan';

export type NavDestination = {
  name: TabRouteName;
  href: '/' | '/daftar-belanja' | '/riwayat' | '/pengaturan';
  label: string;
  description: string;
  icon: SymbolViewProps['name'];
  activeIcon: SymbolViewProps['name'];
};

export const NavigationDestinations: readonly NavDestination[] = [
  {
    name: 'index',
    href: '/',
    label: 'Beranda',
    description: 'Ringkasan belanja dan anggaran',
    icon: { ios: 'house', android: 'home', web: 'home' },
    activeIcon: { ios: 'house.fill', android: 'home', web: 'home' },
  },
  {
    name: 'daftar-belanja',
    href: '/daftar-belanja',
    label: 'Daftar Belanja',
    description: 'Daftar aktif dan rincian barang',
    icon: { ios: 'checklist', android: 'checklist', web: 'checklist' },
    activeIcon: { ios: 'checklist', android: 'checklist', web: 'checklist' },
  },
  {
    name: 'riwayat',
    href: '/riwayat',
    label: 'Riwayat',
    description: 'Sesi belanja yang sudah selesai',
    icon: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
    activeIcon: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
  },
  {
    name: 'pengaturan',
    href: '/pengaturan',
    label: 'Pengaturan',
    description: 'Preferensi tampilan dan akun',
    icon: { ios: 'gearshape', android: 'settings', web: 'settings' },
    activeIcon: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  },
] as const;
