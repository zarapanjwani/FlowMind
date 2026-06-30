// ============================================================
// FLOWMIND — SHARED TYPES
// ============================================================

export type Priority = "critical" | "high" | "medium" | "low";
export type TaskStatus = "pending" | "in-progress" | "done" | "overdue";
export type TaskCategory = "assignment" | "meeting" | "bill" | "personal" | "work" | "health" | "interview" | "exam" | "other";
export type ViewType = "dashboard" | "tasks" | "calendar" | "habits" | "analytics" | "assistant";

// ── Task ─────────────────────────────────────────────────────
export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: Priority;
  status: TaskStatus;
  deadline: string;          // ISO date string
  estimatedMinutes: number;
  tags: string[];
  subtasks: SubTask[];
  aiScore: number;           // 0-100 urgency score computed by AI
  createdAt: string;
  completedAt?: string;
  reminderAt?: string;
  notes?: string;
}

export interface SubTask {
  id: string;
  title: string;
  done: boolean;
}

// ── Habit ────────────────────────────────────────────────────
export interface Habit {
  id: string;
  title: string;
  emoji: string;
  color: string;
  frequency: "daily" | "weekly";
  targetDays: number[];      // 0=Sun … 6=Sat
  streak: number;
  longestStreak: number;
  completedDates: string[];  // ISO date strings
  createdAt: string;
}

// ── Calendar Event ────────────────────────────────────────────
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  duration?: number;         // minutes
  type: "task" | "meeting" | "reminder" | "habit";
  color: string;
  taskId?: string;
}

// ── AI Insights ───────────────────────────────────────────────
export interface AIInsight {
  id: string;
  type: "warning" | "tip" | "achievement" | "suggestion";
  title: string;
  body: string;
  action?: string;
  actionLabel?: string;
  createdAt: string;
}

// ── AI Prioritization Result ──────────────────────────────────
export interface AIPrioritizationResult {
  rankedTaskIds: string[];
  insights: AIInsight[];
  suggestedFocusTaskId: string;
  estimatedWorkload: string;
  productivityTip: string;
}

// ── AI Schedule ───────────────────────────────────────────────
export interface AIScheduleSlot {
  taskId: string;
  suggestedDate: string;
  suggestedTime: string;
  reason: string;
}

// ── AI Chat ───────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  action?: {
    type: "create-task" | "mark-done" | "set-reminder" | "open-view";
    payload: Record<string, unknown>;
  };
}

// ── Analytics ─────────────────────────────────────────────────
export interface DayStats {
  date: string;
  completed: number;
  total: number;
  focusMinutes: number;
  score: number;
}

export interface ProductivityStats {
  weeklyData: DayStats[];
  completionRate: number;
  currentStreak: number;
  longestStreak: number;
  totalCompleted: number;
  overdueCount: number;
  avgDailyScore: number;
}

// ── User Profile ──────────────────────────────────────────────
export interface UserProfile {
  name: string;
  role: "student" | "professional" | "entrepreneur" | "other";
  avatar?: string;
  timezone: string;
  workingHours: { start: string; end: string };
  createdAt: string;
}

// ── Store State ───────────────────────────────────────────────
export interface FlowMindState {
  // User
  user: UserProfile | null;
  setUser: (u: UserProfile) => void;

  // View
  activeView: ViewType;
  setActiveView: (v: ViewType) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (o: boolean) => void;

  // Tasks
  tasks: Task[];
  addTask: (t: Task) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  markTaskDone: (id: string) => void;

  // Habits
  habits: Habit[];
  addHabit: (h: Habit) => void;
  updateHabit: (id: string, patch: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  checkInHabit: (id: string, date: string) => void;

  // Events
  events: CalendarEvent[];
  addEvent: (e: CalendarEvent) => void;

  // AI
  insights: AIInsight[];
  setInsights: (i: AIInsight[]) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (m: ChatMessage) => void;
  clearChat: () => void;

  // Analytics
  stats: ProductivityStats | null;
  setStats: (s: ProductivityStats) => void;
}
