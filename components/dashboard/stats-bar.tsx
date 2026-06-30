"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Flame, Target, TrendingUp } from "lucide-react";
import CountUp from "react-countup";
import { useStore } from "@/lib/store";
import { format } from "date-fns";

export default function StatsBar() {
  const { tasks, habits, stats } = useStore();

  const completedToday = tasks.filter(t =>
    t.status === "done" && t.completedAt?.slice(0, 10) === format(new Date(), "yyyy-MM-dd")
  ).length;
  const totalToday = tasks.filter(t => t.deadline === format(new Date(), "yyyy-MM-dd")).length;
  const longestStreak = Math.max(...habits.map(h => h.streak), 0);
  const completionRate = stats?.completionRate ?? 0;
  const avgScore = stats?.avgDailyScore ?? 0;

  const cards = [
    {
      icon: <CheckCircle2 size={18} />, color: "#10b981", bg: "glass-success",
      label: "Completed today", value: completedToday, suffix: `/${totalToday || 1}`,
    },
    {
      icon: <Flame size={18} />, color: "#f59e0b", bg: "glass-warm",
      label: "Best streak", value: longestStreak, suffix: " days",
    },
    {
      icon: <Target size={18} />, color: "#8b5cf6", bg: "glass",
      label: "Completion rate", value: completionRate, suffix: "%",
    },
    {
      icon: <TrendingUp size={18} />, color: "#06b6d4", bg: "glass-accent",
      label: "Avg focus score", value: avgScore, suffix: "/100",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
          whileHover={{ y: -4 }}
          className={`tilt-3d rounded-2xl p-4 border border-border/40 ${card.bg} relative overflow-hidden`}
        >
          <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full blur-2xl opacity-30"
            style={{ background: card.color }}
          />
          <div className="relative flex items-center gap-2 mb-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${card.color}25`, color: card.color }}
            >
              {card.icon}
            </div>
          </div>
          <p className="relative font-display font-bold text-2xl text-text-primary tabular-nums">
            <CountUp end={card.value} duration={1.2} />
            <span className="text-sm text-text-muted">{card.suffix}</span>
          </p>
          <p className="relative text-xs text-text-muted mt-1">{card.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
