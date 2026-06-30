"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FlowMindState, Task, Habit, CalendarEvent, AIInsight, ChatMessage, ProductivityStats, UserProfile, ViewType } from "./types";
import { format } from "date-fns";

// ── Demo seed data ────────────────────────────────────────────
const TODAY = format(new Date(), "yyyy-MM-dd");
const TOMORROW = format(new Date(Date.now() + 86400000), "yyyy-MM-dd");
const IN_3_DAYS = format(new Date(Date.now() + 86400000 * 3), "yyyy-MM-dd");
const YESTERDAY = format(new Date(Date.now() - 86400000), "yyyy-MM-dd");

const SEED_TASKS: Task[] = [
  {
    id: "t1", title: "Submit Machine Learning Assignment",
    description: "Complete chapters 4-6 exercises and submit on portal",
    category: "assignment", priority: "critical", status: "pending",
    deadline: TOMORROW, estimatedMinutes: 120, tags: ["ML", "college"],
    subtasks: [
      { id: "s1", title: "Complete chapter 4 exercises", done: true },
      { id: "s2", title: "Complete chapter 5 exercises", done: false },
      { id: "s3", title: "Submit on portal", done: false },
    ],
    aiScore: 94, createdAt: TODAY,
  },
  {
    id: "t2", title: "Pay Credit Card Bill",
    description: "HDFC credit card due date approaching",
    category: "bill", priority: "high", status: "pending",
    deadline: TODAY, estimatedMinutes: 10, tags: ["finance"],
    subtasks: [], aiScore: 88, createdAt: TODAY,
  },
  {
    id: "t3", title: "Interview Preparation — Google SWE",
    description: "Practice DSA, system design, and behavioral questions",
    category: "interview", priority: "high", status: "in-progress",
    deadline: IN_3_DAYS, estimatedMinutes: 240, tags: ["career", "coding"],
    subtasks: [
      { id: "s4", title: "Solve 5 LeetCode mediums", done: true },
      { id: "s5", title: "Review system design concepts", done: false },
      { id: "s6", title: "Prepare STAR stories", done: false },
    ],
    aiScore: 76, createdAt: TODAY,
  },
  {
    id: "t4", title: "Team Standup Meeting",
    description: "Daily sync with product team",
    category: "meeting", priority: "medium", status: "pending",
    deadline: TODAY, estimatedMinutes: 30, tags: ["work"],
    subtasks: [], aiScore: 70, createdAt: TODAY,
  },
  {
    id: "t5", title: "Project Proposal Draft",
    description: "First draft of Q3 product roadmap proposal",
    category: "work", priority: "medium", status: "pending",
    deadline: IN_3_DAYS, estimatedMinutes: 90, tags: ["work", "writing"],
    subtasks: [], aiScore: 55, createdAt: TODAY,
  },
];

const SEED_HABITS: Habit[] = [
  {
    id: "h1", title: "Morning Run", emoji: "🏃", color: "#10b981",
    frequency: "daily", targetDays: [1,2,3,4,5,6,0], streak: 7, longestStreak: 14,
    completedDates: [TODAY, YESTERDAY, format(new Date(Date.now()-86400000*2),"yyyy-MM-dd")],
    createdAt: TODAY,
  },
  {
    id: "h2", title: "Read 20 pages", emoji: "📚", color: "#8b5cf6",
    frequency: "daily", targetDays: [1,2,3,4,5,6,0], streak: 3, longestStreak: 10,
    completedDates: [TODAY, YESTERDAY],
    createdAt: TODAY,
  },
  {
    id: "h3", title: "Deep Work Block", emoji: "🧠", color: "#06b6d4",
    frequency: "daily", targetDays: [1,2,3,4,5], streak: 5, longestStreak: 12,
    completedDates: [YESTERDAY],
    createdAt: TODAY,
  },
];

const SEED_STATS: ProductivityStats = {
  weeklyData: [
    { date: format(new Date(Date.now()-86400000*6),"yyyy-MM-dd"), completed:3, total:5, focusMinutes:90,  score:72 },
    { date: format(new Date(Date.now()-86400000*5),"yyyy-MM-dd"), completed:5, total:6, focusMinutes:140, score:85 },
    { date: format(new Date(Date.now()-86400000*4),"yyyy-MM-dd"), completed:2, total:4, focusMinutes:60,  score:58 },
    { date: format(new Date(Date.now()-86400000*3),"yyyy-MM-dd"), completed:6, total:7, focusMinutes:180, score:91 },
    { date: format(new Date(Date.now()-86400000*2),"yyyy-MM-dd"), completed:4, total:5, focusMinutes:120, score:82 },
    { date: YESTERDAY,                                             completed:3, total:4, focusMinutes:100, score:78 },
    { date: TODAY,                                                 completed:1, total:5, focusMinutes:45,  score:40 },
  ],
  completionRate: 71,
  currentStreak: 7,
  longestStreak: 14,
  totalCompleted: 84,
  overdueCount: 1,
  avgDailyScore: 72,
};

// ── Store ─────────────────────────────────────────────────────
export const useStore = create<FlowMindState>()(
  persist(
    (set, get) => ({
      // User
      user: null,
      setUser: (u) => set({ user: u }),

      // View
      activeView: "dashboard",
      setActiveView: (v) => set({ activeView: v }),
      sidebarOpen: true,
      setSidebarOpen: (o) => set({ sidebarOpen: o }),

      // Tasks
      tasks: SEED_TASKS,
      addTask: (t) => set((s) => ({ tasks: [t, ...s.tasks] })),
      updateTask: (id, patch) =>
        set((s) => ({ tasks: s.tasks.map((t) => t.id === id ? { ...t, ...patch } : t) })),
      deleteTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      markTaskDone: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, status: "done", completedAt: new Date().toISOString() } : t
          ),
        })),

      // Habits
      habits: SEED_HABITS,
      addHabit: (h) => set((s) => ({ habits: [...s.habits, h] })),
      updateHabit: (id, patch) =>
        set((s) => ({ habits: s.habits.map((h) => h.id === id ? { ...h, ...patch } : h) })),
      deleteHabit: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),
      checkInHabit: (id, date) =>
        set((s) => ({
          habits: s.habits.map((h) => {
            if (h.id !== id) return h;
            const alreadyDone = h.completedDates.includes(date);
            const dates = alreadyDone
              ? h.completedDates.filter((d) => d !== date)
              : [...h.completedDates, date];
            return { ...h, completedDates: dates, streak: alreadyDone ? h.streak - 1 : h.streak + 1 };
          }),
        })),

      // Events
      events: [],
      addEvent: (e) => set((s) => ({ events: [...s.events, e] })),

      // AI
      insights: [
        { id:"i1", type:"warning", title:"Overdue Alert", body:"Credit card bill is due today. Pay immediately to avoid penalties.", createdAt: TODAY },
        { id:"i2", type:"tip",     title:"Focus Tip",    body:"Your ML assignment is due tomorrow. Block 2 hours this evening.", createdAt: TODAY },
        { id:"i3", type:"achievement", title:"7-Day Streak! 🔥", body:"You've maintained your morning run habit for 7 days straight.", createdAt: TODAY },
      ],
      setInsights: (i) => set({ insights: i }),

      chatMessages: [],
      addChatMessage: (m) => set((s) => ({ chatMessages: [...s.chatMessages, m] })),
      clearChat: () => set({ chatMessages: [] }),

      // Analytics
      stats: SEED_STATS,
      setStats: (s) => set({ stats: s }),
    }),
    {
      name: "flowmind-storage",
      partialize: (s) => ({
        user: s.user,
        tasks: s.tasks,
        habits: s.habits,
        events: s.events,
        chatMessages: s.chatMessages,
      }),
    }
  )
);
