import React, { useState } from 'react';
import { BADGES, WASTE_CATEGORIES } from '../data/wasteData';
import { PlayerProgress } from '../types/game';
import { BadgeArtwork } from './BadgeArtwork';

interface BadgeCaseProps {
  progress: PlayerProgress;
  onResetProgress: () => void;
  onPlayNow: () => void;
}

export const BadgeCase: React.FC<BadgeCaseProps> = ({
  progress,
  onResetProgress,
  onPlayNow,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const unlockedCount = progress.unlockedBadgeIds.length;
  const accuracy =
    progress.totalSorted > 0
      ? Math.round((progress.totalCorrect / progress.totalSorted) * 100)
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Student Achievement Ledger · {unlockedCount} of {BADGES.length} Unlocked
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Badge Trophy Case
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Unlock enamel mastery badges by sorting accurately, building streaks,
            and protecting watersheds from hazardous and electronic waste.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onPlayNow}
            className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
          >
            Earn More Badges
          </button>
        </div>
      </div>

      {/* Category Breakdown & Lifetime Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Cumulative Performance
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500">Total Points</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {progress.totalScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Overall Accuracy</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {progress.totalSorted > 0 ? `${accuracy}%` : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Best Streak</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {progress.bestStreak}x
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Perfect Stages</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {progress.perfectStages.length} / 3
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Correct Sorts by Waste Stream
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {WASTE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="bg-slate-50 border border-slate-200 rounded-lg p-3"
              >
                <p className={`text-xs font-semibold ${cat.textClass}`}>
                  {cat.shortName}
                </p>
                <p className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1">
                  {progress.correctByCategory[cat.id]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BADGES.map((badge) => {
          const unlocked = progress.unlockedBadgeIds.includes(badge.id);
          const current = badge.getProgress(progress);
          const pct = Math.min(100, Math.round((current / badge.targetCount) * 100));

          return (
            <div
              key={badge.id}
              className={`rounded-xl p-5 flex items-start gap-4 transition-colors ${
                unlocked
                  ? 'bg-white border-2 border-teal-600/40 shadow-xs'
                  : 'bg-white/75 border border-slate-200'
              }`}
            >
              <BadgeArtwork
                badgeId={badge.id}
                unlocked={unlocked}
                className="w-16 h-16 shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-2">
                <div>
                  <p className="text-xs text-slate-500">
                    {badge.categoryLabel} ·{' '}
                    <span
                      className={
                        unlocked
                          ? 'text-teal-700 font-semibold'
                          : 'text-slate-500'
                      }
                    >
                      {unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </p>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">
                    {badge.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                    <span>Progress</span>
                    <span>
                      {current} / {badge.targetCount}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-transform duration-200 origin-left ${
                        unlocked ? 'bg-teal-600' : 'bg-slate-400'
                      }`}
                      style={{ transform: `scaleX(${pct / 100})` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
