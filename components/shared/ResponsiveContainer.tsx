import React from 'react';
import { StyleProp, useWindowDimensions, View, ViewStyle } from 'react-native';

const BREAKPOINT = 768;
const MAX_CONTENT_WIDTH = 720;

/**
 * On small screens (width < BREAKPOINT): full width, no change.
 * On big screens: content centered with maxWidth so it doesn't spread.
 */
export default function ResponsiveContainer({
  children,
  maxWidth = MAX_CONTENT_WIDTH,
  style,
}: {
  children: React.ReactNode;
  maxWidth?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { width } = useWindowDimensions();
  const isBigScreen = width >= BREAKPOINT;

  if (!isBigScreen) {
    return <View style={[{ width: '100%' }, style]}>{children}</View>;
  }

  return (
    <View
      style={[
        {
          width: '100%',
          maxWidth,
          alignSelf: 'center',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
