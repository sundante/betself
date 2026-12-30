import React, { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonLabel,
  IonModal,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { close, micOutline, sparklesOutline, stopCircleOutline } from 'ionicons/icons';
import { CARD_THEMES, VIBE_OPTIONS } from '../theme/cardThemes';
import { CardThemeId, GridSize, VibeId } from '../types/betself';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface CreationSheetProps {
  isOpen: boolean;
  onDismiss: () => void;
  displayName: string;
  onDisplayNameChange: (name: string) => void;
  currentVibe: VibeId;
  currentGridSize: GridSize;
  currentTheme: CardThemeId;
  onThemeChange: (theme: CardThemeId) => void;
  onGenerate: (vibe: VibeId, gridSize: GridSize, personalInput: string) => Promise<void>;
}

export const CreationSheet: React.FC<CreationSheetProps> = ({
  isOpen,
  onDismiss,
  displayName,
  onDisplayNameChange,
  currentVibe,
  currentGridSize,
  currentTheme,
  onThemeChange,
  onGenerate,
}) => {
  const [selectedVibe, setSelectedVibe] = useState<VibeId>(currentVibe);
  const [gridSize, setGridSize] = useState<GridSize>(currentGridSize);
  const [personalInput, setPersonalInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleQuickVibe = async (vibe: VibeId) => {
    setSelectedVibe(vibe);
    setIsGenerating(true);
    try {
      await onGenerate(vibe, gridSize, '');
      onDismiss();
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePersonalizedGenerate = async () => {
    setIsGenerating(true);
    try {
      await onGenerate(selectedVibe, gridSize, personalInput);
      onDismiss();
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleMic = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setPersonalInput((prev) =>
        prev || 'Run a 5K, save $5k for Japan, stop doomscrolling past midnight'
      );
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setPersonalInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onDismiss}
      breakpoints={[0, 0.9, 0.98]}
      initialBreakpoint={0.9}
      className="bs-sheet-modal"
    >
      <IonHeader className="ion-no-border">
        <IonToolbar
          style={{
            '--background': '#F4EFE6',
            '--min-height': '54px',
            paddingTop: 10,
            paddingRight: 8,
          }}
        >
          <IonTitle style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>
            2027 Bingo Studio
          </IonTitle>
          <div slot="end">
            <button
              type="button"
              className="bs-ios-circle-btn"
              onClick={onDismiss}
              aria-label="Close studio"
            >
              <IonIcon icon={close} style={{ fontSize: 18 }} />
            </button>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ '--background': '#F4EFE6' }}>
        <div style={{ padding: '4px 16px 24px' }}>
          {/* Editorial Intro */}
          <div style={{ marginBottom: 18 }}>
            <h2
              className="bs-serif"
              style={{
                fontSize: 31,
                margin: '0 0 6px',
                lineHeight: 1.05,
                color: '#18181B',
              }}
            >
              Build your 2027 card in 10 seconds.
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                lineHeight: 1.4,
                color: '#71717A',
              }}
            >
              Tap a vibe for an instant card, or drop 2 goals + 1 bad habit to leave in 2026.
            </p>
          </div>

          {/* Section 1: Display Name */}
          <div style={{ marginBottom: 16 }}>
            <div className="bs-section-label">Your Name on the Poster</div>
            <div className="bs-card" style={{ padding: '4px 14px' }}>
              <input
                type="text"
                value={displayName}
                onChange={(e) => onDisplayNameChange(e.target.value)}
                placeholder="e.g. Maya"
                maxLength={20}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  padding: '10px 0',
                  fontSize: 15.5,
                  fontWeight: 600,
                  color: '#18181B',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Section 2: 1-Tap Vibe Picker */}
          <div style={{ marginBottom: 16 }}>
            <div className="bs-section-label">1-Tap Vibe Picker (5s)</div>
            <div className="bs-hscroll">
              {VIBE_OPTIONS.map((vibe) => {
                const active = selectedVibe === vibe.id;
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => handleQuickVibe(vibe.id)}
                    style={{
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '9px 14px',
                      borderRadius: 999,
                      background: active ? '#18181B' : '#FFFFFF',
                      color: active ? '#FAF7F2' : '#18181B',
                      border: active
                        ? '1px solid #18181B'
                        : '0.5px solid rgba(24, 24, 27, 0.12)',
                      boxShadow: '0 1px 2px rgba(24, 24, 27, 0.04)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>{vibe.emoji}</span>
                    <span>{vibe.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: 2-Line AI Personalizer */}
          <div style={{ marginBottom: 16 }}>
            <div className="bs-section-label">2-Line AI Personalizer (20s)</div>
            <div className="bs-card" style={{ padding: '12px 14px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#71717A' }}>
                  2 goals + 1 habit to quit
                </span>
                <button
                  type="button"
                  onClick={toggleMic}
                  aria-label="Dictate goals with voice"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    border: 'none',
                    borderRadius: 999,
                    padding: '5px 11px',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: isListening ? '#FF5A36' : 'rgba(255, 90, 54, 0.12)',
                    color: isListening ? '#FFFFFF' : '#FF5A36',
                  }}
                >
                  <IonIcon icon={isListening ? stopCircleOutline : micOutline} />
                  {isListening ? 'Listening…' : 'Voice'}
                </button>
              </div>

              <textarea
                rows={3}
                value={personalInput}
                onChange={(e) => setPersonalInput(e.target.value)}
                placeholder="e.g. Run a 5K, save $5k for Japan, stop doomscrolling in bed"
                style={{
                  width: '100%',
                  borderRadius: 12,
                  border: '0.5px solid rgba(24, 24, 27, 0.08)',
                  background: '#FAF7F2',
                  padding: '10px 12px',
                  fontSize: 14,
                  lineHeight: 1.4,
                  color: '#18181B',
                  resize: 'none',
                  outline: 'none',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          {/* Section 4: Grid & Poster Theme */}
          <div>
            <div className="bs-section-label">Grid &amp; Poster Theme</div>
            <div className="bs-card" style={{ padding: '14px' }}>
              <div style={{ marginBottom: 14 }}>
                <IonSegment
                  value={String(gridSize)}
                  onIonChange={(e) => setGridSize(e.detail.value === '4' ? 4 : 3)}
                >
                  <IonSegmentButton value="3">
                    <IonLabel>3×3 Story</IonLabel>
                  </IonSegmentButton>
                  <IonSegmentButton value="4">
                    <IonLabel>4×4 Full Year</IonLabel>
                  </IonSegmentButton>
                </IonSegment>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 8,
                  paddingTop: 2,
                }}
              >
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => {
                  const theme = CARD_THEMES[id];
                  const active = currentTheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onThemeChange(id)}
                      aria-label={theme.name}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 6,
                        background: active ? 'rgba(255, 90, 54, 0.08)' : 'transparent',
                        border: active
                          ? '1px solid rgba(255, 90, 54, 0.3)'
                          : '1px solid transparent',
                        borderRadius: 12,
                        padding: '8px 4px',
                        cursor: 'pointer',
                      }}
                    >
                      <span
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: theme.swatch,
                          border: active
                            ? '2.5px solid #FF5A36'
                            : '1px solid rgba(24, 24, 27, 0.18)',
                          boxShadow: active ? '0 0 0 2px #FFFFFF inset' : 'none',
                        }}
                      />
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: active ? 700 : 500,
                          color: active ? '#18181B' : '#71717A',
                        }}
                      >
                        {theme.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </IonContent>

      {/* Sticky Native iOS Frosted CTA Footer */}
      <IonFooter className="ion-no-border">
        <div className="bs-sheet-footer">
          <IonButton
            expand="block"
            className="bs-btn-primary"
            disabled={isGenerating}
            onClick={handlePersonalizedGenerate}
          >
            {isGenerating ? (
              <IonSpinner name="crescent" />
            ) : (
              <>
                <IonIcon slot="start" icon={sparklesOutline} />
                Generate My 2027 Bingo
              </>
            )}
          </IonButton>
        </div>
      </IonFooter>
    </IonModal>
  );
};
