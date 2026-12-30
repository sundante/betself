import React from 'react';
import { CARD_THEMES } from '../../theme/cardThemes';
import { BingoTile, CardThemeId, GridSize } from '../../types/betself';

interface BingoPosterProps {
  displayName: string;
  tiles: BingoTile[];
  gridSize: GridSize;
  themeId: CardThemeId;
}

export const BingoPoster = React.forwardRef<HTMLDivElement, BingoPosterProps>(
  ({ displayName, tiles, gridSize, themeId }, ref) => {
    const theme = CARD_THEMES[themeId];
    const name = (displayName.trim() || 'MY').toUpperCase();
    const headerTitle = name === 'MY' ? 'MY 2027 BINGO' : `${name}'S 2027 BINGO`;
    const stampedCount = tiles.filter((t) => t.done).length;

    return (
      <div
        ref={ref}
        style={{
          width: 1080,
          height: 1920,
          backgroundColor: theme.bg,
          color: theme.ink,
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          padding: '96px 68px 76px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Editorial Header */}
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: theme.badgeBg,
              color: theme.badgeInk,
              padding: '14px 28px',
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '0.08em',
              marginBottom: 28,
            }}
          >
            <span>2027 OFFICIAL CARD</span>
            <span>•</span>
            <span>
              {stampedCount}/{tiles.length} STAMPED
            </span>
          </div>

          <h1
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: 98,
              lineHeight: 0.98,
              fontWeight: 400,
              margin: 0,
              letterSpacing: '-0.02em',
              color: theme.ink,
            }}
          >
            {headerTitle}
          </h1>
        </div>

        {/* Bingo Card Container */}
        <div
          style={{
            backgroundColor: theme.cardBg,
            borderRadius: 48,
            padding: gridSize === 3 ? 36 : 26,
            border: `2px solid ${theme.tileBorder}`,
            boxShadow: '0 24px 64px rgba(24, 24, 27, 0.08)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              gap: gridSize === 3 ? 22 : 16,
            }}
          >
            {tiles.map((tile) => (
              <div
                key={tile.id}
                style={{
                  position: 'relative',
                  aspectRatio: '1 / 1',
                  backgroundColor: tile.done ? theme.tileDoneBg : theme.tileBg,
                  border: `2px solid ${tile.done ? theme.accent : theme.tileBorder}`,
                  borderRadius: gridSize === 3 ? 30 : 22,
                  padding: gridSize === 3 ? 22 : 14,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    fontSize: gridSize === 3 ? 58 : 42,
                    lineHeight: 1,
                    marginBottom: gridSize === 3 ? 16 : 10,
                  }}
                >
                  {tile.emoji}
                </div>
                <div
                  style={{
                    fontSize: gridSize === 3 ? 28 : 21,
                    lineHeight: 1.2,
                    fontWeight: 600,
                    color: theme.ink,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {tile.text}
                </div>

                {tile.done && (
                  <div
                    style={{
                      position: 'absolute',
                      top: gridSize === 3 ? 18 : 10,
                      right: gridSize === 3 ? 14 : 8,
                      backgroundColor: theme.stampBg,
                      color: theme.stampInk,
                      padding: gridSize === 3 ? '8px 16px' : '5px 10px',
                      borderRadius: 12,
                      fontSize: gridSize === 3 ? 20 : 14,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      transform: 'rotate(-12deg)',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.16)',
                    }}
                  >
                    DONE
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Reply Hook + Footer */}
        <div>
          <div
            style={{
              backgroundColor: theme.cardBg,
              border: `2px solid ${theme.tileBorder}`,
              borderRadius: 34,
              padding: '32px 40px',
              textAlign: 'center',
              marginBottom: 34,
            }}
          >
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.28,
                color: theme.ink,
              }}
            >
              Here’s mine — what’s yours?
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 500,
                color: theme.accent,
                marginTop: 10,
              }}
            >
              Reply with the tile I’ll quit first 👇
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 12px',
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 500,
                color: theme.mutedInk,
              }}
            >
              Bet on yourself. Become your better self.
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: theme.ink,
              }}
            >
              betself.app
            </div>
          </div>
        </div>
      </div>
    );
  }
);

BingoPoster.displayName = 'BingoPoster';
