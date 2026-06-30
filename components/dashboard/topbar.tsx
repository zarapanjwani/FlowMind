"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Bell, Plus, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { format } from "date-fns";

interface TopbarProps { onAddTask: () => void; }

export default function Topbar({ onAddTask }: TopbarProps) {
  const { tasks, insights, user } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);

  const overdueCount = tasks.filter(t =>
    t.status !== "done" && t.deadline < format(new Date(), "yyyy-MM-dd")
  ).length;

  const dueToday = tasks.filter(t =>
    t.status !== "done" && t.deadline === format(new Date(), "yyyy-MM-dd")
  ).length;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-6 py-4 border-b border-border/40 glass sticky top-0 z-20"
    >
      {/* Left — greeting */}
      <div>
        <h1 className="font-display font-bold text-text-primary text-lg">
          {greeting}, <span className="text-gradient">{user?.name ?? "there"}</span> 👋
        </h1>
        <p className="text-xs text-text-muted mt-0.5">
          {dueToday > 0
            ? `${dueToday} task${dueToday > 1 ? "s" : ""} due today${overdueCount > 0 ? ` · ${overdueCount} overdue` : ""}`
            : "All caught up today! 🎉"}
        </p>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <motion.div
          animate={{ width: searchOpen ? 200 : 36 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden"
        >
          {searchOpen ? (
            <input
              autoFocus
              onBlur={() => setSearchOpen(false)}
              placeholder="Search tasks..."
              className="fm-input text-sm py-1.5 pl-8 pr-3"
            />
          ) : null}
          <button
            onClick={() => setSearchOpen(v => !v)}
            className={`${searchOpen ? "absolute left-2 top-1/2 -translate-y-1/2" : "w-9 h-9 flex items-center justify-center glass rounded-xl border border-border/50 hover:border-primary/40"} text-text-muted hover:text-text-primary transition-colors`}
          >
            <Search size={15} />
          </button>
        </motion.div>

        {/* Notifications */}
        <div className="relative">
          <button className="w-9 h-9 flex items-center justify-center glass rounded-xl border border-border/50 hover:border-primary/40 text-text-muted hover:text-text-primary transition-colors">
            <Bell size={15} />
          </button>
          {insights.filter(i => i.type === "warning").length > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-danger flex items-center justify-center"
            >
              <span className="text-white text-xs font-bold">{insights.filter(i => i.type === "warning").length}</span>
            </motion.div>
          )}
        </div>

        {/* AI Prioritize */}
        <Button variant="outline" size="sm" className="gap-1.5 hidden sm:flex">
          <Zap size={13} className="text-primary-glow" />
          AI Prioritize
        </Button>

        {/* Add task */}
        <Button variant="primary" size="sm" glow onClick={onAddTask} className="gap-1.5">
          <Plus size={15} />
          <span className="hidden sm:inline">Add Task</span>
        </Button>
      </div>
    </motion.header>
  );
}
