import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Cpu,
  Leaf,
  Recycle,
  Trash2,
} from 'lucide-react';
import { WASTE_CATEGORIES, WASTE_ITEMS } from '../data/wasteData';
import { WasteCategoryId } from '../types/game';
import { WasteIllustration } from './WasteIllustration';

interface FieldGuideProps {
  onStartPractice: () => void;
}

const STREAM_ICONS: Record<WasteCategoryId, React.ReactNode> = {
  recyclables: <Recycle className="w-5 h-5" aria-hidden="true" />,
  organics: <Leaf className="w-5 h-5" aria-hidden="true" />,
  ewaste: <Cpu className="w-5 h-5" aria-hidden="true" />,
  hazardous: <AlertTriangle className="w-5 h-5" aria-hidden="true" />,
  landfill: <Trash2 className="w-5 h-5" aria-hidden="true" />,
};

export const FieldGuide: React.FC<FieldGuideProps> = ({ onStartPractice }) => {
  const [selectedId, setSelectedId] = useState<WasteCategoryId>('recyclables');

  const activeCategory =
    WASTE_CATEGORIES.find((c) => c.id === selectedId) ?? WASTE_CATEGORIES[0];
  const categoryItems = WASTE_ITEMS.filter((item) => item.category === activeCategory.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Grade 10 Curriculum Reference · Five Waste Streams
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 text-balance">
            Waste Category Field Guide
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Use this guide before or between rounds to review sorting chemistry,
            Material Recovery Facility (MRF) limits, and common contamination traps.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartPractice}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Practice Sorting</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Waste stream categories"
        className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl w-fit"
      >
        {WASTE_CATEGORIES.map((cat) => {
          const isActive = cat.id === selectedId;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setSelectedId(cat.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className={cat.textClass}>{STREAM_ICONS[cat.id]}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Detail Sheet */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${activeCategory.lightBgClass} ${activeCategory.textClass}`}
            >
              {STREAM_ICONS[activeCategory.id]}
            </div>
            <div>
              <p className="text-xs text-slate-500">
                Keyboard Shortcut {activeCategory.shortcut} · {categoryItems.length}{' '}
                curriculum examples
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                {activeCategory.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{activeCategory.tagline}</p>
            </div>
          </div>
        </div>

        {/* Accepted vs Contamination Traps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Accepted in This Stream
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {activeCategory.acceptedRules.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Watch Out For (Common Traps)
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {activeCategory.commonTraps.map((trap) => (
                <li key={trap} className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Environmental Science Callout */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-slate-500 mb-1">
            Grade 10 Environmental Impact Note
          </p>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            {activeCategory.grade10ImpactFact}
          </p>
        </div>

        {/* Example Curriculum Cards */}
        <div className="space-y-4">
          <h3 className="font-display text-base font-bold text-slate-900">
            Example Items in This Category
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5"
              >
                <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center shrink-0">
                  <WasteIllustration itemId={item.id} className="w-12 h-12" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-slate-500">
                    Stage {item.stage} · {item.difficulty}
                  </p>
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.scienceNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
