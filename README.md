# FlowMind — AI Productivity Companion

> Never miss your deadlines, assignments, meetings, or bills again. An AI companion that proactively plans, prioritizes, and helps you execute.

**100% free stack. Zero paid services.**

---

## 🖼️ Add Your Images & Logo

Drop these files into `/public`:

| File | Used in | Recommended size |
|---|---|---|
| `logo.png` | Navbar, Sidebar, Footer | 64×64px, transparent PNG |
| `hero-bg.jpg` | Hero section background | 1920×1080px |
| `feature-1.jpg` | AI Prioritization card | 800×450px |
| `feature-2.jpg` | Smart Scheduling card | 800×450px |
| `feature-3.jpg` | Habit Tracking card | 800×450px |
| `avatar-placeholder.png` | User avatar in sidebar | 128×128px |
| `favicon.ico` | Browser tab icon | 32×32px |

Then uncomment the `<Image />` tags marked with `// DROP YOUR ... HERE` comments in:
- `components/landing/navbar.tsx`
- `components/landing/hero.tsx`
- `components/landing/features-scroll.tsx`
- `components/landing/footer.tsx`
- `components/dashboard/sidebar.tsx`

---

## Setup (5 minutes)

```bash
npm install
cp .env.local.example .env.local
```

### Get free API keys:
- **Groq**: console.groq.com → API Keys (30 sec)
- **Gemini**: aistudio.google.com → Get API Key (30 sec)
- **Supabase**: supabase.com → New Project (2 min) — run SQL in `lib/supabase.ts`

```bash
npm run dev
```

---

## Works without API keys

All AI routes have safe fallbacks — the app runs fully in demo mode with seed data (5 tasks, 3 habits, weekly stats) even without keys configured.

---

## Architecture

```
app/
  page.tsx              # Landing page
  dashboard/page.tsx     # Main app (all 6 views)
  api/                   # 4 AI routes (Groq + Gemini)

components/
  landing/               # Hero, features, navbar, footer
  dashboard/              # Sidebar, topbar, AI briefing, stats, radar
  tasks/                  # Task input, list, cards
  calendar/               # Monthly calendar with task plotting
  habits/                 # GitHub-style streak tracker
  analytics/               # Recharts productivity graphs
  assistant/               # Floating AI chat + voice input

lib/
  store.ts               # Zustand global state (persisted)
  types.ts                # All TypeScript interfaces
  groq.ts / gemini.ts      # AI wrappers
  supabase.ts              # DB sync (optional)
```

---

## Problem Statement Alignment

| Requirement | Implementation |
|---|---|
| Intelligent task prioritization | AI Prioritize button → Groq ranks by deadline+effort |
| AI-powered scheduling | Smart Schedule button → Gemini suggests time slots |
| Personalized recommendations | AI Daily Briefing card with live insights |
| Context-aware reminders | Topbar notification badge + overdue warnings |
| Calendar integration | Full monthly calendar view with deadline plotting |
| Goal/habit tracking | GitHub-style habit grid with streaks |
| Voice-enabled assistance | Web Speech API in AI Assistant chat |
| Autonomous planning | AI chat can create tasks directly from conversation |

Built free. Ship it. 🚀
