import React, { useEffect, useState } from 'react';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonTabBar,
  IonTabButton,
  IonToast,
  setupIonicReact,
} from '@ionic/react';
import {
  flameOutline,
  gridOutline,
  micOutline,
  sparklesOutline,
} from 'ionicons/icons';
import { CreationSheet } from './components/CreationSheet';
import { FriendChallengeModal } from './components/FriendChallengeModal';
import { BingoTab } from './pages/BingoTab';
import { RealityCheckTab } from './pages/RealityCheckTab';
import { TodayTab } from './pages/TodayTab';
import { WrapTab } from './pages/WrapTab';
import { useBetSelfStore } from './store/useBetSelfStore';
import { ChallengePayload } from './types/betself';
import { decodeChallengeFromUrl } from './utils/challengeLink';

setupIonicReact({
  mode: 'ios',
  animated: true,
});

type ActiveTab = 'bingo' | 'reality' | 'today' | 'wrap';

export const App: React.FC = () => {
  const {
    state,
    setDisplayName,
    setTheme,
    completeOnboarding,
    applyNewBoard,
    setGridSize,
    toggleTileDone,
    rerollTile,
    updateTileText,
    setTileAsTodayFocus,
    setRealityCheck,
    replaceDailyTasks,
    toggleDailyTask,
    recordVoiceCheckIn,
    dismissInstallBanner,
    computeWeeklyWrap,
  } = useBetSelfStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('bingo');
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const decoded = decodeChallengeFromUrl(window.location.search);
    if (decoded) {
      setIncomingChallenge(decoded);
      return;
    }
    if (!state.hasCompletedOnboarding) {
      setIsStudioOpen(true);
    }
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearChallengeQuery = () => {
    if (window.location.search.includes('challenge=')) {
      const cleanUrl = `${window.location.origin}${window.location.pathname}`;
      window.history.replaceState({}, '', cleanUrl);
    }
  };

  const handleCloseChallenge = () => {
    setIncomingChallenge(null);
    clearChallengeQuery();
  };

  const handleCreateOwnFromChallenge = () => {
    setIncomingChallenge(null);
    clearChallengeQuery();
    setActiveTab('bingo');
    setIsStudioOpen(true);
  };

  const weeklyWrap = computeWeeklyWrap();

  return (
    <div className="bs-app-frame">
      {/* Authentic iOS Status Bar & Dynamic Island (visible only in desktop preview > 480px) */}
      <div className="bs-desktop-statusbar" aria-hidden="true">
        <span className="bs-desktop-time">9:41</span>
        <div className="bs-desktop-island" />
        <div className="bs-desktop-icons">
          <span>5G</span>
          <span className="bs-battery-icon">
            <span className="bs-battery-fill" />
          </span>
        </div>
      </div>

      <div className="bs-app-viewport">
        <IonApp>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            width: '100%',
            position: 'relative',
          }}
        >
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            {activeTab === 'bingo' && (
              <BingoTab
                displayName={state.displayName}
                onDisplayNameChange={setDisplayName}
                vibe={state.vibe}
                gridSize={state.gridSize}
                themeId={state.theme}
                tiles={state.tiles}
                onGridSizeChange={setGridSize}
                onThemeChange={setTheme}
                onOpenStudio={() => setIsStudioOpen(true)}
                onToggleTileDone={toggleTileDone}
                onRerollTile={rerollTile}
                onEditTileText={updateTileText}
                onSetTodayFocus={setTileAsTodayFocus}
                onShowToast={setToastMsg}
                onJumpToToday={() => setActiveTab('today')}
              />
            )}

            {activeTab === 'reality' && (
              <RealityCheckTab
                displayName={state.displayName}
                tiles={state.tiles}
                result={state.realityCheck}
                onResultChange={setRealityCheck}
                onDeDelusionize={replaceDailyTasks}
                onShowToast={setToastMsg}
                onJumpToToday={() => setActiveTab('today')}
              />
            )}

            {activeTab === 'today' && (
              <TodayTab
                weeklyMomentum={state.weeklyMomentum}
                dailyTasks={state.dailyTasks}
                tiles={state.tiles}
                lastLog={state.checkInLogs[0]}
                installBannerDismissed={state.installBannerDismissed}
                onToggleTask={toggleDailyTask}
                onRecordCheckIn={recordVoiceCheckIn}
                onStampTile={toggleTileDone}
                onDismissInstallBanner={dismissInstallBanner}
                onShowToast={setToastMsg}
              />
            )}

            {activeTab === 'wrap' && (
              <WrapTab
                displayName={state.displayName}
                tiles={state.tiles}
                wrap={weeklyWrap}
                onShowToast={setToastMsg}
              />
            )}
          </div>

          <IonTabBar className="bs-tab-bar" slot="bottom">
            <IonTabButton
              tab="bingo"
              selected={activeTab === 'bingo'}
              onClick={() => setActiveTab('bingo')}
            >
              <IonIcon icon={gridOutline} />
              <IonLabel>Bingo</IonLabel>
            </IonTabButton>

            <IonTabButton
              tab="reality"
              selected={activeTab === 'reality'}
              onClick={() => setActiveTab('reality')}
            >
              <IonIcon icon={flameOutline} />
              <IonLabel>Reality Check</IonLabel>
            </IonTabButton>

            <IonTabButton
              tab="today"
              selected={activeTab === 'today'}
              onClick={() => setActiveTab('today')}
            >
              <IonIcon icon={micOutline} />
              <IonLabel>Today</IonLabel>
            </IonTabButton>

            <IonTabButton
              tab="wrap"
              selected={activeTab === 'wrap'}
              onClick={() => setActiveTab('wrap')}
            >
              <IonIcon icon={sparklesOutline} />
              <IonLabel>Wrap</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </div>

        {/* 3-Path Zero-Friction Creation Sheet */}
        <CreationSheet
          isOpen={isStudioOpen}
          onDismiss={() => {
            setIsStudioOpen(false);
            completeOnboarding();
          }}
          displayName={state.displayName}
          onDisplayNameChange={setDisplayName}
          currentVibe={state.vibe}
          currentGridSize={state.gridSize}
          currentTheme={state.theme}
          onThemeChange={setTheme}
          onGenerate={async (vibe, gridSize, personalInput) => {
            await applyNewBoard(vibe, gridSize, personalInput);
            setToastMsg('Fresh 2027 Bingo card ready! Tap any tile to customize.');
          }}
        />

        {/* Friend Challenge Bet Modal (?challenge=...) */}
        <FriendChallengeModal
          challenge={incomingChallenge}
          onClose={handleCloseChallenge}
          onCreateOwn={handleCreateOwnFromChallenge}
        />

        <IonToast
          isOpen={Boolean(toastMsg)}
          message={toastMsg || ''}
          duration={2400}
          position="top"
          color="secondary"
          onDidDismiss={() => setToastMsg(null)}
        />
        </IonApp>
      </div>
    </div>
  );
};

export default App;
