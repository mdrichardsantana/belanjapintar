import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Layout, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ScreenContainerProps = {
  children: ReactNode;
};

export function ScreenContainer({ children }: ScreenContainerProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isWeb = Platform.OS === 'web';
  const isMobileWeb = isWeb && width < Layout.tabletBreakpoint;
  const horizontalPadding = width >= Layout.tabletBreakpoint ? Spacing.xl : Spacing.base;

  const topPadding = isWeb ? Spacing.lg : insets.top + Spacing.base;
  const bottomPadding = isMobileWeb
    ? Layout.mobileTabBarHeight + Spacing.lg + insets.bottom
    : Spacing.xl + (isWeb ? 0 : insets.bottom);

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
          paddingHorizontal: horizontalPadding,
        },
      ]}>
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    gap: Spacing.lg,
  },
});
