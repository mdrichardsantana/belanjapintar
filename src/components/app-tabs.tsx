import { Tabs } from 'expo-router/js-tabs';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Layout, NavigationDestinations, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: Layout.mobileTabBarHeight + insets.bottom,
          paddingTop: Spacing.xs,
          paddingBottom: Math.max(insets.bottom, Spacing.sm),
        },
        tabBarItemStyle: {
          minHeight: Layout.minTouchTarget,
        },
        tabBarLabelStyle: {
          fontFamily: Fonts?.sans,
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      {NavigationDestinations.map((item) => (
        <Tabs.Screen
          key={item.name}
          name={item.name}
          options={{
            title: item.label,
            tabBarAccessibilityLabel: item.label,
            tabBarIcon: ({ color, focused }) => (
              <SymbolView
                name={focused ? item.activeIcon : item.icon}
                size={22}
                tintColor={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
