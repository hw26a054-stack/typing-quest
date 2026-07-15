/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TypingStats, ComboState } from '../types';
import { Target, Zap, TrendingUp, Trophy } from 'lucide-react';

interface StatsPanelProps {
  stats: TypingStats;
  combo: ComboState;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats, combo }) => {
  // KPM (Keys Per Minute) 計算
  const calculateKpm = (): number => {
    if (!stats.startTime) return 0;
    const elapsedMinutes = (Date.now() - stats.startTime) / 60000;
    if (elapsedMinutes === 0) return 0;
    return Math.round(stats.correctKeys / elapsedMinutes);
  };

  const kpm = calculateKpm();
  // WPM = KPM / 5
  const wpm = Math.round(kpm / 5);

  return (
    <div className="w-full bg-slate-900 border border-slate-800 p-5 rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-4 shadow-md select-none">
      
      {/* 1. タイピング速度 (WPM) */}
      <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
          <Zap className="w-5 h-5 fill-sky-400/20" />
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">速度 (WPM)</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-100 font-mono">{wpm}</span>
            <span className="text-[10px] text-slate-400 font-medium">word/分</span>
          </div>
        </div>
      </div>

      {/* 2. 入力精度 (Accuracy) */}
      <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">正確さ (Accuracy)</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-100 font-mono">{Math.round(stats.accuracy)}</span>
            <span className="text-[10px] text-slate-400 font-medium">%</span>
          </div>
        </div>
      </div>

      {/* 3. 現在のコンボ (Combo) */}
      <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">現在のコンボ</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-100 font-mono">{combo.count}</span>
            <span className="text-[10px] text-slate-400 font-medium">combo</span>
          </div>
        </div>
      </div>

      {/* 4. 最大コンボ (Max Combo) */}
      <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-3">
        <div className="p-2.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
          <Trophy className="w-5 h-5 fill-violet-500/20" />
        </div>
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">最大コンボ</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-100 font-mono">{combo.maxCombo}</span>
            <span className="text-[10px] text-slate-400 font-medium">combo</span>
          </div>
        </div>
      </div>

    </div>
  );
};
