import { Coordinates, CalculationMethod, PrayerTimes as AdhanPrayerTimes, Prayer } from 'adhan';
import { format } from 'date-fns';
import type { PrayerTime } from '@/types';

export const CALCULATION_METHODS = {
  MWL: CalculationMethod.MuslimWorldLeague,
  ISNA: CalculationMethod.NorthAmerica,
  Egypt: CalculationMethod.Egyptian,
  Makkah: CalculationMethod.UmmAlQura,
  Karachi: CalculationMethod.Karachi,
  Tehran: CalculationMethod.Tehran,
  Jafari: CalculationMethod.Tehran, // Using Tehran as proxy for Jafari
};

export function calculatePrayerTimes(
  latitude: number,
  longitude: number,
  date: Date = new Date(),
  method: keyof typeof CALCULATION_METHODS = 'MWL'
): PrayerTime[] {
  const coordinates = new Coordinates(latitude, longitude);
  const params = CALCULATION_METHODS[method]();
  const prayerTimes = new AdhanPrayerTimes(coordinates, date, params);

  const prayers: PrayerTime[] = [
    {
      name: 'Fajr',
      time: prayerTimes.fajr,
      status: getPrayerStatus(prayerTimes.fajr, prayerTimes.sunrise),
    },
    {
      name: 'Dhuhr',
      time: prayerTimes.dhuhr,
      status: getPrayerStatus(prayerTimes.dhuhr, prayerTimes.asr),
    },
    {
      name: 'Asr',
      time: prayerTimes.asr,
      status: getPrayerStatus(prayerTimes.asr, prayerTimes.maghrib),
    },
    {
      name: 'Maghrib',
      time: prayerTimes.maghrib,
      status: getPrayerStatus(prayerTimes.maghrib, prayerTimes.isha),
    },
    {
      name: 'Isha',
      time: prayerTimes.isha,
      status: getPrayerStatus(prayerTimes.isha, null),
    },
  ];

  return prayers;
}

function getPrayerStatus(
  prayerTime: Date,
  nextPrayerTime: Date | null
): 'upcoming' | 'current' | 'completed' | 'missed' {
  const now = new Date();
  
  if (now < prayerTime) {
    return 'upcoming';
  }
  
  if (nextPrayerTime && now >= prayerTime && now < nextPrayerTime) {
    return 'current';
  }
  
  return 'completed'; // Default, will be updated based on user logs
}

export function getNextPrayer(prayers: PrayerTime[]): PrayerTime | null {
  const now = new Date();
  return prayers.find(p => p.time > now) || null;
}

export function getTimeUntilPrayer(prayerTime: Date): string {
  const now = new Date();
  const diff = prayerTime.getTime() - now.getTime();
  
  if (diff < 0) return 'Passed';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function formatPrayerTime(time: Date): string {
  return format(time, 'h:mm a');
}
