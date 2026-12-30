import React from 'react';
import { WeeklyWrapData } from '../../types/betself';

interface WeeklyWrapPosterProps {
  displayName: string;
  wrap: WeeklyWrapData;
  stampedCount: number;
  totalTiles: number;
}

export const WeeklyWrapPoster = React.forwardRef<HTMLDivElement, WeeklyWrapPosterProps>(
  ({ displayName, wrap, stampedCount, totalTiles }, ref) => {
    const name = displayName.trim() || 'Alex';

    return (
      <div
        ref={ref}
        style={{
          width: 1080,
          height: 1920,
          backgroundColor: '#FAF7F2',
          color: '#18181B',
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          padding: '104px 72px 84px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: 'rgba(45, 138, 104, 0.14)',
              color: '#2D8A68',
              padding: '14px 28px',
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '0.06em',
              marginBottom: 32,
            }}
          >
            <span>NEVER MISS TWICE</span>
            <span>•</span>
            <span>{wrap.weekLabel.toUpperCase()}</span>
          </div>

          <h1
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: 106,
              lineHeight: 0.96,
              fontWeight: 400,
              margin: '0 0 24px',
            }}
          >
            {name}’s Week
            <br />
            in Motion.
          </h1>
        </div>

        {/* Archetype Hero Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid rgba(24, 24, 27, 0.08)',
            borderRadius: 48,
            padding: '56px 52px',
            boxShadow: '0 24px 60px rgba(24,24,27,0.06)',
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: '#71717A',
              marginBottom: 16,
            }}
          >
            EARNED ARCHETYPE
          </div>
          <div
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: 88,
              lineHeight: 1.02,
              color: '#FF5A36',
              marginBottom: 24,
            }}
          >
            {wrap.archetype}
          </div>
          <p
            style={{
              fontSize: 32,
              lineHeight: 1.4,
              color: '#52525B',
              margin: 0,
            }}
          >
            {wrap.archetypeSubtext}
          </p>
        </div>

        {/* Stats Trio */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
        >
          <div
            style={{
              backgroundColor: '#2D8A68',
              color: '#FFFFFF',
              borderRadius: 36,
              padding: '40px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>{wrap.momentumPct}%</div>
            <div style={{ fontSize: 24, fontWeight: 600, opacity: 0.9, marginTop: 14 }}>
              Weekly Momentum
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(24,24,27,0.08)',
              borderRadius: 36,
              padding: '40px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1, color: '#18181B' }}>
              {stampedCount}/{totalTiles}
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, color: '#71717A', marginTop: 14 }}>
              2027 Tiles Done
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#F5C451',
              color: '#18181B',
              borderRadius: 36,
              padding: '40px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>{wrap.tasksCompleted}</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 14 }}>Micro-Wins</div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid rgba(24,24,27,0.08)',
            paddingTop: 36,
          }}
        >
          <div style={{ fontSize: 28, color: '#71717A', fontWeight: 500 }}>
            Bet on yourself. Zero streak anxiety.
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, color: '#18181B' }}>betself.app</div>
        </div>
      </div>
    );
  }
);

WeeklyWrapPoster.displayName = 'WeeklyWrapPoster';
