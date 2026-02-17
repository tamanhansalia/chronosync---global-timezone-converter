import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, Globe, ChevronDown, Check, X } from 'lucide-react';
import { ALL_ZONES } from '../constants';
import { formatTimeWithSeconds } from '../utils/timeUtils';

interface TimezoneSelectProps {
  value: string;
  onChange: (iana: string) => void;
  activeZones?: string[];
  placeholder?: string;
  variant?: 'minimal' | 'full';
  customTrigger?: React.ReactNode;
}

// Helper to extract region from IANA string (e.g., "Asia/Kolkata" -> "Asia")
const getRegion = (iana: string) => {
  if (!iana.includes('/')) return 'Others';
  const region = iana.split('/')[0];
  
  // Consolidate Americas for cleaner grouping if desired, or keep standard IANA
  if (region === 'America' || region === 'US' || region === 'Canada' || region === 'Brazil' || region === 'Mexico') return 'Americas';
  
  return region;
};

export const TimezoneSelect: React.FC<TimezoneSelectProps> = ({ 
  value, 
  onChange, 
  activeZones = [], 
  placeholder = "Search...", 
  variant = 'full',
  customTrigger
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Live time for the list
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    let timer: number;
    if (isOpen) {
      setNow(new Date());
      timer = window.setInterval(() => {
        setNow(new Date());
      }, 1000);
      
      // Auto-focus search when opened
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter and Group Logic
  const groupedZones = useMemo(() => {
    const s = search.toLowerCase().trim();
    
    // 1. Filter
    const filtered = ALL_ZONES.filter(z => {
      if (!s) return true;
      
      const matchesLabel = z.label.toLowerCase().includes(s);
      const matchesSubtext = z.subtext && z.subtext.toLowerCase().includes(s);
      const matchesIana = z.iana.toLowerCase().includes(s);
      const matchesCountry = z.country && z.country.toLowerCase().includes(s);
      const matchesKeywords = z.keywords && z.keywords.some(k => k.includes(s));
      
      let matchesOffset = false;
      if (z.offset) {
          const cleanSearch = s.replace(/^gmt/i, '').replace(/\s+/g, '');
          if (z.offset.includes(cleanSearch)) matchesOffset = true;
          if (z.formattedOffset && z.formattedOffset.toLowerCase().includes(s)) matchesOffset = true;
      }

      return matchesLabel || matchesSubtext || matchesIana || matchesCountry || matchesKeywords || matchesOffset;
    });

    // 2. Group by Region
    const groups: Record<string, typeof ALL_ZONES> = {};
    
    filtered.forEach(z => {
      const region = getRegion(z.iana);
      if (!groups[region]) groups[region] = [];
      groups[region].push(z);
    });

    // Sort regions alphabetically, but put Americas, Europe, Asia, Australia first if popular
    const sortedRegions = Object.keys(groups).sort();
    
    return sortedRegions.map(region => ({
      name: region,
      zones: groups[region]
    }));
  }, [search]);

  const selectedZone = ALL_ZONES.find(z => z.iana === value);

  return (
    <div className="relative w-full" ref={wrapperRef}>
      {/* Trigger Button */}
      <div 
        className={customTrigger ? "cursor-pointer w-full" : `w-full flex items-center justify-between cursor-pointer transition-all duration-200 group ${
            variant === 'minimal' 
            ? 'bg-transparent text-zinc-600 dark:text-zinc-400 hover:text-brand-500' 
            : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full p-3 pl-4 hover:border-zinc-400 dark:hover:border-zinc-600'
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {customTrigger ? customTrigger : (
           <>
             <div className="flex items-center gap-3 overflow-hidden">
                {variant === 'full' && (
                  <div className="bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-full shadow-sm">
                     <Globe className="w-4 h-4 text-brand-500" />
                  </div>
                )}
                <div className="flex flex-col text-left overflow-hidden">
                  {selectedZone ? (
                    <>
                      <span className={`truncate font-bold text-sm leading-tight ${variant === 'minimal' ? 'text-zinc-700 dark:text-zinc-300' : 'text-zinc-900 dark:text-zinc-100'}`}>
                         {selectedZone.country || selectedZone.label}
                      </span>
                      {variant === 'full' && (
                        <span className="text-[10px] text-zinc-500 truncate">
                           {selectedZone.subtext || selectedZone.label}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-zinc-400 text-sm">{placeholder}</span>
                  )}
                </div>
             </div>
             {variant === 'full' && <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />}
           </>
        )}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full min-w-[320px] md:min-w-[450px] max-h-[500px] flex flex-col bg-[#121212] border border-zinc-800 rounded-xl shadow-2xl z-[100] animate-in fade-in slide-in-from-top-2 duration-200 origin-top-left ring-1 ring-white/10 overflow-hidden">
          
          {/* Static Search Header */}
          <div className="p-3 border-b border-zinc-800 bg-[#121212] shrink-0 relative">
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                 <Search className="w-4 h-4 text-zinc-500" />
              </div>
              <input
                ref={inputRef}
                type="text"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-2.5 pl-10 pr-8 text-sm text-zinc-200 placeholder:text-zinc-500 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                placeholder="Search countries or cities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Scrollable List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#121212]">
            {groupedZones.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-sm text-zinc-600 gap-2">
                <Search className="w-8 h-8 opacity-20" />
                <span>No matching locations found</span>
              </div>
            ) : (
              <div className="pb-2">
                {groupedZones.map((group) => (
                  <div key={group.name} className="mb-0">
                    <div className="sticky top-0 z-10 bg-[#121212]/95 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-800/50">
                      {group.name}
                    </div>
                    <div>
                      {group.zones.map((zone) => {
                        const isSelected = zone.iana === value;
                        const isActive = activeZones.includes(zone.iana);
                        const timeStr = formatTimeWithSeconds(now, zone.iana);
                        const utcOffset = zone.formattedOffset?.replace('GMT', 'UTC');
                        
                        return (
                          <button
                            key={zone.iana}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between group transition-colors border-b border-zinc-800/30 last:border-0 ${
                                isSelected 
                                ? 'bg-zinc-800/80' 
                                : 'hover:bg-zinc-800/40'
                            }`}
                            onClick={() => {
                              onChange(zone.iana);
                              setIsOpen(false);
                              setSearch('');
                            }}
                          >
                            <div className="flex items-start gap-3 overflow-hidden mr-4">
                              <div className={`mt-1 w-4 h-4 shrink-0 flex items-center justify-center ${isSelected ? 'text-brand-500' : 'text-transparent'}`}>
                                <Check className="w-4 h-4" />
                              </div>
                              <div className="flex flex-col overflow-hidden">
                                <span className={`text-[15px] font-semibold truncate ${isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}>
                                    {zone.country || zone.label}
                                </span>
                                <span className="text-xs text-zinc-500 truncate mt-0.5 pr-2">
                                  {zone.subtext || zone.iana.split('/').pop()?.replace(/_/g, ' ')}
                                </span>
                              </div>
                            </div>
                            
                            <div className="text-right shrink-0 flex flex-col items-end">
                                <div className={`text-sm font-mono font-medium tracking-wide ${isSelected ? 'text-brand-400' : 'text-zinc-300'}`}>
                                    {timeStr}
                                </div>
                                <div className="text-[11px] text-zinc-600 font-medium mt-0.5">
                                    {utcOffset}
                                </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
