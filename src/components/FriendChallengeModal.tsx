import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonModal,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { arrowForwardOutline, close } from 'ionicons/icons';
import { CARD_THEMES } from '../theme/cardThemes';
import { ChallengePayload } from '../types/betself';
import { getChallengeStorageKey } from '../utils/challengeLink';

interface FriendChallengeModalProps {
  challenge: ChallengePayload | null;
  onClose: () => void;
  onCreateOwn: () => void;
}

export const FriendChallengeModal: React.FC<FriendChallengeModalProps> = ({
  challenge,
  onClose,
  onCreateOwn,
}) => {
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [myVoteTileId, setMyVoteTileId] = useState<string | null>(null);

  useEffect(() => {
    if (!challenge) return;
    try {
      const key = getChallengeStorageKey(challenge);
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved) as { votes: Record<string, number>; myVote: string | null };
        setVotes(parsed.votes || {});
        setMyVoteTileId(parsed.myVote || null);
      } else {
        const seeded: Record<string, number> = {};
        if (challenge.tiles[0]) seeded[challenge.tiles[0].id] = 2;
        if (challenge.tiles[2]) seeded[challenge.tiles[2].id] = 1;
        setVotes(seeded);
        setMyVoteTileId(null);
      }
    } catch {
      setVotes({});
      setMyVoteTileId(null);
    }
  }, [challenge]);

  if (!challenge) return null;

  const theme = CARD_THEMES[challenge.theme] || CARD_THEMES['warm-cream'];

  const handleVote = (tileId: string) => {
    setVotes((prev) => {
      const next = { ...prev };
      if (myVoteTileId && next[myVoteTileId]) {
        next[myVoteTileId] = Math.max(0, next[myVoteTileId] - 1);
      }
      next[tileId] = (next[tileId] || 0) + 1;
      try {
        localStorage.setItem(
          getChallengeStorageKey(challenge),
          JSON.stringify({ votes: next, myVote: tileId })
        );
      } catch {
        // ignore
      }
      return next;
    });
    setMyVoteTileId(tileId);
  };

  return (
    <IonModal
      isOpen={Boolean(challenge)}
      onDidDismiss={onClose}
      breakpoints={[0, 0.92, 0.98]}
      initialBreakpoint={0.92}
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
            Friend Challenge
          </IonTitle>
          <div slot="end">
            <button
              type="button"
              className="bs-ios-circle-btn"
              onClick={onClose}
              aria-label="Close challenge"
            >
              <IonIcon icon={close} style={{ fontSize: 18 }} />
            </button>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ '--background': '#F4EFE6' }}>
        <div style={{ padding: '4px 16px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <span className="bs-pill bs-pill-coral" style={{ marginBottom: 8 }}>
              😂 BET YOU QUIT THIS FIRST
            </span>
            <h1 className="bs-serif" style={{ fontSize: 30, margin: '4px 0 6px', lineHeight: 1.05 }}>
              {challenge.creatorName}’s 2027 Bingo
            </h1>
            <p style={{ margin: 0, fontSize: 13.5, color: '#71717A' }}>
              Tap the tile you bet {challenge.creatorName} abandons by Jan 8.
            </p>
          </div>

          <div
            style={{
              background: theme.cardBg,
              borderRadius: 22,
              padding: 10,
              border: `1px solid ${theme.tileBorder}`,
              boxShadow: 'var(--bs-shadow-sm)',
              marginBottom: 14,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${challenge.gridSize}, 1fr)`,
                gap: 7,
              }}
            >
              {challenge.tiles.map((tile) => {
                const count = votes[tile.id] || 0;
                const isMyVote = myVoteTileId === tile.id;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handleVote(tile.id)}
                    style={{
                      position: 'relative',
                      aspectRatio: '1 / 1',
                      borderRadius: 14,
                      padding: 6,
                      background: isMyVote ? 'rgba(255, 90, 54, 0.14)' : theme.tileBg,
                      border: isMyVote
                        ? '2px solid #FF5A36'
                        : `1px solid ${theme.tileBorder}`,
                      color: theme.ink,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: challenge.gridSize === 3 ? 21 : 16, marginBottom: 4 }}>
                      {tile.emoji}
                    </span>
                    <span
                      style={{
                        fontSize: challenge.gridSize === 3 ? 11 : 9,
                        fontWeight: 600,
                        lineHeight: 1.18,
                      }}
                    >
                      {tile.text}
                    </span>
                    {count > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          background: isMyVote ? '#FF5A36' : '#18181B',
                          color: '#FFFFFF',
                          fontSize: 9.5,
                          fontWeight: 700,
                          padding: '2px 5px',
                          borderRadius: 999,
                        }}
                      >
                        😂 {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {myVoteTileId && (
            <div
              className="bs-card"
              style={{
                textAlign: 'center',
                background: 'rgba(255, 90, 54, 0.08)',
                borderColor: 'rgba(255, 90, 54, 0.22)',
                padding: '10px 14px',
                fontSize: 13,
                fontWeight: 600,
                color: '#18181B',
              }}
            >
              Bet locked in! Screenshot this and reply to {challenge.creatorName}’s Story.
            </div>
          )}
        </div>
      </IonContent>

      <IonFooter className="ion-no-border">
        <div className="bs-sheet-footer">
          <IonButton expand="block" className="bs-btn-primary" onClick={onCreateOwn}>
            Now Generate Your 2027 Bingo
            <IonIcon slot="end" icon={arrowForwardOutline} />
          </IonButton>
        </div>
      </IonFooter>
    </IonModal>
  );
};
