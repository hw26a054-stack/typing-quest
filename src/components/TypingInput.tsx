/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WordData } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Sparkles } from 'lucide-react';

interface TypingInputProps {
  currentWord: WordData;
  typedIndex: number; // 現在その単語の何番目の文字をタイピングしているか
  timeRemainingPercent: number; // 敵の攻撃ゲージ(100%になると敵から攻撃を受ける)
  category: string;
  difficulty?: 'easy' | 'hard';
}

export const TypingInput: React.FC<TypingInputProps> = ({
  currentWord,
  typedIndex,
  timeRemainingPercent,
  category,
  difficulty = 'easy',
}) => {
  const { kanji, hiragana, romaji } = currentWord;

  // ローマ字を3つのパーツに分ける
  const completedRomaji = romaji.substring(0, typedIndex);
  const currentChar = romaji.charAt(typedIndex);
  const remainingRomaji = romaji.substring(typedIndex + 1);

  return (
    <div className="w-full bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center gap-6 relative overflow-hidden shadow-xl">
      {/* 敵の攻撃接近を知らせるタイマーゲージ（危険度を演出） */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-950">
        <motion.div
          className={`h-full ${
            timeRemainingPercent < 30
              ? 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'
              : timeRemainingPercent < 60
              ? 'bg-amber-400'
              : 'bg-emerald-500'
          }`}
          style={{ width: `${timeRemainingPercent}%` }}
          animate={{ width: `${timeRemainingPercent}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>

      {/* カテゴリバッジ */}
      <div className="flex justify-between items-center w-full mt-1.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700/60">
            <Sparkles className="w-3 h-3 text-amber-400" /> {category}
          </span>
          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
            difficulty === 'hard'
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
              : 'bg-sky-500/10 text-sky-400 border-sky-500/20'
          }`}>
            {difficulty === 'hard' ? 'HARD 英単語' : 'EASY ローマ字'}
          </span>
        </div>
        <span className="flex items-center gap-1 text-xs text-rose-400 font-medium">
          <Timer className="w-3.5 h-3.5" />
          <span>敵のターンまで {Math.ceil(timeRemainingPercent / 10)}秒</span>
        </span>
      </div>

      {/* 日本語漢字/単語表示 */}
      <div className="flex flex-col items-center gap-1.5 py-3">
        <AnimatePresence mode="wait">
          <motion.h1
            key={kanji}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-wide text-center"
          >
            {kanji}
          </motion.h1>
        </AnimatePresence>

        {/* ひらがなフリガナ */}
        <AnimatePresence mode="wait">
          <motion.p
            key={hiragana}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-md font-semibold text-slate-400 tracking-wider text-center"
          >
            {hiragana}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ローマ字入力ガイド */}
      <div className="w-full bg-slate-950/80 rounded-xl py-6 px-4 md:px-8 border border-slate-800/80 flex justify-center items-center font-mono text-2xl md:text-3.5xl tracking-widest text-center shadow-inner relative min-h-[90px]">
        <div className="flex flex-wrap justify-center items-center leading-normal">
          {/* 1. 入力済みのローマ字 */}
          <span className="text-slate-600 line-through decoration-slate-700 font-medium transition-colors duration-150">
            {completedRomaji}
          </span>

          {/* 2. 次に打つべき1文字（ハイライト） */}
          {currentChar && (
            <motion.span
              key={currentChar + typedIndex}
              animate={{ scale: [0.85, 1.15, 1] }}
              transition={{ duration: 0.2 }}
              className="text-amber-400 font-extrabold underline underline-offset-4 decoration-3 decoration-amber-400 bg-amber-500/10 px-1 rounded shadow-[0_0_12px_rgba(251,191,36,0.15)] mx-0.5"
            >
              {currentChar}
            </motion.span>
          )}

          {/* 3. 残りのローマ字 */}
          <span className="text-slate-300 font-medium transition-colors duration-150">
            {remainingRomaji}
          </span>
        </div>
      </div>
    </div>
  );
};
