import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, X } from 'lucide-react';
import { BadgeArtwork } from './components/BadgeArtwork';
import { BadgeCase } from './components/BadgeCase';
import { FieldGuide } from './components/FieldGuide';
import { SortingArena } from './components/SortingArena';
import { TopNav } from './components/TopNav';
import {
  BADGES,
  INITIAL_PROGRESS,
  evaluateUnlockedBadges,
} from './data/wasteData';
import {
  ActiveView,
  GameState,
  PlayMode,
  PlayerProgress,
  SortRecord,
} from './types/game';
import { soundEngine } from './utils/sound';

const STORAGE_KEY = 'sortlab_grade10_progress_v1';

function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      correctByCategory: {
        ...INITIAL_PROGRESS.correctByCategory,
        ...(parsed.correctByCategory ?? {}),
      },
      stageHighScores: {
        ...INITIAL_PROGRESS.stageHighScores,
        ...(parsed.stageHighScores ?? {}),
      },
      completedStages: Array.isArray(parsed.completedStages)
        ? parsed.completedStages
        : [],
      perfectStages: Array.isArray(parsed.perfectStages)
        ? parsed.perfectStages
        : [],
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('ARENA');
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedStage, setSelectedStage] = useState<1 | 2 | 3>(1);
  const [playMode, setPlayMode] = useState<PlayMode>('PRACTICE');
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const progressRef = useRef<PlayerProgress>(progress);
  const [toastBadges, setToastBadges] = useState<string[]>([]);

  useEffect(() => {
    progressRef.current = progress;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  }, []);

  const handleStartStage = useCallback((stage: 1 | 2 | 3) => {
    setSelectedStage(stage);
    setActiveView('ARENA');
    setGameState('PLAYING');
  }, []);

  const handleItemSorted = useCallback(
    (item: SortRecord['item'], isCorrect: boolean, newStreak: number) => {
      const prev = progressRef.current;
      const nextCategoryCounts = { ...prev.correctByCategory };
      if (isCorrect) {
        nextCategoryCounts[item.category] += 1;
      }
      const draft: PlayerProgress = {
        ...prev,
        totalSorted: prev.totalSorted + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        bestStreak: Math.max(prev.bestStreak, newStreak),
        correctByCategory: nextCategoryCounts,
      };
      const newlyUnlocked = evaluateUnlockedBadges(draft);
      const nextProgress: PlayerProgress = {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newlyUnlocked],
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (newlyUnlocked.length > 0) {
        soundEngine.playBadgeUnlock();
        setToastBadges((t) => [...t, ...newlyUnlocked]);
      }
    },
    []
  );

  const handleRecordRoundComplete = useCallback(
    (
      stage: 1 | 2 | 3,
      records: SortRecord[],
      roundScore: number,
      _bestRoundStreak: number,
      secondsRemaining: number,
      mode: PlayMode
    ): string[] => {
      const prev = progressRef.current;
      const correctCount = records.filter((r) => r.isCorrect).length;
      const isPerfect = records.length > 0 && correctCount === records.length;

      const nextCompleted = prev.completedStages.includes(stage)
        ? prev.completedStages
        : [...prev.completedStages, stage];

      const nextPerfect =
        isPerfect && !prev.perfectStages.includes(stage)
          ? [...prev.perfectStages, stage]
          : prev.perfectStages;

      const prevBestStage = prev.stageHighScores[stage] ?? 0;
      const nextHighScores = {
        ...prev.stageHighScores,
        [stage]: Math.max(prevBestStage, roundScore),
      };

      const fastClear =
        prev.fastStage3Clear ||
        (stage === 3 &&
          mode === 'TIMED' &&
          records.length >= 14 &&
          secondsRemaining >= 20);

      const draft: PlayerProgress = {
        ...prev,
        totalScore: prev.totalScore + roundScore,
        completedStages: nextCompleted,
        perfectStages: nextPerfect,
        stageHighScores: nextHighScores,
        fastStage3Clear: fastClear,
      };

      const newlyUnlocked = evaluateUnlockedBadges(draft);
      const finalProgress: PlayerProgress = {
        ...draft,
        unlockedBadgeIds: [...draft.unlockedBadgeIds, ...newlyUnlocked],
      };

      progressRef.current = finalProgress;
      setProgress(finalProgress);
      setGameState('ROUND_SUMMARY');

      if (newlyUnlocked.length > 0) {
        soundEngine.playBadgeUnlock();
        setToastBadges((t) => [...t, ...newlyUnlocked]);
      }

      return newlyUnlocked;
    },
    []
  );

  const handleResetProgress = useCallback(() => {
    progressRef.current = INITIAL_PROGRESS;
    setProgress(INITIAL_PROGRESS);
    setToastBadges([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900">
      <TopNav
        activeView={activeView}
        gameState={gameState}
        unlockedBadgeCount={progress.unlockedBadgeIds.length}
        totalBadges={BADGES.length}
        onNavigate={(view) => setActiveView(view)}
        onQuickStart={() => handleStartStage(selectedStage)}
        onReturnToMenu={() => setGameState('TITLE_MENU')}
      />

      <main className="flex-1">
        {activeView === 'ARENA' && (
          <SortingArena
            gameState={gameState}
            selectedStage={selectedStage}
            playMode={playMode}
            muted={muted}
            progress={progress}
            onSelectStage={setSelectedStage}
            onChangePlayMode={setPlayMode}
            onToggleMute={handleToggleMute}
            onStartStage={handleStartStage}
            onItemSorted={handleItemSorted}
            onRecordRoundComplete={handleRecordRoundComplete}
            onOpenBadges={() => setActiveView('BADGES')}
            onOpenGuide={() => setActiveView('GUIDE')}
            onExitToMenu={() => setGameState('TITLE_MENU')}
          />
        )}

        {activeView === 'GUIDE' && (
          <FieldGuide onStartPractice={() => handleStartStage(selectedStage)} />
        )}

        {activeView === 'BADGES' && (
          <BadgeCase
            progress={progress}
            onResetProgress={handleResetProgress}
            onPlayNow={() => handleStartStage(selectedStage)}
          />
        )}
      </main>

      {/* Non-blocking Badge Unlocked Toast */}
      {toastBadges.length > 0 && (
        <aside
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)] bg-white border-2 border-teal-600 rounded-xl shadow-lg p-4 flex items-start gap-3.5"
        >
          <BadgeArtwork
            badgeId={toastBadges[0]}
            unlocked={true}
            className="w-12 h-12 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {toastBadges.length > 1
                  ? `${toastBadges.length} Badges Unlocked`
                  : 'Badge Unlocked'}
              </span>
            </div>
            <p className="font-display text-sm font-bold text-slate-900 mt-0.5">
              {BADGES.find((b) => b.id === toastBadges[0])?.name}
            </p>
            <button
              type="button"
              onClick={() => {
                setToastBadges([]);
                setActiveView('BADGES');
              }}
              className="text-xs font-semibold text-teal-700 hover:underline mt-1"
            >
              View in Badge Case
            </button>
          </div>
          <button
            type="button"
            onClick={() => setToastBadges([])}
            aria-label="Dismiss badge notification"
            className="p-1 text-slate-400 hover:text-slate-700 rounded"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </aside>
      )}

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>SortLab · Grade 10 Environmental Science Waste Curriculum</span>
          <span>Progress saved locally in browser storage</span>
        </div>
      </footer>
    </div>
  );
}
