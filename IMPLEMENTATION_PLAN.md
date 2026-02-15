# Implementation Plan
## Ramadan Planner Mobile Application

---

## 1. Project Overview

### Objective
Build a React Native mobile application using Expo that helps Muslims plan and track their Ramadan activities including prayers, Quran reading, goals, and fasting.

### Timeline
**Total Duration**: 14 weeks (3.5 months)  
**Target Launch**: 2-3 weeks before Ramadan 2026

### Team Structure
- 1 Full-stack Developer (React Native + Backend)
- 1 UI/UX Designer
- 1 QA Tester (part-time)
- 1 Project Manager (part-time)

---

## 2. Technology Stack

### Frontend
```
- React Native: 0.73+
- Expo: SDK 50+
- TypeScript: For type safety
- React Navigation: v6 (Stack, Tab, Drawer navigation)
- State Management: Zustand (lightweight) or Redux Toolkit
- UI Library: React Native Paper (Material Design)
- Forms: React Hook Form + Zod validation
- Date/Time: date-fns, moment-hijri
- Icons: @expo/vector-icons
- Animations: React Native Reanimated 3
- Storage: AsyncStorage or expo-secure-store
```

### Backend & Services
```
- Authentication: Firebase Auth or Supabase Auth
- Database: Firebase Firestore or Supabase (PostgreSQL)
- File Storage: Firebase Storage or Supabase Storage
- Push Notifications: Expo Notifications + Firebase Cloud Messaging
- Analytics: Firebase Analytics or Mixpanel
- Crash Reporting: Sentry
```

### APIs & Libraries
```
- Prayer Times: adhan.js (Islamic prayer time calculation)
- Location: expo-location
- Calendar: @react-native-community/datetimepicker
- Hijri Calendar: moment-hijri or hijri-date
- Charts: react-native-chart-kit or Victory Native
```

### Development Tools
```
- Version Control: Git + GitHub
- Code Quality: ESLint + Prettier
- Testing: Jest + React Native Testing Library
- CI/CD: GitHub Actions or Expo EAS
- Design: Figma
- Project Management: Jira or Linear
```

---

## 3. Project Structure

```
ramadan-planner/
├── app.json                    # Expo configuration
├── package.json
├── tsconfig.json
├── .eslintrc.js
├── .prettierrc
├── babel.config.js
├── App.tsx                     # Root component
│
├── src/
│   ├── navigation/             # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── MainNavigator.tsx
│   │
│   ├── screens/                # Screen components
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── SignUpScreen.tsx
│   │   │   ├── ForgotPasswordScreen.tsx
│   │   │   └── OnboardingScreen.tsx
│   │   ├── home/
│   │   │   └── DashboardScreen.tsx
│   │   ├── prayer/
│   │   │   ├── PrayerTimesScreen.tsx
│   │   │   └── PrayerHistoryScreen.tsx
│   │   ├── quran/
│   │   │   ├── QuranTrackerScreen.tsx
│   │   │   └── QuranProgressScreen.tsx
│   │   ├── goals/
│   │   │   ├── GoalsScreen.tsx
│   │   │   ├── CreateGoalScreen.tsx
│   │   │   └── GoalDetailScreen.tsx
│   │   ├── fasting/
│   │   │   └── FastingTrackerScreen.tsx
│   │   ├── dhikr/
│   │   │   └── DhikrCounterScreen.tsx
│   │   ├── calendar/
│   │   │   └── CalendarScreen.tsx
│   │   └── settings/
│   │       ├── SettingsScreen.tsx
│   │       ├── ProfileScreen.tsx
│   │       └── NotificationSettingsScreen.tsx
│   │
│   ├── components/             # Reusable components
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── prayer/
│   │   │   ├── PrayerCard.tsx
│   │   │   ├── PrayerTimeItem.tsx
│   │   │   └── NextPrayerCountdown.tsx
│   │   ├── quran/
│   │   │   ├── ProgressCircle.tsx
│   │   │   └── ReadingLogItem.tsx
│   │   ├── goals/
│   │   │   ├── GoalCard.tsx
│   │   │   ├── GoalProgressBar.tsx
│   │   │   └── GoalCategoryPicker.tsx
│   │   └── dashboard/
│   │       ├── StatsCard.tsx
│   │       ├── QuickActionButton.tsx
│   │       └── TodayOverview.tsx
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── usePrayerTimes.ts
│   │   ├── useLocation.ts
│   │   ├── useNotifications.ts
│   │   ├── useGoals.ts
│   │   └── useTheme.ts
│   │
│   ├── store/                  # State management
│   │   ├── index.ts
│   │   ├── authStore.ts
│   │   ├── prayerStore.ts
│   │   ├── quranStore.ts
│   │   ├── goalsStore.ts
│   │   └── settingsStore.ts
│   │
│   ├── services/               # API and external services
│   │   ├── api/
│   │   │   ├── auth.ts
│   │   │   ├── prayers.ts
│   │   │   ├── quran.ts
│   │   │   └── goals.ts
│   │   ├── firebase/
│   │   │   ├── config.ts
│   │   │   ├── auth.ts
│   │   │   └── firestore.ts
│   │   ├── prayerTimes.ts      # Prayer calculation logic
│   │   ├── notifications.ts    # Push notification service
│   │   └── storage.ts          # Local storage service
│   │
│   ├── utils/                  # Utility functions
│   │   ├── dateHelpers.ts
│   │   ├── hijriCalendar.ts
│   │   ├── validators.ts
│   │   ├── formatters.ts
│   │   └── constants.ts
│   │
│   ├── types/                  # TypeScript types
│   │   ├── auth.types.ts
│   │   ├── prayer.types.ts
│   │   ├── quran.types.ts
│   │   ├── goal.types.ts
│   │   └── navigation.types.ts
│   │
│   ├── theme/                  # Styling and theming
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── theme.ts
│   │
│   └── assets/                 # Static assets
│       ├── images/
│       ├── icons/
│       ├── fonts/
│       └── sounds/
│           └── adhan.mp3
│
└── __tests__/                  # Test files
    ├── components/
    ├── screens/
    ├── hooks/
    └── utils/
```

---

## 4. Development Phases

### Phase 1: Setup & Foundation (Week 1-2)

#### Week 1: Project Initialization
**Goals**: Set up development environment and project structure

**Tasks**:
- [ ] Initialize Expo project with TypeScript
  ```bash
  npx create-expo-app ramadan-planner --template expo-template-blank-typescript
  ```
- [ ] Set up Git repository and GitHub
- [ ] Configure ESLint and Prettier
- [ ] Install core dependencies:
  ```bash
  npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
  npm install react-native-paper react-native-vector-icons
  npm install zustand @react-hook-form zod
  npm install date-fns moment-hijri
  npm install expo-location expo-notifications
  ```
- [ ] Set up project folder structure
- [ ] Configure TypeScript paths and aliases
- [ ] Set up environment variables (.env)
- [ ] Create basic theme configuration (colors, typography)

**Deliverables**:
- ✅ Working Expo project
- ✅ Project structure in place
- ✅ Development environment configured

---

#### Week 2: Authentication & Navigation
**Goals**: Implement user authentication and app navigation

**Tasks**:
- [ ] Set up Firebase/Supabase project
- [ ] Configure Firebase Auth
- [ ] Create authentication store (Zustand)
- [ ] Build authentication screens:
  - [ ] Login screen with email/password
  - [ ] Sign up screen with validation
  - [ ] Forgot password screen
  - [ ] Onboarding screens (3-4 slides)
- [ ] Implement authentication logic:
  - [ ] Sign up with email verification
  - [ ] Login with session management
  - [ ] Password reset
  - [ ] Auto-login with stored token
- [ ] Set up navigation structure:
  - [ ] Auth Navigator (Login, SignUp, Onboarding)
  - [ ] Main Navigator (Tab Navigator)
  - [ ] Root Navigator (Auth vs Main)
- [ ] Create protected route logic
- [ ] Add loading states and error handling

**Deliverables**:
- ✅ Working authentication flow
- ✅ Navigation structure in place
- ✅ User can sign up, login, and logout

---

### Phase 2: Core Features (Week 3-8)

#### Week 3: Dashboard & Prayer Times Setup
**Goals**: Build dashboard and prayer time calculation

**Tasks**:
- [ ] Implement prayer time calculation service:
  - [ ] Integrate adhan.js library
  - [ ] Support multiple calculation methods
  - [ ] Handle location-based calculations
- [ ] Request and handle location permissions
- [ ] Create prayer times store
- [ ] Build Dashboard screen:
  - [ ] Today's date (Hijri + Gregorian)
  - [ ] Days remaining in Ramadan
  - [ ] Next prayer countdown
  - [ ] Quick stats cards
  - [ ] Quick action buttons
- [ ] Create reusable components:
  - [ ] StatsCard component
  - [ ] CountdownTimer component
  - [ ] QuickActionButton component
- [ ] Implement Hijri calendar conversion
- [ ] Add pull-to-refresh functionality

**Deliverables**:
- ✅ Functional dashboard
- ✅ Accurate prayer times based on location
- ✅ Hijri calendar integration

---

#### Week 4: Prayer Tracker
**Goals**: Complete prayer tracking functionality

**Tasks**:
- [ ] Create Prayer Times screen:
  - [ ] Display all 5 daily prayers
  - [ ] Show prayer times with status (upcoming, current, passed)
  - [ ] Countdown to next prayer
  - [ ] Mark prayer as completed (on time, late, missed)
- [ ] Build prayer tracking components:
  - [ ] PrayerCard component
  - [ ] PrayerTimeItem component
  - [ ] Prayer status indicators
- [ ] Implement prayer tracking logic:
  - [ ] Store prayer completion in database
  - [ ] Calculate prayer statistics
  - [ ] Track prayer streaks
- [ ] Create Prayer History screen:
  - [ ] Calendar view of past prayers
  - [ ] Monthly statistics
  - [ ] Completion percentage
- [ ] Set up local notifications:
  - [ ] Request notification permissions
  - [ ] Schedule prayer time notifications
  - [ ] Schedule pre-prayer reminders
  - [ ] Add notification sound options
- [ ] Implement background notification scheduling

**Deliverables**:
- ✅ Complete prayer tracking system
- ✅ Prayer notifications working
- ✅ Prayer history and statistics

---

#### Week 5: Quran Reading Tracker
**Goals**: Build Quran reading tracking feature

**Tasks**:
- [ ] Create Quran tracker store
- [ ] Build Quran Tracker screen:
  - [ ] Set reading goal (pages/juz per day)
  - [ ] Log daily reading (input pages/juz)
  - [ ] Visual progress indicators
  - [ ] Reading history list
- [ ] Create Quran Progress screen:
  - [ ] Circular progress chart (overall completion)
  - [ ] Daily reading streak
  - [ ] Total pages/juz read
  - [ ] Estimated completion date
- [ ] Build Quran components:
  - [ ] ProgressCircle component
  - [ ] ReadingLogItem component
  - [ ] GoalSetter component
- [ ] Implement reading log functionality:
  - [ ] Add reading entry
  - [ ] Edit/delete entries
  - [ ] Calculate progress
- [ ] Add celebration animations for milestones:
  - [ ] Completing a juz
  - [ ] Completing the full Quran
  - [ ] Maintaining streak

**Deliverables**:
- ✅ Quran reading tracker functional
- ✅ Progress visualization
- ✅ Reading history and statistics

---

#### Week 6: Goal System (Part 1)
**Goals**: Implement goal creation and management

**Tasks**:
- [ ] Create goals store
- [ ] Define goal data model:
  ```typescript
  interface Goal {
    id: string;
    userId: string;
    title: string;
    description: string;
    category: 'prayer' | 'quran' | 'charity' | 'dhikr' | 'personal';
    targetValue: number;
    currentValue: number;
    frequency: 'daily' | 'weekly' | 'monthly';
    startDate: Date;
    endDate: Date;
    isCompleted: boolean;
    streak: number;
  }
  ```
- [ ] Build Goals screen:
  - [ ] List of active goals
  - [ ] Goal cards with progress
  - [ ] Filter by category
  - [ ] Add new goal button
- [ ] Create Goal components:
  - [ ] GoalCard component
  - [ ] GoalProgressBar component
  - [ ] GoalCategoryPicker component
- [ ] Build Create Goal screen:
  - [ ] Goal title and description inputs
  - [ ] Category selection
  - [ ] Target value input
  - [ ] Frequency selection (daily/weekly/monthly)
  - [ ] Date range picker
  - [ ] Form validation
- [ ] Implement goal CRUD operations:
  - [ ] Create goal
  - [ ] Read goals
  - [ ] Update goal progress
  - [ ] Delete goal

**Deliverables**:
- ✅ Goal creation working
- ✅ Goals list displaying correctly
- ✅ Basic goal management

---

#### Week 7: Goal System (Part 2) & Notifications
**Goals**: Complete goal tracking and reminders

**Tasks**:
- [ ] Build Goal Detail screen:
  - [ ] Goal information
  - [ ] Progress chart
  - [ ] Daily log/history
  - [ ] Edit/delete options
- [ ] Implement goal tracking:
  - [ ] Mark daily progress
  - [ ] Calculate completion percentage
  - [ ] Track streaks
  - [ ] Detect goal completion
- [ ] Add goal insights:
  - [ ] Success rate
  - [ ] Best performing goals
  - [ ] Motivational messages
- [ ] Set up goal notifications:
  - [ ] Daily goal reminders
  - [ ] Goal completion celebrations
  - [ ] Streak milestone notifications
- [ ] Implement notification scheduling:
  - [ ] Schedule daily check-in reminders
  - [ ] Reschedule on app open
  - [ ] Handle notification taps
- [ ] Add notification settings:
  - [ ] Enable/disable by type
  - [ ] Set reminder times
  - [ ] Choose notification sounds

**Deliverables**:
- ✅ Complete goal tracking system
- ✅ Goal notifications working
- ✅ Goal insights and statistics

---

#### Week 8: Testing & Bug Fixes
**Goals**: Test core features and fix bugs

**Tasks**:
- [ ] Write unit tests:
  - [ ] Prayer time calculations
  - [ ] Hijri calendar conversions
  - [ ] Goal progress calculations
  - [ ] Utility functions
- [ ] Write integration tests:
  - [ ] Authentication flow
  - [ ] Prayer tracking flow
  - [ ] Goal creation flow
- [ ] Manual testing:
  - [ ] Test on iOS device/simulator
  - [ ] Test on Android device/emulator
  - [ ] Test different screen sizes
  - [ ] Test offline functionality
- [ ] Fix identified bugs
- [ ] Performance optimization:
  - [ ] Optimize re-renders
  - [ ] Lazy load screens
  - [ ] Optimize images
- [ ] Code review and refactoring

**Deliverables**:
- ✅ Core features tested and stable
- ✅ Major bugs fixed
- ✅ Performance optimized

---

### Phase 3: Additional Features (Week 9-10)

#### Week 9: Fasting Tracker & Dhikr Counter
**Goals**: Build fasting and dhikr features

**Tasks**:
- [ ] Create Fasting Tracker screen:
  - [ ] Daily fasting log
  - [ ] Mark fast as completed/missed
  - [ ] Qada (makeup) fast tracker
  - [ ] Suhoor and Iftar countdown timers
  - [ ] Fasting statistics
- [ ] Implement fasting notifications:
  - [ ] Suhoor reminder (30 min before)
  - [ ] Iftar reminder (15 min before)
  - [ ] Dua reminder at iftar time
- [ ] Build Dhikr Counter screen:
  - [ ] Digital tasbih (tap counter)
  - [ ] Preset dhikr phrases
  - [ ] Custom dhikr option
  - [ ] Set target count
  - [ ] Vibration feedback
  - [ ] Reset button
- [ ] Create dhikr history:
  - [ ] Daily dhikr count
  - [ ] Total count per phrase
  - [ ] Streak tracking
- [ ] Add haptic feedback for counter

**Deliverables**:
- ✅ Fasting tracker functional
- ✅ Dhikr counter working
- ✅ Related notifications set up

---

#### Week 10: Calendar & Settings
**Goals**: Complete calendar view and settings

**Tasks**:
- [ ] Build Calendar screen:
  - [ ] Monthly calendar view
  - [ ] Hijri and Gregorian dates
  - [ ] Highlight special nights (Laylatul Qadr)
  - [ ] Daily summary on date tap
  - [ ] Color-coded activity indicators
- [ ] Create day detail view:
  - [ ] Prayers completed
  - [ ] Quran pages read
  - [ ] Goals achieved
  - [ ] Notes section
- [ ] Build Settings screen:
  - [ ] Profile section
  - [ ] Location settings
  - [ ] Prayer calculation method
  - [ ] Notification settings
  - [ ] Display settings (theme, language)
  - [ ] About section
  - [ ] Logout button
- [ ] Implement settings functionality:
  - [ ] Update user profile
  - [ ] Change location
  - [ ] Toggle dark/light mode
  - [ ] Change language (if multi-language)
  - [ ] Manage notification preferences
- [ ] Add Profile screen:
  - [ ] Edit name and photo
  - [ ] Change password
  - [ ] Delete account option

**Deliverables**:
- ✅ Calendar view functional
- ✅ Settings working
- ✅ User profile management

---

### Phase 4: Polish & Testing (Week 11-12)

#### Week 11: UI/UX Polish & Animations
**Goals**: Enhance user experience and visual appeal

**Tasks**:
- [ ] Implement animations:
  - [ ] Screen transitions
  - [ ] Button press animations
  - [ ] Progress bar animations
  - [ ] Celebration animations (confetti, etc.)
  - [ ] Loading skeletons
- [ ] Improve UI consistency:
  - [ ] Standardize spacing and padding
  - [ ] Consistent color usage
  - [ ] Uniform typography
  - [ ] Icon consistency
- [ ] Add empty states:
  - [ ] No goals created
  - [ ] No prayer history
  - [ ] No Quran reading logged
- [ ] Add error states:
  - [ ] Network error
  - [ ] Location permission denied
  - [ ] Authentication errors
- [ ] Implement dark mode:
  - [ ] Dark theme colors
  - [ ] Theme toggle in settings
  - [ ] Persist theme preference
- [ ] Accessibility improvements:
  - [ ] Add accessibility labels
  - [ ] Improve contrast ratios
  - [ ] Support screen readers
  - [ ] Keyboard navigation (if applicable)
- [ ] Add onboarding tutorial:
  - [ ] Feature highlights
  - [ ] Permission requests with explanations
  - [ ] Quick setup wizard

**Deliverables**:
- ✅ Polished UI with animations
- ✅ Dark mode implemented
- ✅ Improved accessibility

---

#### Week 12: Comprehensive Testing & Bug Fixes
**Goals**: Thorough testing and bug resolution

**Tasks**:
- [ ] Functional testing:
  - [ ] Test all user flows
  - [ ] Test edge cases
  - [ ] Test error scenarios
  - [ ] Test offline mode
- [ ] Device testing:
  - [ ] Test on multiple iOS devices
  - [ ] Test on multiple Android devices
  - [ ] Test on tablets
  - [ ] Test different OS versions
- [ ] Performance testing:
  - [ ] App launch time
  - [ ] Screen transition speed
  - [ ] Memory usage
  - [ ] Battery consumption
  - [ ] Network usage
- [ ] Notification testing:
  - [ ] Test all notification types
  - [ ] Test notification scheduling
  - [ ] Test notification actions
  - [ ] Test background notifications
- [ ] Security testing:
  - [ ] Test authentication security
  - [ ] Test data encryption
  - [ ] Test API security
- [ ] User acceptance testing (UAT):
  - [ ] Recruit 10-20 beta testers
  - [ ] Collect feedback
  - [ ] Prioritize issues
- [ ] Fix all critical and high-priority bugs
- [ ] Optimize performance issues
- [ ] Update documentation

**Deliverables**:
- ✅ Fully tested application
- ✅ All critical bugs fixed
- ✅ Performance optimized
- ✅ Beta tester feedback incorporated

---

### Phase 5: Launch Preparation (Week 13-14)

#### Week 13: App Store Preparation
**Goals**: Prepare for app store submission

**Tasks**:
- [ ] Create app store assets:
  - [ ] App icon (1024x1024)
  - [ ] Screenshots (iOS and Android)
  - [ ] Feature graphic (Android)
  - [ ] Promotional images
- [ ] Write app store descriptions:
  - [ ] App title
  - [ ] Short description
  - [ ] Full description
  - [ ] Keywords for ASO
  - [ ] What's new section
- [ ] Prepare legal documents:
  - [ ] Privacy policy
  - [ ] Terms of service
  - [ ] Data deletion instructions
- [ ] Set up app store accounts:
  - [ ] Apple Developer account
  - [ ] Google Play Console account
- [ ] Configure app metadata:
  - [ ] App name and bundle ID
  - [ ] Version number
  - [ ] Age rating
  - [ ] Category selection
- [ ] Build production versions:
  - [ ] iOS build with EAS Build
  - [ ] Android build with EAS Build
  - [ ] Test production builds
- [ ] Set up analytics:
  - [ ] Firebase Analytics
  - [ ] Crash reporting (Sentry)
  - [ ] User behavior tracking

**Deliverables**:
- ✅ App store assets ready
- ✅ Production builds created
- ✅ Legal documents prepared

---

#### Week 14: Launch & Monitoring
**Goals**: Submit to app stores and monitor launch

**Tasks**:
- [ ] Submit to Apple App Store:
  - [ ] Upload build via App Store Connect
  - [ ] Fill in app information
  - [ ] Submit for review
  - [ ] Respond to review feedback if needed
- [ ] Submit to Google Play Store:
  - [ ] Upload APK/AAB via Play Console
  - [ ] Fill in store listing
  - [ ] Submit for review
- [ ] Set up monitoring:
  - [ ] Monitor crash reports
  - [ ] Monitor analytics
  - [ ] Monitor user reviews
  - [ ] Set up alerts for critical issues
- [ ] Prepare support channels:
  - [ ] Support email
  - [ ] FAQ document
  - [ ] In-app feedback form
- [ ] Create marketing materials:
  - [ ] Social media posts
  - [ ] Website landing page
  - [ ] Demo video
  - [ ] Press release
- [ ] Soft launch (optional):
  - [ ] Release to limited regions first
  - [ ] Monitor performance
  - [ ] Fix any issues
  - [ ] Gradual rollout
- [ ] Official launch:
  - [ ] Announce on social media
  - [ ] Reach out to Islamic influencers
  - [ ] Submit to app review sites
  - [ ] Community outreach (mosques, Islamic centers)

**Deliverables**:
- ✅ App live on App Store and Play Store
- ✅ Monitoring systems in place
- ✅ Marketing campaign launched

---

## 5. Key Implementation Details

### 5.1 Authentication Implementation

```typescript
// src/services/firebase/auth.ts
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from './config';

export const authService = {
  signUp: async (email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },
  
  signIn: async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },
  
  signOut: async () => {
    await signOut(auth);
  },
  
  resetPassword: async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  }
};
```

### 5.2 Prayer Times Calculation

```typescript
// src/services/prayerTimes.ts
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import { format } from 'date-fns';

export const calculatePrayerTimes = (
  latitude: number,
  longitude: number,
  date: Date = new Date(),
  method: string = 'MuslimWorldLeague'
) => {
  const coordinates = new Coordinates(latitude, longitude);
  const params = CalculationMethod[method]();
  const prayerTimes = new PrayerTimes(coordinates, date, params);
  
  return {
    fajr: format(prayerTimes.fajr, 'HH:mm'),
    sunrise: format(prayerTimes.sunrise, 'HH:mm'),
    dhuhr: format(prayerTimes.dhuhr, 'HH:mm'),
    asr: format(prayerTimes.asr, 'HH:mm'),
    maghrib: format(prayerTimes.maghrib, 'HH:mm'),
    isha: format(prayerTimes.isha, 'HH:mm'),
  };
};
```

### 5.3 Notification Scheduling

```typescript
// src/services/notifications.ts
import * as Notifications from 'expo-notifications';

export const schedulePrayerNotifications = async (prayerTimes: PrayerTimes) => {
  // Cancel existing notifications
  await Notifications.cancelAllScheduledNotificationsAsync();
  
  // Schedule notifications for each prayer
  for (const [prayer, time] of Object.entries(prayerTimes)) {
    const [hours, minutes] = time.split(':').map(Number);
    const trigger = new Date();
    trigger.setHours(hours, minutes, 0);
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${prayer} Prayer Time`,
        body: `It's time for ${prayer} prayer`,
        sound: 'adhan.mp3',
      },
      trigger,
    });
  }
};
```

### 5.4 State Management (Zustand)

```typescript
// src/store/prayerStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PrayerState {
  prayerTimes: PrayerTimes | null;
  completedPrayers: Record<string, boolean>;
  setPrayerTimes: (times: PrayerTimes) => void;
  markPrayerComplete: (prayer: string) => void;
}

export const usePrayerStore = create<PrayerState>()(
  persist(
    (set) => ({
      prayerTimes: null,
      completedPrayers: {},
      setPrayerTimes: (times) => set({ prayerTimes: times }),
      markPrayerComplete: (prayer) =>
        set((state) => ({
          completedPrayers: { ...state.completedPrayers, [prayer]: true },
        })),
    }),
    {
      name: 'prayer-storage',
    }
  )
);
```

---

## 6. Testing Strategy

### Unit Tests
- Prayer time calculations
- Hijri calendar conversions
- Goal progress calculations
- Date/time utilities
- Validation functions

### Integration Tests
- Authentication flow
- Prayer tracking flow
- Goal creation and tracking
- Notification scheduling
- Data persistence

### E2E Tests (Optional)
- Complete user journeys
- Onboarding to goal completion
- Prayer tracking over multiple days

### Manual Testing Checklist
- [ ] Authentication works on both platforms
- [ ] Prayer times accurate for different locations
- [ ] Notifications trigger at correct times
- [ ] Offline mode works for core features
- [ ] Dark mode displays correctly
- [ ] App doesn't crash on low memory devices
- [ ] Smooth performance on older devices
- [ ] Proper handling of permission denials

---

## 7. Deployment Strategy

### Development Environment
- Use Expo Go for rapid development
- Hot reload for instant feedback

### Staging Environment
- Use Expo EAS Build for internal testing
- TestFlight (iOS) and Internal Testing (Android)
- Beta tester group (10-20 users)

### Production Environment
- Build with EAS Build
- Submit to App Store and Play Store
- Gradual rollout (10% → 50% → 100%)

### CI/CD Pipeline
```yaml
# .github/workflows/ci.yml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: expo/expo-github-action@v8
      - run: eas build --platform all --non-interactive
```

---

## 8. Risk Mitigation

### Technical Risks

| Risk | Mitigation |
|------|------------|
| Inaccurate prayer times | Use well-tested adhan.js library, allow manual adjustment |
| Notification not firing | Test extensively, use reliable Expo Notifications API |
| App crashes | Implement error boundaries, use Sentry for crash reporting |
| Poor performance | Profile regularly, optimize re-renders, lazy load |
| Data loss | Implement cloud sync, regular backups |

### Project Risks

| Risk | Mitigation |
|------|------------|
| Timeline delays | Build MVP first, prioritize features, cut scope if needed |
| Scope creep | Stick to PRD, defer non-essential features to v2 |
| Resource constraints | Focus on core features, use pre-built components |
| App store rejection | Follow guidelines strictly, prepare for review feedback |

---

## 9. Success Metrics & KPIs

### Development Metrics
- Code coverage: > 70%
- Build success rate: > 95%
- Critical bugs: 0 before launch
- App size: < 50MB

### Launch Metrics (First Month)
- Downloads: 10,000+
- Daily Active Users: 60%+
- Crash-free rate: > 99%
- Average session duration: > 5 minutes
- Retention (Day 7): > 40%

### User Engagement (During Ramadan)
- Prayer tracking usage: > 70% of users
- Goal completion rate: > 50%
- Daily app opens: > 3 per user
- Notification engagement: > 60%

---

## 10. Post-Launch Plan

### Week 1-2 After Launch
- Monitor crash reports and fix critical bugs
- Respond to user reviews
- Collect user feedback
- Analyze usage data

### Month 1-2 After Launch
- Release bug fix updates
- Implement high-priority user requests
- Optimize performance based on data
- Plan v2 features

### Future Versions (v2, v3)
- Community features
- Built-in Quran reader
- Hadith of the day
- Mosque finder
- Gamification
- Family accounts

---

## 11. Resources & References

### Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Adhan.js](https://github.com/batoulapps/adhan-js)

### Design Resources
- [Islamic Design Patterns](https://www.islamicdesignpatterns.com/)
- [Material Design](https://material.io/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

### Tools
- [Figma](https://www.figma.com/) - Design
- [Expo EAS](https://expo.dev/eas) - Build and deployment
- [Sentry](https://sentry.io/) - Error tracking
- [Firebase](https://firebase.google.com/) - Backend services

---

## 12. Team Responsibilities

### Full-Stack Developer
- Implement all features
- Write tests
- Fix bugs
- Deploy to app stores

### UI/UX Designer
- Create wireframes and mockups
- Design app icon and assets
- Ensure consistent design language
- Conduct usability testing

### QA Tester
- Write test cases
- Perform manual testing
- Report bugs
- Verify bug fixes

### Project Manager
- Track progress
- Manage timeline
- Coordinate team
- Communicate with stakeholders

---

## 13. Next Steps

### Immediate Actions (This Week)
1. ✅ Review and approve PRD
2. ✅ Review and approve Implementation Plan
3. [ ] Set up development environment
4. [ ] Create Figma designs
5. [ ] Initialize Expo project
6. [ ] Set up Firebase project
7. [ ] Create GitHub repository
8. [ ] Schedule weekly team meetings

### Week 1 Goals
- Complete project setup
- Begin authentication implementation
- Create basic navigation structure
- Set up CI/CD pipeline

---

**Document Version**: 1.0  
**Last Updated**: February 15, 2026  
**Owner**: Development Team  
**Status**: Ready for Implementation
