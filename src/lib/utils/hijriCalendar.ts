import { format } from 'date-fns';

// Simple Hijri calendar conversion (approximation)
// For production, consider using a library like moment-hijri or hijri-date

export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthName: string;
}

const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul-Qadah',
  'Dhul-Hijjah',
];

// Approximate conversion (for demo purposes)
// In production, use a proper library or API
export function gregorianToHijri(date: Date): HijriDate {
  // This is a simplified approximation
  // The actual conversion requires complex astronomical calculations
  
  const gregorianYear = date.getFullYear();
  const gregorianMonth = date.getMonth() + 1;
  const gregorianDay = date.getDate();
  
  // Approximate Hijri year (622 CE = 1 AH)
  const hijriYear = Math.floor((gregorianYear - 622) * 1.030684);
  
  // Simplified month calculation
  const dayOfYear = getDayOfYear(date);
  const hijriMonth = Math.floor((dayOfYear / 30.5) % 12);
  const hijriDay = Math.floor(dayOfYear % 30.5) + 1;
  
  return {
    day: hijriDay,
    month: hijriMonth + 1,
    year: hijriYear,
    monthName: HIJRI_MONTHS[hijriMonth],
  };
}

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

export function formatHijriDate(hijriDate: HijriDate): string {
  return `${hijriDate.day} ${hijriDate.monthName} ${hijriDate.year} AH`;
}

export function isRamadan(date: Date = new Date()): boolean {
  const hijri = gregorianToHijri(date);
  return hijri.month === 9; // Ramadan is the 9th month
}

export function getRamadanDayNumber(date: Date = new Date()): number | null {
  if (!isRamadan(date)) return null;
  const hijri = gregorianToHijri(date);
  return hijri.day;
}

export function getDaysRemainingInRamadan(date: Date = new Date()): number | null {
  if (!isRamadan(date)) return null;
  const dayNumber = getRamadanDayNumber(date);
  if (!dayNumber) return null;
  return 30 - dayNumber;
}

// Ramadan 2026 approximate dates (March 1 - March 30, 2026)
// In production, use accurate Islamic calendar data
export const RAMADAN_2026_START = new Date('2026-03-01');
export const RAMADAN_2026_END = new Date('2026-03-30');

export function isRamadan2026(date: Date = new Date()): boolean {
  return date >= RAMADAN_2026_START && date <= RAMADAN_2026_END;
}

export function getRamadan2026DayNumber(date: Date = new Date()): number | null {
  if (!isRamadan2026(date)) return null;
  const diff = date.getTime() - RAMADAN_2026_START.getTime();
  const dayNumber = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  return dayNumber > 0 && dayNumber <= 30 ? dayNumber : null;
}

export function getDaysRemainingInRamadan2026(date: Date = new Date()): number | null {
  const dayNumber = getRamadan2026DayNumber(date);
  if (!dayNumber) return null;
  return 30 - dayNumber;
}
