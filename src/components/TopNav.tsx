import React from 'react';
import { ActiveView, GameState } from '../types/game';

interface TopNavProps {
  activeView: ActiveView;
  gameState: GameState;
  unlockedBadgeCount: number;
  totalBadges: number;
  onNavigate: (view: ActiveView) => void;
  onQuickStart: () => void;
  onReturnToMenu: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  gameState,
  unlockedBadgeCount,
  totalBadges,
  onNavigate,
  onQuickStart,
  onReturnToMenu,
}) => {
  const isPlaying = activeView === 'ARENA' && gameState === 'PLAYING';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onNavigate('ARENA');
            onReturnToMenu();
          }}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
        >
          SortLab
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-600 overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => onNavigate('ARENA')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeView === 'ARENA'
                ? 'text-slate-900 border-teal-700 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Sorting Arena
          </button>
          <button
            type="button"
            onClick={() => onNavigate('GUIDE')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeView === 'GUIDE'
                ? 'text-slate-900 border-teal-700 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Field Guide
          </button>
          <button
            type="button"
            onClick={() => onNavigate('BADGES')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeView === 'BADGES'
                ? 'text-slate-900 border-teal-700 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Badges ({unlockedBadgeCount}/{totalBadges})
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate('ARENA');
              onReturnToMenu();
            }}
            className="hidden sm:inline-block py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 border-transparent hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            Stage Select
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="shrink-0">
          {isPlaying ? (
            <button
              type="button"
              onClick={onReturnToMenu}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              Exit Round
            </button>
          ) : (
            <button
              type="button"
              onClick={onQuickStart}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              Start Sorting
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
