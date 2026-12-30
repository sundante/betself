export type GridSize = 3 | 4;

export type VibeId =
  | 'career'
  | 'soft-life'
  | 'fitness'
  | 'money'
  | 'builder'
  | 'chaos';

export type CardThemeId = 'warm-cream' | 'sunset-coral' | 'matcha-calm' | 'midnight-ink';

export type TileCategory = 'goal' | 'habit' | 'wildcard';

export interface BingoTile {
  id: string;
  emoji: string;
  text: string;
  category: TileCategory;
  done: boolean;
  stampedAt?: string;
  progressCount?: number;
}

export interface RealityCheckItem {
  tileText: string;
  emoji: string;
  survivalOdds: number; // 5 - 95
  verdict: string;
}

export interface RealityCheckResult {
  delusionScore: number; // 0 - 100
  delusionLabel: string;
  predictedQuitDate: string;
  predictedQuitReason: string;
  summaryRoast: string;
  items: RealityCheckItem[];
  generatedAt: string;
}

export interface DailyTask {
  id: string;
  title: string;
  timeHint: string;
  done: boolean;
  linkedTileId?: string;
  source: 'voice' | 'reality-check' | 'bingo-focus' | 'manual';
}

export interface VoiceCheckInLog {
  id: string;
  date: string;
  transcript: string;
  energyLevel: 'low' | 'medium' | 'high';
  aiNote: string;
  suggestedTileId?: string;
  suggestedTileAction?: string;
}

export interface WeeklyWrapData {
  weekLabel: string;
  momentumPct: number;
  tasksCompleted: number;
  checkInsCount: number;
  archetype: string;
  archetypeSubtext: string;
}

export interface ChallengePayload {
  creatorName: string;
  vibe: VibeId;
  gridSize: GridSize;
  theme: CardThemeId;
  tiles: Array<{
    id: string;
    emoji: string;
    text: string;
    done: boolean;
  }>;
}

export interface BetSelfState {
  displayName: string;
  hasCompletedOnboarding: boolean;
  vibe: VibeId;
  gridSize: GridSize;
  theme: CardThemeId;
  tiles: BingoTile[];
  realityCheck: RealityCheckResult | null;
  dailyTasks: DailyTask[];
  checkInLogs: VoiceCheckInLog[];
  weeklyMomentum: number; // 0 - 100
  installBannerDismissed: boolean;
}
