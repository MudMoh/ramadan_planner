import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PrayerTime, PrayerLog } from '@/types';
import { calculatePrayerTimes } from '../utils/prayerTimes';

interface PrayerState {
  prayerTimes: PrayerTime[];
  prayerLogs: PrayerLog[];
  location: { latitude: number; longitude: number } | null;
  updatePrayerTimes: (latitude: number, longitude: number) => void;
  logPrayer: (prayer: string, status: 'on-time' | 'late' | 'missed') => void;
  getPrayerLogsForDate: (date: string) => PrayerLog[];
  getPrayerStats: (startDate: string, endDate: string) => {
    total: number;
    completed: number;
    onTime: number;
    late: number;
    missed: number;
  };
}

export const usePrayerStore = create<PrayerState>()(
  persist(
    (set, get) => ({
      prayerTimes: [],
      prayerLogs: [],
      location: null,

      updatePrayerTimes: (latitude: number, longitude: number) => {
        const times = calculatePrayerTimes(latitude, longitude);
        set({ prayerTimes: times, location: { latitude, longitude } });
      },

      logPrayer: (prayer: string, status: 'on-time' | 'late' | 'missed') => {
        const log: PrayerLog = {
          id: `${Date.now()}-${prayer}`,
          userId: '1', // TODO: Get from auth store
          prayer,
          date: new Date().toISOString().split('T')[0],
          status,
          timestamp: new Date(),
        };
        
        set((state) => ({
          prayerLogs: [...state.prayerLogs, log],
        }));
      },

      getPrayerLogsForDate: (date: string) => {
        return get().prayerLogs.filter((log) => log.date === date);
      },

      getPrayerStats: (startDate: string, endDate: string) => {
        const logs = get().prayerLogs.filter(
          (log) => log.date >= startDate && log.date <= endDate
        );
        
        return {
          total: logs.length,
          completed: logs.filter((log) => log.status !== 'missed').length,
          onTime: logs.filter((log) => log.status === 'on-time').length,
          late: logs.filter((log) => log.status === 'late').length,
          missed: logs.filter((log) => log.status === 'missed').length,
        };
      },
    }),
    {
      name: 'prayer-storage',
    }
  )
);
