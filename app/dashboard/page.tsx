"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/dashboard/sidebar";
import Topbar from "@/components/dashboard/topbar";
import AIGreeting from "@/components/dashboard/ai-greeting";
import StatsBar from "@/components/dashboard/stats-bar";
import DeadlineRadar from "@/components/dashboard/deadline-radar";
import TaskInput from "@/components/tasks/task-input";
import TaskList from "@/components/tasks/task-list";
import CalendarView from "@/components/calendar/calendar-view";
import HabitTracker from "@/components/habits/habit-tracker";
import ProductivityGraph from "@/components/analytics/productivity-graph";
import AIAssistant from "@/components/assistant/ai-assistant";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { activeView } = useStore();
  const [taskModalOpen, setTaskModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-void overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar onAddTask={() => setTaskModalOpen(true)} />

        <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <AnimatePresence mode="wait">
            {activeView === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 max-w-7xl mx-auto"
              >
                <StatsBar />
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
                  <TaskList />
                  <div className="space-y-6">
                    <AIGreeting />
                    <DeadlineRadar />
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === "tasks" && (
              <motion.div key="tasks" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="max-w-3xl mx-auto">
                <TaskList />
              </motion.div>
            )}

            {activeView === "calendar" && (
              <motion.div key="calendar" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="max-w-6xl mx-auto">
                <CalendarView />
              </motion.div>
            )}

            {activeView === "habits" && (
              <motion.div key="habits" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="max-w-3xl mx-auto">
                <HabitTracker />
              </motion.div>
            )}

            {activeView === "analytics" && (
              <motion.div key="analytics" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="max-w-4xl mx-auto">
                <ProductivityGraph />
              </motion.div>
            )}

            {activeView === "assistant" && (
              <motion.div key="assistant" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="max-w-2xl mx-auto">
                <AIAssistant floating={false} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <TaskInput open={taskModalOpen} onClose={() => setTaskModalOpen(false)} />

      {/* Floating assistant on all views except assistant tab itself */}
      {activeView !== "assistant" && <AIAssistant floating />}
    </div>
  );
}
