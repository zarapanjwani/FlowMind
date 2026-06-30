"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Calendar, Tag, AlertCircle } from "lucide-react";
import { Modal } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import type { Task, TaskCategory, Priority } from "@/lib/types";
import { toast } from "sonner";
import { format } from "date-fns";

interface TaskInputProps { open: boolean; onClose: () => void; }

const CATEGORIES: { value: TaskCategory; label: string; emoji: string }[] = [
  { value: "assignment", label: "Assignment", emoji: "📝" },
  { value: "meeting", label: "Meeting", emoji: "🗓️" },
  { value: "bill", label: "Bill", emoji: "💳" },
  { value: "interview", label: "Interview", emoji: "🎯" },
  { value: "work", label: "Work", emoji: "💼" },
  { value: "health", label: "Health", emoji: "🏃" },
  { value: "exam", label: "Exam", emoji: "📚" },
  { value: "personal", label: "Personal", emoji: "✨" },
];

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: "critical", label: "Critical", color: "#dc2626" },
  { value: "high", label: "High", color: "#f59e0b" },
  { value: "medium", label: "Medium", color: "#06b6d4" },
  { value: "low", label: "Low", color: "#10b981" },
];

export default function TaskInput({ open, onClose }: TaskInputProps) {
  const { addTask } = useStore();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TaskCategory>("assignment");
  const [priority, setPriority] = useState<Priority>("medium");
  const [deadline, setDeadline] = useState(format(new Date(), "yyyy-MM-dd"));
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);

  const handleSubmit = () => {
    if (!title.trim()) {
      toast.error("Task title is required");
      return;
    }
    const task: Task = {
      id: Math.random().toString(36).slice(2),
      title: title.trim(),
      category, priority, status: "pending", deadline,
      estimatedMinutes, tags: [], subtasks: [],
      aiScore: priority === "critical" ? 90 : priority === "high" ? 75 : priority === "medium" ? 55 : 35,
      createdAt: new Date().toISOString(),
    };
    addTask(task);
    toast.success("Task added", { description: title });
    setTitle("");
    setCategory("assignment");
    setPriority("medium");
    setDeadline(format(new Date(), "yyyy-MM-dd"));
    setEstimatedMinutes(30);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Create new task" size="md">
      <div className="space-y-5">
        {/* Title */}
        <div>
          <label className="text-xs text-text-muted mb-1.5 block">What needs to get done?</label>
          <input
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            placeholder="e.g. Submit assignment, Pay electricity bill..."
            className="fm-input"
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-xs text-text-muted mb-1.5 flex items-center gap-1.5">
            <Tag size={11} /> Category
          </label>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map(c => (
              <motion.button
                key={c.value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategory(c.value)}
                className={`flex flex-col items-center gap-1 py-2 rounded-xl border text-xs transition-all ${
                  category === c.value
                    ? "bg-primary/20 border-primary/50 text-primary-glow"
                    : "bg-surface/50 border-border/50 text-text-muted hover:border-primary/30"
                }`}
              >
                <span className="text-base">{c.emoji}</span>
                {c.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Priority */}
        <div>
          <label className="text-xs text-text-muted mb-1.5 flex items-center gap-1.5">
            <AlertCircle size={11} /> Priority
          </label>
          <div className="flex gap-2">
            {PRIORITIES.map(p => (
              <motion.button
                key={p.value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPriority(p.value)}
                className="flex-1 py-2 rounded-xl border text-xs font-medium transition-all"
                style={{
                  borderColor: priority === p.value ? p.color : "rgba(30,37,71,0.6)",
                  background: priority === p.value ? `${p.color}20` : "transparent",
                  color: priority === p.value ? p.color : "#6b7280",
                }}
              >
                {p.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Deadline + Time estimate */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-text-muted mb-1.5 flex items-center gap-1.5">
              <Calendar size={11} /> Deadline
            </label>
            <input
              type="date"
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
              className="fm-input"
            />
          </div>
          <div>
            <label className="text-xs text-text-muted mb-1.5 block">Est. time (min)</label>
            <input
              type="number"
              value={estimatedMinutes}
              onChange={e => setEstimatedMinutes(Number(e.target.value))}
              min={5} step={5}
              className="fm-input"
            />
          </div>
        </div>

        {/* AI hint */}
        <div className="glass-accent rounded-xl p-3 flex items-start gap-2.5">
          <Sparkles size={14} className="text-accent-glow mt-0.5 flex-shrink-0" />
          <p className="text-xs text-text-secondary leading-relaxed">
            FlowMind AI will automatically prioritize this against your other tasks and suggest the best time to work on it.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <Button variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="primary" glow className="flex-1" onClick={handleSubmit}>Create task</Button>
        </div>
      </div>
    </Modal>
  );
}
