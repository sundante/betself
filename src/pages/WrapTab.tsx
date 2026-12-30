import React, { useRef, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { calendarOutline, shareOutline } from 'ionicons/icons';
import { WeeklyWrapPoster } from '../components/posters/WeeklyWrapPoster';
import { BingoTile, WeeklyWrapData } from '../types/betself';
import { exportAndSharePoster } from '../utils/shareImage';

interface WrapTabProps {
  displayName: string;
  tiles: BingoTile[];
  wrap: WeeklyWrapData;
  onShowToast: (msg: string) => void;
}

export const WrapTab: React.FC<WrapTabProps> = ({
  displayName,
  tiles,
  wrap,
  onShowToast,
}) => {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const stampedCount = tiles.filter((t) => t.done).length;

  const handleShareWeek = async () => {
    if (!posterRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const out = await exportAndSharePoster(
        posterRef.current,
        'betself-weekly-wrap.png',
        `${displayName || 'My'} Sunday Reset — BetSelf`,
        `My week in motion: ${wrap.momentumPct}% momentum & "${wrap.archetype}" archetype on BetSelf. betself.app`
      );
      onShowToast(
        out.method === 'web-share'
          ? 'Ready to share your Weekly Wrap!'
          : 'Saved 1080×1920 Weekly Wrap PNG!'
      );
    } catch {
      onShowToast('Could not export Weekly Wrap.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="bs-header" translucent>
        <IonToolbar>
          <IonTitle style={{ fontWeight: 700, fontSize: 16 }}>Weekly Wrap</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div style={{ padding: '12px 16px 36px' }}>
          <div style={{ marginBottom: 14 }}>
            <span className="bs-pill bs-pill-sage" style={{ marginBottom: 8 }}>
              <IonIcon icon={calendarOutline} />
              {wrap.weekLabel}
            </span>
            <h1 className="bs-serif" style={{ fontSize: 34, margin: '4px 0 4px', lineHeight: 1.04 }}>
              Sunday Reset Card
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--bs-ink-secondary)' }}>
              Your weekly receipt for quietly keeping promises to yourself.
            </p>
          </div>

          {/* Editorial Archetype Hero */}
          <div
            className="bs-card"
            style={{
              padding: '22px 20px',
              marginBottom: 14,
              background: '#FFFFFF',
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: 'var(--bs-ink-secondary)',
                marginBottom: 6,
              }}
            >
              EARNED WEEKLY ARCHETYPE
            </div>
            <div
              className="bs-serif"
              style={{ fontSize: 40, lineHeight: 1.02, color: '#FF5A36', marginBottom: 10 }}
            >
              {wrap.archetype}
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.45,
                color: 'var(--bs-ink-secondary)',
              }}
            >
              {wrap.archetypeSubtext}
            </p>
          </div>

          {/* 3-Column Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                background: '#2D8A68',
                color: '#FFFFFF',
                borderRadius: 20,
                padding: '16px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>
                {wrap.momentumPct}%
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.9, marginTop: 6 }}>
                Momentum
              </div>
            </div>

            <div
              className="bs-card"
              style={{
                borderRadius: 20,
                padding: '16px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, color: '#18181B' }}>
                {stampedCount}/{tiles.length}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--bs-ink-secondary)', marginTop: 6 }}>
                Tiles Done
              </div>
            </div>

            <div
              style={{
                background: '#F5C451',
                color: '#18181B',
                borderRadius: 20,
                padding: '16px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>
                {wrap.tasksCompleted}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 6 }}>Micro-Wins</div>
            </div>
          </div>

          {/* Stamped Tiles Preview */}
          <div className="bs-card" style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.07em',
                color: 'var(--bs-ink-secondary)',
                marginBottom: 10,
              }}
            >
              2027 BINGO PROGRESS ({stampedCount} OF {tiles.length})
            </div>

            <div
              style={{
                height: 8,
                borderRadius: 999,
                background: 'rgba(24,24,27,0.08)',
                overflow: 'hidden',
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: `${Math.max(8, Math.round((stampedCount / Math.max(1, tiles.length)) * 100))}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: '#2D8A68',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {tiles.filter((t) => t.done).length > 0 ? (
                tiles
                  .filter((t) => t.done)
                  .map((t) => (
                    <span key={t.id} className="bs-pill bs-pill-ink">
                      {t.emoji} {t.text}
                    </span>
                  ))
              ) : (
                <span style={{ fontSize: 13, color: 'var(--bs-ink-secondary)' }}>
                  Stamp your first Bingo tile to see your wins stack up here.
                </span>
              )}
            </div>
          </div>

          <IonButton
            expand="block"
            className="bs-btn-primary"
            onClick={handleShareWeek}
            disabled={isExporting}
          >
            {isExporting ? (
              <IonSpinner name="crescent" />
            ) : (
              <>
                <IonIcon slot="start" icon={shareOutline} />
                Share My Week (9:16)
              </>
            )}
          </IonButton>
        </div>

        {/* Off-screen 1080x1920 Poster */}
        <div className="bs-export-stage" aria-hidden="true">
          <WeeklyWrapPoster
            ref={posterRef}
            displayName={displayName}
            wrap={wrap}
            stampedCount={stampedCount}
            totalTiles={tiles.length}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};
