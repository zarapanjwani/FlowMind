"use client";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from "recharts";
import { BarChart3, TrendingUp, Award, AlertTriangle } from "lucide-react";
import { useStore } from "@/lib/store";
import { ProgressRing } from "@/components/ui/badge";
import { format } from "date-fns";

export default function ProductivityGraph() {
  const { stats } = useStore();
  if (!stats) return null;

  const chartData = stats.weeklyData.map(d => ({
    day: format(new Date(d.date), "EEE"),
    score: d.score,
    completed: d.completed,
    total: d.total,
    focusMinutes: d.focusMinutes,
  }));

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <BarChart3 size={18} className="text-primary-glow" />
        <h2 className="font-display font-semibold text-text-primary">Productivity Analytics</h2>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-5 border border-border/40 flex items-center gap-4">
          <ProgressRing value={stats.completionRate} size={70} color="#8b5cf6" label={`${stats.completionRate}%`} />
          <div>
            <p className="text-xs text-text-muted">Completion rate</p>
            <p className="text-xs text-text-secondary mt-1">{stats.totalCompleted} tasks done total</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="glass-warm rounded-2xl p-5 border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-warm/20 flex items-center justify-center flex-shrink-0">
            <Award size={22} className="text-warm-glow" />
          </div>
          <div>
            <p className="font-display font-bold text-2xl text-text-primary">{stats.longestStreak}</p>
            <p className="text-xs text-text-muted">Longest streak (days)</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
          className="glass-danger rounded-2xl p-5 border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-danger/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={22} className="text-danger-light" />
          </div>
          <div>
            <p className="font-display font-bold text-2xl text-text-primary">{stats.overdueCount}</p>
            <p className="text-xs text-text-muted">Overdue tasks</p>
          </div>
        </motion.div>
      </div>

      {/* Focus score chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-5 border border-border/40">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={14} className="text-accent-glow" />
          <h3 className="text-sm font-semibold text-text-primary">Weekly focus score</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(109,40,217,0.08)" vertical={false} />
            <XAxis dataKey="day" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} width={28} />
            <Tooltip
              contentStyle={{ background: "#10142a", border: "1px solid rgba(109,40,217,0.3)", borderRadius: 12, fontSize: 12 }}
              labelStyle={{ color: "#eef2ff" }}
            />
            <Area type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2} fill="url(#scoreGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Tasks completed bar chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-5 border border-border/40">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={14} className="text-success-light" />
          <h3 className="text-sm font-semibold text-text-primary">Tasks completed vs assigned</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(109,40,217,0.08)" vertical={false} />
            <XAxis dataKey="day" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} width={28} />
            <Tooltip
              contentStyle={{ background: "#10142a", border: "1px solid rgba(109,40,217,0.3)", borderRadius: 12, fontSize: 12 }}
            />
            <Bar dataKey="total" fill="rgba(109,40,217,0.2)" radius={[4,4,0,0]} />
            <Bar dataKey="completed" fill="#10b981" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
