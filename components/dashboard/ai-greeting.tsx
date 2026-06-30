"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, AlertTriangle, Lightbulb, Trophy, ArrowRight, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import type { AIInsight } from "@/lib/types";

const ICON_MAP: Record<AIInsight["type"], React.ReactNode> = {
  warning: <AlertTriangle size={14} className="text-danger-light" />,
  tip: <Lightbulb size={14} className="text-warm-glow" />,
  achievement: <Trophy size={14} className="text-success-light" />,
  suggestion: <Sparkles size={14} className="text-accent-glow" />,
};

const BG_MAP: Record<AIInsight["type"], string> = {
  warning: "glass-danger",
  tip: "glass-warm",
  achievement: "glass-success",
  suggestion: "glass-accent",
};

export default function AIGreeting() {
  const { insights, tasks, setInsights } = useStore();
  const [loading, setLoading] = useState(false);

  const refreshInsights = async () => {
    setLoading(true);
    try {
      const completionRate = Math.round(
        (tasks.filter(t => t.status === "done").length / Math.max(tasks.length, 1)) * 100
      );
      const res = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, completionRate, streak: 7 }),
      });
      const data = await res.json();
      if (data.success && data.data?.length) {
        setInsights(data.data);
        toast.success("Insights refreshed");
      }
    } catch {
      toast.error("Could not refresh insights — using cached data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-5 border border-primary/20 relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center"
          >
            <Brain size={18} className="text-primary-glow" />
          </motion.div>
          <div>
            <h3 className="font-display font-semibold text-text-primary text-sm">AI Daily Briefing</h3>
            <p className="text-xs text-text-muted">Personalized for your day</p>
          </div>
        </div>
        <button
          onClick={refreshInsights}
          disabled={loading}
          className="text-text-muted hover:text-primary-glow transition-colors p-1.5 rounded-lg hover:bg-surface"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="space-y-2.5">
        <AnimatePresence mode="popLayout">
          {insights.slice(0, 3).map((insight, i) => (
            <motion.div
              key={insight.id}
              layout
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className={`flex items-start gap-3 p-3 rounded-xl ${BG_MAP[insight.type]}`}
            >
              <div className="mt-0.5 flex-shrink-0">{ICON_MAP[insight.type]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-text-primary mb-0.5">{insight.title}</p>
                <p className="text-xs text-text-secondary leading-relaxed">{insight.body}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {insights.length === 0 && (
          <p className="text-xs text-text-muted text-center py-4">
            Click refresh to get AI-powered insights about your day.
          </p>
        )}
      </div>

      {insights.length > 3 && (
        <Button variant="ghost" size="sm" className="w-full mt-3 gap-1.5 text-xs">
          View all insights <ArrowRight size={12} />
        </Button>
      )}
    </motion.div>
  );
}
