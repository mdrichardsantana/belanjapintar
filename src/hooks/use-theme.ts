import { Colors, type ThemeTokens } from '@/constants/theme';

/**
 * MVP uses a single light palette defined in design.md.
 * Centralizing access here allows future theme expansion without changing components.
 */
export function useTheme(): ThemeTokens {
  return Colors.light;
}
