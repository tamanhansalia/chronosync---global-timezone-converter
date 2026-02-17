
export interface ZoneInfo {
  iana: string;
  label: string;
  offset?: string; // e.g. "+05:30"
  formattedOffset?: string; // e.g. "GMT+05:30"
  country?: string;
  flag?: string;
  slug?: string;
  subtext?: string;
  keywords?: string[];
}

export interface CountryConfig {
  name: string;
  flag: string;
  zones: string[]; // List of IANA zones
  defaultZone: string;
}

export interface ConverterState {
  baseZone: string;
  baseDate: Date;
  targetZones: string[];
}

export type Theme = 'light' | 'dark';
