import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Cpu,
  GripHorizontal,
  Leaf,
  Recycle,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BADGES,
  STAGE_CONFIGS,
  WASTE_CATEGORIES,
  WASTE_ITEMS,
  getCategoryById,
} from '../data/wasteData';
import {
  GameState,
  PlayMode,
  PlayerProgress,
  SortRecord,
  WasteCategory,
  WasteCategoryId,
  WasteItem,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { BadgeArtwork } from './BadgeArtwork';
import { WasteIllustration } from './WasteIllustration';

interface SortingArenaProps {
  gameState: GameState;
  selectedStage: 1 | 2 | 3;
  playMode: PlayMode;
  muted: boolean;
  progress: PlayerProgress;
  onSelectStage: (stage: 1 | 2 | 3) => void;
  onChangePlayMode: (mode: PlayMode) => void;
  onToggleMute: () => void;
  onStartStage: (stage: 1 | 2 | 3) => void;
  onItemSorted: (item: WasteItem, isCorrect: boolean, newStreak: number) => void;
  onRecordRoundComplete: (
    stage: 1 | 2 | 3,
    records: SortRecord[],
    roundScore: number,
    bestRoundStreak: number,
    secondsRemaining: number,
    mode: PlayMode
  ) => string[];
  onOpenBadges: () => void;
  onOpenGuide: () => void;
  onExitToMenu: () => void;
}

interface FloatingFeedback {
  id: number;
  text: string;
  isPositive: boolean;
}

const CATEGORY_ICONS: Record<WasteCategoryId, React.ReactNode> = {
  recyclables: <Recycle className="w-5 h-5" aria-hidden="true" />,
  organics: <Leaf className="w-5 h-5" aria-hidden="true" />,
  ewaste: <Cpu className="w-5 h-5" aria-hidden="true" />,
  hazardous: <AlertTriangle className="w-5 h-5" aria-hidden="true" />,
  landfill: <Trash2 className="w-5 h-5" aria-hidden="true" />,
};

function shuffleItems(items: WasteItem[]): WasteItem[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const SortingArena: React.FC<SortingArenaProps> = ({
  gameState,
  selectedStage,
  playMode,
  muted,
  progress,
  onSelectStage,
  onChangePlayMode,
  onToggleMute,
  onStartStage,
  onItemSorted,
  onRecordRoundComplete,
  onOpenBadges,
  onOpenGuide,
  onExitToMenu,
}) => {
  const stageConfig = useMemo(
    () => STAGE_CONFIGS.find((s) => s.stage === selectedStage) ?? STAGE_CONFIGS[0],
    [selectedStage]
  );

  // Active round state
  const [deck, setDeck] = useState<WasteItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [records, setRecords] = useState<SortRecord[]>([]);
  const [roundScore, setRoundScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRoundStreak, setBestRoundStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(stageConfig.timeLimitSeconds);
  const [lastRecord, setLastRecord] = useState<SortRecord | null>(null);
  const [roundUnlockedBadges, setRoundUnlockedBadges] = useState<string[]>([]);
  const [binCounts, setBinCounts] = useState<Record<WasteCategoryId, number>>({
    recyclables: 0,
    organics: 0,
    ewaste: 0,
    hazardous: 0,
    landfill: 0,
  });
  const [floatingPop, setFloatingPop] = useState<FloatingFeedback | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  // Dragging physics state
  const [isDragging, setIsDragging] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragWidth, setDragWidth] = useState(360);
  const [dragTilt, setDragTilt] = useState(0);
  const [hoveredBin, setHoveredBin] = useState<WasteCategoryId | null>(null);
  const [pulsingBin, setPulsingBin] = useState<{
    id: WasteCategoryId;
    ok: boolean;
  } | null>(null);

  const binRefs = useRef<Record<WasteCategoryId, HTMLButtonElement | null>>({
    recyclables: null,
    organics: null,
    ewaste: null,
    hazardous: null,
    landfill: null,
  });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prevXRef = useRef<number>(0);
  const roundFinishedRef = useRef(false);

  // Initialize deck when entering PLAYING state
  useEffect(() => {
    if (gameState === 'PLAYING') {
      const stageItems = WASTE_ITEMS.filter((item) => item.stage === selectedStage);
      setDeck(shuffleItems(stageItems));
      setCurrentIndex(0);
      setRecords([]);
      setRoundScore(0);
      setStreak(0);
      setBestRoundStreak(0);
      setSecondsLeft(stageConfig.timeLimitSeconds);
      setLastRecord(null);
      setRoundUnlockedBadges([]);
      setBinCounts({
        recyclables: 0,
        organics: 0,
        ewaste: 0,
        hazardous: 0,
        landfill: 0,
      });
      setIsDragging(false);
      setHoveredBin(null);
      roundFinishedRef.current = false;
    }
  }, [gameState, selectedStage, stageConfig.timeLimitSeconds]);

  const finishRound = useCallback(
    (
      finalRecords: SortRecord[],
      finalScore: number,
      finalBestStreak: number,
      remainingSeconds: number
    ) => {
      if (roundFinishedRef.current) return;
      roundFinishedRef.current = true;
      const timeBonus =
        playMode === 'TIMED' && remainingSeconds > 0
          ? remainingSeconds * 5
          : 0;
      const totalWithBonus = finalScore + timeBonus;
      setRoundScore(totalWithBonus);
      soundEngine.playStageComplete();
      const newBadges = onRecordRoundComplete(
        selectedStage,
        finalRecords,
        totalWithBonus,
        finalBestStreak,
        remainingSeconds,
        playMode
      );
      setRoundUnlockedBadges(newBadges);
    },
    [onRecordRoundComplete, playMode, selectedStage]
  );

  // Countdown timer in TIMED mode
  useEffect(() => {
    if (gameState !== 'PLAYING' || playMode !== 'TIMED') return;
    if (secondsLeft <= 0) {
      finishRound(records, roundScore, bestRoundStreak, 0);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [
    gameState,
    playMode,
    secondsLeft,
    records,
    roundScore,
    bestRoundStreak,
    finishRound,
  ]);

  const currentItem = deck[currentIndex] ?? null;
  const nextItem = deck[currentIndex + 1] ?? null;

  const handleSortIntoBin = useCallback(
    (chosenBin: WasteCategoryId) => {
      if (gameState !== 'PLAYING' || !currentItem || roundFinishedRef.current) {
        return;
      }

      const isCorrect = currentItem.category === chosenBin;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextBestStreak = Math.max(bestRoundStreak, nextStreak);
      const streakBonus = isCorrect ? Math.min(100, (nextStreak - 1) * 25) : 0;
      const pointsAwarded = isCorrect ? stageConfig.basePoints + streakBonus : 0;
      const updatedScore = roundScore + pointsAwarded;

      const record: SortRecord = {
        item: currentItem,
        chosenCategory: chosenBin,
        isCorrect,
        pointsAwarded,
      };

      const updatedRecords = [...records, record];
      setRecords(updatedRecords);
      setLastRecord(record);
      setRoundScore(updatedScore);
      setStreak(nextStreak);
      setBestRoundStreak(nextBestStreak);
      onItemSorted(currentItem, isCorrect, nextStreak);

      setBinCounts((prev) => ({
        ...prev,
        [currentItem.category]: prev[currentItem.category] + (isCorrect ? 1 : 0),
      }));

      setPulsingBin({ id: chosenBin, ok: isCorrect });
      window.setTimeout(() => setPulsingBin(null), 260);

      if (isCorrect) {
        soundEngine.playCorrect(nextStreak);
        setFloatingPop({
          id: Date.now(),
          text:
            nextStreak >= 2
              ? `+${pointsAwarded} · Streak ${nextStreak}x`
              : `+${pointsAwarded}`,
          isPositive: true,
        });
      } else {
        soundEngine.playIncorrect();
        const correctCat = getCategoryById(currentItem.category);
        setFloatingPop({
          id: Date.now(),
          text: `Correct bin: ${correctCat.shortName}`,
          isPositive: false,
        });
      }

      if (currentIndex + 1 >= deck.length) {
        finishRound(updatedRecords, updatedScore, nextBestStreak, secondsLeft);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    },
    [
      bestRoundStreak,
      currentIndex,
      currentItem,
      deck.length,
      finishRound,
      gameState,
      onItemSorted,
      records,
      roundScore,
      secondsLeft,
      stageConfig.basePoints,
      streak,
    ]
  );

  // Keyboard shortcuts 1-5 during active play
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const match = WASTE_CATEGORIES.find((c) => c.shortcut === e.key);
      if (match) {
        e.preventDefault();
        handleSortIntoBin(match.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleSortIntoBin]);

  // Hit-test pointer coordinates against bin bounding rects
  const detectHoveredBin = useCallback((clientX: number, clientY: number): WasteCategoryId | null => {
    for (const cat of WASTE_CATEGORIES) {
      const el = binRefs.current[cat.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      // Slightly generous vertical hit area above bin top lid for natural drop feel
      if (
        clientX >= rect.left - 6 &&
        clientX <= rect.right + 6 &&
        clientY >= rect.top - 24 &&
        clientY <= rect.bottom + 12
      ) {
        return cat.id;
      }
    }
    return null;
  }, []);

  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING' || !currentItem) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setDragPos({
      x: rect.left,
      y: rect.top,
    });
    setDragWidth(rect.width);
    prevXRef.current = e.clientX;
    setDragTilt(0);
    setIsDragging(true);
    soundEngine.playPickup();
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      const dx = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;
      const clampedTilt = Math.max(-10, Math.min(10, dx * 0.45));
      setDragTilt(clampedTilt);
      setDragPos({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
      setHoveredBin(detectHoveredBin(e.clientX, e.clientY));
    };

    const handlePointerUp = (e: PointerEvent) => {
      const droppedBin = detectHoveredBin(e.clientX, e.clientY);
      setIsDragging(false);
      setHoveredBin(null);
      setDragTilt(0);
      if (droppedBin) {
        handleSortIntoBin(droppedBin);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [detectHoveredBin, dragOffset.x, dragOffset.y, handleSortIntoBin, isDragging]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  // =========================================================================
  // VIEW 1: TITLE MENU & STAGE SELECT
  // =========================================================================
  if (gameState === 'TITLE_MENU') {
    const overallAccuracy =
      progress.totalSorted > 0
        ? Math.round((progress.totalCorrect / progress.totalSorted) * 100)
        : 0;

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* 2-Column Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500">
                Grade 10 Environmental Science · Interactive Sorting Lab
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
                Master the Five Waste Streams Through Real-World Sorting
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Drag everyday items, lab materials, and tricky look-alikes into the
                right bin. Learn why contamination happens and earn mastery badges as
                you progress.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {/* Interactive Play Mode Segmented Control */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  Classroom Mode
                </span>
                <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => onChangePlayMode('PRACTICE')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      playMode === 'PRACTICE'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Untimed Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangePlayMode('TIMED')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      playMode === 'TIMED'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Timed Arcade
                  </button>
                </div>
              </div>

              {/* Primary CTA + Secondary Action */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onStartStage(selectedStage)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <span>Start {stageConfig.title.split(':')[0]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  Study Field Guide
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Lab Illustration */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col">
            {!heroImageError ? (
              <img
                src="/src/assets/images/hero_waste_sorting_1796708643919.jpg"
                alt="Five color-coded waste sorting bins arranged inside a Grade 10 environmental science classroom"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageError(true)}
                className="w-full h-64 sm:h-80 lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-64 sm:h-80 lg:h-full bg-slate-100 flex flex-col items-center justify-center p-8 text-center">
                <Recycle className="w-12 h-12 text-teal-700 mb-3" aria-hidden="true" />
                <p className="font-display font-semibold text-slate-800">
                  Five-Stream Sorting Station
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Recyclables · Organics · E-Waste · Hazardous · Landfill
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Full-Width 4-Column Curriculum & Progress Strip */}
        <section
          aria-label="Class progress summary"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-5"
        >
          <div className="px-2">
            <p className="text-xs text-slate-500">Total Items Sorted</p>
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {progress.totalSorted}
            </p>
          </div>
          <div className="px-2">
            <p className="text-xs text-slate-500">Sorting Accuracy</p>
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {progress.totalSorted > 0 ? `${overallAccuracy}%` : '—'}
            </p>
          </div>
          <div className="px-2">
            <p className="text-xs text-slate-500">Best Streak</p>
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {progress.bestStreak}x
            </p>
          </div>
          <div className="px-2">
            <p className="text-xs text-slate-500">Badges Earned</p>
            <p className="font-mono text-2xl font-bold text-teal-700 tabular-nums mt-1">
              {progress.unlockedBadgeIds.length} / {BADGES.length}
            </p>
          </div>
        </section>

        {/* Stage Selection Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Select Curriculum Stage
            </h2>
            <p className="text-xs text-slate-500">
              Drag cards, tap bins, or press keys 1–5 during play
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STAGE_CONFIGS.map((cfg) => {
              const isSelected = selectedStage === cfg.stage;
              const isCompleted = progress.completedStages.includes(cfg.stage);
              const isPerfect = progress.perfectStages.includes(cfg.stage);
              const highScore = progress.stageHighScores[cfg.stage] ?? 0;

              return (
                <div
                  key={cfg.stage}
                  className={`bg-white rounded-xl p-6 flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-2 border-teal-700 shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span>{cfg.subtitle}</span>
                      {isCompleted && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 font-semibold">
                            {isPerfect ? '100% Cleared' : 'Completed'}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {cfg.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {cfg.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-500">
                      Best:{' '}
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {highScore} pts
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectStage(cfg.stage);
                        onStartStage(cfg.stage);
                      }}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-teal-700 text-white hover:bg-teal-800'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      Play Stage {cfg.stage}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: ROUND SUMMARY
  // =========================================================================
  if (gameState === 'ROUND_SUMMARY') {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const accuracy =
      records.length > 0 ? Math.round((correctCount / records.length) * 100) : 0;
    const mistakes = records.filter((r) => !r.isCorrect);
    const hasNextStage = selectedStage < 3;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                {stageConfig.title} · Round Complete
              </p>
              <h1 className="font-display text-3xl font-bold text-slate-900">
                {accuracy === 100
                  ? 'Zero Contamination Achieved'
                  : accuracy >= 80
                    ? 'Strong Sorting Run'
                    : 'Good Practice — Review Missed Items'}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartStage(selectedStage)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>
              {hasNextStage && (
                <button
                  type="button"
                  onClick={() => {
                    const next = (selectedStage + 1) as 1 | 2 | 3;
                    onSelectStage(next);
                    onStartStage(next);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-500">Round Score</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {roundScore}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-500">Accuracy</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {accuracy}% ({correctCount}/{records.length})
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-500">Best Streak</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {bestRoundStreak}x
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-500">Mode</p>
              <p className="font-display text-lg font-bold text-slate-900 mt-1">
                {playMode === 'TIMED' ? `Timed (${formatTime(secondsLeft)} left)` : 'Practice'}
              </p>
            </div>
          </div>

          {/* Newly Unlocked Badges */}
          {roundUnlockedBadges.length > 0 && (
            <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-teal-950">
                    New Badges Unlocked
                  </h2>
                  <p className="text-xs text-teal-800">
                    Earned during this sorting session
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenBadges}
                  className="px-3.5 py-1.5 text-xs font-semibold text-teal-900 bg-white border border-teal-300 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Open Badge Case
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {roundUnlockedBadges.map((id) => {
                  const badge = BADGES.find((b) => b.id === id);
                  if (!badge) return null;
                  return (
                    <div
                      key={id}
                      className="bg-white border border-teal-200 rounded-lg p-3.5 flex items-center gap-3"
                    >
                      <BadgeArtwork
                        badgeId={badge.id}
                        unlocked={true}
                        className="w-12 h-12 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-slate-900 truncate">
                          {badge.name}
                        </p>
                        <p className="text-xs text-slate-600 leading-snug">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Classroom Science Review */}
          <div className="space-y-4 pt-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {mistakes.length > 0
                  ? `Review Mis-Sorted Items (${mistakes.length})`
                  : 'Complete Round Breakdown'}
              </h2>
              <button
                type="button"
                onClick={onExitToMenu}
                className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
              >
                Back to Stage Select
              </button>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {(mistakes.length > 0 ? mistakes : records).map((rec) => {
                const expectedCat = getCategoryById(rec.item.category);
                const chosenCat = getCategoryById(rec.chosenCategory);
                return (
                  <div
                    key={rec.item.id}
                    className="bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center shrink-0">
                      <WasteIllustration itemId={rec.item.id} className="w-11 h-11" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-slate-900">
                          {rec.item.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          · Correct bin:{' '}
                          <strong className={expectedCat.textClass}>
                            {expectedCat.name}
                          </strong>
                        </span>
                        {!rec.isCorrect && (
                          <span className="text-xs text-rose-700 font-medium">
                            · You picked {chosenCat.shortName}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {rec.item.scienceNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: ACTIVE INTERACTIVE DRAG-AND-DROP PLAYING ARENA
  // =========================================================================
  const progressPercent =
    deck.length > 0 ? Math.round((currentIndex / deck.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5 select-none">
      {/* Compact HUD Strip */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm">
          <span className="font-display font-bold text-slate-900">
            {stageConfig.title}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-xs sm:text-sm text-slate-600 tabular-nums">
            Item {Math.min(currentIndex + 1, deck.length)} / {deck.length}
          </span>
        </div>

        <div className="flex items-center gap-5 sm:gap-6">
          <div className="text-right">
            <span className="text-[11px] text-slate-500 block leading-none">
              Score
            </span>
            <span className="font-mono text-base sm:text-lg font-bold text-slate-900 tabular-nums">
              {roundScore}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-slate-500 block leading-none">
              Streak
            </span>
            <span
              className={`font-mono text-base sm:text-lg font-bold tabular-nums ${
                streak >= 3 ? 'text-emerald-700' : 'text-slate-900'
              }`}
            >
              {streak}x
            </span>
          </div>

          {playMode === 'TIMED' && (
            <div className="text-right">
              <span className="text-[11px] text-slate-500 block leading-none">
                Timer
              </span>
              <span
                className={`font-mono text-base sm:text-lg font-bold tabular-nums ${
                  secondsLeft <= 15 ? 'text-rose-700' : 'text-slate-900'
                }`}
              >
                {formatTime(secondsLeft)}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Linear Stage Progress Track */}
      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-700 transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Interactive Card Staging Deck */}
      <div className="lab-grid-surface border border-slate-200 rounded-xl p-5 sm:p-7 flex flex-col items-center justify-center relative min-h-[290px]">
        <div className="w-full flex items-center justify-between text-xs text-slate-500 mb-3">
          <span>Drag the item card into the matching bin below</span>
          <span className="hidden sm:inline">Or tap a bin / press keys 1–5</span>
        </div>

        {/* Floating Score Pop */}
        {floatingPop && (
          <div
            key={floatingPop.id}
            className={`mb-2 text-xs font-mono font-bold px-2.5 py-1 rounded transition-opacity ${
              floatingPop.isPositive
                ? 'text-emerald-800 bg-emerald-100'
                : 'text-rose-800 bg-rose-100'
            }`}
          >
            {floatingPop.text}
          </div>
        )}

        {/* Card Stack */}
        <div className="relative w-full max-w-sm h-52 flex items-center justify-center">
          {/* Next Item Preview Card */}
          {nextItem && (
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-2 bottom-0 bg-white/75 border border-slate-200 rounded-xl flex flex-col items-center justify-center opacity-70 scale-[0.95] translate-y-2 pointer-events-none"
            >
              <WasteIllustration itemId={nextItem.id} className="w-16 h-16 opacity-60" />
              <span className="text-xs font-medium text-slate-400 mt-1">
                Next: {nextItem.name}
              </span>
            </div>
          )}

          {/* Active Draggable Card */}
          {currentItem && (
            <div
              ref={cardRef}
              onPointerDown={handleCardPointerDown}
              role="application"
              aria-label={`Draggable waste item: ${currentItem.name}. ${currentItem.materialHint}`}
              style={
                isDragging
                  ? {
                      position: 'fixed',
                      left: dragPos.x,
                      top: dragPos.y,
                      width: dragWidth,
                      transform: `rotate(${dragTilt}deg) scale(1.04)`,
                      zIndex: 60,
                      touchAction: 'none',
                    }
                  : {
                      touchAction: 'none',
                    }
              }
              className={`w-full h-48 bg-white border rounded-xl p-5 flex items-center gap-5 cursor-grab active:cursor-grabbing transition-shadow ${
                isDragging
                  ? 'border-teal-600 shadow-xl'
                  : 'border-slate-300 shadow-sm hover:border-teal-600 hover:shadow-md'
              }`}
            >
              <div className="w-24 h-24 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                <WasteIllustration itemId={currentItem.id} className="w-20 h-20" />
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {currentItem.difficulty}
                  </span>
                  <GripHorizontal
                    className="w-4 h-4 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 leading-tight">
                  {currentItem.name}
                </h2>
                <p className="text-sm text-slate-600 leading-snug">
                  {currentItem.materialHint}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5 Interactive Drop Bins */}
      <div
        role="group"
        aria-label="Waste sorting bins"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
      >
        {WASTE_CATEGORIES.map((cat: WasteCategory) => {
          const isHovered = hoveredBin === cat.id;
          const isPulsing = pulsingBin?.id === cat.id;
          const pulseSuccess = isPulsing && pulsingBin?.ok;
          const pulseError = isPulsing && !pulsingBin?.ok;

          return (
            <button
              key={cat.id}
              ref={(el) => {
                binRefs.current[cat.id] = el;
              }}
              type="button"
              onClick={() => handleSortIntoBin(cat.id)}
              className={`group relative bg-white rounded-xl pt-3 pb-4 px-4 text-left border-2 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                isHovered
                  ? `${cat.activeBorderClass} -translate-y-1 scale-[1.03] shadow-md`
                  : pulseSuccess
                    ? 'border-emerald-600 bg-emerald-50/60 scale-[1.02]'
                    : pulseError
                      ? 'border-rose-600 bg-rose-50/60'
                      : `${cat.borderClass} hover:border-slate-400 hover:-translate-y-0.5`
              }`}
            >
              {/* Animated Hinged Bin Lid */}
              <div
                aria-hidden="true"
                className="w-full h-3 rounded-md mb-3 transition-transform duration-150 origin-left"
                style={{
                  backgroundColor: cat.lidColorHex,
                  transform: isHovered ? 'rotate(-8deg) translateY(-4px)' : 'rotate(0deg)',
                }}
              />

              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${cat.lightBgClass} ${cat.textClass}`}
                >
                  {CATEGORY_ICONS[cat.id]}
                </span>
                <kbd className="font-mono text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">
                  {cat.shortcut}
                </kbd>
              </div>

              <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-snug">
                {isHovered ? `Drop into ${cat.shortName}` : cat.tagline}
              </p>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Sorted</span>
                <span className="font-mono font-semibold text-slate-800 tabular-nums">
                  {binCounts[cat.id]}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Grade 10 Science Note Feedback Banner */}
      <div
        aria-live="polite"
        className={`rounded-xl border px-5 py-4 flex items-start gap-3.5 transition-colors ${
          !lastRecord
            ? 'bg-white border-slate-200 text-slate-600'
            : lastRecord.isCorrect
              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
              : 'bg-rose-50/70 border-rose-200 text-rose-950'
        }`}
      >
        {!lastRecord ? (
          <p className="text-sm">
            Sort your first item to see Grade 10 material chemistry and recycling notes
            in real time.
          </p>
        ) : (
          <>
            <span
              className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md shrink-0 ${
                lastRecord.isCorrect
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
              aria-hidden="true"
            >
              {lastRecord.isCorrect ? (
                <Check className="w-4 h-4" />
              ) : (
                <X className="w-4 h-4" />
              )}
            </span>
            <div className="space-y-0.5 text-sm">
              <p className="font-semibold">
                {lastRecord.isCorrect ? 'Correct' : 'Mis-sorted'} · {lastRecord.item.name}{' '}
                <span aria-hidden="true">→</span>{' '}
                {getCategoryById(lastRecord.item.category).name}
              </p>
              <p className="text-slate-700 leading-relaxed">
                {lastRecord.item.scienceNote}{' '}
                <span className="text-slate-500">
                  ({lastRecord.item.decompositionNote})
                </span>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
