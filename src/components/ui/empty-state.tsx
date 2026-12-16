import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppButton } from './app-button';
import { AppCard } from './app-card';
import { AppText } from './app-text';

export type EmptyStateProps = {
  icon: SymbolViewProps['name'];
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <AppCard style={styles.card}>
      <SymbolView name={icon} size={28} tintColor={theme.primary} />

      <View style={styles.textGroup}>
        <AppText variant="cardTitle" color="navy">
          {title}
        </AppText>
        <AppText variant="body" color="textMuted" style={styles.description}>
          {description}
        </AppText>
      </View>

      {actionLabel && onAction ? (
        <AppButton label={actionLabel} onPress={onAction} style={styles.actionButton} />
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
    gap: Spacing.base,
  },
  textGroup: {
    gap: Spacing.xs,
  },
  description: {
    maxWidth: 520,
  },
  actionButton: {
    alignSelf: 'flex-start',
  },
});
