'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun, Calendar, BookOpen, Target, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { usePrayerStore } from '@/lib/store/prayerStore';
import { useGoalsStore } from '@/lib/store/goalsStore';
import { 
  gregorianToHijri, 
  formatHijriDate, 
  getRamadan2026DayNumber, 
  getDaysRemainingInRamadan2026 
} from '@/lib/utils/hijriCalendar';
import { formatPrayerTime, getNextPrayer, getTimeUntilPrayer } from '@/lib/utils/prayerTimes';

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { prayerTimes, updatePrayerTimes, prayerLogs } = usePrayerStore();
  const { goals } = useGoalsStore();

  useEffect(() => {
    // Get user location and calculate prayer times
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updatePrayerTimes(position.coords.latitude, position.coords.longitude);
        },
        () => {
          // Default to Mecca if location access denied
          updatePrayerTimes(21.4225, 39.8262);
        }
      );
    } else {
      // Default to Mecca
      updatePrayerTimes(21.4225, 39.8262);
    }

    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [updatePrayerTimes]);

  const hijriDate = gregorianToHijri(currentTime);
  const ramadanDay = getRamadan2026DayNumber(currentTime);
  const daysRemaining = getDaysRemainingInRamadan2026(currentTime);
  const nextPrayer = getNextPrayer(prayerTimes);
  
  const today = currentTime.toISOString().split('T')[0];
  const todayPrayerLogs = prayerLogs.filter(log => log.date === today);
  const prayersCompleted = todayPrayerLogs.filter(log => log.status !== 'missed').length;
  
  const activeGoals = goals.filter(g => !g.isCompleted);
  const goalsCompleted = goals.filter(g => g.isCompleted).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-[hsl(var(--primary))] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Moon className="w-8 h-8" />
                Ramadan Planner
              </h1>
              <p className="text-teal-100 mt-1">Your spiritual journey companion</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-teal-100">Today</p>
              <p className="text-lg font-semibold">{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="text-sm text-teal-100">{formatHijriDate(hijriDate)}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ramadan Progress */}
        {ramadanDay && (
          <Card className="mb-8 bg-gradient-to-r from-teal-500 to-emerald-500 text-white border-none animate-fade-in">
            <CardContent className="py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Ramadan 1447</h2>
                  <p className="text-teal-100">Day {ramadanDay} of 30</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold">{daysRemaining}</p>
                  <p className="text-teal-100">days remaining</p>
                </div>
              </div>
              <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${(ramadanDay / 30) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Next Prayer Countdown */}
        {nextPrayer && (
          <Card className="mb-8 animate-fade-in">
            <CardContent className="py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[hsl(var(--primary))]/10 rounded-full flex items-center justify-center">
                    <Clock className="w-8 h-8 text-[hsl(var(--primary))]" />
                  </div>
                  <div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">Next Prayer</p>
                    <h3 className="text-2xl font-bold">{nextPrayer.name}</h3>
                    <p className="text-[hsl(var(--muted-foreground))]">{formatPrayerTime(nextPrayer.time)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">Time remaining</p>
                  <p className="text-3xl font-bold text-[hsl(var(--primary))]">{getTimeUntilPrayer(nextPrayer.time)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sun className="w-5 h-5 text-[hsl(var(--primary))]" />
                Prayers Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-[hsl(var(--primary))]">{prayersCompleted}/5</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">
                {prayersCompleted === 5 ? 'All prayers completed! 🎉' : `${5 - prayersCompleted} remaining`}
              </p>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[hsl(var(--primary))]" />
                Quran Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-[hsl(var(--primary))]">0</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">pages read today</p>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-[hsl(var(--primary))]" />
                Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-[hsl(var(--primary))]">{activeGoals.length}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">
                {goalsCompleted} completed
              </p>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[hsl(var(--primary))]" />
                Current Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-[hsl(var(--primary))]">0</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">consecutive days</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Prayer Times */}
        <Card className="mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle>Today&apos;s Prayer Times</CardTitle>
            <CardDescription>Track your daily prayers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {prayerTimes.map((prayer, index) => {
                const isCompleted = todayPrayerLogs.some(log => log.prayer === prayer.name && log.status !== 'missed');
                const isCurrent = prayer.status === 'current';
                
                return (
                  <div 
                    key={prayer.name}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      isCurrent ? 'bg-[hsl(var(--primary))]/10 border-[hsl(var(--primary))]' : 'border-[hsl(var(--border))]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-green-500 text-white' : 'bg-[hsl(var(--muted))]'
                      }`}>
                        {isCompleted ? '✓' : index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{prayer.name}</h4>
                        <p className="text-sm text-[hsl(var(--muted-foreground))]">
                          {formatPrayerTime(prayer.time)}
                        </p>
                      </div>
                    </div>
                    {!isCompleted && prayer.status !== 'upcoming' && (
                      <Button size="sm">Mark Complete</Button>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks for your spiritual journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-24 flex-col gap-2">
                <BookOpen className="w-6 h-6" />
                <span>Log Quran</span>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2">
                <Target className="w-6 h-6" />
                <span>Add Goal</span>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2">
                <Moon className="w-6 h-6" />
                <span>Dhikr Counter</span>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2">
                <Calendar className="w-6 h-6" />
                <span>View Calendar</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-[hsl(var(--card))] border-t border-[hsl(var(--border))] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            May Allah accept your worship and grant you success in this blessed month
          </p>
          <p className="text-xs text-[hsl(var(--muted-foreground))] mt-2">
            Ramadan Planner © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
