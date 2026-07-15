/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WordData, Enemy, Player, GameState, TypingStats, ComboState, DamageNumber } from './types';
import { getWordsForEnemy } from './data/words';
import { soundEffects } from './utils/audio';
import { BattleScreen } from './components/BattleScreen';
import { TypingInput } from './components/TypingInput';
import { Keyboard } from './components/Keyboard';
import { StatsPanel } from './components/StatsPanel';
import { Menu } from './components/Menu';
import { Swords, RefreshCw, Volume2, VolumeX, Sparkles } from 'lucide-react';

const INITIAL_ENEMIES: Enemy[] = [
  {
    id: 'e1',
    name: 'ブループル',
    level: 1,
    maxHp: 380,
    hp: 380,
    attackPower: 10,
    expReward: 45,
    color: 'from-sky-400 to-sky-600',
    svgType: 'slime',
    attackInterval: 10,
    description: 'ゼリーのようにプルプル震える水のスライム。動きが遅く、タイピング初心者向け。',
  },
  {
    id: 'e2',
    name: 'ガブ',
    level: 1,
    maxHp: 800,
    hp: 800,
    attackPower: 18,
    expReward: 90,
    color: 'from-emerald-500 to-emerald-700',
    svgType: 'goblin',
    attackInterval: 9,
    description: 'すばしっこくて意地悪な森の小鬼。少し早めのタイピングが必要。',
  },
  {
    id: 'e3',
    name: 'ボーンナイト',
    level: 1,
    maxHp: 1500,
    hp: 1500,
    attackPower: 30,
    expReward: 150,
    color: 'from-slate-300 to-slate-500',
    svgType: 'skeleton',
    attackInterval: 8,
    description: 'かつて命を落とした戦士の骸骨。強力な一撃を繰り出してくる。',
  },
  {
    id: 'e4',
    name: 'ファントム',
    level: 1,
    maxHp: 1800,
    hp: 1800,
    attackPower: 36,
    expReward: 180,
    color: 'from-purple-400 to-indigo-600',
    svgType: 'ghost',
    attackInterval: 7.5,
    description: '薄暗い迷宮を彷徨う怨霊。物理的な攻撃が効きにくく、高速で忍び寄る。',
  },
  {
    id: 'e5',
    name: 'ゴーレム',
    level: 1,
    maxHp: 2200,
    hp: 2200,
    attackPower: 42,
    expReward: 210,
    color: 'from-amber-600 to-stone-800',
    svgType: 'golem',
    attackInterval: 7.2,
    description: '古代の魔力によって動き出した石像。非常に高い耐久力と重い一撃を持つ。',
  },
  {
    id: 'e6',
    name: 'ヴァンパイア',
    level: 1,
    maxHp: 2600,
    hp: 2600,
    attackPower: 48,
    expReward: 240,
    color: 'from-red-600 via-rose-950 to-neutral-900',
    svgType: 'vampire',
    attackInterval: 6.8,
    description: '闇夜を支配する吸血鬼の貴族。優雅だが冷酷で、瞬く間に対象を切り裂く。',
  },
  {
    id: 'e7',
    name: 'ドラゴン',
    level: 1,
    maxHp: 3000,
    hp: 3000,
    attackPower: 55,
    expReward: 270,
    color: 'from-rose-500 to-rose-700',
    svgType: 'dragon',
    attackInterval: 6.5,
    description: '火山地帯を支配する炎の竜。凄まじい耐久力を持ち、攻撃までの時間が短い。',
  },
  {
    id: 'e8',
    name: '冥王サタン',
    level: 1,
    maxHp: 7000,
    hp: 7000,
    attackPower: 90,
    expReward: 480,
    color: 'from-indigo-900 via-purple-900 to-fuchsia-900',
    svgType: 'demon',
    attackInterval: 6,
    description: '闇の世界から降臨した魔界の王。タイピングの極みに達した者のみが倒せる最強のボス。',
  },
];

// 敵のレベルに応じたステータス（HP・攻撃力・獲得経験値）計算
export const getScaledEnemy = (baseEnemy: Enemy, level: number): Enemy => {
  const multiplier = Math.pow(1.1, level - 1);
  const maxHp = Math.round(baseEnemy.maxHp * multiplier);
  const attackPower = Math.round(baseEnemy.attackPower * multiplier);
  
  // 強い敵（ベースの獲得経験値が多い敵）ほど、レベル上昇時の経験値増加割合（成長率）が高くなるように設計
  const expGrowthRate = 1.1 + (baseEnemy.expReward / 1500); 
  const expMultiplier = Math.pow(expGrowthRate, level - 1);
  const expReward = Math.round(baseEnemy.expReward * expMultiplier);

  return {
    ...baseEnemy,
    level,
    maxHp,
    hp: maxHp,
    attackPower,
    expReward,
  };
};

const INITIAL_PLAYER: Player = {
  level: 1,
  hp: 100,
  maxHp: 100,
  exp: 0,
  maxExp: 67,
  attackPower: 10,
};

export default function App() {
  // --- ゲームの状態 ---
  const [gameState, setGameState] = useState<GameState>('menu');
  const [difficulty, setDifficulty] = useState<'easy' | 'hard'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('game_difficulty');
      return saved === 'hard' ? 'hard' : 'easy';
    }
    return 'easy';
  });

  const handleSelectDifficulty = (diff: 'easy' | 'hard') => {
    setDifficulty(diff);
    localStorage.setItem('game_difficulty', diff);
  };

  const [enemies, setEnemies] = useState<Enemy[]>(() => {
    if (typeof window !== 'undefined') {
      return INITIAL_ENEMIES.map(enemy => {
        const savedLvl = localStorage.getItem(`enemy_level_${enemy.id}`);
        const lvl = savedLvl ? parseInt(savedLvl, 10) : 1;
        return getScaledEnemy(enemy, lvl);
      });
    }
    return INITIAL_ENEMIES;
  });
  const [selectedEnemyId, setSelectedEnemyId] = useState<string>('e1');
  const [player, setPlayer] = useState<Player>(INITIAL_PLAYER);

  // --- 現在のバトル状態 ---
  const [currentEnemy, setCurrentEnemy] = useState<Enemy>(() => {
    if (typeof window !== 'undefined') {
      const savedLvl = localStorage.getItem(`enemy_level_${INITIAL_ENEMIES[0].id}`);
      const lvl = savedLvl ? parseInt(savedLvl, 10) : 1;
      return getScaledEnemy(INITIAL_ENEMIES[0], lvl);
    }
    return INITIAL_ENEMIES[0];
  });
  const [shuffledWords, setShuffledWords] = useState<WordData[]>([]);
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [typedIndex, setTypedIndex] = useState<number>(0);

  // --- 統計 ＆ コンボ ---
  const [stats, setStats] = useState<TypingStats>({
    correctKeys: 0,
    missKeys: 0,
    totalKeys: 0,
    startTime: null,
    wpm: 0,
    accuracy: 100,
  });
  const [combo, setCombo] = useState<ComboState>({ count: 0, maxCombo: 0 });

  // --- 視覚的エフェクト ---
  const [damageNumbers, setDamageNumbers] = useState<DamageNumber[]>([]);
  const [isPlayerAttacking, setIsPlayerAttacking] = useState<boolean>(false);
  const [isEnemyAttacking, setIsEnemyAttacking] = useState<boolean>(false);
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  // --- 攻撃ゲージ (タイマー) ---
  const [timeRemainingPercent, setTimeRemainingPercent] = useState<number>(100);

  // --- レファレンス ---
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const statsRef = useRef<TypingStats>(stats);
  const comboRef = useRef<ComboState>(combo);
  const playerRef = useRef<Player>(player);
  const enemyRef = useRef<Enemy>(currentEnemy);
  const wordIndexRef = useRef<number>(wordIndex);
  const wordsRef = useRef<WordData[]>(shuffledWords);
  const typedIndexRef = useRef<number>(typedIndex);

  // レファレンスを常に最新の状態に同期
  useEffect(() => { statsRef.current = stats; }, [stats]);
  useEffect(() => { comboRef.current = combo; }, [combo]);
  useEffect(() => { playerRef.current = player; }, [player]);
  useEffect(() => { enemyRef.current = currentEnemy; }, [currentEnemy]);
  useEffect(() => { wordIndexRef.current = wordIndex; }, [wordIndex]);
  useEffect(() => { wordsRef.current = shuffledWords; }, [shuffledWords]);
  useEffect(() => { typedIndexRef.current = typedIndex; }, [typedIndex]);

  // ローカルストレージからハイスコアとレベルを復元
  useEffect(() => {
    const savedLevel = localStorage.getItem('player_level');
    const savedExp = localStorage.getItem('player_exp');
    if (savedLevel && savedExp) {
      const lvl = parseInt(savedLevel);
      const xp = parseInt(savedExp);
      const mXp = Math.round((lvl * 100 * 2) / 3);
      const mHp = 100 + (lvl - 1) * 35;
      const atk = 10 + (lvl - 1) * 8;
      setPlayer({
        level: lvl,
        hp: mHp,
        maxHp: mHp,
        exp: xp,
        maxExp: mXp,
        attackPower: atk,
      });
    }
    const muted = localStorage.getItem('game_muted') === 'true';
    setIsMuted(muted);
    if (muted) {
      soundEffects.toggleMute();
    }
  }, []);

  // ミュート切り替え
  const handleToggleMute = useCallback(() => {
    const mutedState = soundEffects.toggleMute();
    setIsMuted(mutedState);
    localStorage.setItem('game_muted', String(mutedState));
  }, []);

  // ダメージ数値を一定時間後に消去するタイマー
  useEffect(() => {
    if (damageNumbers.length > 0) {
      const timer = setTimeout(() => {
        setDamageNumbers((prev) => prev.slice(1));
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [damageNumbers]);

  // 敵の自動攻撃タイマー
  useEffect(() => {
    if (gameState !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = 100; // 0.1秒ごとに減少
    const decrement = (100 / (enemyRef.current.attackInterval * 10)) ; // 100%を interval*10分割

    timerRef.current = setInterval(() => {
      setTimeRemainingPercent((prev) => {
        const next = prev - decrement;
        if (next <= 0) {
          // 敵の攻撃実行
          handleEnemyAttack();
          return 100; // リセット
        }
        return next;
      });
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, currentEnemy.id]);

  // 敵からの攻撃
  const handleEnemyAttack = () => {
    const activeEnemy = enemyRef.current;
    const activePlayer = playerRef.current;

    setIsEnemyAttacking(true);
    setTimeout(() => setIsEnemyAttacking(false), 300);

    // プレイヤーが受けるダメージ（レベル等による軽減はなし）
    const damage = activeEnemy.attackPower;
    const nextHp = Math.max(0, activePlayer.hp - damage);

    // ダメージポップアップ（左側プレイヤー側）
    const newDamage: DamageNumber = {
      id: `dmg-enemy-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      value: damage,
      isPlayer: false,
      x: 15,
      y: 100,
    };
    setDamageNumbers((prev) => [...prev, newDamage]);
    soundEffects.playPlayerHit();

    setPlayer((prev) => ({ ...prev, hp: nextHp }));

    // コンボリセット
    setCombo((prev) => ({ ...prev, count: 0 }));

    if (nextHp <= 0) {
      // 敗北
      setGameState('gameover');
      soundEffects.playGameOver();
    }
  };

  // ゲーム開始の初期化
  const handleStartGame = () => {
    const targetEnemy = enemies.find((e) => e.id === selectedEnemyId) || enemies[0];
    const initialWords = getWordsForEnemy(targetEnemy.svgType, difficulty);
    // 単語シャッフル
    const shuffled = [...initialWords].sort(() => Math.random() - 0.5);

    // 難易度ハードの場合は敵の最大HPを1.35倍、攻撃力を1.15倍にする
    const hpMultiplier = difficulty === 'hard' ? 1.35 : 1.0;
    const atkMultiplier = difficulty === 'hard' ? 1.15 : 1.0;

    setCurrentEnemy({
      ...targetEnemy,
      maxHp: Math.round(targetEnemy.maxHp * hpMultiplier),
      hp: Math.round(targetEnemy.maxHp * hpMultiplier),
      attackPower: Math.round(targetEnemy.attackPower * atkMultiplier),
    });
    setShuffledWords(shuffled);
    setWordIndex(0);
    setTypedIndex(0);
    setTimeRemainingPercent(100);

    // プレイヤーHP全回復して挑む
    setPlayer((prev) => ({ ...prev, hp: prev.maxHp }));

    // 統計リセット
    setStats({
      correctKeys: 0,
      missKeys: 0,
      totalKeys: 0,
      startTime: Date.now(),
      wpm: 0,
      accuracy: 100,
    });
    setCombo({ count: 0, maxCombo: 0 });
    setDamageNumbers([]);

    setGameState('playing');
  };

  // メニューに戻る
  const handleBackToMenu = () => {
    // 敵のHPを最大HPにリセットし、レベルとステータスは維持する
    setEnemies((prev) =>
      prev.map((enemy) => ({
        ...enemy,
        hp: enemy.maxHp,
      }))
    );
    setGameState('menu');
  };

  // 経験値加算 ＆ レベルアップ判定
  const handleGainExp = (expGained: number) => {
    setPlayer((prev) => {
      let currentLvl = prev.level;
      let currentXp = prev.exp + expGained;
      let maxXp = prev.maxExp;
      let leveledUp = false;

      while (currentXp >= maxXp) {
        currentXp -= maxXp;
        currentLvl += 1;
        maxXp = Math.round((currentLvl * 100 * 2) / 3);
        leveledUp = true;
      }

      const nextMaxHp = 100 + (currentLvl - 1) * 35;
      const nextAtk = 10 + (currentLvl - 1) * 8;

      localStorage.setItem('player_level', String(currentLvl));
      localStorage.setItem('player_exp', String(currentXp));

      const updatedPlayer = {
        level: currentLvl,
        hp: nextMaxHp, // 全快
        maxHp: nextMaxHp,
        exp: currentXp,
        maxExp: maxXp,
        attackPower: nextAtk,
      };

      if (leveledUp) {
        soundEffects.playLevelUp();
        setTimeout(() => {
          setGameState('level_up');
        }, 800);
      }

      return updatedPlayer;
    });
  };

  // キー入力を監視
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;

      // 1文字のアルファベット・記号のみ対象
      if (e.key.length !== 1) return;

      const inputChar = e.key.toLowerCase();
      const activeWords = wordsRef.current;
      const activeWordIdx = wordIndexRef.current;
      const activeTypedIdx = typedIndexRef.current;
      const activeWord = activeWords[activeWordIdx];

      if (!activeWord) return;

      const targetChar = activeWord.romaji.charAt(activeTypedIdx).toLowerCase();

      // バーチャルキーボード表示用の最新キー
      setLastPressedKey(e.key);
      setTimeout(() => setLastPressedKey(null), 150);

      // 統計の計算用変数
      const total = statsRef.current.totalKeys + 1;

      if (inputChar === targetChar) {
        // --- 正解 ---
        const correct = statsRef.current.correctKeys + 1;
        const accuracy = (correct / total) * 100;

        soundEffects.playType();

        // 統計更新
        setStats((prev) => ({
          ...prev,
          correctKeys: correct,
          totalKeys: total,
          accuracy: accuracy,
        }));

        // コンボ更新
        setCombo((prev) => {
          const nextCount = prev.count + 1;
          return {
            count: nextCount,
            maxCombo: Math.max(prev.maxCombo, nextCount),
          };
        });

        // 1文字進行
        const nextTypedIndex = activeTypedIdx + 1;
        setTypedIndex(nextTypedIndex);

        // 単語をすべて打ち終わった場合
        if (nextTypedIndex === activeWord.romaji.length) {
          // 敵にダメージ！
          setIsPlayerAttacking(true);
          setTimeout(() => setIsPlayerAttacking(false), 200);

          // 計算: WPM
          const elapsedMin = (Date.now() - (statsRef.current.startTime || Date.now())) / 60000;
          const kpm = elapsedMin > 0 ? Math.round(correct / elapsedMin) : 0;
          const wpm = Math.round(kpm / 5);

          // ダメージ計算: 基本攻撃力 * 文字数 * コンボボーナス * 精度補正
          const baseDmg = playerRef.current.attackPower * activeWord.romaji.length;
          const comboBonus = 1 + (comboRef.current.count * 0.05); // 1コンボあたり5%アップ
          const accuracyMultiplier = accuracy / 100;
          const speedMultiplier = Math.max(1, wpm / 40); // 40WPM以上で追加ダメージボーナス
          const finalDamage = Math.round(baseDmg * comboBonus * accuracyMultiplier * speedMultiplier);

          // 敵HPの削減
          const nextEnemyHp = Math.max(0, enemyRef.current.hp - finalDamage);
          setCurrentEnemy((prev) => ({ ...prev, hp: nextEnemyHp }));

          // ダメージポップアップ追加 (右側敵側)
          const newDamage: DamageNumber = {
            id: `dmg-player-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            value: finalDamage,
            isPlayer: true,
            x: 75,
            y: 100,
          };
          setDamageNumbers((prev) => [...prev, newDamage]);
          soundEffects.playHit();

          if (nextEnemyHp <= 0) {
            // 敵討伐成功！
            if (timerRef.current) clearInterval(timerRef.current);
            soundEffects.playVictory();

            // 敵のレベルを上げる
            const defeatedEnemyId = enemyRef.current.id;
            const nextLvl = enemyRef.current.level + 1;
            localStorage.setItem(`enemy_level_${defeatedEnemyId}`, String(nextLvl));

            // enemies配列の該当する敵をレベルアップ後の状態で更新
            setEnemies((prev) =>
              prev.map((e) => {
                if (e.id === defeatedEnemyId) {
                  const baseEnemy = INITIAL_ENEMIES.find((init) => init.id === defeatedEnemyId) || e;
                  return getScaledEnemy(baseEnemy, nextLvl);
                }
                return e;
              })
            );

            // ハイスコア等のローカルストレージ保存
            const currentHighWpm = parseInt(localStorage.getItem('high_wpm') || '0');
            const currentHighAcc = parseInt(localStorage.getItem('high_accuracy') || '0');
            const currentMaxCombo = parseInt(localStorage.getItem('max_combo') || '0');

            if (wpm > currentHighWpm) localStorage.setItem('high_wpm', String(wpm));
            if (accuracy > currentHighAcc) localStorage.setItem('high_accuracy', String(Math.round(accuracy)));
            if (comboRef.current.maxCombo > currentMaxCombo) {
              localStorage.setItem('max_combo', String(comboRef.current.maxCombo));
            }

            // 統計の最終結果をWPMを含めて保存
            setStats((prev) => ({ ...prev, wpm }));

            setTimeout(() => {
              setGameState('victory_screen');
              // 難易度ハードの場合は経験値報酬を1.5倍にする
              const finalExpReward = Math.round(enemyRef.current.expReward * (difficulty === 'hard' ? 1.5 : 1.0));
              handleGainExp(finalExpReward);
            }, 600);
          } else {
            // まだ生きていれば、次の単語へ
            const nextWordIdx = (activeWordIdx + 1) % activeWords.length;
            setWordIndex(nextWordIdx);
            setTypedIndex(0);
            setTimeRemainingPercent(100); // ゲージリセット
          }
        }
      } else {
        // --- ミス ---
        const accuracy = (statsRef.current.correctKeys / total) * 100;

        soundEffects.playMiss();

        setStats((prev) => ({
          ...prev,
          missKeys: prev.missKeys + 1,
          totalKeys: total,
          accuracy,
        }));

        // コンボリセット
        setCombo((prev) => ({ ...prev, count: 0 }));

        // 軽いミス揺れエフェクトのために一瞬フラッシュ等
        const missDmg: DamageNumber = {
          id: `dmg-miss-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          value: 0,
          isPlayer: true,
          isMiss: true,
          x: 75,
          y: 120,
        };
        setDamageNumbers((prev) => [...prev, missDmg]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, currentEnemy.id]);

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col items-center justify-start pt-0 px-4 pb-4 w-full overflow-x-hidden ${isEnemyAttacking ? 'animate-screen-shake' : ''}`}>
      {/* 画面全体の赤フラッシュオーバーレイ */}
      {isEnemyAttacking && (
        <div className="fixed inset-0 bg-red-600/30 z-[9999] pointer-events-none animate-red-flash" />
      )}
      {/* メインステージ */}
      <main className="w-full flex-1 flex flex-col justify-center items-center gap-4 mt-0">
        {gameState === 'playing' && shuffledWords.length > 0 ? (
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* 左側: タイピング画面 */}
            <div className="lg:col-span-7 flex flex-col gap-6 w-full order-2 lg:order-1">
              {/* タイピング文字入力部分 */}
              <TypingInput
                currentWord={shuffledWords[wordIndex]}
                typedIndex={typedIndex}
                timeRemainingPercent={timeRemainingPercent}
                category={shuffledWords[wordIndex].category}
                difficulty={difficulty}
              />

              {/* バーチャルキーボード */}
              <Keyboard
                nextChar={shuffledWords[wordIndex].romaji.charAt(typedIndex)}
                lastPressedKey={lastPressedKey}
              />

              {/* 戦闘統計パネル */}
              <StatsPanel stats={stats} combo={combo} />
            </div>

            {/* 右側: プレイヤーと敵の情報（戦闘画面）および操作パネル */}
            <div className="lg:col-span-5 w-full order-1 lg:order-2 flex flex-col gap-5">
              <BattleScreen
                enemy={currentEnemy}
                player={player}
                isEnemyAttacking={isEnemyAttacking}
                isPlayerAttacking={isPlayerAttacking}
                damageNumbers={damageNumbers}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                comboCount={combo.count}
              />

              {/* 右下に移動した3つの要素 (逃げる・ミュート・著作権) */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 flex flex-col gap-4 items-center justify-center shadow-lg backdrop-blur-sm">
                {/* 1. 途中離脱ボタン */}
                <button
                  onClick={handleBackToMenu}
                  className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 font-bold bg-slate-950/80 border border-slate-800 px-4 py-3 rounded-xl transition hover:border-slate-700 hover:bg-slate-950"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>戦闘から逃げる (メニューへ)</span>
                </button>

                <div className="w-full border-t border-slate-900/80 my-0.5" />

                {/* 2. 音量調節 & 3. コピーライト */}
                <div className="w-full flex flex-row justify-between items-center gap-3">
                  <p className="text-[10px] text-slate-600 font-semibold">© 2026 タイピングクエスト</p>
                  
                  <button
                    onClick={handleToggleMute}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-slate-200 transition text-[10px] font-bold"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                    <span>{isMuted ? "ミュート中" : "音量ON"}</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* メニュー・リザルト・レベルアップ */
          <Menu
            view={gameState as any}
            enemies={enemies}
            selectedEnemyId={selectedEnemyId}
            onSelectEnemy={setSelectedEnemyId}
            onStartGame={handleStartGame}
            player={player}
            stats={stats}
            combo={combo}
            onBackToMenu={handleBackToMenu}
            lastDefeatedEnemy={currentEnemy}
            difficulty={difficulty}
            onSelectDifficulty={handleSelectDifficulty}
          />
        )}
      </main>

      {/* フッターと音量調節 */}
      {gameState !== 'playing' && (
        <footer className="w-full text-center text-[10px] text-slate-600 font-medium py-4 mt-6 border-t border-slate-900/50 flex flex-col sm:flex-row justify-between items-center gap-3 max-w-6xl">
          <p>© 2026 タイピングクエスト - RPGタイピングバトル練習帳</p>
          <button
            onClick={handleToggleMute}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition text-[11px] font-bold"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isMuted ? "ミュート中" : "音量ON (クリックでミュート)"}</span>
          </button>
        </footer>
      )}
    </div>
  );
}
