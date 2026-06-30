"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Filter, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import TaskCard from "./task-card";
import { toast } from "sonner";
import type { TaskCategory } from "@/lib/types";

const FILTERS: { value: TaskCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "assignment", label: "Assignments" },
  { value: "bill", label: "Bills" },
  { value: "meeting", label: "Meetings" },
  { value: "interview", label: "Interviews" },
  { value: "work", label: "Work" },
];

export default function TaskList() {
  const { tasks } = useStore();
  const [filter, setFilter] = useState<TaskCategory | "all">("all");
  const [showDone, setShowDone] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = tasks;
    if (filter !== "all") list = list.filter(t => t.category === filter);
    if (!showDone) list = list.filter(t => t.status !== "done");
    return [...list].sort((a, b) => b.aiScore - a.aiScore);
  }, [tasks, filter, showDone]);

  const runAIPrioritize = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-prioritize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: tasks.filter(t => t.status !== "done") }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAiTip(data.data.productivityTip);
        toast.success("Tasks re-prioritized by AI", { description: data.data.estimatedWorkload });
      }
    } catch {
      toast.error("Could not reach AI — showing current order");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <ListChecks size={18} className="text-primary-glow" />
          <h2 className="font-display font-semibold text-text-primary">Your Tasks</h2>
          <Badge variant="ghost">{filtered.length}</Badge>
        </div>
        <Button variant="outline" size="sm" loading={aiLoading} onClick={runAIPrioritize} className="gap-1.5">
          <Sparkles size={13} />
          AI Prioritize
        </Button>
      </div>

      {/* AI tip banner */}
      <AnimatePresence>
        {aiTip && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-accent rounded-xl p-3 flex items-start gap-2.5 overflow-hidden"
          >
            <Sparkles size={14} className="text-accent-glow mt-0.5 flex-shrink-0" />
            <p className="text-xs text-text-secondary">{aiTip}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-1">
        <Filter size={13} className="text-text-muted flex-shrink-0" />
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-all flex-shrink-0 ${
              filter === f.value
                ? "bg-primary/20 border-primary/40 text-primary-glow"
                : "bg-surface/40 border-border/40 text-text-muted hover:border-primary/30"
            }`}
          >
            {f.label}
          </button>
        ))}
        <button
          onClick={() => setShowDone(v => !v)}
          className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-all ml-auto flex-shrink-0 ${
            showDone ? "bg-success/20 border-success/40 text-success-light" : "bg-surface/40 border-border/40 text-text-muted"
          }`}
        >
          {showDone ? "Hide done" : "Show done"}
        </button>
      </div>

      {/* Task list */}
      <div className="space-y-3 group">
        <AnimatePresence mode="popLayout">
          {filtered.map((task, i) => (
            <TaskCard key={task.id} task={task} index={i} />
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-text-muted text-sm"
          >
            <ListChecks size={32} className="mx-auto mb-3 opacity-30" />
            No tasks here. You're all caught up!
          </motion.div>
        )}
      </div>
    </div>
  );
}
