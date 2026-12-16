import React, { useMemo } from 'react';
import { View } from 'react-native';
import type { BoardThemeMeta } from '@/data/boards';

interface BoardSurfaceProps {
  theme: BoardThemeMeta;
  width: number;
  height: number;
}

/**
 * Pure React Native lightweight tactile backdrop for all 4 board themes
 * (works identically on iOS, Android, and Web with zero extra native modules).
 */
export const BoardSurface = React.memo(function BoardSurface({
  theme,
  width,
  height,
}: BoardSurfaceProps) {
  const safeW = Math.max(width, 320);
  const safeH = Math.max(height, 360);

  const elements = useMemo(() => {
    if (theme.id === 'notebook') {
      const spacing = 28;
      const cols = Math.floor(safeW / spacing);
      const rows = Math.floor(safeH / spacing);
      return { type: 'dots' as const, cols, rows, spacing };
    }
    if (theme.id === 'midnight') {
      const spacing = 36;
      const cols = Math.ceil(safeW / spacing);
      const rows = Math.ceil(safeH / spacing);
      return { type: 'grid' as const, cols, rows, spacing };
    }
    if (theme.id === 'oak') {
      const plankH = 58;
      const rows = Math.ceil(safeH / plankH);
      return { type: 'planks' as const, rows, plankH };
    }
    // cork
    const spacing = 26;
    const cols = Math.floor(safeW / spacing);
    const rows = Math.floor(safeH / spacing);
    return { type: 'cork' as const, cols, rows, spacing };
  }, [theme.id, safeW, safeH]);

  if (elements.type === 'dots') {
    return (
      <View
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      >
        {Array.from({ length: elements.rows }).map((_, r) => (
          <View
            key={r}
            style={{
              position: 'absolute',
              top: (r + 0.5) * elements.spacing,
              left: 0,
              right: 0,
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}
          >
            {Array.from({ length: elements.cols }).map((__, c) => (
              <View
                key={c}
                style={{
                  width: 3,
                  height: 3,
                  borderRadius: 1.5,
                  backgroundColor: theme.dotColor,
                }}
              />
            ))}
          </View>
        ))}
      </View>
    );
  }

  if (elements.type === 'grid') {
    return (
      <View
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      >
        {Array.from({ length: elements.cols }).map((_, c) => (
          <View
            key={`v${c}`}
            style={{
              position: 'absolute',
              left: c * elements.spacing,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
            }}
          />
        ))}
        {Array.from({ length: elements.rows }).map((_, r) => (
          <View
            key={`h${r}`}
            style={{
              position: 'absolute',
              top: r * elements.spacing,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
            }}
          />
        ))}
      </View>
    );
  }

  if (elements.type === 'planks') {
    return (
      <View
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      >
        {Array.from({ length: elements.rows }).map((_, r) => (
          <View
            key={r}
            style={{
              position: 'absolute',
              top: r * elements.plankH,
              left: 0,
              right: 0,
              height: elements.plankH,
              backgroundColor:
                r % 3 === 0
                  ? 'rgba(130, 82, 42, 0.06)'
                  : r % 3 === 1
                    ? 'rgba(255, 240, 215, 0.05)'
                    : 'transparent',
              borderBottomWidth: 1,
              borderBottomColor: 'rgba(102, 66, 36, 0.14)',
            }}
          />
        ))}
      </View>
    );
  }

  // Cork speckled texture
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      {Array.from({ length: elements.rows }).map((_, r) => (
        <View
          key={r}
          style={{
            position: 'absolute',
            top: r * elements.spacing + ((r % 2) * 7),
            left: 0,
            right: 0,
            flexDirection: 'row',
            justifyContent: 'space-around',
          }}
        >
          {Array.from({ length: elements.cols }).map((__, c) => (
            <View
              key={c}
              style={{
                width: (r + c) % 3 === 0 ? 4 : 2.5,
                height: 2.5,
                borderRadius: 2,
                backgroundColor:
                  (r + c) % 2 === 0
                    ? 'rgba(110, 68, 34, 0.16)'
                    : 'rgba(255, 245, 226, 0.18)',
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
});
