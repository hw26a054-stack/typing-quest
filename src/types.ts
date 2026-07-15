/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WordData {
  id: string;
  kanji: string;      // 表示される漢字や単語 (例: 「寿司」)
  hiragana: string;   // 表示されるひらがな (例: 「すし」)
  romaji: string;     // 入力させるローマ字 (例: "sushi")
  category: string;   // カテゴリ (例: "食べ物", "冒険")
}

export interface Enemy {
  id: string;
  name: string;
  level: number;       // 敵のレベル (討伐するごとに1ずつ上がる)
  maxHp: number;
  hp: number;
  attackPower: number;
  expReward: number;
  color: string;       // Tailwindのカラークラスやグラデーション用
  svgType: 'slime' | 'goblin' | 'skeleton' | 'ghost' | 'golem' | 'vampire' | 'dragon' | 'demon';
  attackInterval: number; // 秒単位。この時間ごとに入力していないと攻撃を受ける
  description: string;
}

export interface Player {
  level: number;
  hp: number;
  maxHp: number;
  exp: number;
  maxExp: number;
  attackPower: number;
}

export type GameState = 'menu' | 'playing' | 'victory_screen' | 'gameover' | 'level_up';

export interface ComboState {
  count: number;
  maxCombo: number;
}

export interface TypingStats {
  correctKeys: number;
  missKeys: number;
  totalKeys: number;
  startTime: number | null;
  wpm: number;
  accuracy: number;
}

export interface DamageNumber {
  id: string;
  value: number;
  isPlayer: boolean; // trueならプレイヤーが敵に与えた、falseなら敵がプレイヤーに与えた
  isMiss?: boolean;
  x: number;
  y: number;
}
