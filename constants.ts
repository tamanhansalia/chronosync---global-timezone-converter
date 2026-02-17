import { CountryConfig, ZoneInfo } from './types';
import { getGmtOffset } from './utils/timeUtils';

export const POPULAR_ZONES: ZoneInfo[] = [
  { iana: 'UTC', label: 'UTC (Coordinated Universal Time)', country: 'World', flag: '🌍' },
  { iana: 'America/New_York', label: 'New York (Eastern Time)', country: 'USA', flag: '🇺🇸' },
  { iana: 'America/Los_Angeles', label: 'Los Angeles (Pacific Time)', country: 'USA', flag: '🇺🇸' },
  { iana: 'Europe/London', label: 'London (GMT/BST)', country: 'United Kingdom', flag: '🇬🇧' },
  { iana: 'Europe/Paris', label: 'Paris (CET/CEST)', country: 'France', flag: '🇫🇷' },
  { iana: 'Asia/Kolkata', label: 'India (IST)', country: 'India', flag: '🇮🇳' },
  { iana: 'Asia/Tokyo', label: 'Tokyo (JST)', country: 'Japan', flag: '🇯🇵' },
  { iana: 'Australia/Sydney', label: 'Sydney (AEST/AEDT)', country: 'Australia', flag: '🇦🇺' },
  { iana: 'Asia/Dubai', label: 'Dubai (GST)', country: 'UAE', flag: '🇦🇪' },
  { iana: 'Asia/Singapore', label: 'Singapore (SGT)', country: 'Singapore', flag: '🇸🇬' },
  { iana: 'Europe/Berlin', label: 'Berlin (CET/CEST)', country: 'Germany', flag: '🇩🇪' },
  { iana: 'America/Chicago', label: 'Chicago (Central Time)', country: 'USA', flag: '🇺🇸' },
];

export const COUNTRY_SLUGS: Record<string, CountryConfig> = {
  india: {
    name: 'India',
    flag: '🇮🇳',
    zones: ['Asia/Kolkata'],
    defaultZone: 'Asia/Kolkata'
  },
  usa: {
    name: 'USA',
    flag: '🇺🇸',
    zones: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Pacific/Honolulu', 'America/Phoenix', 'America/Anchorage'],
    defaultZone: 'America/New_York'
  },
  uk: {
    name: 'United Kingdom',
    flag: '🇬🇧',
    zones: ['Europe/London'],
    defaultZone: 'Europe/London'
  },
  japan: {
    name: 'Japan',
    flag: '🇯🇵',
    zones: ['Asia/Tokyo'],
    defaultZone: 'Asia/Tokyo'
  },
  australia: {
    name: 'Australia',
    flag: '🇦🇺',
    zones: ['Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane', 'Australia/Perth', 'Australia/Adelaide', 'Australia/Darwin'],
    defaultZone: 'Australia/Sydney'
  },
  germany: {
    name: 'Germany',
    flag: '🇩🇪',
    zones: ['Europe/Berlin'],
    defaultZone: 'Europe/Berlin'
  },
  uae: {
    name: 'UAE',
    flag: '🇦🇪',
    zones: ['Asia/Dubai'],
    defaultZone: 'Asia/Dubai'
  },
  france: {
    name: 'France',
    flag: '🇫🇷',
    zones: ['Europe/Paris'],
    defaultZone: 'Europe/Paris'
  },
  singapore: {
    name: 'Singapore',
    flag: '🇸🇬',
    zones: ['Asia/Singapore'],
    defaultZone: 'Asia/Singapore'
  },
  china: {
    name: 'China',
    flag: '🇨🇳',
    zones: ['Asia/Shanghai'],
    defaultZone: 'Asia/Shanghai'
  },
  canada: {
    name: 'Canada',
    flag: '🇨🇦',
    zones: ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/St_Johns'],
    defaultZone: 'America/Toronto'
  },
  'south-korea': {
    name: 'South Korea',
    flag: '🇰🇷',
    zones: ['Asia/Seoul'],
    defaultZone: 'Asia/Seoul'
  },
  'new-zealand': {
    name: 'New Zealand',
    flag: '🇳🇿',
    zones: ['Pacific/Auckland'],
    defaultZone: 'Pacific/Auckland'
  },
  israel: {
      name: 'Israel',
      flag: '🇮🇱',
      zones: ['Asia/Jerusalem'],
      defaultZone: 'Asia/Jerusalem'
  },
  russia: {
      name: 'Russia',
      flag: '🇷🇺',
      zones: ['Europe/Moscow'],
      defaultZone: 'Europe/Moscow'
  },
  brazil: {
      name: 'Brazil',
      flag: '🇧🇷',
      zones: ['America/Sao_Paulo'],
      defaultZone: 'America/Sao_Paulo'
  }
};

// Expanded metadata map
const ZONE_METADATA: Record<string, { subtext: string; keywords: string[] }> = {
    'Asia/Kolkata': {
        subtext: 'New Delhi, Mumbai, Bangalore, Chennai, Hyderabad',
        keywords: ['india', 'delhi', 'bombay', 'calcutta', 'madras', 'ist']
    },
    'Asia/Tokyo': {
        subtext: 'Tokyo, Osaka, Kyoto, Yokohama, Sapporo',
        keywords: ['japan', 'nippon', 'jst']
    },
    'America/New_York': {
        subtext: 'New York, Washington DC, Miami, Boston, Philadelphia, Atlanta',
        keywords: ['usa', 'est', 'edt', 'eastern']
    },
    'America/Los_Angeles': {
        subtext: 'Los Angeles, San Francisco, Seattle, San Diego, Las Vegas',
        keywords: ['usa', 'pst', 'pdt', 'pacific', 'california']
    },
    'Europe/London': {
        subtext: 'London, Manchester, Birmingham, Edinburgh, Glasgow',
        keywords: ['uk', 'britain', 'england', 'gmt', 'bst']
    },
    'Europe/Paris': {
        subtext: 'Paris, Lyon, Marseille, Toulouse',
        keywords: ['france', 'cet', 'cest']
    },
    'Asia/Dubai': {
        subtext: 'Dubai, Abu Dhabi, Sharjah',
        keywords: ['uae', 'emirates', 'gst']
    },
    'Asia/Singapore': {
        subtext: 'Singapore, Changi',
        keywords: ['sgt', 'malaysia']
    },
    'Australia/Sydney': {
        subtext: 'Sydney, Canberra, Newcastle',
        keywords: ['australia', 'aest', 'aedt', 'nsw']
    },
    'Europe/Berlin': {
        subtext: 'Berlin, Munich, Hamburg, Frankfurt',
        keywords: ['germany', 'deutschland', 'cet', 'cest']
    },
    'Asia/Shanghai': {
        subtext: 'Beijing, Shanghai, Guangzhou, Shenzhen',
        keywords: ['china', 'prc', 'cst']
    },
    'Asia/Seoul': {
        subtext: 'Seoul, Busan, Incheon',
        keywords: ['korea', 'south korea', 'kst']
    },
    'Pacific/Auckland': {
        subtext: 'Auckland, Wellington, Christchurch',
        keywords: ['new zealand', 'nz', 'nzst', 'nzdt']
    },
    'America/Chicago': {
        subtext: 'Chicago, Houston, Dallas, Austin',
        keywords: ['usa', 'central', 'cst', 'cdt']
    },
    'America/Toronto': {
        subtext: 'Toronto, Ottawa, Montreal',
        keywords: ['canada', 'ontario', 'est', 'edt']
    },
    'America/Vancouver': {
        subtext: 'Vancouver, Victoria, Surrey',
        keywords: ['canada', 'bc', 'pst', 'pdt']
    },
    'Asia/Jerusalem': {
        subtext: 'Jerusalem, Tel Aviv',
        keywords: ['israel', 'ist', 'idt']
    }
};

const generateAllZones = (): ZoneInfo[] => {
  const now = new Date();
  
  let allIds: string[] = [];
  try {
    // @ts-ignore
    if (typeof Intl.supportedValuesOf === 'function') {
      // @ts-ignore
      allIds = Intl.supportedValuesOf('timeZone');
    }
  } catch (e) {
    console.warn('Intl.supportedValuesOf not supported');
  }

  if (allIds.length === 0) {
    allIds = POPULAR_ZONES.map(z => z.iana);
  }

  const popularMap = new Map(POPULAR_ZONES.map(z => [z.iana, z]));
  const countryMap = new Map<string, { name: string, flag: string }>();
  
  // Build lookup from country slugs
  Object.values(COUNTRY_SLUGS).forEach(c => {
    c.zones.forEach(z => countryMap.set(z, { name: c.name, flag: c.flag }));
  });

  return allIds.map(iana => {
    const gmtOffsetStr = getGmtOffset(now, iana);
    const simpleOffset = gmtOffsetStr.replace('GMT', '');

    const popular = popularMap.get(iana);
    const countryData = countryMap.get(iana);
    
    // Determine Country & Flag fallback
    const derivedCountry = popular?.country || countryData?.name || iana.split('/')[0];
    const derivedFlag = popular?.flag || countryData?.flag || '🌐';

    // Label fallback
    let label = popular?.label;
    if (!label) {
      const parts = iana.split('/');
      const city = parts[parts.length - 1].replace(/_/g, ' ');
      label = city;
    }

    // Metadata
    const metadata = ZONE_METADATA[iana];
    let subtext = metadata?.subtext;
    if (!subtext) {
        if (derivedCountry) {
             const city = iana.split('/').pop()?.replace(/_/g, ' ');
             if (city && !derivedCountry.includes(city)) {
                 subtext = city;
             }
        }
        if (!subtext) {
             subtext = iana.split('/')[1]?.replace(/_/g, ' ') || '';
        }
    }
    
    // Merge keywords: metadata keywords + country + city parts
    const keywords = metadata?.keywords ? [...metadata.keywords] : [];
    if (derivedCountry) keywords.push(derivedCountry.toLowerCase());
    keywords.push(iana.toLowerCase());
    keywords.push(label.toLowerCase());

    return {
      iana,
      label,
      offset: simpleOffset,
      formattedOffset: gmtOffsetStr,
      country: derivedCountry,
      flag: derivedFlag,
      subtext,
      keywords
    };
  }).sort((a, b) => {
      // Prioritize "Popular" zones in sort if they match the search, but here we just do basic alpha sort
      if (a.country && b.country && a.country !== b.country) {
          return a.country.localeCompare(b.country);
      }
      return a.label.localeCompare(b.label);
  });
};

export const ALL_ZONES = generateAllZones();