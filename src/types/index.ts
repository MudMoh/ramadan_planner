// Prayer Types
export interface PrayerTime {
  name: string;
  time: Date;
  status: 'upcoming' | 'current' | 'completed' | 'missed';
}

export interface PrayerLog {
  id: string;
  userId: string;
  prayer: string;
  date: string;
  status: 'on-time' | 'late' | 'missed';
  timestamp: Date;
}

// Quran Types
export interface QuranProgress {
  id: string;
  userId: string;
  date: string;
  pagesRead: number;
  juzRead: number;
  notes?: string;
  timestamp: Date;
}

export interface QuranGoal {
  dailyPages: number;
  dailyJuz: number;
  targetDate?: Date;
}

// Goal Types
export type GoalCategory = 'prayer' | 'quran' | 'charity' | 'dhikr' | 'personal' | 'fasting';
export type GoalFrequency = 'daily' | 'weekly' | 'monthly';

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: GoalCategory;
  targetValue: number;
  currentValue: number;
  frequency: GoalFrequency;
  startDate: Date;
  endDate: Date;
  isCompleted: boolean;
  streak: number;
  createdAt: Date;
  updatedAt: Date;
}

// Fasting Types
export interface FastingLog {
  id: string;
  userId: string;
  date: string;
  completed: boolean;
  reason?: 'travel' | 'illness' | 'other';
  isQada: boolean;
  timestamp: Date;
}

// Dhikr Types
export interface DhikrCount {
  id: string;
  userId: string;
  phrase: string;
  count: number;
  date: string;
  timestamp: Date;
}

export interface DhikrPreset {
  id: string;
  phrase: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  targetCount: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  location?: {
    latitude: number;
    longitude: number;
    city?: string;
    country?: string;
  };
  preferences: UserPreferences;
  createdAt: Date;
}

export interface UserPreferences {
  prayerCalculationMethod: 'MWL' | 'ISNA' | 'Egypt' | 'Makkah' | 'Karachi' | 'Tehran' | 'Jafari';
  language: 'en' | 'ar';
  theme: 'light' | 'dark';
  notifications: {
    prayer: boolean;
    suhoor: boolean;
    iftar: boolean;
    goals: boolean;
  };
}

// Dashboard Types
export interface DashboardStats {
  prayersCompleted: number;
  totalPrayers: number;
  quranPagesRead: number;
  goalsCompleted: number;
  totalGoals: number;
  currentStreak: number;
  daysInRamadan: number;
  daysRemaining: number;
}
