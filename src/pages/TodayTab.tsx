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
import {
  checkmarkCircle,
  closeOutline,
  ellipseOutline,
  leafOutline,
  micOutline,
  phonePortraitOutline,
  sendOutline,
  sparklesOutline,
  stopOutline,
} from 'ionicons/icons';
import { processDailyVoiceCheckIn } from '../services/aiService';
import { BingoTile, DailyTask, VoiceCheckInLog } from '../types/betself';

interface SpeechRecInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface TodayTabProps {
  weeklyMomentum: number;
  dailyTasks: DailyTask[];
  tiles: BingoTile[];
  lastLog?: VoiceCheckInLog;
  installBannerDismissed: boolean;
  onToggleTask: (taskId: string) => void;
  onRecordCheckIn: (log: VoiceCheckInLog, newTasks: DailyTask[]) => void;
  onStampTile: (tileId: string) => void;
  onDismissInstallBanner: () => void;
  onShowToast: (msg: string) => void;
}

export const TodayTab: React.FC<TodayTabProps> = ({
  weeklyMomentum,
  dailyTasks,
  tiles,
  lastLog,
  installBannerDismissed,
  onToggleTask,
  onRecordCheckIn,
  onStampTile,
  onDismissInstallBanner,
  onShowToast,
}) => {
  const recRef = useRef<SpeechRecInstance | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showTextInput, setShowTextInput] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const runTriage = async (textToProcess: string) => {
    const cleaned = textToProcess.trim();
    if (!cleaned) return;
    setIsProcessing(true);
    try {
      const output = await processDailyVoiceCheckIn(cleaned, tiles);
      const log: VoiceCheckInLog = {
        id: `log_${Date.now()}`,
        date: new Date().toISOString(),
        transcript: cleaned,
        energyLevel: output.energyLevel,
        aiNote: output.aiNote,
        suggestedTileId: output.suggestedTileId,
        suggestedTileAction: output.suggestedTileAction,
      };
      onRecordCheckIn(log, output.tasks);
      setTranscript('');
      setShowTextInput(false);
      onShowToast('Tomorrow’s Top 3 updated — zero streak pressure.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMicToggle = () => {
    if (isListening && recRef.current) {
      recRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecInstance;
      webkitSpeechRecognition?: new () => SpeechRecInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      // Graceful fallback on browsers without Web Speech API
      setShowTextInput(true);
      if (!transcript) {
        setTranscript('Skipped gym today, finished the client deck, only slept 5 hours');
      }
      onShowToast('Voice unavailable in this browser — edit or send text check-in below.');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    recRef.current = rec;
    setIsListening(true);

    let finalText = '';
    rec.onresult = (event) => {
      let combined = '';
      for (let i = 0; i < event.results.length; i += 1) {
        combined += event.results[i][0].transcript;
      }
      finalText = combined;
      setTranscript(combined);
    };
    rec.onerror = () => {
      setIsListening(false);
      setShowTextInput(true);
    };
    rec.onend = () => {
      setIsListening(false);
      if (finalText.trim()) {
        void runTriage(finalText);
      }
    };
    rec.start();
  };

  const suggestedTile = lastLog?.suggestedTileId
    ? tiles.find((t) => t.id === lastLog.suggestedTileId)
    : undefined;

  return (
    <IonPage>
      <IonHeader className="bs-header" translucent>
        <IonToolbar>
          <IonTitle style={{ fontWeight: 700, fontSize: 16 }}>Today</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div style={{ padding: '12px 16px 36px' }}>
          {/* Anti-Streak Header */}
          <div style={{ marginBottom: 14 }}>
            <span className="bs-pill bs-pill-sage" style={{ marginBottom: 8 }}>
              <IonIcon icon={leafOutline} />
              Never Miss Twice • {weeklyMomentum}% Weekly Momentum
            </span>
            <h1 className="bs-serif" style={{ fontSize: 34, margin: '4px 0 4px', lineHeight: 1.04 }}>
              30-Second Voice Reset
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--bs-ink-secondary)' }}>
              Brain-dump your day. We adjust tomorrow to your actual battery.
            </p>
          </div>

          {/* Voice Check-In Card */}
          <div
            className="bs-card"
            style={{
              textAlign: 'center',
              padding: '22px 16px 18px',
              marginBottom: 16,
            }}
          >
            <button
              type="button"
              onClick={handleMicToggle}
              disabled={isProcessing}
              aria-label={isListening ? 'Stop voice check-in' : 'Start 30-second voice check-in'}
              style={{
                width: 88,
                height: 88,
                borderRadius: '50%',
                border: 'none',
                background: isListening
                  ? '#18181B'
                  : 'linear-gradient(145deg, #FF6B4A 0%, #FF5A36 100%)',
                color: '#FFFFFF',
                boxShadow: isListening
                  ? '0 0 0 10px rgba(255, 90, 54, 0.2)'
                  : '0 14px 28px rgba(255, 90, 54, 0.34)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, box-shadow 0.2s ease',
              }}
            >
              {isProcessing ? (
                <IonSpinner name="crescent" color="light" />
              ) : isListening ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span className="bs-wave-bar" style={{ animationDelay: '0s' }} />
                  <span className="bs-wave-bar" style={{ animationDelay: '0.18s' }} />
                  <span className="bs-wave-bar" style={{ animationDelay: '0.36s' }} />
                  <IonIcon icon={stopOutline} style={{ fontSize: 18, marginLeft: 4 }} />
                </div>
              ) : (
                <IonIcon icon={micOutline} style={{ fontSize: 36 }} />
              )}
            </button>

            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 12 }}>
              {isListening
                ? 'Listening… tap to finish'
                : isProcessing
                  ? 'Triaging your day…'
                  : 'Tap for 30s Voice Check-In'}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--bs-ink-secondary)', marginTop: 4 }}>
              “Skipped gym today, finished the client deck, only slept 5 hours”
            </div>

            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                onClick={() => setShowTextInput((prev) => !prev)}
                style={{
                  background: 'rgba(24,24,27,0.06)',
                  border: 'none',
                  borderRadius: 999,
                  padding: '6px 14px',
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'var(--bs-ink)',
                  cursor: 'pointer',
                }}
              >
                {showTextInput ? 'Hide text input' : 'Type instead'}
              </button>
            </div>

            {showTextInput && (
              <div style={{ marginTop: 14, textAlign: 'left' }}>
                <textarea
                  rows={3}
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="How did today actually go? Energy, wins, skips…"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: 14,
                    border: '1px solid var(--bs-border-strong)',
                    background: '#FAF7F2',
                    padding: '10px 12px',
                    fontSize: 14,
                    fontFamily: 'inherit',
                    color: 'var(--bs-ink)',
                    resize: 'none',
                    outline: 'none',
                    marginBottom: 8,
                  }}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <IonButton
                    expand="block"
                    size="small"
                    className="bs-btn-ink"
                    style={{ flex: 1 }}
                    disabled={isProcessing || !transcript.trim()}
                    onClick={() => runTriage(transcript)}
                  >
                    <IonIcon slot="start" icon={sendOutline} />
                    Auto-Triage Tomorrow
                  </IonButton>
                </div>
              </div>
            )}
          </div>

          {/* Latest AI Triage Note */}
          {lastLog && (
            <div
              className="bs-card"
              style={{
                marginBottom: 16,
                background: 'rgba(45, 138, 104, 0.08)',
                borderColor: 'rgba(45, 138, 104, 0.22)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: '#2D8A68',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 6,
                }}
              >
                <IonIcon icon={sparklesOutline} />
                AI Reset Note • {lastLog.energyLevel} battery
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.4, color: 'var(--bs-ink)' }}>
                {lastLog.aiNote}
              </p>

              {suggestedTile && (
                <div
                  style={{
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: '1px solid rgba(45, 138, 104, 0.18)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ fontSize: 12.5, color: 'var(--bs-ink)' }}>
                    <strong>Bingo Match:</strong> {suggestedTile.emoji} {suggestedTile.text}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onStampTile(suggestedTile.id);
                      onShowToast(
                        suggestedTile.done ? 'Unstamped Bingo tile.' : 'Bingo tile stamped DONE!'
                      );
                    }}
                    style={{
                      flexShrink: 0,
                      border: 'none',
                      borderRadius: 999,
                      padding: '6px 12px',
                      background: suggestedTile.done ? '#2D8A68' : '#18181B',
                      color: '#FFFFFF',
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {suggestedTile.done ? 'Stamped ✓' : 'Stamp DONE'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* AI Adjusted Tomorrow's Top 3 */}
          <div className="bs-card" style={{ marginBottom: 16 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--bs-ink-secondary)',
                }}
              >
                AI Adjusted Tomorrow’s Top 3
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#2D8A68' }}>
                {dailyTasks.filter((t) => t.done).length}/{dailyTasks.length} done
              </span>
            </div>

            {dailyTasks.map((task, idx) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onToggleTask(task.id)}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom:
                    idx < dailyTasks.length - 1 ? '1px solid var(--bs-border)' : 'none',
                  padding: '12px 2px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <IonIcon
                  icon={task.done ? checkmarkCircle : ellipseOutline}
                  style={{
                    fontSize: 24,
                    flexShrink: 0,
                    color: task.done ? '#2D8A68' : 'rgba(24,24,27,0.28)',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 14.5,
                      fontWeight: 600,
                      color: task.done ? 'var(--bs-ink-secondary)' : 'var(--bs-ink)',
                      textDecoration: task.done ? 'line-through' : 'none',
                      lineHeight: 1.3,
                    }}
                  >
                    {task.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--bs-ink-secondary)', marginTop: 2 }}>
                    {task.timeHint}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Dismissible Add-to-Home-Screen PWA Nudge */}
          {!installBannerDismissed && (
            <div
              className="bs-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: '#FFFFFF',
                padding: '12px 14px',
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'rgba(255, 90, 54, 0.12)',
                  color: '#FF5A36',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <IonIcon icon={phonePortraitOutline} style={{ fontSize: 20 }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Add BetSelf to Home Screen</div>
                <div style={{ fontSize: 12, color: 'var(--bs-ink-secondary)', lineHeight: 1.3 }}>
                  Tap Share → “Add to Home Screen” for 1-tap 30s daily voice resets.
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss install banner"
                onClick={onDismissInstallBanner}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--bs-ink-secondary)',
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                <IonIcon icon={closeOutline} style={{ fontSize: 18 }} />
              </button>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};
