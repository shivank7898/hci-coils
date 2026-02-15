import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

const GRID_GAP = 8;

/**
 * Breakpoints (width): 2 cols < 768, 3 cols 768–1023, 4 cols >= 1024
 * @param horizontalPadding - total horizontal padding (e.g. 16 for px-4, 8 for px-2)
 */
export function useResponsiveGrid(horizontalPadding = 16) {
  const { width } = useWindowDimensions();

  return useMemo(() => {
    const numColumns = width >= 1024 ? 4 : width >= 768 ? 3 : 2;
    const contentWidth = width - horizontalPadding;
    const itemWidth = (contentWidth - GRID_GAP * (numColumns - 1)) / numColumns;

    return {
      numColumns,
      itemWidth,
      gap: GRID_GAP,
      padding: horizontalPadding,
      screenWidth: width,
    };
  }, [width, horizontalPadding]);
}
