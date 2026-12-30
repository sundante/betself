import React from 'react';
import { RealityCheckResult } from '../../types/betself';

interface RealityCheckPosterProps {
  displayName: string;
  result: RealityCheckResult;
}

export const RealityCheckPoster = React.forwardRef<HTMLDivElement, RealityCheckPosterProps>(
  ({ displayName, result }, ref) => {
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
          padding: '92px 68px 76px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 90, 54, 0.12)',
              color: '#FF5A36',
              padding: '14px 28px',
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '0.08em',
              marginBottom: 24,
            }}
          >
            2027 RESOLUTION AUTOPSY
          </div>

          <h1
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: 92,
              lineHeight: 0.98,
              fontWeight: 400,
              margin: '0 0 18px',
            }}
          >
            {name}’s Reality Check
          </h1>

          <p
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: '#52525B',
              margin: 0,
            }}
          >
            {result.summaryRoast}
          </p>
        </div>

        {/* Hero Delusion Meter Card */}
        <div
          style={{
            backgroundColor: '#18181B',
            color: '#FAF7F2',
            borderRadius: 44,
            padding: '44px 48px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 22,
            }}
          >
            <div>
              <div style={{ fontSize: 24, color: '#A1A1AA', fontWeight: 700, letterSpacing: '0.08em' }}>
                DELUSION SCORE
              </div>
              <div
                style={{
                  fontSize: 108,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: '#FF5A36',
                  marginTop: 8,
                }}
              >
                {result.delusionScore}%
              </div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(245, 196, 81, 0.18)',
                color: '#F5C451',
                padding: '14px 24px',
                borderRadius: 20,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {result.delusionLabel}
            </div>
          </div>

          <div
            style={{
              height: 18,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.14)',
              overflow: 'hidden',
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: `${result.delusionScore}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #F5C451 0%, #FF5A36 100%)',
                borderRadius: 999,
              }}
            />
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.12)',
              paddingTop: 24,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: 24, color: '#A1A1AA' }}>PREDICTED QUIT DATE</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#FAF7F2' }}>
              {result.predictedQuitDate} — {result.predictedQuitReason}
            </div>
          </div>
        </div>

        {/* Survival Odds List */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 42,
            padding: '34px 40px',
            border: '2px solid rgba(24, 24, 27, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {result.items.slice(0, 5).map((item, idx) => (
            <div
              key={`${item.tileText}-${idx}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 24,
                paddingBottom: idx < Math.min(result.items.length, 5) - 1 ? 22 : 0,
                borderBottom:
                  idx < Math.min(result.items.length, 5) - 1
                    ? '1px solid rgba(24,24,27,0.08)'
                    : 'none',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 30, fontWeight: 700, color: '#18181B' }}>
                  {item.emoji} {item.tileText}
                </div>
                <div style={{ fontSize: 24, color: '#71717A', marginTop: 6 }}>
                  {item.verdict}
                </div>
              </div>
              <div
                style={{
                  minWidth: 120,
                  textAlign: 'center',
                  padding: '12px 18px',
                  borderRadius: 18,
                  backgroundColor:
                    item.survivalOdds < 30
                      ? 'rgba(255, 90, 54, 0.12)'
                      : item.survivalOdds < 50
                        ? 'rgba(245, 196, 81, 0.22)'
                        : 'rgba(45, 138, 104, 0.14)',
                  color:
                    item.survivalOdds < 30
                      ? '#FF5A36'
                      : item.survivalOdds < 50
                        ? '#9A7209'
                        : '#2D8A68',
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                {item.survivalOdds}%
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 10px',
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 600, color: '#71717A' }}>
            Roast your 2027 goals before Jan 8 👇
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#18181B' }}>betself.app</div>
        </div>
      </div>
    );
  }
);

RealityCheckPoster.displayName = 'RealityCheckPoster';
