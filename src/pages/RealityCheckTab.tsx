import React, { useEffect, useRef, useState } from 'react';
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
import {
  constructOutline,
  flameOutline,
  refreshOutline,
  shareOutline,
} from 'ionicons/icons';
import { RealityCheckPoster } from '../components/posters/RealityCheckPoster';
import { deDelusionizeIntoTasks, generateRealityCheck } from '../services/aiService';
import { BingoTile, DailyTask, RealityCheckResult } from '../types/betself';
import { exportAndSharePoster } from '../utils/shareImage';

interface RealityCheckTabProps {
  displayName: string;
  tiles: BingoTile[];
  result: RealityCheckResult | null;
  onResultChange: (result: RealityCheckResult) => void;
  onDeDelusionize: (tasks: DailyTask[]) => void;
  onShowToast: (msg: string) => void;
  onJumpToToday: () => void;
}

export const RealityCheckTab: React.FC<RealityCheckTabProps> = ({
  displayName,
  tiles,
  result,
  onResultChange,
  onDeDelusionize,
  onShowToast,
  onJumpToToday,
}) => {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const runAutopsy = async (useCustom = false) => {
    setIsLoading(true);
    try {
      const lines = useCustom
        ? customText
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
            .slice(0, 5)
        : undefined;
      const next = await generateRealityCheck(tiles, lines);
      onResultChange(next);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!result && tiles.length > 0) {
      void runAutopsy(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, tiles.length]);

  const handleDeDelusionize = () => {
    const realisticTasks = deDelusionizeIntoTasks(tiles);
    onDeDelusionize(realisticTasks);
    onShowToast('Shrunk your 2027 goals into 3 doable steps for Today!');
    onJumpToToday();
  };

  const handleShare = async () => {
    if (!posterRef.current || !result || isExporting) return;
    setIsExporting(true);
    try {
      const out = await exportAndSharePoster(
        posterRef.current,
        'betself-2027-reality-check.png',
        `${displayName || 'My'} 2027 Reality Check`,
        `My 2027 Delusion Score is ${result.delusionScore}% 💀 Predicted quit date: ${result.predictedQuitDate}. betself.app`
      );
      onShowToast(
        out.method === 'web-share'
          ? 'Ready to share your Reality Check!'
          : 'Saved 1080×1920 Reality Check PNG!'
      );
    } catch {
      onShowToast('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="bs-header" translucent>
        <IonToolbar>
          <IonTitle style={{ fontWeight: 700, fontSize: 16 }}>Reality Check</IonTitle>
          <IonButton
            slot="end"
            fill="clear"
            color="secondary"
            onClick={() => runAutopsy(customMode)}
            disabled={isLoading}
          >
            <IonIcon icon={refreshOutline} />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div style={{ padding: '12px 16px 36px' }}>
          <div style={{ marginBottom: 14 }}>
            <span className="bs-pill bs-pill-coral" style={{ marginBottom: 8 }}>
              <IonIcon icon={flameOutline} />
              QUITTER’S DAY AUTOPSY
            </span>
            <h1 className="bs-serif" style={{ fontSize: 34, margin: '4px 0 6px', lineHeight: 1.02 }}>
              2027 Resolution Autopsy
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--bs-ink-secondary)' }}>
              Honest survival odds for your Bingo card — before Jan 8 hits.
            </p>
          </div>

          {/* Toggle custom resolutions input */}
          <div style={{ marginBottom: 14 }}>
            <button
              type="button"
              onClick={() => setCustomMode((prev) => !prev)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                fontSize: 13,
                fontWeight: 600,
                color: '#FF5A36',
                cursor: 'pointer',
              }}
            >
              {customMode ? '← Use my current Bingo tiles' : '+ Or roast 1–5 custom resolutions'}
            </button>

            {customMode && (
              <div className="bs-card" style={{ marginTop: 10 }}>
                <textarea
                  rows={4}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={'One per line:\nWake up at 5 AM daily\nSave $10,000\nZero sugar all year'}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: 12,
                    border: '1px solid var(--bs-border)',
                    background: '#FAF7F2',
                    padding: '10px 12px',
                    fontSize: 14,
                    fontFamily: 'inherit',
                    color: 'var(--bs-ink)',
                    resize: 'none',
                    outline: 'none',
                    marginBottom: 10,
                  }}
                />
                <IonButton
                  expand="block"
                  size="small"
                  className="bs-btn-ink"
                  onClick={() => runAutopsy(true)}
                  disabled={isLoading || !customText.trim()}
                >
                  Roast These Resolutions
                </IonButton>
              </div>
            )}
          </div>

          {isLoading || !result ? (
            <div className="bs-card" style={{ textAlign: 'center', padding: '44px 16px' }}>
              <IonSpinner name="crescent" color="primary" />
              <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--bs-ink-secondary)' }}>
                Calculating your Jan 8 survival odds…
              </p>
            </div>
          ) : (
            <>
              {/* Hero Dark Editorial Delusion Card */}
              <div
                style={{
                  background: '#18181B',
                  color: '#FAF7F2',
                  borderRadius: 24,
                  padding: '18px 18px 16px',
                  boxShadow: 'var(--bs-shadow-md)',
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: '#A1A1AA',
                    }}
                  >
                    DELUSION SCORE
                  </span>
                  <span
                    style={{
                      background: 'rgba(245, 196, 81, 0.18)',
                      color: '#F5C451',
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {result.delusionLabel}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 48, fontWeight: 800, color: '#FF5A36', lineHeight: 1 }}>
                    {result.delusionScore}%
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.04em' }}>
                    DELUSIONAL
                  </span>
                </div>

                {/* Animated Meter */}
                <div
                  style={{
                    height: 10,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.14)',
                    overflow: 'hidden',
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      width: `${result.delusionScore}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #F5C451 0%, #FF5A36 100%)',
                      transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </div>

                <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.4, color: '#E4E4E7' }}>
                  {result.summaryRoast}
                </p>

                <div
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.12)',
                    paddingTop: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: '#A1A1AA', fontWeight: 600 }}>Predicted Quit</span>
                  <span style={{ fontWeight: 700, textAlign: 'right' }}>
                    {result.predictedQuitDate} — {result.predictedQuitReason}
                  </span>
                </div>
              </div>

              {/* Per-Goal Survival Odds */}
              <div className="bs-card" style={{ marginBottom: 16, padding: '12px 14px' }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: 'var(--bs-ink-secondary)',
                    marginBottom: 10,
                  }}
                >
                  PER-GOAL SURVIVAL ODDS
                </div>

                {result.items.map((item, idx) => (
                  <div
                    key={`${item.tileText}-${idx}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '10px 0',
                      borderBottom:
                        idx < result.items.length - 1 ? '1px solid var(--bs-border)' : 'none',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--bs-ink)' }}>
                        {item.emoji} {item.tileText}
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: 'var(--bs-ink-secondary)',
                          marginTop: 3,
                          lineHeight: 1.35,
                        }}
                      >
                        {item.verdict}
                      </div>
                    </div>
                    <span
                      style={{
                        flexShrink: 0,
                        padding: '5px 9px',
                        borderRadius: 10,
                        fontSize: 12,
                        fontWeight: 800,
                        background:
                          item.survivalOdds < 30
                            ? 'rgba(255, 90, 54, 0.12)'
                            : item.survivalOdds < 50
                              ? 'rgba(245, 196, 81, 0.24)'
                              : 'rgba(45, 138, 104, 0.14)',
                        color:
                          item.survivalOdds < 30
                            ? '#FF5A36'
                            : item.survivalOdds < 50
                              ? '#9A7209'
                              : '#2D8A68',
                      }}
                    >
                      {item.survivalOdds}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <IonButton
                  expand="block"
                  className="bs-btn-primary"
                  onClick={handleDeDelusionize}
                >
                  <IonIcon slot="start" icon={constructOutline} />
                  De-Delusionize Into Today’s Plan
                </IonButton>

                <IonButton
                  expand="block"
                  className="bs-btn-secondary"
                  onClick={handleShare}
                  disabled={isExporting}
                >
                  {isExporting ? (
                    <IonSpinner name="crescent" />
                  ) : (
                    <>
                      <IonIcon slot="start" icon={shareOutline} />
                      Share Reality Check (9:16)
                    </>
                  )}
                </IonButton>
              </div>
            </>
          )}
        </div>

        {/* Off-screen 1080x1920 Poster */}
        {result && (
          <div className="bs-export-stage" aria-hidden="true">
            <RealityCheckPoster ref={posterRef} displayName={displayName} result={result} />
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};
