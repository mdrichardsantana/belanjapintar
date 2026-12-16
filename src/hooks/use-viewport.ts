import { useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { Layout } from '@/constants/theme';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function useViewport() {
  const { width, height } = useWindowDimensions();
  const isClientMounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  // Match Node SSR's deterministic desktop width during initial hydration on Web.
  const effectiveWidth =
    Platform.OS === 'web' && !isClientMounted ? Layout.desktopBreakpoint : width;
  const effectiveHeight = Platform.OS === 'web' && !isClientMounted ? 800 : height;

  return {
    width: effectiveWidth,
    height: effectiveHeight,
    isMobile: effectiveWidth < Layout.tabletBreakpoint,
    isTablet:
      effectiveWidth >= Layout.tabletBreakpoint &&
      effectiveWidth < Layout.desktopBreakpoint,
    isDesktop: effectiveWidth >= Layout.desktopBreakpoint,
  };
}
