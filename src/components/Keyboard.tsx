/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface KeyboardProps {
  nextChar: string; // 次に打つべきキー (例: 's', 'a' など)
  lastPressedKey: string | null; // 直前に押されたキー
}

// 指ごとの色分け
const getFingerColor = (key: string): string => {
  const k = key.toLowerCase();
  
  // 左小指: 1, q, a, z
  if (['q', 'a', 'z'].includes(k)) return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  // 左薬指: 2, w, s, x
  if (['w', 's', 'x'].includes(k)) return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
  // 左中指: 3, e, d, c
  if (['e', 'd', 'c'].includes(k)) return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  // 左人差指: 4, 5, r, t, f, g, v, b
  if (['r', 't', 'f', 'g', 'v', 'b'].includes(k)) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  // 右人差指: 6, 7, y, u, h, j, n, m
  if (['y', 'u', 'h', 'j', 'n', 'm'].includes(k)) return 'bg-sky-500/20 text-sky-300 border-sky-400/40';
  // 右中指: 8, i, k
  if (['i', 'k'].includes(k)) return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
  // 右薬指: 9, o, l
  if (['o', 'l'].includes(k)) return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
  // 右小指: 0, p, etc.
  if (['p', '-', '^', '@', '[', ';', ':', ']', ',', '.', '/'].includes(k)) return 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40';
  
  return 'bg-slate-800 text-slate-400 border-slate-700';
};

export const Keyboard: React.FC<KeyboardProps> = ({ nextChar, lastPressedKey }) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '-'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/']
  ];

  const normalizedNext = nextChar.toUpperCase();
  const normalizedLast = lastPressedKey?.toUpperCase() || null;

  return (
    <div className="w-full bg-slate-900/60 p-4 rounded-xl border border-slate-800 flex flex-col gap-1.5 select-none md:max-w-2xl mx-auto shadow-inner">
      {rows.map((row, rowIdx) => (
        <div
          key={rowIdx}
          className="flex justify-center gap-1.5"
          style={{
            paddingLeft: rowIdx === 1 ? '1.5rem' : rowIdx === 2 ? '3rem' : '0'
          }}
        >
          {row.map((key) => {
            const isNext = normalizedNext === key;
            const isPressed = normalizedLast === key;
            const fingerColorClass = getFingerColor(key);

            return (
              <div
                key={key}
                className={`
                  h-10 w-9 md:h-12 md:w-11 rounded-lg border flex flex-col items-center justify-center font-bold text-xs md:text-sm transition-all duration-100
                  ${isNext ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.6)] scale-105 z-10 font-black' : ''}
                  ${isPressed && !isNext ? 'bg-sky-500 text-white border-sky-300 scale-95' : ''}
                  ${!isNext && !isPressed ? fingerColorClass : ''}
                `}
              >
                <span>{key}</span>
              </div>
            );
          })}
        </div>
      ))}
      {/* スペースキーと指ガイド */}
      <div className="flex justify-between items-center px-4 mt-2 text-[10px] md:text-xs text-slate-500">
        <div className="flex gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500" />
          <span>左小</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-500 ml-1.5" />
          <span>左薬</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 ml-1.5" />
          <span>左中</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 ml-1.5" />
          <span>左人</span>
        </div>

        {/* スペース（参考表示） */}
        <div className="w-28 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-semibold text-slate-500">
          SPACE (親指)
        </div>

        <div className="flex gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-500" />
          <span>右人</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500 ml-1.5" />
          <span>右中</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-violet-500 ml-1.5" />
          <span>右薬</span>
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-fuchsia-500 ml-1.5" />
          <span>右小</span>
        </div>
      </div>
    </div>
  );
};
