/**
 * Formats a date into a specific timezone string.
 */
export const formatTimeInZone = (date: Date, timeZone: string): string => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  } catch (e) {
    return '--:--';
  }
};

/**
 * Formats a date into a specific timezone string with seconds.
 */
export const formatTimeWithSeconds = (date: Date, timeZone: string): string => {
  try {
    // We construct manually to control the parts for animation separation if needed,
    // or just return the full string for the AnimatedClock to parse.
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: false // 24h format often looks better for ticking clocks, but let's stick to 12h if that's the vibe, or 24h as per reference image (14:51:19)
    }).format(date);
  } catch (e) {
    return '--:--:--';
  }
};

/**
 * Gets the full date string (e.g., "Mon, Oct 25") for a zone
 */
export const formatDateInZone = (date: Date, timeZone: string): string => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }).format(date);
  } catch (e) {
    return 'Invalid Zone';
  }
};

/**
 * Gets the GMT offset string (e.g., "GMT-04:00")
 */
export const getGmtOffset = (date: Date, timeZone: string): string => {
  try {
    const format = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'longOffset'
    });
    const parts = format.formatToParts(date);
    const offset = parts.find(p => p.type === 'timeZoneName')?.value;
    return offset || 'GMT+00:00';
  } catch (e) {
    return '';
  }
};

/**
 * Gets the relative day difference (Today, Tomorrow, Yesterday)
 */
export const getRelativeDay = (baseDate: Date, baseZone: string, targetZone: string): string => {
  try {
    // We need to compare the YYYY-MM-DD string in base zone vs target zone
    const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: baseZone }); // YYYY-MM-DD
    const targetFmt = new Intl.DateTimeFormat('en-CA', { timeZone: targetZone });

    const baseStr = fmt.format(baseDate);
    const targetStr = targetFmt.format(baseDate);

    if (baseStr === targetStr) return 'Today';

    const b = new Date(baseStr);
    const t = new Date(targetStr);
    const diff = (t.getTime() - b.getTime()) / (1000 * 60 * 60 * 24);

    if (diff > 0.5) return 'Tomorrow';
    if (diff < -0.5) return 'Yesterday';
    return 'Today';
  } catch (e) {
    return '';
  }
};

/**
 * Returns a string formatted as "YYYY-MM-DDTHH:mm" for the given date in the specific timezone.
 * Used for setting the value of <input type="datetime-local" />
 */
export const getZoneIsoString = (date: Date, timeZone: string): string => {
  try {
    const format = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const parts = format.formatToParts(date);
    const get = (t: string) => parts.find(p => p.type === t)?.value;
    // Intl produces "24" for midnight sometimes, or 0-23. en-CA usually ISO-like.
    // However, for consistency we construct manually from parts.
    return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
  } catch (e) {
    return date.toISOString().slice(0, 16);
  }
};

/**
 * Converts a date input string (YYYY-MM-DDTHH:mm) back to a Date object, 
 * treating the input as if it is in the `zone` timezone.
 */
export const parseInputInZone = (dateString: string, zone: string): Date => {
  if (!dateString) return new Date();
  
  const [datePart, timePart] = dateString.split('T');
  const [y, m, d] = datePart.split('-').map(Number);
  const [hr, min] = timePart.split(':').map(Number);

  // 1. Create a "Guess" date in UTC that matches the visual numbers
  const guess = new Date(Date.UTC(y, m - 1, d, hr, min));

  // 2. Determine the offset of the target zone at this guessed time.
  // We can use Intl to format the guess in the target zone, but getting the raw offset is tricky.
  // Instead, we use the getGmtOffset helper we already have: "GMT-05:00"
  const offsetStr = getGmtOffset(guess, zone); // e.g., "GMT-04:00" or "GMT+05:30"
  
  // Parse offset
  // Regex to capture sign, hours, minutes
  const match = offsetStr.match(/GMT([+-])(\d+):(\d+)/);
  
  if (!match) {
    // Fallback if offset string format isn't standard (e.g. just "GMT" or named)
    // If it's just UTC/GMT
    if (offsetStr.includes('GMT') && !offsetStr.includes(':')) return guess;
    return guess; 
  }

  const sign = match[1] === '+' ? 1 : -1;
  const offHours = parseInt(match[2], 10);
  const offMinutes = parseInt(match[3], 10);
  const totalOffsetMinutes = sign * (offHours * 60 + offMinutes);

  // 3. Adjust. 
  // If the zone is GMT+9 (Tokyo), and input is 12:00.
  // The guess is 12:00 UTC. 
  // 12:00 Tokyo is 03:00 UTC.
  // So we need to SUBTRACT the offset (9 hours).
  
  return new Date(guess.getTime() - (totalOffsetMinutes * 60 * 1000));
};