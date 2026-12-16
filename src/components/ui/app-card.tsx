import { Platform, StyleSheet, View, type ViewProps } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type AppCardProps = ViewProps & {
  variant?: 'default' | 'featured' | 'soft';
  padding?: keyof typeof Spacing;
};

export function AppCard({
  variant = 'default',
  padding = 'lg',
  style,
  children,
  ...rest
}: AppCardProps) {
  const theme = useTheme();

  const backgroundColor = variant === 'soft' ? theme.primarySoft : theme.surface;
  const borderColor = variant === 'soft' ? theme.primarySoft : theme.border;
  const borderRadius = variant === 'featured' ? Radius.featured : Radius.card;

  return (
    <View
      style={[
        styles.card,
        variant === 'featured' && styles.featuredShadow,
        {
          backgroundColor,
          borderColor,
          borderRadius,
          padding: Spacing[padding],
        },
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  featuredShadow: Platform.select({
    web: {
      boxShadow: '0 2px 10px rgba(15, 23, 42, 0.05)',
    },
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
});
