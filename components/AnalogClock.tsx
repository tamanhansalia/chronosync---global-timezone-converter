import React, { useMemo } from 'react';

interface AnalogClockProps {
  date: Date;
  zone: string;
  size?: number;
}

export const AnalogClock: React.FC<AnalogClockProps> = ({ date, zone, size = 120 }) => {
  const { hours, minutes, seconds } = useMemo(() => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: false,
      });
      const parts = formatter.formatToParts(date);
      const get = (t: string) => parseInt(parts.find(p => p.type === t)?.value || '0', 10);
      return { hours: get('hour'), minutes: get('minute'), seconds: get('second') };
    } catch(e) {
      return { hours: 0, minutes: 0, seconds: 0 };
    }
  }, [date, zone]);

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
        {/* Clock Face Background */}
        <circle cx="50" cy="50" r="48" className="fill-zinc-900 stroke-zinc-700" strokeWidth="0.5" />
        
        {/* Hour Marks */}
        {[...Array(12)].map((_, i) => {
           const n = i + 1;
           const angle = (n * 30 - 90) * (Math.PI / 180);
           const x = 50 + 40 * Math.cos(angle);
           const y = 50 + 40 * Math.sin(angle);
           return (
             <text 
                key={n} 
                x={x} 
                y={y} 
                className="fill-zinc-200 text-[11px] font-sans font-medium" 
                textAnchor="middle" 
                dominantBaseline="middle"
                style={{ opacity: 0.9 }}
             >
               {n}
             </text>
           );
        })}

        {/* Minute Ticks (Optional, skipping for cleaner look like reference) */}

        {/* Hands */}
        {/* Hour Hand */}
        <line 
          x1="50" y1="50" x2="50" y2="28" 
          className="stroke-zinc-300" 
          strokeWidth="2.5" 
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 50 50)`} 
        />
        {/* Minute Hand */}
        <line 
          x1="50" y1="50" x2="50" y2="18" 
          className="stroke-zinc-400" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          transform={`rotate(${minDeg} 50 50)`} 
        />
        {/* Second Hand */}
        <line 
          x1="50" y1="50" x2="50" y2="14" 
          className="stroke-orange-500" 
          strokeWidth="1" 
          strokeLinecap="round"
          transform={`rotate(${secDeg} 50 50)`} 
        />
        {/* Second Hand Tail */}
        <line 
          x1="50" y1="50" x2="50" y2="60" 
          className="stroke-orange-500" 
          strokeWidth="1" 
          strokeLinecap="round"
          transform={`rotate(${secDeg} 50 50)`} 
        />
        
        {/* Center Cap */}
        <circle cx="50" cy="50" r="1.5" className="fill-zinc-400 stroke-zinc-900" strokeWidth="0.5" />
      </svg>
    </div>
  );
};
