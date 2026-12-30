import { useCallback, useEffect, useState } from 'react';
import {
  BetSelfState,
  BingoTile,
  CardThemeId,
  DailyTask,
  GridSize,
  RealityCheckResult,
  VibeId,
  VoiceCheckInLog,
  WeeklyWrapData,
} from '../types/betself';
import { generateBingoCard, rerollSingleTile } from '../services/aiService';

const STORAGE_KEY = 'betself_state_v1';

const DEFAULT_TILES: BingoTile[] = [
  { id: 'init_1', emoji: '💼', text: 'Ask for the raise', category: 'goal', done: false },
  { id: 'init_2', emoji: '📵', text: 'No phone first 20 mins', category: 'habit', done: true, stampedAt: new Date().toISOString() },
  { id: 'init_3', emoji: '🏃', text: 'Run a 5K without crying', category: 'goal', done: false },
  { id: 'init_4', emoji: '📦', text: 'Zero 1 AM impulse carts', category: 'wildcard', done: false },
  { id: 'init_5', emoji: '🚀', text: 'Ship 1 flagship project', category: 'goal', done: false },
  { id: 'init_6', emoji: '🕯️', text: 'In bed by 10:30 PM', category: 'habit', done: false },
  { id: 'init_7', emoji: '💬', text: 'Say no without a 5-line essay', category: 'wildcard', done: true, stampedAt: new Date().toISOString() },
  { id: 'init_8', emoji: '✈️', text: 'Use every PTO day', category: 'goal', done: false },
  { id: 'init_9', emoji: '🪴', text: 'Keep 1 plant alive all year', category: 'wildcard', done: false },
];

const DEFAULT_TASKS: DailyTask[] = [
  {
    id: 'task_1',
    title: '15-min sunlight walk (no podcast, just air)',
    timeHint: '8:15 AM',
    done: true,
    source: 'voice',
  },
  {
    id: 'task_2',
    title: '25-min deep work sprint on top priority',
    timeHint: '10:30 AM',
    done: false,
    linkedTileId: 'init_5',
    source: 'bingo-focus',
  },
  {
    id: 'task_3',
    title: 'Phone on charger outside bedroom by 10:30 PM',
    timeHint: '10:30 PM',
    done: false,
    linkedTileId: 'init_6',
    source: 'voice',
  },
];

const DEFAULT_STATE: BetSelfState = {
  displayName: 'Alex',
  hasCompletedOnboarding: false,
  vibe: 'career',
  gridSize: 3,
  theme: 'warm-cream',
  tiles: DEFAULT_TILES,
  realityCheck: null,
  dailyTasks: DEFAULT_TASKS,
  checkInLogs: [],
  weeklyMomentum: 86,
  installBannerDismissed: false,
};

function loadState(): BetSelfState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<BetSelfState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      tiles: Array.isArray(parsed.tiles) && parsed.tiles.length >= 9 ? parsed.tiles : DEFAULT_TILES,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : DEFAULT_TASKS,
      checkInLogs: Array.isArray(parsed.checkInLogs) ? parsed.checkInLogs : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useBetSelfStore() {
  const [state, setState] = useState<BetSelfState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [state]);

  const setDisplayName = useCallback((displayName: string) => {
    setState((prev) => ({ ...prev, displayName }));
  }, []);

  const setTheme = useCallback((theme: CardThemeId) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, hasCompletedOnboarding: true }));
  }, []);

  const applyNewBoard = useCallback(
    async (vibe: VibeId, gridSize: GridSize, personalInput = '') => {
      const tiles = await generateBingoCard(personalInput, gridSize, vibe);
      setState((prev) => ({
        ...prev,
        vibe,
        gridSize,
        tiles,
        hasCompletedOnboarding: true,
        realityCheck: null,
      }));
      return tiles;
    },
    []
  );

  const setGridSize = useCallback(
    async (gridSize: GridSize) => {
      if (gridSize === state.gridSize) return;
      if (gridSize === 3 && state.tiles.length >= 9) {
        setState((prev) => ({
          ...prev,
          gridSize: 3,
          tiles: prev.tiles.slice(0, 9),
        }));
      } else {
        const extra = await generateBingoCard('', 4, state.vibe);
        setState((prev) => {
          const existingTexts = new Set(prev.tiles.map((t) => t.text.toLowerCase()));
          const merged = [...prev.tiles];
          for (const tile of extra) {
            if (merged.length >= 16) break;
            if (!existingTexts.has(tile.text.toLowerCase())) {
              merged.push(tile);
              existingTexts.add(tile.text.toLowerCase());
            }
          }
          return { ...prev, gridSize: 4, tiles: merged.slice(0, 16) };
        });
      }
    },
    [state.gridSize, state.tiles, state.vibe]
  );

  const toggleTileDone = useCallback((tileId: string) => {
    setState((prev) => {
      const tiles = prev.tiles.map((tile) =>
        tile.id === tileId
          ? {
              ...tile,
              done: !tile.done,
              stampedAt: !tile.done ? new Date().toISOString() : undefined,
            }
          : tile
      );
      const stampedDelta = tiles.find((t) => t.id === tileId)?.done ? 3 : -2;
      return {
        ...prev,
        tiles,
        weeklyMomentum: Math.min(100, Math.max(40, prev.weeklyMomentum + stampedDelta)),
      };
    });
  }, []);

  const rerollTile = useCallback((tileId: string) => {
    setState((prev) => {
      const existingTexts = prev.tiles.map((t) => t.text);
      const replacement = rerollSingleTile(prev.vibe, existingTexts);
      return {
        ...prev,
        tiles: prev.tiles.map((t) => (t.id === tileId ? { ...replacement, id: tileId } : t)),
      };
    });
  }, []);

  const updateTileText = useCallback((tileId: string, text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    setState((prev) => ({
      ...prev,
      tiles: prev.tiles.map((t) => (t.id === tileId ? { ...t, text: cleaned } : t)),
    }));
  }, []);

  const setTileAsTodayFocus = useCallback((tile: BingoTile) => {
    setState((prev) => {
      const focusTask: DailyTask = {
        id: `focus_${Date.now()}`,
        title: `15-min step on: ${tile.text}`,
        timeHint: 'Today',
        done: false,
        linkedTileId: tile.id,
        source: 'bingo-focus',
      };
      const filtered = prev.dailyTasks.filter((t) => t.linkedTileId !== tile.id);
      return {
        ...prev,
        dailyTasks: [focusTask, ...filtered].slice(0, 5),
      };
    });
  }, []);

  const setRealityCheck = useCallback((realityCheck: RealityCheckResult) => {
    setState((prev) => ({ ...prev, realityCheck }));
  }, []);

  const replaceDailyTasks = useCallback((tasks: DailyTask[]) => {
    setState((prev) => ({ ...prev, dailyTasks: tasks }));
  }, []);

  const toggleDailyTask = useCallback((taskId: string) => {
    setState((prev) => {
      let delta = 0;
      const dailyTasks = prev.dailyTasks.map((t) => {
        if (t.id === taskId) {
          delta = !t.done ? 4 : -3;
          return { ...t, done: !t.done };
        }
        return t;
      });
      return {
        ...prev,
        dailyTasks,
        weeklyMomentum: Math.min(100, Math.max(40, prev.weeklyMomentum + delta)),
      };
    });
  }, []);

  const recordVoiceCheckIn = useCallback(
    (log: VoiceCheckInLog, newTasks: DailyTask[]) => {
      setState((prev) => ({
        ...prev,
        dailyTasks: newTasks,
        checkInLogs: [log, ...prev.checkInLogs].slice(0, 14),
        weeklyMomentum: Math.min(100, prev.weeklyMomentum + 4),
      }));
    },
    []
  );

  const dismissInstallBanner = useCallback(() => {
    setState((prev) => ({ ...prev, installBannerDismissed: true }));
  }, []);

  const computeWeeklyWrap = useCallback((): WeeklyWrapData => {
    const completedTasks = state.dailyTasks.filter((t) => t.done).length + state.checkInLogs.length * 2 + 4;
    const stamped = state.tiles.filter((t) => t.done).length;
    const momentum = state.weeklyMomentum;

    let archetype = 'Quietly Consistent';
    let archetypeSubtext = 'Zero drama, steady bricks. You don’t need a streak flame to keep showing up.';

    if (momentum >= 90 || stamped >= 4) {
      archetype = 'Main Character Momentum';
      archetypeSubtext = 'Friends bet you’d quit by Jan 8. You’re quietly ruining their predictions.';
    } else if (state.checkInLogs.some((l) => l.energyLevel === 'low')) {
      archetype = 'Comeback Kid';
      archetypeSubtext = 'Had a low-battery day, shrunk the plan, and still refused to miss twice.';
    } else if (state.vibe === 'chaos') {
      archetype = 'Chaos Survivor';
      archetypeSubtext = 'Plot twists everywhere, somehow still checking tiles off the board.';
    }

    return {
      weekLabel: '2027 • Sunday Reset',
      momentumPct: momentum,
      tasksCompleted: completedTasks,
      checkInsCount: Math.max(3, state.checkInLogs.length + 3),
      archetype,
      archetypeSubtext,
    };
  }, [state.checkInLogs, state.dailyTasks, state.tiles, state.vibe, state.weeklyMomentum]);

  return {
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
  };
}
