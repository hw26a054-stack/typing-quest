/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Enemy, Player, TypingStats, ComboState } from '../types';
import { Swords, RotateCcw, Award, CheckCircle, Flame, Skull, Shield, BookOpen } from 'lucide-react';

interface MenuProps {
  view: 'menu' | 'victory_screen' | 'gameover' | 'level_up';
  enemies: Enemy[];
  selectedEnemyId: string;
  onSelectEnemy: (id: string) => void;
  onStartGame: () => void;
  player: Player;
  stats?: TypingStats;
  combo?: ComboState;
  onBackToMenu: () => void;
  lastDefeatedEnemy?: Enemy | null;
  difficulty?: 'easy' | 'hard';
  onSelectDifficulty?: (difficulty: 'easy' | 'hard') => void;
}

const renderMiniEnemySVG = (svgType: 'slime' | 'goblin' | 'skeleton' | 'ghost' | 'golem' | 'vampire' | 'dragon' | 'demon') => {
  switch (svgType) {
    case 'slime':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <radialGradient id="slimeGradMini" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>
          </defs>
          <path
            d="M 15,80 C 10,65 15,35 50,30 C 85,35 90,65 85,80 C 80,90 20,90 15,80 Z"
            fill="url(#slimeGradMini)"
          />
          <ellipse cx="35" cy="45" rx="10" ry="5" fill="#ffffff" opacity="0.3" transform="rotate(-15, 35, 45)" />
          <circle cx="40" cy="55" r="4" fill="#1e293b" />
          <circle cx="60" cy="55" r="4" fill="#1e293b" />
          <circle cx="39" cy="53" r="1.5" fill="#ffffff" />
          <circle cx="59" cy="53" r="1.5" fill="#ffffff" />
          <path d="M 46,65 Q 50,70 54,65" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="34" cy="60" r="3" fill="#f43f5e" opacity="0.4" />
          <circle cx="66" cy="60" r="3" fill="#f43f5e" opacity="0.4" />
        </svg>
      );

    case 'goblin':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <linearGradient id="goblinGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <path d="M 30,35 C 10,25 5,45 25,48 Z" fill="url(#goblinGradMini)" stroke="#14532d" strokeWidth="1.5" />
          <path d="M 70,35 C 90,25 95,45 75,48 Z" fill="url(#goblinGradMini)" stroke="#14532d" strokeWidth="1.5" />
          <ellipse cx="50" cy="50" rx="25" ry="20" fill="url(#goblinGradMini)" stroke="#14532d" strokeWidth="1.5" />
          <path d="M 35,42 Q 42,48 45,44" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 65,42 Q 58,48 55,44" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="41" cy="48" r="3" fill="#ef4444" />
          <circle cx="59" cy="48" r="3" fill="#ef4444" />
          <path d="M 50,48 L 47,56 L 53,56 Z" fill="#166534" />
          <path d="M 40,62 Q 50,68 60,59" stroke="#14532d" strokeWidth="2" strokeLinecap="round" fill="none" />
          <polygon points="43,62 45,67 47,62" fill="#ffffff" />
          <polygon points="57,60 55,65 53,60" fill="#ffffff" />
        </svg>
      );

    case 'skeleton':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <path
            d="M 30,45 C 30,25 70,25 70,45 C 70,55 62,58 62,68 C 62,72 38,72 38,68 C 38,58 30,55 30,45 Z"
            fill="#f1f5f9"
            stroke="#64748b"
            strokeWidth="2"
          />
          <ellipse cx="42" cy="45" rx="6" ry="8" fill="#0f172a" />
          <ellipse cx="58" cy="45" rx="6" ry="8" fill="#0f172a" />
          <circle cx="42" cy="45" r="2.5" fill="#d946ef" />
          <circle cx="58" cy="45" r="2.5" fill="#d946ef" />
          <polygon points="50,52 48,57 52,57" fill="#0f172a" />
          <path d="M 44,65 L 56,65" stroke="#64748b" strokeWidth="2" />
          <path d="M 46,61 L 46,69 M 50,61 L 50,69 M 54,61 L 54,69" stroke="#64748b" strokeWidth="1.5" />
        </svg>
      );

    case 'ghost':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <linearGradient id="ghostGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <path
            d="M 50,20 C 30,20 25,40 25,60 C 25,75 32,75 38,70 C 44,65 46,75 52,70 C 58,65 62,75 68,70 C 74,75 75,70 75,60 C 75,40 70,20 50,20 Z"
            fill="url(#ghostGradMini)"
            stroke="#312e81"
            strokeWidth="1.5"
            opacity="0.85"
          />
          <path d="M 28,52 Q 15,55 22,62" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 72,52 Q 85,55 78,62" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <ellipse cx="42" cy="45" rx="5" ry="7" fill="#0f172a" />
          <ellipse cx="58" cy="45" rx="5" ry="7" fill="#0f172a" />
          <circle cx="43" cy="45" r="2" fill="#38bdf8" />
          <circle cx="57" cy="45" r="2" fill="#38bdf8" />
          <path d="M 45,56 Q 50,62 55,56" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'golem':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <linearGradient id="golemGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#78716c" />
              <stop offset="100%" stopColor="#292524" />
            </linearGradient>
          </defs>
          <path d="M 20,70 L 80,70 L 70,85 L 30,85 Z" fill="#44403c" stroke="#1c1917" strokeWidth="2" />
          <path
            d="M 30,30 L 70,30 L 75,65 L 65,72 L 35,72 L 25,65 Z"
            fill="url(#golemGradMini)"
            stroke="#1c1917"
            strokeWidth="2.5"
          />
          <path d="M 32,35 L 42,42 L 38,48" stroke="#1c1917" strokeWidth="1.5" fill="none" />
          <path d="M 68,55 L 60,50 L 64,42" stroke="#1c1917" strokeWidth="1.5" fill="none" />
          <rect x="35" y="44" width="30" height="5" rx="2" fill="#0f172a" />
          <rect x="44" y="45" width="12" height="3" rx="1.5" fill="#f97316" />
          <path d="M 40,62 L 60,62" stroke="#1c1917" strokeWidth="3.5" strokeLinecap="square" />
        </svg>
      );

    case 'vampire':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <linearGradient id="vampGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#450a0a" />
              <stop offset="100%" stopColor="#180000" />
            </linearGradient>
            <linearGradient id="skinGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <path
            d="M 50,75 L 20,40 Q 25,30 35,38 L 50,60 L 65,38 Q 75,30 80,40 Z"
            fill="#991b1b"
            stroke="#450a0a"
            strokeWidth="1.5"
          />
          <path d="M 22,65 Q 10,85 25,90 L 75,90 Q 90,85 78,65 Z" fill="#0f172a" />
          <path
            d="M 35,38 C 35,25 65,25 65,38 C 65,52 60,65 50,72 C 40,65 35,52 35,38 Z"
            fill="url(#skinGradMini)"
            stroke="#334155"
            strokeWidth="1.5"
          />
          <path d="M 34,35 Q 50,45 50,32 Q 50,45 66,35 Q 65,22 50,22 Q 35,22 34,35 Z" fill="#020617" />
          <path d="M 33,35 L 28,45 L 34,42" fill="#020617" />
          <path d="M 67,35 L 72,45 L 66,42" fill="#020617" />
          <path d="M 38,44 Q 44,40 46,45" stroke="#020617" strokeWidth="2.5" fill="none" />
          <path d="M 62,44 Q 56,40 54,45" stroke="#020617" strokeWidth="2.5" fill="none" />
          <circle cx="42" cy="48" r="3.5" fill="#dc2626" />
          <circle cx="58" cy="48" r="3.5" fill="#dc2626" />
          <circle cx="43" cy="47" r="1" fill="#ffffff" />
          <circle cx="57" cy="47" r="1" fill="#ffffff" />
          <path d="M 44,59 Q 50,62 56,59" stroke="#991b1b" strokeWidth="1.5" fill="none" />
          <polygon points="45,59 47,64 48,59" fill="#ffffff" />
          <polygon points="55,59 53,64 52,59" fill="#ffffff" />
        </svg>
      );

    case 'dragon':
      return (
        <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
          <defs>
            <linearGradient id="dragonGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <linearGradient id="hornGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            <linearGradient id="wingGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <path d="M 35,45 C 5,25 -5,55 18,70 C 28,60 30,52 35,45 Z" fill="url(#wingGradMini)" stroke="#450a0a" strokeWidth="1" />
          <path d="M 65,45 C 95,25 105,55 82,70 C 72,60 70,52 65,45 Z" fill="url(#wingGradMini)" stroke="#450a0a" strokeWidth="1" />
          <path d="M 38,28 Q 20,2 12,18 Q 24,24 35,32 Z" fill="url(#hornGradMini)" stroke="#78350f" strokeWidth="1" />
          <path d="M 62,28 Q 80,2 88,18 Q 76,24 65,32 Z" fill="url(#hornGradMini)" stroke="#78350f" strokeWidth="1" />
          <path
            d="M 30,32 C 30,22 70,22 70,32 C 70,42 78,50 72,65 C 68,74 58,82 50,85 C 42,82 32,74 28,65 C 22,50 30,42 30,32 Z"
            fill="url(#dragonGradMini)"
            stroke="#450a0a"
            strokeWidth="1.5"
          />
          <path d="M 34,42 L 48,46" stroke="#450a0a" strokeWidth="2" strokeLinecap="round" />
          <path d="M 66,42 L 52,46" stroke="#450a0a" strokeWidth="2" strokeLinecap="round" />
          <polygon points="35,44 47,47 44,54 36,50" fill="#f59e0b" stroke="#78350f" strokeWidth="0.75" />
          <polygon points="65,44 53,47 56,54 64,50" fill="#f59e0b" stroke="#78350f" strokeWidth="0.75" />
          <ellipse cx="46" cy="65" rx="1" ry="1.5" fill="#1a0202" />
          <ellipse cx="54" cy="65" rx="1" ry="1.5" fill="#1a0202" />
          <path d="M 36,68 Q 50,72 64,68" stroke="#450a0a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <polygon points="40,68 42,75 44,69" fill="#f1f5f9" />
          <polygon points="50,69 50,77 51,69" fill="#f1f5f9" />
          <polygon points="60,68 58,75 56,69" fill="#f1f5f9" />
        </svg>
      );
 
     case 'demon':
       return (
         <svg viewBox="0 0 100 100" className="w-5 h-5 select-none">
           <defs>
             <linearGradient id="demonGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
               <stop offset="0%" stopColor="#0f172a" />
               <stop offset="40%" stopColor="#311042" />
               <stop offset="80%" stopColor="#581c87" />
               <stop offset="100%" stopColor="#701a75" />
             </linearGradient>
             <linearGradient id="demonHornGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
               <stop offset="0%" stopColor="#f43f5e" />
               <stop offset="100%" stopColor="#4c0519" />
             </linearGradient>
             <linearGradient id="armorGradMini" x1="0%" y1="0%" x2="100%" y2="100%">
               <stop offset="0%" stopColor="#3b0764" />
               <stop offset="100%" stopColor="#1e1b4b" />
             </linearGradient>
           </defs>
           <path d="M 12,70 L 30,55 L 40,75 L 20,88 Z" fill="url(#armorGradMini)" stroke="#1e1b4b" strokeWidth="1" />
           <path d="M 88,70 L 70,55 L 60,75 L 80,88 Z" fill="url(#armorGradMini)" stroke="#1e1b4b" strokeWidth="1" />
           <path d="M 32,25 Q 12,-10 2,15 Q 16,18 26,28 Z" fill="url(#demonHornGradMini)" stroke="#500724" strokeWidth="1.5" />
           <path d="M 68,25 Q 88,-10 98,15 Q 84,18 74,28 Z" fill="url(#demonHornGradMini)" stroke="#500724" strokeWidth="1.5" />
           <polygon points="38,24 50,5 62,24 50,18" fill="#eab308" stroke="#713f12" strokeWidth="1" />
           <path
             d="M 26,30 C 26,18 74,18 74,30 C 74,52 78,72 50,86 C 22,72 26,52 26,30 Z"
             fill="url(#demonGradMini)"
             stroke="#1e1b4b"
             strokeWidth="1.5"
           />
           <path d="M 32,42 Q 42,39 46,44" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
           <path d="M 68,42 Q 58,39 54,44" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
           <circle cx="40" cy="49" r="2.5" fill="#f43f5e" />
           <circle cx="60" cy="49" r="2.5" fill="#f43f5e" />
           <path d="M 38,68 Q 50,71 62,68" stroke="#3b0764" strokeWidth="1.5" fill="none" strokeLinecap="round" />
           <polygon points="41,68 43,74 45,69" fill="#f8fafc" />
           <polygon points="59,68 57,74 55,69" fill="#f8fafc" />
         </svg>
       );

    default:
      return null;
  }
};

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return String(num);
};

const getLvFontSize = (level: number) => {
  const len = String(level).length;
  if (len <= 2) return 'text-xl';
  if (len === 3) return 'text-base';
  if (len === 4) return 'text-xs';
  return 'text-[10px]';
};

export const Menu: React.FC<MenuProps> = ({
  view,
  enemies,
  selectedEnemyId,
  onSelectEnemy,
  onStartGame,
  player,
  stats,
  combo,
  onBackToMenu,
  lastDefeatedEnemy,
  difficulty = 'easy',
  onSelectDifficulty,
}) => {
  const selectedEnemy = enemies.find((e) => e.id === selectedEnemyId) || enemies[0];

  // ハイスコア等の読み込み
  const highWpm = localStorage.getItem('high_wpm') || '0';
  const highAccuracy = localStorage.getItem('high_accuracy') || '0';
  const maxComboEver = localStorage.getItem('max_combo') || '0';

  if (view === 'menu') {
    return (
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 py-2 px-4 select-none">
        {/* タイトルセクション */}
        <div className="text-center flex flex-col items-center gap-1.5">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-400/30 px-3 py-1 rounded-full"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Type-RPG Combat System</span>
          </motion.div>
          
          <motion.h1
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-4xl font-black bg-gradient-to-r from-sky-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent py-0.5 tracking-wider filter drop-shadow"
          >
            タイピングクエスト
          </motion.h1>
          <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
            表示されるローマ字を正しく打って攻撃しよう！スライムは3〜5文字、ゴブリンは4〜6文字、それ以上の強敵は5〜7文字のひらがな単語が出題されます。敵の攻撃が来る前に倒せ！
          </p>
        </div>

        {/* 勇者ステータス ＆ ハイスコア */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* プレイヤー情報 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-sky-400" /> 現在のステータス
            </h2>
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-white font-black border-2 border-sky-300 shadow leading-none shrink-0 ${getLvFontSize(player.level)}`}>
                Lv{player.level}
              </div>
              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <div className="flex justify-between text-xs flex-wrap items-center gap-1">
                  <span className="font-bold text-slate-200">冒険者 (あなた)</span>
                  <span className="text-[10px] text-slate-400 font-mono">EXP {formatNumber(player.exp)} / {formatNumber(player.maxExp)}</span>
                </div>
                {/* EXPバー */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-400"
                    style={{ width: `${(player.exp / player.maxExp) * 100}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5 text-[11px] text-slate-400">
                  <span>最大HP: <strong className="text-slate-200">{formatNumber(player.maxHp)}</strong></span>
                  <span>基本攻撃力: <strong className="text-slate-200">{formatNumber(player.attackPower)}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* ハイスコア実績 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-2.5">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-amber-400" /> ハイスコア実績
            </h2>
            <div className="grid grid-cols-3 gap-2 text-center h-full items-center">
              <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800/60">
                <p className="text-[9px] text-slate-500 font-bold uppercase">最高速度</p>
                <p className="text-sm sm:text-base font-mono font-black text-sky-400 mt-0.5 truncate">{highWpm} <span className="text-[8px] text-slate-500">WPM</span></p>
              </div>
              <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800/60">
                <p className="text-[9px] text-slate-500 font-bold uppercase">最高精度</p>
                <p className="text-sm sm:text-base font-mono font-black text-emerald-400 mt-0.5 truncate">{highAccuracy}%</p>
              </div>
              <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800/60">
                <p className="text-[9px] text-slate-500 font-bold uppercase">最大コンボ</p>
                <p className="text-sm sm:text-base font-mono font-black text-amber-400 mt-0.5 truncate">{maxComboEver} <span className="text-[8px] text-slate-500">回</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* タイピング難易度の選択 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-4 flex flex-col gap-2">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> タイピング難易度を選択
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <button
              onClick={() => onSelectDifficulty?.('easy')}
              className={`flex flex-col gap-0.5 py-2 px-3 rounded-xl border text-left transition-all duration-200 ${
                difficulty === 'easy'
                  ? 'bg-slate-800/80 border-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.08)]'
                  : 'bg-slate-950/40 border-slate-800 hover:bg-slate-800/40 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${difficulty === 'easy' ? 'bg-sky-400' : 'bg-slate-600'}`} />
                <span className={`font-black text-xs ${difficulty === 'easy' ? 'text-sky-300' : 'text-slate-300'}`}>イージー：ローマ字入力</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed pl-3.5">
                「おにぎり」や「魔導書」をローマ字で入力。タイピング基礎や冒険を気軽に楽しめます。
              </p>
            </button>

            <button
              onClick={() => onSelectDifficulty?.('hard')}
              className={`flex flex-col gap-0.5 py-2 px-3 rounded-xl border text-left transition-all duration-200 ${
                difficulty === 'hard'
                  ? 'bg-slate-800/80 border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.08)]'
                  : 'bg-slate-950/40 border-slate-800 hover:bg-slate-800/40 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${difficulty === 'hard' ? 'bg-rose-400 animate-pulse' : 'bg-slate-600'}`} />
                <span className={`font-black text-xs ${difficulty === 'hard' ? 'text-rose-300' : 'text-slate-300'}`}>ハード：英単語スペル入力</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed pl-3.5">
                「apple」「sword」などの英単語を入力。実用的なスペル練習や高難度バトルに。
              </p>
            </button>
          </div>
        </div>

        {/* 敵モンスターの選択 */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Skull className="w-3.5 h-3.5 text-rose-500" /> 挑戦する敵を選択
          </h2>
          <div className="flex flex-row overflow-x-auto md:grid md:grid-cols-8 gap-1 pb-2 scrollbar-thin snap-x">
            {enemies.map((enemy) => {
              const isSelected = enemy.id === selectedEnemyId;
              return (
                <button
                  key={enemy.id}
                  onClick={() => onSelectEnemy(enemy.id)}
                  className={`relative flex flex-col items-center gap-1 py-1 px-1 rounded-lg border text-center transition-all duration-200 min-w-[62px] md:min-w-0 flex-shrink-0 flex-1 snap-start ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.12)] scale-[1.01] z-10'
                      : 'bg-slate-900/50 hover:bg-slate-800/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* ボスマーク */}
                  {enemy.svgType === 'demon' && (
                    <span className="absolute top-0.5 right-0.5 px-0.5 py-0.1 text-[6px] bg-rose-500/20 text-rose-400 font-extrabold uppercase rounded border border-rose-500/30 scale-90">
                      BOSS
                    </span>
                  )}
                  {/* モンスターミニサークル */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center bg-slate-950/60 border overflow-hidden ${
                      isSelected ? 'border-amber-400/40' : 'border-slate-800'
                    }`}
                  >
                    {renderMiniEnemySVG(enemy.svgType)}
                  </div>

                  <div className="w-full px-0.5">
                    <h3 className={`font-bold text-[9px] leading-tight flex flex-col items-center justify-center ${isSelected ? 'text-amber-300' : 'text-slate-200'}`}>
                      <span className="truncate max-w-[58px]">{enemy.name}</span>
                      <span className={`${enemy.level >= 1000 ? 'text-[7px]' : 'text-[8px]'} text-amber-500 font-mono font-black`}>
                        Lv.{formatNumber(enemy.level)}
                      </span>
                    </h3>
                    <p className="text-[7.5px] text-slate-400 font-mono mt-0.5 leading-none tracking-tight">HP:{formatNumber(enemy.maxHp)}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 選択された敵の紹介パネル */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex-1 min-w-0">
              <h4 className="font-extrabold text-slate-100 flex items-center gap-2 flex-wrap text-sm">
                <span>{selectedEnemy.name}</span>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-bold font-mono">
                  Lv.{selectedEnemy.level}
                </span>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                  HP: {formatNumber(selectedEnemy.maxHp)} | 攻撃力: {formatNumber(selectedEnemy.attackPower)}
                </span>
              </h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{selectedEnemy.description}</p>
              <div className="flex gap-4 mt-2 text-[9px] font-bold text-slate-500 uppercase tracking-wider flex-wrap">
                <span>討伐時経験値: <strong className="text-slate-300">{formatNumber(selectedEnemy.expReward)} EXP</strong></span>
                <span>攻撃周期: <strong className="text-slate-300">{selectedEnemy.attackInterval} 秒</strong></span>
              </div>
            </div>

            {/* ゲーム開始ボタン */}
            <button
              onClick={onStartGame}
              className="w-full md:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 hover:text-slate-900 font-black px-6 py-3 rounded-lg shadow-lg hover:shadow-orange-500/20 active:scale-95 transition flex items-center justify-center gap-2 text-sm tracking-wider border border-amber-300/40"
            >
              <Swords className="w-4 h-4 fill-slate-950" />
              <span>戦闘開始！</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 勝利画面
  if (view === 'victory_screen') {
    const accuracy = stats ? stats.accuracy : 0;
    const wpm = stats ? stats.wpm : 0;
    const maxCombo = combo ? combo.maxCombo : 0;

    return (
      <div className="w-full max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center gap-6 shadow-2xl select-none relative overflow-hidden">
        
        {/* 背景の光り輝くエフェクト */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent pointer-events-none" />

        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
          <CheckCircle className="w-10 h-10" />
        </div>

        <div className="flex flex-col gap-1.5 items-center text-center">
          <h1 className="text-3xl font-black text-emerald-400 tracking-wider">VICTORY!</h1>
          <p className="text-sm text-slate-300 font-bold flex flex-wrap justify-center gap-1">
            <span>{lastDefeatedEnemy?.name || 'モンスター'}</span>
            <span className="text-amber-400 font-bold font-mono">Lv.{lastDefeatedEnemy?.level}</span>
            <span>を討伐した！</span>
          </p>
        </div>

        {/* 獲得経験値 */}
        {lastDefeatedEnemy && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full text-xs font-bold text-emerald-300 flex items-center gap-1.5">
            <span>+{formatNumber(lastDefeatedEnemy.expReward)} EXP 獲得！</span>
          </div>
        )}

        {/* 戦闘リザルト統計 */}
        <div className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3.5 my-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">戦闘リザルト</h3>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">タイピング速度</span>
            <span className="font-mono font-extrabold text-slate-100">{wpm} WPM</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">キー入力精度</span>
            <span className="font-mono font-extrabold text-emerald-400">{Math.round(accuracy)}%</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">最大コンボ</span>
            <span className="font-mono font-extrabold text-amber-400">{maxCombo} combo</span>
          </div>
        </div>

        {/* 操作ボタン */}
        <div className="flex flex-col gap-2.5 w-full">
          <button
            onClick={onBackToMenu}
            className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-black py-3 rounded-xl shadow hover:shadow-sky-500/10 transition active:scale-95 flex items-center justify-center gap-2 border border-sky-300/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>メニューへ戻る</span>
          </button>
        </div>
      </div>
    );
  }

  // 敗北画面
  if (view === 'gameover') {
    return (
      <div className="w-full max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center gap-6 shadow-2xl select-none relative overflow-hidden">
        
        <div className="absolute inset-0 bg-gradient-to-b from-rose-500/10 to-transparent pointer-events-none" />

        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500">
          <Skull className="w-10 h-10" />
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="text-3xl font-black text-rose-500 tracking-wider">GAME OVER</h1>
          <p className="text-sm text-slate-300">勇者は力尽きてしまった…</p>
        </div>

        {/* 敗北リザルト統計 */}
        {stats && (
          <div className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3.5 my-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">戦闘リザルト</h3>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">タイピング速度</span>
              <span className="font-mono font-extrabold text-slate-100">{stats.wpm} WPM</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">キー入力精度</span>
              <span className="font-mono font-extrabold text-rose-400">{Math.round(stats.accuracy)}%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">最大コンボ</span>
              <span className="font-mono font-extrabold text-amber-400">{combo?.maxCombo || 0} combo</span>
            </div>
          </div>
        )}

        {/* 操作ボタン */}
        <div className="flex flex-col gap-2.5 w-full">
          <button
            onClick={onStartGame}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black py-3 rounded-xl shadow transition active:scale-95 flex items-center justify-center gap-2 border border-amber-300/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>もう一度挑戦する</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 rounded-xl transition active:scale-95"
          >
            メニューへ戻る
          </button>
        </div>
      </div>
    );
  }

  // レベルアップ画面
  if (view === 'level_up') {
    return (
      <div className="w-full max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center gap-6 shadow-2xl select-none relative overflow-hidden">
        
        {/* レベルアップ光線エフェクト */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none animate-pulse" />

        <div className="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
          <Award className="w-12 h-12" />
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="text-3xl font-black text-amber-400 tracking-widest animate-bounce">LEVEL UP!</h1>
          <p className="text-sm text-slate-300 font-bold font-sans">あなたのレベルが上がりました！</p>
        </div>

        {/* 上昇ステータス */}
        <div className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 my-2">
          <div className="flex items-center justify-between flex-wrap gap-1 text-sm">
            <span className="text-slate-400 font-medium">現在のレベル</span>
            <span className="font-mono text-xl font-bold text-amber-400">Lv.{player.level - 1} → Lv.{player.level}</span>
          </div>
          <div className="h-px bg-slate-800 w-full" />
          <div className="flex items-center justify-between text-sm flex-wrap gap-1">
            <span className="text-slate-400">最大HP</span>
            <span className="font-mono font-bold text-emerald-400">+35 (現在: {formatNumber(player.maxHp)})</span>
          </div>
          <div className="flex items-center justify-between text-sm flex-wrap gap-1">
            <span className="text-slate-400">攻撃力</span>
            <span className="font-mono font-bold text-sky-400">+8 (現在: {formatNumber(player.attackPower)})</span>
          </div>
        </div>

        {/* 操作ボタン */}
        <button
          onClick={onBackToMenu}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black py-3 rounded-xl shadow transition active:scale-95 border border-amber-300/30"
        >
          冒険を続ける
        </button>
      </div>
    );
  }

  return null;
};
