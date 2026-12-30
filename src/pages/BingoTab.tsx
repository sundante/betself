import React, { useRef, useState } from 'react';
import {
  IonActionSheet,
  IonAlert,
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  createOutline,
  linkOutline,
  shareOutline,
  sparklesOutline,
} from 'ionicons/icons';
import { BingoPoster } from '../components/posters/BingoPoster';
import { CARD_THEMES } from '../theme/cardThemes';
import { BingoTile, CardThemeId, GridSize, VibeId } from '../types/betself';
import { encodeChallengeLink } from '../utils/challengeLink';
import { exportAndSharePoster } from '../utils/shareImage';
import './BingoTab.css';

interface BingoTabProps {
  displayName: string;
  onDisplayNameChange: (name: string) => void;
  vibe: VibeId;
  gridSize: GridSize;
  themeId: CardThemeId;
  tiles: BingoTile[];
  onGridSizeChange: (size: GridSize) => void;
  onThemeChange: (theme: CardThemeId) => void;
  onOpenStudio: () => void;
  onToggleTileDone: (tileId: string) => void;
  onRerollTile: (tileId: string) => void;
  onEditTileText: (tileId: string, text: string) => void;
  onSetTodayFocus: (tile: BingoTile) => void;
  onShowToast: (message: string) => void;
  onJumpToToday: () => void;
}

export const BingoTab: React.FC<BingoTabProps> = ({
  displayName,
  onDisplayNameChange,
  vibe,
  gridSize,
  themeId,
  tiles,
  onGridSizeChange,
  onThemeChange,
  onOpenStudio,
  onToggleTileDone,
  onRerollTile,
  onEditTileText,
  onSetTodayFocus,
  onShowToast,
  onJumpToToday,
}) => {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const [activeTile, setActiveTile] = useState<BingoTile | null>(null);
  const [editingTile, setEditingTile] = useState<BingoTile | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const theme = CARD_THEMES[themeId];
  const stampedCount = tiles.filter((t) => t.done).length;

  const handleExportStory = async () => {
    if (!posterRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const safeName = (displayName.trim() || 'my').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const result = await exportAndSharePoster(
        posterRef.current,
        `betself-2027-bingo-${safeName}.png`,
        `${displayName || 'My'}'s 2027 Bingo Card`,
        "Here's my 2027 Bingo — reply with the tile I'll quit first 👇 betself.app"
      );
      onShowToast(
        result.method === 'web-share'
          ? 'Ready to post to Story / Status!'
          : 'Saved 1080×1920 Story PNG to your device!'
      );
    } catch {
      onShowToast('Could not export image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyChallenge = async () => {
    const url = encodeChallengeLink({
      creatorName: displayName.trim() || 'Alex',
      vibe,
      gridSize,
      theme: themeId,
      tiles: tiles.map((t) => ({
        id: t.id,
        emoji: t.emoji,
        text: t.text,
        done: t.done,
      })),
    });

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('input');
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      onShowToast('Challenge link copied! Send it to friends to bet.');
    } catch {
      onShowToast('Challenge link ready in clipboard.');
    }
  };

  return (
    <IonPage>
      <IonHeader className="bs-header" translucent>
        <IonToolbar>
          <IonTitle style={{ fontWeight: 700, fontSize: 16 }}>BetSelf</IonTitle>
          <IonButton slot="start" fill="clear" color="primary" onClick={onOpenStudio}>
            <IonIcon slot="start" icon={sparklesOutline} />
            <span style={{ fontSize: 14, fontWeight: 600 }}>New Card</span>
          </IonButton>
          <IonButton slot="end" fill="clear" color="secondary" onClick={handleExportStory}>
            <IonIcon icon={shareOutline} />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="bingo-page-inner">
          {/* Editorial Title + Editable Name */}
          <div className="bingo-header-row">
            <div>
              <h1 className="bs-serif bingo-title">My 2027 Bingo</h1>
              <button
                type="button"
                className="bingo-name-pill"
                onClick={() => setIsEditingName(true)}
              >
                <span>{displayName.trim() || 'Add your name'}’s Card</span>
                <IonIcon icon={createOutline} style={{ fontSize: 13 }} />
              </button>
            </div>
            <span className="bs-pill bs-pill-sage">
              {stampedCount}/{tiles.length} Done
            </span>
          </div>

          {/* Grid Segment + Theme Swatches */}
          <div className="bingo-controls-bar">
            <IonSegment
              className="bingo-grid-seg"
              value={String(gridSize)}
              onIonChange={(e) => onGridSizeChange(e.detail.value === '4' ? 4 : 3)}
            >
              <IonSegmentButton value="3">
                <IonLabel style={{ fontSize: 12 }}>3×3</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="4">
                <IonLabel style={{ fontSize: 12 }}>4×4</IonLabel>
              </IonSegmentButton>
            </IonSegment>

            <div className="bingo-swatches" role="radiogroup" aria-label="Card theme">
              {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => {
                const cfg = CARD_THEMES[id];
                const active = themeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={cfg.name}
                    aria-checked={active}
                    role="radio"
                    className="bingo-swatch-btn"
                    onClick={() => onThemeChange(id)}
                    style={{
                      backgroundColor: cfg.swatch,
                      border: active
                        ? '2.5px solid #FF5A36'
                        : '1px solid rgba(24,24,27,0.2)',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Interactive Bingo Board */}
          <div
            className="bingo-board-shell"
            style={{
              backgroundColor: theme.cardBg,
              border: `1px solid ${theme.tileBorder}`,
            }}
          >
            <div className="bingo-board-meta" style={{ color: theme.mutedInk }}>
              <span>{(displayName.trim() || 'MY').toUpperCase()}’S 2027</span>
              <span style={{ color: theme.accent }}>TAP ANY TILE</span>
            </div>

            <div className={`bingo-grid ${gridSize === 3 ? 'bingo-grid-3' : 'bingo-grid-4'}`}>
              {tiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  className="bingo-tile"
                  onClick={() => setActiveTile(tile)}
                  style={{
                    backgroundColor: tile.done ? theme.tileDoneBg : theme.tileBg,
                    border: `1.5px solid ${tile.done ? theme.accent : theme.tileBorder}`,
                    color: theme.ink,
                  }}
                >
                  <span
                    className="bingo-tile-emoji"
                    style={{ fontSize: gridSize === 3 ? 24 : 18 }}
                  >
                    {tile.emoji}
                  </span>
                  <span
                    className="bingo-tile-text"
                    style={{ fontSize: gridSize === 3 ? 11.5 : 9.5 }}
                  >
                    {tile.text}
                  </span>

                  {tile.done && (
                    <span
                      className="bingo-tile-stamp bs-stamp-anim"
                      style={{
                        backgroundColor: theme.stampBg,
                        color: theme.stampInk,
                      }}
                    >
                      DONE
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bingo-hint-row">
            Tap any tile to stamp DONE, re-roll, edit, or send to Today’s plan.
          </div>
        </div>

        {/* Tile Action Sheet */}
        <IonActionSheet
          isOpen={Boolean(activeTile)}
          onDidDismiss={() => setActiveTile(null)}
          header={activeTile ? `${activeTile.emoji} ${activeTile.text}` : undefined}
          buttons={[
            {
              text: activeTile?.done ? '↩️ Unstamp Tile' : '✅ Stamp DONE',
              handler: () => {
                if (activeTile) {
                  onToggleTileDone(activeTile.id);
                  onShowToast(
                    activeTile.done ? 'Tile unstamped.' : 'Stamped DONE! Momentum boosted.'
                  );
                }
              },
            },
            {
              text: '🎲 Re-roll This Tile',
              handler: () => {
                if (activeTile) {
                  onRerollTile(activeTile.id);
                  onShowToast('Swapped in a fresh 2027 tile.');
                }
              },
            },
            {
              text: '✏️ Edit Tile Text',
              handler: () => {
                if (activeTile) {
                  setEditingTile(activeTile);
                }
              },
            },
            {
              text: "🎯 Make Today's Focus",
              handler: () => {
                if (activeTile) {
                  onSetTodayFocus(activeTile);
                  onShowToast('Added to Today’s Top 3!');
                  onJumpToToday();
                }
              },
            },
            {
              text: 'Cancel',
              role: 'cancel',
            },
          ]}
        />

        {/* Inline Edit Tile Alert */}
        <IonAlert
          isOpen={Boolean(editingTile)}
          onDidDismiss={() => setEditingTile(null)}
          header="Edit Bingo Tile"
          subHeader="Keep it punchy (2–6 words) for Story readability."
          inputs={[
            {
              name: 'tileText',
              type: 'text',
              value: editingTile?.text || '',
              placeholder: 'e.g. Run a 5K without crying',
            },
          ]}
          buttons={[
            { text: 'Cancel', role: 'cancel' },
            {
              text: 'Save',
              handler: (data: { tileText?: string }) => {
                if (editingTile && data.tileText) {
                  onEditTileText(editingTile.id, data.tileText);
                }
              },
            },
          ]}
        />

        {/* Edit Display Name Alert */}
        <IonAlert
          isOpen={isEditingName}
          onDidDismiss={() => setIsEditingName(false)}
          header="Your Display Name"
          subHeader="Shown on your 9:16 Story poster & challenge link."
          inputs={[
            {
              name: 'name',
              type: 'text',
              value: displayName,
              placeholder: 'e.g. Maya',
            },
          ]}
          buttons={[
            { text: 'Cancel', role: 'cancel' },
            {
              text: 'Save',
              handler: (data: { name?: string }) => {
                if (data.name !== undefined) {
                  onDisplayNameChange(data.name.trim() || 'Alex');
                }
              },
            },
          ]}
        />

        {/* Off-screen 1080x1920 Poster */}
        <div className="bs-export-stage" aria-hidden="true">
          <BingoPoster
            ref={posterRef}
            displayName={displayName}
            tiles={tiles}
            gridSize={gridSize}
            themeId={themeId}
          />
        </div>
      </IonContent>

      {/* Native iOS Frosted Bottom Share Dock */}
      <IonFooter className="ion-no-border">
        <div className="bingo-footer-dock">
          <IonButton
            expand="block"
            className="bs-btn-primary"
            onClick={handleExportStory}
            disabled={isExporting}
          >
            {isExporting ? (
              <IonSpinner name="crescent" />
            ) : (
              <>
                <IonIcon slot="start" icon={shareOutline} />
                Share to Story / Status (9:16)
              </>
            )}
          </IonButton>

          <IonButton expand="block" className="bs-btn-secondary" onClick={handleCopyChallenge}>
            <IonIcon slot="start" icon={linkOutline} />
            Copy Challenge Link
          </IonButton>
        </div>
      </IonFooter>
    </IonPage>
  );
};
