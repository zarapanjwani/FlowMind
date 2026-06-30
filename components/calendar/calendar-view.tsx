"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import {
  startOfMonth, endOfMonth, eachDayOfInterval, format,
  isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek,
} from "date-fns";
import { toast } from "sonner";

const CATEGORY_COLORS: Record<string, string> = {
  assignment: "#8b5cf6", meeting: "#06b6d4", bill: "#f59e0b",
  interview: "#10b981", work: "#a78bfa", health: "#ec4899",
  exam: "#dc2626", personal: "#6366f1", other: "#6b7280",
};

export default function CalendarView() {
  const { tasks } = useStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const tasksByDate = useMemo(() => {
    const map: Record<string, typeof tasks> = {};
    tasks.forEach(t => {
      if (!map[t.deadline]) map[t.deadline] = [];
      map[t.deadline].push(t);
    });
    return map;
  }, [tasks]);

  const selectedTasks = selectedDate ? (tasksByDate[selectedDate] ?? []) : [];

  const runSmartSchedule = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: tasks.filter(t => t.status !== "done"), workingHours: { start: "09:00", end: "18:00" } }),
      });
      const data = await res.json();
      if (data.success) toast.success("AI scheduling suggestions generated", { description: `${data.data?.length ?? 0} tasks scheduled` });
    } catch {
      toast.error("Could not generate schedule");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
      {/* Calendar */}
      <div className="glass rounded-2xl p-5 border border-border/40">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <CalendarIcon size={18} className="text-primary-glow" />
            <h2 className="font-display font-semibold text-text-primary">
              {format(currentMonth, "MMMM yyyy")}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" loading={aiLoading} onClick={runSmartSchedule} className="gap-1.5 hidden sm:flex">
              <Sparkles size={12} /> Smart Schedule
            </Button>
            <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
              <ChevronLeft size={15} />
            </button>
            <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Weekday labels */}
        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
            <div key={d} className="text-xs text-text-muted text-center py-1">{d}</div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((day, i) => {
            const dateStr = format(day, "yyyy-MM-dd");
            const dayTasks = tasksByDate[dateStr] ?? [];
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isToday = isSameDay(day, new Date());
            const isSelected = selectedDate === dateStr;

            return (
              <motion.button
                key={dateStr}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.005 }}
                onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                className={`aspect-square rounded-xl p-1.5 flex flex-col items-center justify-start transition-all relative ${
                  isSelected ? "bg-primary/20 border border-primary/50" :
                  isToday ? "bg-primary/10 border border-primary/30" :
                  "border border-transparent hover:border-border/60 hover:bg-surface/40"
                } ${!isCurrentMonth ? "opacity-30" : ""}`}
              >
                <span className={`text-xs ${isToday ? "text-primary-glow font-bold" : "text-text-secondary"}`}>
                  {format(day, "d")}
                </span>
                {dayTasks.length > 0 && (
                  <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                    {dayTasks.slice(0, 3).map(t => (
                      <div
                        key={t.id}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: CATEGORY_COLORS[t.category], boxShadow: `0 0 4px ${CATEGORY_COLORS[t.category]}` }}
                      />
                    ))}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selected day panel */}
      <div className="glass rounded-2xl p-5 border border-border/40 h-fit">
        <h3 className="font-display font-semibold text-text-primary text-sm mb-4">
          {selectedDate ? format(new Date(selectedDate), "EEEE, MMM d") : "Select a date"}
        </h3>
        <div className="space-y-2">
          <AnimatePresence>
            {selectedTasks.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="p-3 rounded-xl bg-surface/50 border border-border/30"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[t.category] }} />
                  <span className="text-xs text-text-muted capitalize">{t.category}</span>
                </div>
                <p className="text-sm text-text-primary">{t.title}</p>
              </motion.div>
            ))}
          </AnimatePresence>
          {selectedDate && selectedTasks.length === 0 && (
            <p className="text-xs text-text-muted text-center py-6">No tasks on this day</p>
          )}
          {!selectedDate && (
            <p className="text-xs text-text-muted text-center py-6">Click a date to view tasks</p>
          )}
        </div>
      </div>
    </div>
  );
}
