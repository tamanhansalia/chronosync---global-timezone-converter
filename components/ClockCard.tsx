import React from 'react';
import { X, Copy, Check, Home, ArrowLeftRight } from 'lucide-react';
import { formatTimeWithSeconds, formatDateInZone, getGmtOffset, getRelativeDay } from '../utils/timeUtils';
import { AnalogClock } from './AnalogClock';
import { ALL_ZONES } from '../constants';

interface ClockCardProps {
  zone: string;
  baseDate: Date;
  baseZone: string;
  isBase?: boolean;
  onRemove?: () => void;
  onSetBase?: () => void;
  label?: string;
  index?: number;
}

export const ClockCard: React.FC<ClockCardProps> = ({ 
  zone, baseDate, baseZone, isBase, onRemove, onSetBase, label, index = 0
}) => {
  const [copied, setCopied] = React.useState(false);
  
  // Formatters
  const time = formatTimeWithSeconds(baseDate, zone);
  const dateStr = formatDateInZone(baseDate, zone);
  const gmtOffset = getGmtOffset(baseDate, zone);
  const relativeDay = getRelativeDay(baseDate, baseZone, zone);
  
  // Data Extraction
  const parts = zone.split('/');
  const cityName = parts.length > 1 ? parts[parts.length - 1].replace(/_/g, ' ') : zone;
  const displayLabel = label || cityName;
  
  // Find Flag from ALL_ZONES constant which now includes it
  const zoneInfo = ALL_ZONES.find(z => z.iana === zone);
  const flag = zoneInfo?.flag || '🌐';

  const handleCopy = () => {
    navigator.clipboard.writeText(`${displayLabel}: ${time}, ${dateStr}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Animation delay
  const animStyle = { animationDelay: `${index * 50}ms` };

  return (
    <div 
      style={animStyle}
      className={`relative group p-6 rounded-3xl transition-all duration-300 animate-slide-up flex flex-col items-start ${
        isBase 
          ? 'bg-zinc-50 dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800' 
          : 'bg-white dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/80'
      }`}
    >
      {/* Top Controls (Copy/Remove) */}
      <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button 
            onClick={handleCopy}
            className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            title="Copy time"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          {!isBase && onRemove && (
            <button 
              onClick={onRemove}
              className="p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-zinc-400 hover:text-red-500 transition-colors"
              title="Remove"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
      </div>

      {/* Main Content: Centered Analog Clock */}
      <div className="w-full flex justify-center mb-6 py-2">
         <AnalogClock date={baseDate} zone={zone} size={140} />
      </div>

      {/* Info Section */}
      <div className="w-full text-left">
          {/* Flag + City Name */}
          <div className="flex items-center gap-3 mb-1">
             <span className="text-2xl" role="img" aria-label="flag">{flag}</span>
             <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 truncate">
                {displayLabel}
             </h3>
          </div>

          {/* Date + Time + Offset */}
          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium">
             {isBase && <Home className="w-4 h-4 text-brand-500" />}
             
             <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-2">
                <span>{dateStr}</span>
                <span className="font-mono text-zinc-700 dark:text-zinc-300">{time}</span>
             </div>
          </div>
          
          <div className="mt-1 flex items-center gap-2">
              <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                  {gmtOffset.replace('GMT', 'UTC')}
              </span>
              {!isBase && relativeDay !== 'Today' && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    relativeDay === 'Tomorrow' 
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300' 
                        : 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300'
                }`}>
                    {relativeDay}
                </span>
              )}
          </div>
      </div>

      {/* Set Base Hover Button */}
      {!isBase && onSetBase && (
        <button 
            onClick={onSetBase}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 bg-zinc-900/90 dark:bg-white/90 text-white dark:text-black text-xs font-semibold px-4 py-2 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-200 flex items-center gap-2 z-20 backdrop-blur-sm"
        >
            <ArrowLeftRight className="w-3 h-3" />
            Make Base
        </button>
      )}
    </div>
  );
};
