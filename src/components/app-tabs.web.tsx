import {
  TabList,
  Tabs,
  TabSlot,
  TabTrigger,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import { useState, type ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import {
  Layout,
  NavigationDestinations,
  Radius,
  Spacing,
  type NavDestination,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useViewport } from '@/hooks/use-viewport';

type NavItemButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    item: NavDestination;
    compact: boolean;
    variant: 'sidebar' | 'bottom';
  };

function NavItemButton({
  item,
  compact,
  variant,
  isFocused,
  ...pressableProps
}: NavItemButtonProps) {
  const theme = useTheme();
  const active = Boolean(isFocused);
  const iconColor = active ? theme.primary : theme.textMuted;

  if (variant === 'bottom') {
    return (
      <Pressable
        {...pressableProps}
        accessibilityLabel={item.label}
        aria-current={active ? 'page' : undefined}
        style={({ pressed }) => [
          styles.bottomItem,
          pressed && { backgroundColor: theme.background },
        ]}>
        <View
          style={[
            styles.bottomIconPill,
            active && { backgroundColor: theme.primarySoft },
          ]}>
          <SymbolView
            name={active ? item.activeIcon : item.icon}
            size={20}
            tintColor={iconColor}
          />
        </View>
        <AppText
          variant="caption"
          numberOfLines={1}
          style={[
            styles.bottomLabel,
            {
              color: active ? theme.primary : theme.textMuted,
              fontWeight: active ? '600' : '500',
            },
          ]}>
          {item.label}
        </AppText>
      </Pressable>
    );
  }

  return (
    <Pressable
      {...pressableProps}
      accessibilityLabel={item.label}
      aria-current={active ? 'page' : undefined}
      style={({ pressed }) => [
        styles.sidebarItem,
        compact && styles.sidebarItemCompact,
        {
          backgroundColor: active
            ? theme.primarySoft
            : pressed
              ? theme.background
              : 'transparent',
          borderLeftColor: active ? theme.primary : 'transparent',
        },
      ]}>
      <SymbolView
        name={active ? item.activeIcon : item.icon}
        size={20}
        tintColor={iconColor}
      />
      {!compact ? (
        <AppText
          variant="label"
          numberOfLines={1}
          style={{
            color: active ? theme.primaryPressed : theme.text,
            fontWeight: active ? '600' : '500',
          }}>
          {item.label}
        </AppText>
      ) : null}
    </Pressable>
  );
}

export default function AppTabs() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { isMobile, isTablet } = useViewport();
  const [tabletCollapsed, setTabletCollapsed] = useState(false);

  const isCompactRail = isTablet && tabletCollapsed;

  if (isMobile) {
    return (
      <Tabs style={StyleSheet.flatten([styles.mobileShell, { backgroundColor: theme.background }])}>
        <TabSlot style={styles.slot} />
        <TabList asChild>
          <View
            aria-label="Navigasi utama"
            style={StyleSheet.flatten([
              styles.bottomBar,
              {
                backgroundColor: theme.surface,
                borderTopColor: theme.border,
                paddingBottom: Math.max(insets.bottom, Spacing.xs),
                minHeight: Layout.mobileTabBarHeight + insets.bottom,
              },
            ])}>
            {NavigationDestinations.map((item) => (
              <TabTrigger key={item.name} name={item.name} href={item.href} asChild>
                <NavItemButton item={item} compact={false} variant="bottom" />
              </TabTrigger>
            ))}
          </View>
        </TabList>
      </Tabs>
    );
  }

  const sidebarWidth = isCompactRail
    ? 72
    : isTablet
      ? Layout.railWidth
      : Layout.sidebarWidth;

  return (
    <Tabs style={StyleSheet.flatten([styles.desktopShell, { backgroundColor: theme.background }])}>
      <TabList asChild>
        <View
          aria-label="Navigasi utama"
          style={StyleSheet.flatten([
            styles.sidebar,
            {
              width: sidebarWidth,
              backgroundColor: theme.surface,
              borderRightColor: theme.border,
            },
          ])}>
          <View style={[styles.brandRow, isCompactRail && styles.brandRowCompact]}>
            {!isCompactRail ? (
              <View style={styles.brandTextWrap}>
                <AppText variant="cardTitle" color="navy">
                  BelanjaPintar
                </AppText>
                <AppText variant="caption" color="textMuted" numberOfLines={1}>
                  Asisten belanja cerdas
                </AppText>
              </View>
            ) : (
              <AppText variant="cardTitle" color="primary" accessibilityLabel="BelanjaPintar">
                BP
              </AppText>
            )}

            {isTablet ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  isCompactRail ? 'Perluas menu navigasi' : 'Perkecil menu navigasi'
                }
                accessibilityState={{ expanded: !isCompactRail }}
                onPress={() => setTabletCollapsed((prev) => !prev)}
                style={({ pressed }) => [
                  styles.collapseButton,
                  {
                    borderColor: theme.border,
                    backgroundColor: pressed ? theme.background : theme.surface,
                  },
                ]}>
                <SymbolView
                  name={{
                    ios: 'sidebar.left',
                    android: 'menu',
                    web: 'menu',
                  }}
                  size={18}
                  tintColor={theme.text}
                />
              </Pressable>
            ) : null}
          </View>

          {!isCompactRail ? (
            <AppText variant="caption" color="textMuted" style={styles.navSectionLabel}>
              Menu utama
            </AppText>
          ) : null}

          <View style={styles.sidebarNav}>
            {NavigationDestinations.map((item) => (
              <TabTrigger key={item.name} name={item.name} href={item.href} asChild>
                <NavItemButton item={item} compact={isCompactRail} variant="sidebar" />
              </TabTrigger>
            ))}
          </View>
        </View>
      </TabList>

      <View style={styles.contentArea}>
        <TabSlot style={styles.slot} />
      </View>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  mobileShell: {
    flex: 1,
    height: '100%',
  },
  desktopShell: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
  },
  slot: {
    flex: 1,
  },
  contentArea: {
    flex: 1,
    minWidth: 0,
    height: '100%',
  },
  sidebar: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    borderRightWidth: 1,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    gap: Spacing.base,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    gap: Spacing.sm,
  },
  brandRowCompact: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  brandTextWrap: {
    flex: 1,
    gap: 2,
  },
  collapseButton: {
    width: Layout.minTouchTarget,
    height: Layout.minTouchTarget,
    borderRadius: Radius.control,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navSectionLabel: {
    paddingHorizontal: Spacing.sm,
    fontWeight: '600',
  },
  sidebarNav: {
    gap: Spacing.xs,
  },
  sidebarItem: {
    minHeight: Layout.minTouchTarget,
    borderRadius: Radius.control,
    borderLeftWidth: 3,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  sidebarItemCompact: {
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: Spacing.xs,
    paddingHorizontal: Spacing.xs,
  },
  bottomItem: {
    flex: 1,
    minHeight: Layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    borderRadius: Radius.control,
    gap: 2,
  },
  bottomIconPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  bottomLabel: {
    fontSize: 11,
    lineHeight: 14,
  },
});
