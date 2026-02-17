import React, { useEffect, useState, memo } from 'react';

interface AnimatedClockProps {
  time: string; // HH:MM:SS or HH:MM
}

const Digit: React.FC<{ value: string }> = memo(({ value }) => {
  return (
    <div className="relative h-[1em] w-[0.6em] overflow-hidden inline-block align-top mx-[1px]">
      <div 
        className="flex flex-col transition-transform duration-500 ease-in-out will-change-transform text-center"
        style={{ transform: `translateY(-${parseInt(value) * 10}%)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1em] flex items-center justify-center">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
});

export const AnimatedClock: React.FC<AnimatedClockProps> = ({ time }) => {
  // Split time into parts. "12:45:09" -> ['1','2',':','4','5',':','0','9']
  // We assume the time format is consistent HH:MM:SS (24h) or similar.
  // The logic for sliding only works for digits 0-9. separators stay static.
  
  const chars = time.split('');

  return (
    <div className="flex items-center justify-center font-bold tracking-tight tabular-nums overflow-hidden leading-none h-[1em]">
      {chars.map((char, idx) => {
        if (/[0-9]/.test(char)) {
          return <Digit key={`${idx}`} value={char} />;
        }
        return (
          <span key={idx} className="mx-[1px] text-zinc-300 dark:text-zinc-600 animate-pulse-slow relative -top-[0.05em]">
            {char}
          </span>
        );
      })}
    </div>
  );
};

// Memoize to prevent re-renders if time doesn't change (though it changes every second)
export default memo(AnimatedClock);