export type WasteCategoryId =
  | 'recyclables'
  | 'organics'
  | 'ewaste'
  | 'hazardous'
  | 'landfill';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

export type ActiveView = 'ARENA' | 'GUIDE' | 'BADGES';

export type PlayMode = 'PRACTICE' | 'TIMED';

export interface WasteCategory {
  id: WasteCategoryId;
  name: string;
  shortName: string;
  shortcut: string;
  tagline: string;
  accentHex: string;
  lightBgClass: string;
  borderClass: string;
  activeBorderClass: string;
  textClass: string;
  lidColorHex: string;
  acceptedRules: string[];
  commonTraps: string[];
  grade10ImpactFact: string;
}

export interface WasteItem {
  id: string;
  name: string;
  materialHint: string;
  category: WasteCategoryId;
  stage: 1 | 2 | 3;
  difficulty: 'Core' | 'Tricky' | 'Lab Edge Case';
  scienceNote: string;
  decompositionNote: string;
}

export interface StageConfig {
  stage: 1 | 2 | 3;
  title: string;
  subtitle: string;
  description: string;
  timeLimitSeconds: number;
  basePoints: number;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  categoryLabel: string;
  description: string;
  targetCount: number;
  getProgress: (stats: PlayerProgress) => number;
}

export interface SortRecord {
  item: WasteItem;
  chosenCategory: WasteCategoryId;
  isCorrect: boolean;
  pointsAwarded: number;
}

export interface PlayerProgress {
  totalSorted: number;
  totalCorrect: number;
  bestStreak: number;
  totalScore: number;
  completedStages: number[];
  perfectStages: number[];
  stageHighScores: Record<number, number>;
  correctByCategory: Record<WasteCategoryId, number>;
  unlockedBadgeIds: string[];
  fastStage3Clear: boolean;
}
