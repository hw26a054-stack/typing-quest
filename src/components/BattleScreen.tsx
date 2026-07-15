/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Enemy, Player, DamageNumber } from '../types';
import { Shield, Swords, Star, Volume2, VolumeX } from 'lucide-react';

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return String(num);
};

interface BattleScreenProps {
  enemy: Enemy;
  player: Player;
  isEnemyAttacking: boolean;
  isPlayerAttacking: boolean;
  damageNumbers: DamageNumber[];
  isMuted: boolean;
  onToggleMute: () => void;
  comboCount: number;
}

export const BattleScreen: React.FC<BattleScreenProps> = ({
  enemy,
  player,
  isEnemyAttacking,
  isPlayerAttacking,
  damageNumbers,
  isMuted,
  onToggleMute,
  comboCount,
}) => {
  // 敵の残りHP率
  const enemyHpPercentage = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
  // プレイヤーの残りHP率
  const playerHpPercentage = Math.max(0, (player.hp / player.maxHp) * 100);

  // 敵のSVGを描画
  const renderEnemySVG = () => {
    switch (enemy.svgType) {
      case 'slime':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            {/* スライムの体 */}
            <path
              d="M 15,80 C 10,65 15,35 50,30 C 85,35 90,65 85,80 C 80,90 20,90 15,80 Z"
              fill="url(#slimeGrad)"
            />
            {/* ハイライト */}
            <ellipse cx="35" cy="45" rx="10" ry="5" fill="#ffffff" opacity="0.3" transform="rotate(-15, 35, 45)" />
            {/* 目 */}
            <circle cx="40" cy="55" r="4" fill="#1e293b" />
            <circle cx="60" cy="55" r="4" fill="#1e293b" />
            <circle cx="39" cy="53" r="1.5" fill="#ffffff" />
            <circle cx="59" cy="53" r="1.5" fill="#ffffff" />
            {/* 口（にっこり） */}
            <path d="M 46,65 Q 50,70 54,65" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* ほっぺ */}
            <circle cx="34" cy="60" r="3" fill="#f43f5e" opacity="0.4" />
            <circle cx="66" cy="60" r="3" fill="#f43f5e" opacity="0.4" />

            <defs>
              <radialGradient id="slimeGrad" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </radialGradient>
            </defs>
          </svg>
        );

      case 'goblin':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            <defs>
              <linearGradient id="goblinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
            </defs>
            {/* 耳 (左) */}
            <path d="M 30,35 C 10,25 5,45 25,48 Z" fill="url(#goblinGrad)" stroke="#14532d" strokeWidth="1.5" />
            {/* 耳 (右) */}
            <path d="M 70,35 C 90,25 95,45 75,48 Z" fill="url(#goblinGrad)" stroke="#14532d" strokeWidth="1.5" />
            {/* 顔 */}
            <ellipse cx="50" cy="50" rx="25" ry="20" fill="url(#goblinGrad)" stroke="#14532d" strokeWidth="1.5" />
            {/* 怒り目 */}
            <path d="M 35,42 Q 42,48 45,44" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 65,42 Q 58,48 55,44" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="41" cy="48" r="3" fill="#ef4444" />
            <circle cx="59" cy="48" r="3" fill="#ef4444" />
            {/* 鼻 */}
            <path d="M 50,48 L 47,56 L 53,56 Z" fill="#166534" />
            {/* 意地悪な口 */}
            <path d="M 40,62 Q 50,68 60,59" stroke="#14532d" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* キバ */}
            <polygon points="43,62 45,67 47,62" fill="#ffffff" />
            <polygon points="57,60 55,65 53,60" fill="#ffffff" />
          </svg>
        );

      case 'skeleton':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            {/* 闇のオーラ */}
            <circle cx="50" cy="50" r="38" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="5,5" opacity="0.5" className="animate-spin" style={{ animationDuration: '8s' }} />
            {/* 頭蓋骨 */}
            <path
              d="M 30,45 C 30,25 70,25 70,45 C 70,55 62,58 62,68 C 62,72 38,72 38,68 C 38,58 30,55 30,45 Z"
              fill="#f1f5f9"
              stroke="#64748b"
              strokeWidth="2"
            />
            {/* うつろな目穴 */}
            <ellipse cx="42" cy="45" rx="6" ry="8" fill="#0f172a" />
            <ellipse cx="58" cy="45" rx="6" ry="8" fill="#0f172a" />
            {/* 怪しく光る瞳 */}
            <circle cx="42" cy="45" r="2.5" fill="#d946ef" />
            <circle cx="58" cy="45" r="2.5" fill="#d946ef" />
            {/* 鼻の穴 */}
            <polygon points="50,52 48,57 52,57" fill="#0f172a" />
            {/* 歯の噛み合わせ */}
            <path d="M 44,65 L 56,65" stroke="#64748b" strokeWidth="2" />
            <path d="M 46,61 L 46,69 M 50,61 L 50,69 M 54,61 L 54,69" stroke="#64748b" strokeWidth="1.5" />
          </svg>
        );

      case 'ghost':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            <defs>
              <linearGradient id="ghostGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
            {/* 浮遊する魂のエフェクト */}
            <circle cx="25" cy="30" r="3" fill="#e9d5ff" opacity="0.6" className="animate-pulse" />
            <circle cx="75" cy="40" r="4" fill="#c084fc" opacity="0.4" className="animate-ping" style={{ animationDuration: '2s' }} />
            {/* ゴーストの体 */}
            <path
              d="M 50,20 C 30,20 25,40 25,60 C 25,75 32,75 38,70 C 44,65 46,75 52,70 C 58,65 62,75 68,70 C 74,75 75,70 75,60 C 75,40 70,20 50,20 Z"
              fill="url(#ghostGrad)"
              stroke="#312e81"
              strokeWidth="1.5"
              opacity="0.85"
            />
            {/* 手（左） */}
            <path d="M 28,52 Q 15,55 22,62" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* 手（右） */}
            <path d="M 72,52 Q 85,55 78,62" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* 怪しく燃える青い目 */}
            <ellipse cx="42" cy="45" rx="5" ry="7" fill="#0f172a" />
            <ellipse cx="58" cy="45" rx="5" ry="7" fill="#0f172a" />
            <circle cx="43" cy="45" r="2" fill="#38bdf8" />
            <circle cx="57" cy="45" r="2" fill="#38bdf8" />
            {/* いたずらな口 */}
            <path d="M 45,56 Q 50,62 55,56" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'golem':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            <defs>
              <linearGradient id="golemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#78716c" />
                <stop offset="100%" stopColor="#292524" />
              </linearGradient>
            </defs>
            {/* ゴツゴツした肩・体の一部 */}
            <path d="M 20,70 L 80,70 L 70,85 L 30,85 Z" fill="#44403c" stroke="#1c1917" strokeWidth="2" />
            {/* 頭部（角張った石のブロック） */}
            <path
              d="M 30,30 L 70,30 L 75,65 L 65,72 L 35,72 L 25,65 Z"
              fill="url(#golemGrad)"
              stroke="#1c1917"
              strokeWidth="2.5"
            />
            {/* 岩のひび割れディテール */}
            <path d="M 32,35 L 42,42 L 38,48" stroke="#1c1917" strokeWidth="1.5" fill="none" />
            <path d="M 68,55 L 60,50 L 64,42" stroke="#1c1917" strokeWidth="1.5" fill="none" />
            {/* 光るライン状の目（モノアイ、もしくは鋭い並行の細長い光） */}
            <rect x="35" y="44" width="30" height="5" rx="2" fill="#0f172a" />
            <rect x="44" y="45" width="12" height="3" rx="1.5" fill="#f97316" className="animate-pulse" />
            {/* 口（頑丈な一文字、あるいは無言の裂け目） */}
            <path d="M 40,62 L 60,62" stroke="#1c1917" strokeWidth="3.5" strokeLinecap="square" />
          </svg>
        );

      case 'vampire':
        return (
          <svg viewBox="0 0 100 100" className="w-40 h-40 drop-shadow-xl select-none">
            <defs>
              <linearGradient id="vampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="100%" stopColor="#180000" />
              </linearGradient>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            {/* マント・襟（背景の赤い立ち襟） */}
            <path
              d="M 50,75 L 20,40 Q 25,30 35,38 L 50,60 L 65,38 Q 75,30 80,40 Z"
              fill="#991b1b"
              stroke="#450a0a"
              strokeWidth="1.5"
            />
            {/* マントの外側（黒い布地） */}
            <path d="M 22,65 Q 10,85 25,90 L 75,90 Q 90,85 78,65 Z" fill="#0f172a" />
            {/* 青白い美形な顔 */}
            <path
              d="M 35,38 C 35,25 65,25 65,38 C 65,52 60,65 50,72 C 40,65 35,52 35,38 Z"
              fill="url(#skinGrad)"
              stroke="#334155"
              strokeWidth="1.5"
            />
            {/* 特徴的な生え際と髪 */}
            <path d="M 34,35 Q 50,45 50,32 Q 50,45 66,35 Q 65,22 50,22 Q 35,22 34,35 Z" fill="#020617" />
            <path d="M 33,35 L 28,45 L 34,42" fill="#020617" />
            <path d="M 67,35 L 72,45 L 66,42" fill="#020617" />
            {/* 冷酷な赤い瞳 */}
            <path d="M 38,44 Q 44,40 46,45" stroke="#020617" strokeWidth="2.5" fill="none" />
            <path d="M 62,44 Q 56,40 54,45" stroke="#020617" strokeWidth="2.5" fill="none" />
            <circle cx="42" cy="48" r="3.5" fill="#dc2626" />
            <circle cx="58" cy="48" r="3.5" fill="#dc2626" />
            <circle cx="43" cy="47" r="1" fill="#ffffff" />
            <circle cx="57" cy="47" r="1" fill="#ffffff" />
            {/* 口元と牙 */}
            <path d="M 44,59 Q 50,62 56,59" stroke="#991b1b" strokeWidth="1.5" fill="none" />
            <polygon points="45,59 47,64 48,59" fill="#ffffff" />
            <polygon points="55,59 53,64 52,59" fill="#ffffff" />
          </svg>
        );

      case 'dragon':
        return (
          <svg viewBox="0 0 100 100" className="w-44 h-44 drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="dragonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#b91c1c" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="hornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
              <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            {/* 火の粉・炎のエフェクト (背景) */}
            <circle cx="20" cy="50" r="2" fill="#f59e0b" className="animate-ping" style={{ animationDuration: '1.5s' }} />
            <circle cx="80" cy="45" r="3" fill="#ef4444" className="animate-pulse" style={{ animationDuration: '2s' }} />
            
            {/* 迫力のある巨大な翼 (左) */}
            <path 
              d="M 35,45 C 5,25 -5,55 18,70 C 28,60 30,52 35,45 Z" 
              fill="url(#wingGrad)" 
              stroke="#450a0a" 
              strokeWidth="1.5" 
            />
            {/* 翼の骨格ディテール (左) */}
            <path d="M 35,45 Q 12,38 18,70 M 35,45 Q 8,48 10,60" stroke="#ef4444" strokeWidth="1" opacity="0.6" fill="none" />

            {/* 迫力のある巨大な翼 (右) */}
            <path 
              d="M 65,45 C 95,25 105,55 82,70 C 72,60 70,52 65,45 Z" 
              fill="url(#wingGrad)" 
              stroke="#450a0a" 
              strokeWidth="1.5" 
            />
            {/* 翼の骨格ディテール (右) */}
            <path d="M 65,45 Q 88,38 82,70 M 65,45 Q 92,48 90,60" stroke="#ef4444" strokeWidth="1" opacity="0.6" fill="none" />

            {/* 背中のトゲ (左右) */}
            <polygon points="26,45 20,40 30,48" fill="#ca8a04" stroke="#450a0a" strokeWidth="1" />
            <polygon points="74,45 80,40 70,48" fill="#ca8a04" stroke="#450a0a" strokeWidth="1" />

            {/* 鋭いツノ (左) - 多層構造に */}
            <path d="M 38,28 Q 20,2 12,18 Q 24,24 35,32 Z" fill="url(#hornGrad)" stroke="#78350f" strokeWidth="1.5" />
            <path d="M 38,28 Q 23,8 18,20" stroke="#78350f" strokeWidth="1" fill="none" opacity="0.5" />

            {/* 鋭いツノ (右) */}
            <path d="M 62,28 Q 80,2 88,18 Q 76,24 65,32 Z" fill="url(#hornGrad)" stroke="#78350f" strokeWidth="1.5" />
            <path d="M 62,28 Q 77,8 82,20" stroke="#78350f" strokeWidth="1" fill="none" opacity="0.5" />

            {/* 頭部（トカゲ/ドラゴンらしい鋭い輪郭、頬のトゲ、顎のライン） */}
            <path
              d="M 30,32 C 30,22 70,22 70,32 C 70,42 78,50 72,65 C 68,74 58,82 50,85 C 42,82 32,74 28,65 C 22,50 30,42 30,32 Z"
              fill="url(#dragonGrad)"
              stroke="#450a0a"
              strokeWidth="2"
            />

            {/* 頬のトゲ(左/右) */}
            <polygon points="28,52 18,54 28,58" fill="#ca8a04" stroke="#450a0a" strokeWidth="1" />
            <polygon points="72,52 82,54 72,58" fill="#ca8a04" stroke="#450a0a" strokeWidth="1" />

            {/* 額の紋章 */}
            <polygon points="50,28 47,38 50,44 53,38" fill="#ca8a04" stroke="#78350f" strokeWidth="1" />
            <line x1="50" y1="28" x2="50" y2="44" stroke="#78350f" strokeWidth="1" />

            {/* 怒る黄色い燃え盛る目（鋭い目つき、炎のようなオーラ） */}
            {/* 目元のキレ傷・シャープな目蓋 */}
            <path d="M 34,42 L 48,46" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" />
            <path d="M 66,42 L 52,46" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" />
            
            {/* 鋭い金色の瞳 */}
            <polygon points="35,44 47,47 44,54 36,50" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
            <polygon points="65,44 53,47 56,54 64,50" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
            
            {/* 縦のスリット状の瞳孔 */}
            <polygon points="41,45 42,45 40,53 39,53" fill="#000000" />
            <polygon points="59,45 58,45 60,53 61,53" fill="#000000" />
            
            {/* 瞳の光（不気味な輝き） */}
            <circle cx="43" cy="48" r="1" fill="#ffffff" />
            <circle cx="57" cy="48" r="1" fill="#ffffff" />

            {/* 鼻筋 */}
            <path d="M 47,55 L 50,62 L 53,55" stroke="#450a0a" strokeWidth="1.5" fill="none" />
            <ellipse cx="46" cy="65" rx="1.5" ry="2" fill="#1a0202" />
            <ellipse cx="54" cy="65" rx="1.5" ry="2" fill="#1a0202" />

            {/* 凶悪な牙の並ぶ大きな口 */}
            <path d="M 36,68 Q 50,72 64,68" stroke="#450a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* 上の牙 (3本) */}
            <polygon points="40,68 42,75 44,69" fill="#f1f5f9" />
            <polygon points="50,69 50,77 51,69" fill="#f1f5f9" />
            <polygon points="60,68 58,75 56,69" fill="#f1f5f9" />
            {/* 下の牙 (2本) */}
            <polygon points="45,71 47,65 49,71" fill="#f1f5f9" />
            <polygon points="55,71 53,65 51,71" fill="#f1f5f9" />
            
            {/* 口元の迫力ある傷跡 */}
            <path d="M 33,65 L 30,72" stroke="#450a0a" strokeWidth="1.5" />
          </svg>
        );

      case 'demon':
        return (
          <svg viewBox="0 0 100 100" className="w-48 h-48 drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="demonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="40%" stopColor="#311042" />
                <stop offset="80%" stopColor="#581c87" />
                <stop offset="100%" stopColor="#701a75" />
              </linearGradient>
              <linearGradient id="demonHornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="60%" stopColor="#9f1239" />
                <stop offset="100%" stopColor="#4c0519" />
              </linearGradient>
              <linearGradient id="armorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b0764" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            {/* 禍々しい闇の魔法陣（背景のオーラ・エフェクト、より複雑に回転・脈動するようなイメージ） */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="#f472b6" strokeWidth="0.75" strokeDasharray="5 3" opacity="0.25" className="animate-spin" style={{ animationDuration: '20s' }} />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="15 8" opacity="0.2" className="animate-pulse" style={{ animationDuration: '3s' }} />
            <polygon points="50,8 15,68 85,68" fill="none" stroke="#f472b6" strokeWidth="0.5" opacity="0.15" />
            <polygon points="50,92 15,32 85,32" fill="none" stroke="#f472b6" strokeWidth="0.5" opacity="0.15" />

            {/* 鋭い巨大な肩当て（鎧）- 魔王としての威厳 */}
            <path d="M 12,70 L 30,55 L 40,75 L 20,88 Z" fill="url(#armorGrad)" stroke="#1e1b4b" strokeWidth="1.5" />
            <polygon points="12,70 5,65 18,65" fill="#f43f5e" />
            
            <path d="M 88,70 L 70,55 L 60,75 L 80,88 Z" fill="url(#armorGrad)" stroke="#1e1b4b" strokeWidth="1.5" />
            <polygon points="88,70 95,65 82,65" fill="#f43f5e" />

            {/* 禍々しくねじれた角 (左) - 巨大かつ凶悪に */}
            <path 
              d="M 32,25 Q 12,-10 2,15 Q 16,18 26,28 Z" 
              fill="url(#demonHornGrad)" 
              stroke="#500724" 
              strokeWidth="2" 
            />
            {/* 角の横筋・テクスチャ */}
            <path d="M 22,14 Q 15,8 8,14" stroke="#500724" strokeWidth="1.2" fill="none" opacity="0.4" />
            <path d="M 26,20 Q 18,14 12,20" stroke="#500724" strokeWidth="1.2" fill="none" opacity="0.4" />

            {/* 禍々しくねじれた角 (右) */}
            <path 
              d="M 68,25 Q 88,-10 98,15 Q 84,18 74,28 Z" 
              fill="url(#demonHornGrad)" 
              stroke="#500724" 
              strokeWidth="2" 
            />
            <path d="M 78,14 Q 85,8 92,14" stroke="#500724" strokeWidth="1.2" fill="none" opacity="0.4" />
            <path d="M 74,20 Q 82,14 88,20" stroke="#500724" strokeWidth="1.2" fill="none" opacity="0.4" />

            {/* 堕天の王冠 */}
            <polygon points="38,24 50,5 62,24 50,18" fill="#eab308" stroke="#713f12" strokeWidth="1.5" />
            <polygon points="44,22 50,11 56,22 50,19" fill="#f43f5e" />
            <circle cx="50" cy="5" r="2.5" fill="#ef4444" className="animate-pulse" />

            {/* 邪悪極まりない顔 */}
            <path
              d="M 26,30 C 26,18 74,18 74,30 C 74,52 78,72 50,86 C 22,72 26,52 26,30 Z"
              fill="url(#demonGrad)"
              stroke="#1e1b4b"
              strokeWidth="2.5"
            />

            {/* 額の第三の邪眼 (魔王の紋章) */}
            <polygon points="50,24 45,30 50,36 55,30" fill="#0f172a" stroke="#f43f5e" strokeWidth="1" />
            <circle cx="50" cy="30" r="2" fill="#ef4444" className="animate-pulse" />

            {/* 赤く冷酷に燃え上がる目 */}
            {/* 鋭く切れ上がった眉・目蓋 */}
            <path d="M 32,42 Q 42,39 46,44" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 68,42 Q 58,39 54,44" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            
            {/* 輝く真紅の瞳孔 */}
            <ellipse cx="40" cy="49" rx="6" ry="5" fill="#1e1b4b" />
            <ellipse cx="60" cy="49" rx="6" ry="5" fill="#1e1b4b" />
            
            <circle cx="40" cy="49" r="2.5" fill="#f43f5e" />
            <circle cx="60" cy="49" r="2.5" fill="#f43f5e" />
            
            {/* 瞳のハイライト (不気味に輝く白い光) */}
            <circle cx="39" cy="48" r="1" fill="#ffffff" />
            <circle cx="59" cy="48" r="1" fill="#ffffff" />
            
            {/* 目の下に施された暗黒の紋様(涙線に沿った邪悪なペイント) */}
            <path d="M 36,52 L 32,58 L 38,56" stroke="#f43f5e" strokeWidth="1.2" fill="none" />
            <path d="M 64,52 L 68,58 L 62,56" stroke="#f43f5e" strokeWidth="1.2" fill="none" />

            {/* 禍々しい鼻筋と冷酷に歪んだ口 */}
            <path d="M 47,56 L 50,63 L 53,56" stroke="#1e1b4b" strokeWidth="1.5" fill="none" />
            
            {/* 牙の生えた残忍な口元 */}
            <path d="M 38,68 Q 50,71 62,68" stroke="#3b0764" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            
            {/* 鋭利な牙 */}
            <polygon points="41,68 43,74 45,69" fill="#f8fafc" />
            <polygon points="59,68 57,74 55,69" fill="#f8fafc" />
            <polygon points="48,70 50,65 52,70" fill="#f8fafc" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col items-center gap-4 overflow-hidden shadow-xl">
      
      {/* 背景エフェクト（プレイヤー攻撃時） */}
      <AnimatePresence>
        {isPlayerAttacking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-sky-500/20 pointer-events-none z-10"
          />
        )}
        {isEnemyAttacking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-rose-500/30 pointer-events-none z-10 animate-shake"
          />
        )}
      </AnimatePresence>

      {/* サウンドオン/オフ & 現在のコンボ */}
      <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
        {comboCount > 2 && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [1, 1.2, 1], opacity: 1 }}
            key={comboCount}
            className="bg-amber-500/90 text-slate-900 font-bold px-2 py-0.5 rounded-full text-[10px] tracking-wider shadow flex items-center gap-1 border border-amber-300"
          >
            <Star className="w-3 h-3 fill-slate-900" />
            <span>{comboCount} COMBO!</span>
          </motion.div>
        )}
        <button
          onClick={onToggleMute}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition shadow"
          title={isMuted ? 'ミュート解除' : 'ミュート'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>
      </div>

      {/* 敵モンスターの表示 (上部) */}
      <div className="w-full flex flex-col items-center gap-3 z-10 mt-2">
        {/* モンスター名とHP */}
        <div className="w-full text-center flex flex-col items-center gap-1 px-8">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span className="px-1.5 py-0.5 rounded text-[9px] bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold shrink-0">
              敵モンスター
            </span>
            <h3 className="font-bold text-lg text-rose-400 tracking-wide flex items-center gap-1 flex-wrap justify-center">
              <span>{enemy.name}</span>
              <span className={`text-amber-400 font-black font-mono shrink-0 leading-none ${enemy.level >= 1000 ? 'text-[10px]' : 'text-xs'}`}>
                Lv.{enemy.level}
              </span>
            </h3>
          </div>
          <p className="text-[11px] text-slate-400 max-w-xs">{enemy.description}</p>
        </div>

        {/* 敵の画像（SVG）とアニメーション */}
        <div className="relative flex items-center justify-center py-2 w-full h-40">
          {/* ダメージエフェクト用フラッシュ */}
          <AnimatePresence>
            {isPlayerAttacking && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.3, 1.1], opacity: [0, 0.7, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute w-36 h-36 rounded-full bg-sky-300/35 blur-xl pointer-events-none z-10"
              />
            )}
          </AnimatePresence>

          {/* 敵キャラクター本体 */}
          <motion.div
            animate={
              isPlayerAttacking
                ? {
                    x: [0, -12, 10, -6, 4, 0],
                    rotate: [0, -8, 6, -4, 2, 0],
                    scale: [1, 0.92, 1.03, 1],
                  }
                : isEnemyAttacking
                ? {
                    y: [0, -20, 12, 0],
                    scale: [1, 1.1, 0.96, 1],
                  }
                : {
                    // 通常時: ふわふわ呼吸
                    y: [0, -6, 0],
                    scaleY: [1, 1.02, 1],
                  }
            }
            transition={
              isPlayerAttacking || isEnemyAttacking
                ? { duration: 0.4, ease: 'easeInOut' }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className={`flex items-center justify-center transition-colors duration-300 ${
              isPlayerAttacking ? 'brightness-150 contrast-125' : ''
            }`}
          >
            {renderEnemySVG()}
          </motion.div>

          {/* ダメージポップアップのレンダリング */}
          <AnimatePresence>
            {damageNumbers.map((damage) => (
              <motion.div
                key={damage.id}
                initial={{ opacity: 0, y: damage.y - 10, scale: 0.4 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: damage.y - 70,
                  scale: damage.isMiss ? [1, 1.1, 1] : [1, 1.4, 1.1],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className={`absolute font-black text-xl tracking-wider select-none z-30 pointer-events-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] ${
                  damage.isMiss
                    ? 'text-slate-400 font-bold'
                    : damage.isPlayer
                    ? 'text-amber-400 font-black'
                    : 'text-rose-500 font-bold'
                }`}
                style={{ left: `${damage.x}%` }}
              >
                {damage.isMiss ? 'MISS!' : damage.isPlayer ? `-${formatNumber(damage.value)}` : `-${formatNumber(damage.value)}`}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* 敵のHPバー */}
        <div className="w-full bg-slate-800/40 rounded-xl p-3 border border-slate-700/30">
          <div className="flex justify-between items-center text-xs mb-1 flex-wrap gap-x-2">
            <span className="text-slate-400 font-medium">敵のHP</span>
            <span className="font-mono font-semibold text-slate-200 text-[11px] sm:text-xs">
              {formatNumber(enemy.hp)} / {formatNumber(enemy.maxHp)}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80 p-0.5">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${
                enemyHpPercentage > 50
                  ? 'from-rose-500 to-amber-500'
                  : 'from-rose-600 to-rose-400 animate-pulse'
              }`}
              initial={{ width: '100%' }}
              animate={{ width: `${enemyHpPercentage}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>
      </div>

      {/* VSマーク (中間仕切り) */}
      <div className="flex items-center gap-3 w-full my-1 justify-center">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-slate-700" />
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shadow-md">
          <span className="text-slate-500 text-xs font-black italic tracking-wider">VS</span>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-slate-700" />
      </div>

      {/* プレイヤーのステータス (下部) */}
      <div className="w-full flex flex-col gap-2.5 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-400 font-bold text-xs">
            Lv
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-1.5 flex-wrap">
              <span>勇者 (あなた)</span>
              <span className={`text-sky-400 font-semibold shrink-0 font-mono leading-none ${player.level >= 1000 ? 'text-[10px]' : 'text-xs'}`}>
                Lv.{player.level}
              </span>
            </h3>
            {/* 経験値バー */}
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-0.5">
              <div
                className="h-full bg-sky-400 transition-all duration-300"
                style={{ width: `${(player.exp / player.maxExp) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-700/30">
          <div className="flex justify-between items-center text-xs mb-1 flex-wrap gap-x-2">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> HP
            </span>
            <span className="font-mono font-semibold text-slate-200 text-[11px] sm:text-xs">
              {formatNumber(player.hp)} / {formatNumber(player.maxHp)}
            </span>
          </div>
          {/* HPバー */}
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80 p-0.5">
            <motion.div
              className={`h-full rounded-full ${
                playerHpPercentage > 50
                  ? 'bg-emerald-500'
                  : playerHpPercentage > 20
                  ? 'bg-amber-500'
                  : 'bg-rose-500 animate-pulse'
              }`}
              initial={{ width: '100%' }}
              animate={{ width: `${playerHpPercentage}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px] text-slate-400">
            <div className="bg-slate-900/40 p-1.5 rounded-lg border border-slate-700/30 flex items-center gap-1 justify-between flex-wrap">
              <div className="flex items-center gap-1">
                <Swords className="w-3 h-3 text-sky-400 shrink-0" />
                <span>攻撃力:</span>
              </div>
              <strong className="text-slate-200 font-mono text-[10px] sm:text-[11px]">{formatNumber(player.attackPower)}</strong>
            </div>
            <div className="bg-slate-900/40 p-1.5 rounded-lg border border-slate-700/30 flex items-center justify-between flex-wrap gap-1">
              <span>EXP:</span>
              <span className="text-slate-200 font-mono text-[10px] sm:text-[11px] truncate">{formatNumber(player.exp)}/{formatNumber(player.maxExp)}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
