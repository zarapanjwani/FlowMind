"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Clock, ChevronDown, Trash2, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Task } from "@/lib/types";
import { differenceInHours, differenceInDays, format, isPast } from "date-fns";
import confetti from "canvas-confetti";

const PRIORITY_DOT: Record<string, string> = {
  critical: "#dc2626", high: "#f59e0b", medium: "#06b6d4", low: "#10b981",
};

function getDeadlineLabel(deadline: string, status: string) {
  if (status === "done") return { text: "Completed", urgent: false };
  const date = new Date(deadline);
  const now = new Date();
  if (isPast(date) && format(date, "yyyy-MM-dd") !== format(now, "yyyy-MM-dd")) {
    return { text: "Overdue", urgent: true };
  }
  const hours = differenceInHours(date, now);
  if (hours <= 0) return { text: "Due now", urgent: true };
  if (hours < 24) return { text: `Due in ${hours}h`, urgent: true };
  const days = differenceInDays(date, now);
  return { text: `Due in ${days}d`, urgent: false };
}

export default function TaskCard({ task, index }: { task: Task; index: number }) {
  const { markTaskDone, deleteTask, updateTask } = useStore();
  const [expanded, setExpanded] = useState(false);
  const deadlineInfo = getDeadlineLabel(task.deadline, task.status);
  const isDone = task.status === "done";
  const doneSubtasks = task.subtasks.filter(s => s.done).length;

  const handleComplete = () => {
    if (!isDone) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#8b5cf6", "#06b6d4", "#10b981"],
      });
    }
    markTaskDone(task.id);
  };

  const toggleSubtask = (subId: string) => {
    updateTask(task.id, {
      subtasks: task.subtasks.map(s => s.id === subId ? { ...s, done: !s.done } : s),
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, height: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className={`tilt-3d glass rounded-2xl border transition-all duration-300 overflow-hidden ${
        isDone ? "border-success/20 opacity-60" : deadlineInfo.urgent ? "border-danger/30" : "border-border/40 hover:border-primary/30"
      }`}
    >
      <div className="p-4 flex items-start gap-3">
        {/* Checkbox */}
        <button onClick={handleComplete} className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110">
          {isDone ? (
            <CheckCircle2 size={20} className="text-success" />
          ) : (
            <Circle size={20} className="text-text-muted hover:text-primary-light transition-colors" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${isDone ? "line-through text-text-muted" : "text-text-primary"}`}>
                {task.title}
              </p>
              {task.description && (
                <p className="text-xs text-text-muted mt-0.5 line-clamp-1">{task.description}</p>
              )}
            </div>
            <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: PRIORITY_DOT[task.priority], boxShadow: `0 0 6px ${PRIORITY_DOT[task.priority]}` }} />
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-full border cat-${task.category}`}>
              {task.category}
            </span>
            <span className={`text-xs flex items-center gap-1 ${deadlineInfo.urgent ? "text-danger-light" : "text-text-muted"}`}>
              {deadlineInfo.urgent && <AlertCircle size={10} />}
              <Clock size={10} />
              {deadlineInfo.text}
            </span>
            {task.subtasks.length > 0 && (
              <button
                onClick={() => setExpanded(v => !v)}
                className="text-xs text-text-muted hover:text-primary-glow flex items-center gap-1 ml-auto transition-colors"
              >
                {doneSubtasks}/{task.subtasks.length}
                <motion.span animate={{ rotate: expanded ? 180 : 0 }}><ChevronDown size={11} /></motion.span>
              </button>
            )}
          </div>

          {/* AI score bar */}
          {!isDone && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1 bg-surface rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${PRIORITY_DOT[task.priority]}, ${PRIORITY_DOT[task.priority]}aa)` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${task.aiScore}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              </div>
              <span className="text-xs text-text-muted font-mono">{task.aiScore}</span>
            </div>
          )}

          {/* Subtasks */}
          <AnimatePresence>
            {expanded && task.subtasks.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 pt-3 border-t border-border/30 space-y-1.5">
                  {task.subtasks.map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => toggleSubtask(sub.id)}
                      className="flex items-center gap-2 text-xs w-full text-left group"
                    >
                      {sub.done ? (
                        <CheckCircle2 size={12} className="text-success flex-shrink-0" />
                      ) : (
                        <Circle size={12} className="text-text-muted group-hover:text-primary-light flex-shrink-0" />
                      )}
                      <span className={sub.done ? "line-through text-text-muted" : "text-text-secondary"}>
                        {sub.title}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Delete */}
        <button
          onClick={() => deleteTask(task.id)}
          className="text-text-faint hover:text-danger-light transition-colors p-1 flex-shrink-0 opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}
