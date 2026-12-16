import { ActivityIndicator, Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { Layout, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppText } from './app-text';

export type AppButtonVariant = 'primary' | 'secondary' | 'destructive';

export type AppButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: AppButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  style?: ViewStyle;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
}: AppButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const getColors = (pressed: boolean) => {
    if (variant === 'secondary') {
      return {
        bg: pressed ? theme.background : theme.surface,
        border: theme.border,
        text: theme.text,
        indicator: theme.primary,
      };
    }
    if (variant === 'destructive') {
      return {
        bg: pressed ? theme.dangerText : theme.danger,
        border: pressed ? theme.dangerText : theme.danger,
        text: theme.onPrimary,
        indicator: theme.onPrimary,
      };
    }
    return {
      bg: pressed ? theme.primaryPressed : theme.primary,
      border: pressed ? theme.primaryPressed : theme.primary,
      text: theme.onPrimary,
      indicator: theme.onPrimary,
    };
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => {
        const palette = getColors(pressed && !isDisabled);
        return [
          styles.button,
          {
            backgroundColor: palette.bg,
            borderColor: palette.border,
            opacity: isDisabled ? 0.55 : 1,
          },
          style,
        ];
      }}>
      {loading && <ActivityIndicator size="small" color={getColors(false).indicator} />}
      <AppText
        variant="label"
        style={[styles.label, { color: getColors(false).text }]}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Layout.minTouchTarget,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderRadius: Radius.control,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  label: {
    fontWeight: '600',
  },
});
