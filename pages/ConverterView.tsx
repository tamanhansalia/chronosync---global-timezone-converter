import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Calendar, RefreshCcw } from 'lucide-react';
import { COUNTRY_SLUGS, POPULAR_ZONES, ALL_ZONES } from '../constants';
import { SEO } from '../components/SEO';
import { TimezoneSelect } from '../components/TimezoneSelect';
import { ClockCard } from '../components/ClockCard';
import { AnimatedClock } from '../components/AnimatedClock';
import { getZoneIsoString, parseInputInZone, formatTimeWithSeconds, formatDateInZone } from '../utils/timeUtils';

// Helper to determine user's current timezone with legacy alias support
const getUserZone = (): string => {
  try {
    const userZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    // Map common legacy IDs to modern ones used in ALL_ZONES
    // This fixes issues where browsers return "Asia/Calcutta" but our data uses "Asia/Kolkata"
    const aliases: Record<string, string> = {
      'Asia/Calcutta': 'Asia/Kolkata',
      'Asia/Saigon': 'Asia/Ho_Chi_Minh',
      'Asia/Katmandu': 'Asia/Kathmandu',
      'Asia/Rangoon': 'Asia/Yangon',
      'America/Buenos_Aires': 'America/Argentina/Buenos_Aires',
      'Europe/Kiev': 'Europe/Kyiv',
    };
    
    const resolved = aliases[userZone] || userZone;
    
    // Check if the resolved zone exists in our supported list
    const exists = ALL_ZONES.some(z => z.iana === resolved);
    
    if (exists) return resolved;
    
    // If not found in our list, return it anyway if it's valid, or fallback to UTC
    return resolved || 'UTC';
  } catch (e) {
    return 'UTC';
  }
};

const QUICK_ACCESS = [
  { label: 'New York', iana: 'America/New_York' },
  { label: 'London', iana: 'Europe/London' },
  { label: 'India', iana: 'Asia/Kolkata' },
  { label: 'Tokyo', iana: 'Asia/Tokyo' },
];

const ConverterView: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const countryConfig = slug ? COUNTRY_SLUGS[slug.toLowerCase()] : null;
  
  // Initialize baseZone: Country default OR User's detected zone
  const [baseZone, setBaseZone] = useState<string>(() => {
    if (countryConfig) return countryConfig.defaultZone;
    return getUserZone();
  });

  const [baseDate, setBaseDate] = useState<Date>(new Date());
  
  // Initialize target zones excluding the base zone
  const [targetZones, setTargetZones] = useState<string[]>(() => {
    const currentBase = countryConfig ? countryConfig.defaultZone : getUserZone();
    const initial = POPULAR_ZONES.map(z => z.iana).filter(z => z !== currentBase).slice(0, 3);
    return initial;
  });
  
  // Sync state when slug changes OR when navigating back to root
  useEffect(() => {
    if (countryConfig) {
      setBaseZone(countryConfig.defaultZone);
      setTargetZones(prev => {
        const countryZones = countryConfig.zones.filter(z => z !== countryConfig.defaultZone);
        // Ensure we don't have duplicates and limit to 6
        const newTargets = [...new Set([...countryZones, ...prev])].slice(0, 6);
        return newTargets.filter(z => z !== countryConfig.defaultZone);
      });
    } else {
      // If we are at root ('/'), ensure we default to the user's local time
      // This handles the "Default" behavior when landing on home or navigating back
      setBaseZone(getUserZone());
    }
  }, [slug, countryConfig]);

  // Clock ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setBaseDate(d => new Date(d.getTime() + 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = parseInputInZone(e.target.value, baseZone);
    if (!isNaN(newVal.getTime())) {
      setBaseDate(newVal);
    }
  }, [baseZone]);

  const addTargetZone = (zone: string) => {
    if (zone === baseZone) return; // Prevent adding base zone
    if (!targetZones.includes(zone)) {
      setTargetZones(prev => [...prev, zone]);
    }
  };

  const removeTargetZone = (zone: string) => {
    setTargetZones(prev => prev.filter(z => z !== zone));
  };

  const swapBase = (newBase: string) => {
    const oldBase = baseZone;
    setBaseZone(newBase);
    setTargetZones(prev => prev.map(z => z === newBase ? oldBase : z));
  };

  // Pre-calculate display strings for Hero
  const heroTime = formatTimeWithSeconds(baseDate, baseZone);
  const heroDate = formatDateInZone(baseDate, baseZone);
  const heroZoneInfo = ALL_ZONES.find(z => z.iana === baseZone);

  // SEO Logic
  const pageTitle = countryConfig 
    ? `${countryConfig.name} Time Converter - Local Time & Differences`
    : "ChronoSync - World Clock & Timezone Converter";

  const pageDescription = countryConfig
    ? `Current local time in ${countryConfig.name} (${heroZoneInfo?.label || baseZone}). Calculate time differences between ${countryConfig.name} and major cities worldwide. Accurate, real-time conversion.`
    : "The professional timezone converter for remote teams. Instantly convert time between any cities, visualize time differences, and plan global meetings.";

  const dynamicKeywords = [];
  if (countryConfig) {
    dynamicKeywords.push(`${countryConfig.name} time`, `time in ${countryConfig.name}`, `${countryConfig.name} timezone`);
    if (heroZoneInfo?.label) dynamicKeywords.push(`${heroZoneInfo.label} time`);
  } else {
    dynamicKeywords.push("world clock", "global time converter");
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ChronoSync",
    "url": `https://chronosync.app${slug ? `/${slug}` : ''}`,
    "description": pageDescription,
    "applicationCategory": "UtilityApplication",
    "operatingSystem": "Web Browser",
    "browserRequirements": "Requires JavaScript. Compatible with Chrome, Firefox, Safari, Edge.",
    "softwareVersion": "1.0.0",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  // Collect all active zones (base + targets) to pass to selector for visual feedback
  const activeZones = [baseZone, ...targetZones];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <SEO 
        title={pageTitle}
        description={pageDescription}
        canonical={slug ? `/${slug}` : '/'}
        jsonLd={structuredData}
        keywords={dynamicKeywords}
      />

      {/* Hero Section - The "Source of Truth" */}
      <section className="relative flex flex-col items-center justify-center text-center py-10 animate-fade-in z-20">
        <div className="mb-8 flex flex-col items-center gap-2">
            <h1 className="text-xl md:text-2xl font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                {countryConfig?.flag} 
                <span className="bg-zinc-100 dark:bg-zinc-800/50 px-3 py-1 rounded-full text-sm">
                    {heroZoneInfo?.country || heroZoneInfo?.label || baseZone}
                </span>
            </h1>
        </div>

        <div className="relative group cursor-default mb-2">
            <div className="text-6xl md:text-9xl font-bold tracking-tighter text-zinc-900 dark:text-white h-[1.1em] overflow-hidden flex items-center justify-center">
                {/* Animated Clock Component */}
                <AnimatedClock time={heroTime} />
            </div>
            <div className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-medium mt-4">
                {heroDate}
            </div>
        </div>

        {/* Floating Control Bar */}
        <div className="mt-12 w-full max-w-3xl bg-white dark:bg-dark-card border border-zinc-200 dark:border-dark-border rounded-full p-2 pr-2 md:pr-6 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 flex flex-col md:flex-row items-center gap-2 md:gap-6 animate-slide-up transform transition-all hover:scale-[1.01] relative z-30">
            
            {/* Base Zone Picker */}
            <div className="w-full md:w-72 pl-2 relative z-40">
                <TimezoneSelect 
                    value={baseZone} 
                    onChange={setBaseZone} 
                    variant="minimal"
                    activeZones={activeZones}
                />
            </div>

            <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-700 hidden md:block"></div>

            {/* Date Picker */}
            <div className="relative group w-full md:w-auto flex items-center justify-center md:justify-start z-30">
                <div className="absolute inset-0 opacity-0 cursor-pointer">
                    <input 
                        type="datetime-local" 
                        className="w-full h-full cursor-pointer"
                        value={getZoneIsoString(baseDate, baseZone)}
                        onChange={handleDateChange}
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 group-hover:bg-zinc-50 dark:group-hover:bg-zinc-800 transition-colors w-full justify-center">
                    <Calendar className="w-4 h-4 text-brand-500" />
                    <span>Change Date</span>
                </button>
            </div>

            <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-700 hidden md:block"></div>

            {/* Reset Button */}
            <button 
                onClick={() => setBaseDate(new Date())}
                className="p-2 rounded-full text-zinc-400 hover:text-brand-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                title="Reset to Now"
            >
                <RefreshCcw className="w-4 h-4" />
            </button>
        </div>

        {/* Quick Access Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 animate-slide-up relative z-20" style={{ animationDelay: '0.1s' }}>
          {QUICK_ACCESS.map((zone) => (
             <button
               key={zone.iana}
               onClick={() => setBaseZone(zone.iana)}
               className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 ${
                 baseZone === zone.iana
                   ? 'bg-brand-500 border-brand-500 text-white shadow-sm'
                   : 'bg-white/50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-brand-300 dark:hover:border-zinc-600 hover:text-brand-600 dark:hover:text-zinc-200'
               }`}
             >
               {zone.label}
             </button>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center gap-4 text-sm text-zinc-400 dark:text-zinc-600 font-medium uppercase tracking-widest px-6">
        <div className="h-px bg-zinc-100 dark:bg-zinc-800 flex-grow"></div>
        <span>Compared To</span>
        <div className="h-px bg-zinc-100 dark:bg-zinc-800 flex-grow"></div>
      </div>

      {/* Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 pb-20 z-10 relative">
         {targetZones.map((zone, idx) => (
            <ClockCard 
              key={zone}
              index={idx}
              zone={zone}
              baseDate={baseDate}
              baseZone={baseZone}
              onRemove={() => removeTargetZone(zone)}
              onSetBase={() => swapBase(zone)}
              label={ALL_ZONES.find(z => z.iana === zone)?.label}
            />
          ))}

          {/* Add Zone Trigger */}
          <div className="min-h-[180px] rounded-3xl border-2 border-dashed border-zinc-100 dark:border-zinc-800 hover:border-brand-300 dark:hover:border-zinc-600 transition-all duration-300 group bg-transparent hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 relative z-10 flex flex-col justify-center">
             <TimezoneSelect 
                value="" 
                onChange={addTargetZone} 
                activeZones={activeZones}
                placeholder="Add City..."
                variant="minimal"
                customTrigger={
                    <div className="flex flex-col items-center justify-center w-full h-full py-8">
                        <div className="w-12 h-12 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-zinc-400 group-hover:text-brand-500">
                            <Plus className="w-6 h-6" />
                        </div>
                        <span className="text-zinc-400 text-sm font-medium group-hover:text-brand-500 transition-colors">Add City...</span>
                    </div>
                }
             />
          </div>
      </section>
    </div>
  );
};

export default ConverterView;
