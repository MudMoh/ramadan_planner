# Development Guide - Ramadan Planner

## 🚀 Getting Started in VSCode

### Prerequisites
- **Bun** installed (`curl -fsSL https://bun.sh/install | bash`)
- **VSCode** with recommended extensions:
  - ESLint
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

### Setup Steps

1. **Clone the repository** (if not already done):
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Start development server**:
   ```bash
   bun dev
   ```
   The app will be available at `http://localhost:3000`

4. **Open in VSCode**:
   ```bash
   code .
   ```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Dashboard (home page)
│   └── globals.css         # Global styles
├── components/             # React components
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx
│       └── Card.tsx
├── lib/                    # Utilities and business logic
│   ├── store/              # Zustand state management
│   │   ├── authStore.ts    # Authentication state
│   │   ├── prayerStore.ts  # Prayer tracking state
│   │   └── goalsStore.ts   # Goals management state
│   └── utils/              # Helper functions
│       ├── prayerTimes.ts  # Prayer time calculations
│       └── hijriCalendar.ts # Hijri date utilities
└── types/                  # TypeScript type definitions
    └── index.ts
```

## 🎯 Next Features to Build

### 1. Authentication Pages (Priority: High)
**Files to create:**
- `src/app/login/page.tsx` - Login page
- `src/app/signup/page.tsx` - Signup page
- `src/components/auth/LoginForm.tsx` - Login form component
- `src/components/auth/SignupForm.tsx` - Signup form component

**What to implement:**
- Email/password login form with validation
- Signup form with name, email, password
- Form validation using `react-hook-form` and `zod`
- Integration with Supabase authentication
- Protected route middleware

**Example structure:**
```tsx
// src/app/login/page.tsx
"use client";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  );
}
```

### 2. Prayer Tracking Page (Priority: High)
**Files to create:**
- `src/app/prayers/page.tsx` - Prayer tracking page
- `src/components/prayers/PrayerCard.tsx` - Individual prayer card
- `src/components/prayers/PrayerHistory.tsx` - Prayer history view
- `src/components/prayers/PrayerStats.tsx` - Prayer statistics

**What to implement:**
- Mark prayers as completed/missed/late
- View prayer history (daily, weekly, monthly)
- Prayer streak tracking
- Prayer statistics and analytics

### 3. Quran Reading Tracker (Priority: Medium)
**Files to create:**
- `src/app/quran/page.tsx` - Quran tracker page
- `src/components/quran/QuranLogger.tsx` - Log reading form
- `src/components/quran/QuranProgress.tsx` - Progress visualization
- `src/lib/store/quranStore.ts` - Quran tracking state

**What to implement:**
- Log Quran reading (Surah, Ayah, Juz, pages)
- Progress visualization (circular progress bars)
- Reading goals and targets
- Daily reading streak

### 4. Goals Management (Priority: Medium)
**Files to create:**
- `src/app/goals/page.tsx` - Goals overview page
- `src/app/goals/new/page.tsx` - Create new goal page
- `src/components/goals/GoalCard.tsx` - Goal display card
- `src/components/goals/GoalForm.tsx` - Goal creation form

**What to implement:**
- Create goals with title, description, target, frequency
- Goal categories (Prayer, Quran, Charity, Dhikr, Fasting, Other)
- Track goal progress
- Mark goals as complete
- Goal statistics

### 5. Fasting Tracker (Priority: Medium)
**Files to create:**
- `src/app/fasting/page.tsx` - Fasting tracker page
- `src/components/fasting/FastingLog.tsx` - Log fasting
- `src/components/fasting/SuhoorTimer.tsx` - Suhoor countdown
- `src/components/fasting/IftarTimer.tsx` - Iftar countdown
- `src/lib/store/fastingStore.ts` - Fasting state

**What to implement:**
- Log daily fasts (completed/missed)
- Suhoor and Iftar countdown timers
- Track Qada fasts (makeup fasts)
- Fasting statistics

### 6. Dhikr Counter (Priority: Low)
**Files to create:**
- `src/app/dhikr/page.tsx` - Dhikr counter page
- `src/components/dhikr/Counter.tsx` - Digital tasbih
- `src/components/dhikr/DhikrPresets.tsx` - Preset dhikr phrases
- `src/lib/store/dhikrStore.ts` - Dhikr state

**What to implement:**
- Digital counter with tap/click to increment
- Preset dhikr phrases (SubhanAllah, Alhamdulillah, etc.)
- Count history and statistics
- Vibration feedback on mobile

### 7. Calendar View (Priority: Low)
**Files to create:**
- `src/app/calendar/page.tsx` - Calendar page
- `src/components/calendar/MonthView.tsx` - Monthly calendar
- `src/components/calendar/DayDetail.tsx` - Day detail view

**What to implement:**
- Monthly calendar view
- Show daily activities and completions
- Highlight special nights (Laylatul Qadr)
- Click day to see details

### 8. Settings Page (Priority: Medium)
**Files to create:**
- `src/app/settings/page.tsx` - Settings page
- `src/components/settings/PrayerSettings.tsx` - Prayer calculation settings
- `src/components/settings/NotificationSettings.tsx` - Notification preferences
- `src/components/settings/ProfileSettings.tsx` - User profile

**What to implement:**
- Prayer calculation method selection
- Location settings
- Notification preferences
- Theme toggle (light/dark)
- Language selection (future)

## 🛠️ Development Commands

```bash
# Start development server
bun dev

# Build for production
bun build

# Run type checking
bun typecheck

# Run linting
bun lint

# Run all checks before committing
bun typecheck && bun lint
```

## 🎨 Styling Guidelines

### Color Palette
- **Primary**: Teal/Green (`#0d9488`, `#14b8a6`)
- **Accent**: Gold/Amber (`#f59e0b`, `#fbbf24`)
- **Background**: White/Dark gray
- **Text**: Gray scale

### Tailwind Classes
```tsx
// Primary button
className="bg-teal-600 hover:bg-teal-700 text-white"

// Card
className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"

// Heading
className="text-2xl font-bold text-gray-900 dark:text-white"
```

## 📦 State Management with Zustand

### Creating a new store:
```typescript
// src/lib/store/exampleStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ExampleState {
  data: string[];
  addData: (item: string) => void;
}

export const useExampleStore = create<ExampleState>()(
  persist(
    (set) => ({
      data: [],
      addData: (item) => set((state) => ({ 
        data: [...state.data, item] 
      })),
    }),
    { name: "example-storage" }
  )
);
```

### Using a store in a component:
```tsx
"use client";
import { useExampleStore } from "@/lib/store/exampleStore";

export function ExampleComponent() {
  const { data, addData } = useExampleStore();
  
  return (
    <div>
      {data.map((item) => <div key={item}>{item}</div>)}
      <button onClick={() => addData("new item")}>Add</button>
    </div>
  );
}
```

## 🔐 Authentication with Supabase (To Implement)

### Setup Supabase:
1. Create a Supabase project at https://supabase.com
2. Get your project URL and anon key
3. Create `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

### Update authStore.ts:
```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Replace mock login with:
login: async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  set({ user: data.user, isAuthenticated: true });
},
```

## 🧪 Testing Tips

### Manual Testing Checklist:
- [ ] Prayer times update based on location
- [ ] Hijri date displays correctly
- [ ] Countdown timers work in real-time
- [ ] State persists after page refresh
- [ ] Dark mode toggle works
- [ ] Responsive on mobile devices
- [ ] Forms validate correctly
- [ ] Navigation works smoothly

### Browser Testing:
- Chrome/Edge (Chromium)
- Firefox
- Safari (if on Mac)
- Mobile browsers (Chrome Mobile, Safari iOS)

## 📱 Progressive Web App (PWA)

To make this installable on mobile devices, you'll need to add:

1. **Manifest file** (`public/manifest.json`):
```json
{
  "name": "Ramadan Planner",
  "short_name": "Ramadan",
  "description": "Your Spiritual Journey Companion",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0d9488",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

2. **Service Worker** (for offline support)
3. **Icons** (192x192 and 512x512 PNG)

## 🐛 Common Issues & Solutions

### Issue: Prayer times not showing
**Solution**: Check browser console for geolocation errors. Grant location permission or manually set coordinates.

### Issue: State not persisting
**Solution**: Check browser's local storage. Clear storage and refresh if corrupted.

### Issue: TypeScript errors
**Solution**: Run `bun typecheck` to see all errors. Make sure all types are properly imported.

### Issue: Styling not applying
**Solution**: Check Tailwind classes are correct. Restart dev server if styles aren't updating.

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Adhan.js Documentation](https://github.com/batoulapps/adhan-js)
- [Supabase Documentation](https://supabase.com/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)

## 🤝 Contributing

When adding new features:
1. Create a new branch: `git checkout -b feature/feature-name`
2. Make your changes
3. Test thoroughly
4. Run checks: `bun typecheck && bun lint`
5. Commit: `git commit -m "Add feature: description"`
6. Push: `git push origin feature/feature-name`

## 📝 Code Style

- Use TypeScript for all files
- Use functional components with hooks
- Use "use client" directive only when needed (interactivity, hooks)
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use meaningful variable and function names
- Add comments for complex logic

## 🎯 Current Progress

✅ **Completed:**
- Project setup and dependencies
- Dashboard with Hijri calendar
- Prayer times calculation and display
- Islamic design theme
- State management stores
- UI components (Button, Card)

🚧 **In Progress:**
- Prayer tracking functionality

⏳ **To Do:**
- Authentication system
- Quran reading tracker
- Goals management
- Fasting tracker
- Dhikr counter
- Calendar view
- Settings page
- Notifications

---

Happy coding! May Allah make this project beneficial for the Ummah. 🤲
