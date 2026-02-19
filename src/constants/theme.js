import { useColorScheme } from 'react-native';

const baseColors = {
  primary: '#6610f2',
  primaryDark: '#6f42c1',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  text: '#0F172A',
  muted: '#64748B',
  border: '#E2E8F0',
  success: '#22C55E',
  danger: '#EF4444',
  white: '#FFFFFF',
  black: '#000000',
};

const lightColors = {
  ...baseColors,
  card: '#FFFFFF',
};

const darkColors = {
  ...baseColors,
  background: '#0F172A',
  surface: '#1E293B',
  card: '#111827',
  text: '#F8FAFC',
  muted: '#94A3B8',
  border: '#334155',
};

const getTheme = (scheme) => {
  const isDark = scheme === 'dark';
  return {
    scheme: isDark ? 'dark' : 'light',
    colors: isDark ? darkColors : lightColors,
  };
};

const useTheme = () => {
  const scheme = useColorScheme();
  return getTheme(scheme);
};

export { getTheme, useTheme };
