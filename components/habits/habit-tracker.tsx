"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { format, subDays, eachDayOfInterval } from "date-fns";
import confetti from "canvas-confetti";

const EMOJIS = ["🏃", "📚", "🧠", "💧", "🧘", "✍️", "🎯", "💪", "🌅", "🥗"];
const COLORS = ["#10b981", "#8b5cf6", "#06b6d4", "#f59e0b", "#ec4899", "#6366f1"];

function HabitRow({ habit }: { habit: ReturnType<typeof useStore.getState>["habits"][0] }) {
  const { checkInHabit } = useStore();
  const today = format(new Date(), "yyyy-MM-dd");
  const last30 = useMemo(() =>
    eachDayOfInterval({ start: subDays(new Date(), 29), end: new Date() }),
    []
  );

  const handleCheckIn = (date: string) => {
    if (date === today && !habit.completedDates.includes(today)) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 }, colors: [habit.color] });
    }
    checkInHabit(habit.id, date);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl p-4 border border-border/40"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{habit.emoji}</span>
          <div>
            <p className="text-sm font-medium text-text-primary">{habit.title}</p>
            <p className="text-xs text-text-muted capitalize">{habit.frequency}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warm/15 border border-warm/30">
          <span className="streak-fire">🔥</span>
          <span className="text-xs font-bold text-warm-glow">{habit.streak}</span>
        </div>
      </div>

      {/* Grid */}
      <div className="flex gap-1 flex-wrap">
        {last30.map(day => {
          const dateStr = format(day, "yyyy-MM-dd");
          const done = habit.completedDates.includes(dateStr);
          const isToday = dateStr === today;
          return (
            <button
              key={dateStr}
              onClick={() => handleCheckIn(dateStr)}
              title={format(day, "MMM d")}
              className={`habit-cell ${done ? "done" : ""} ${isToday ? "ring-1 ring-offset-1 ring-offset-void" : ""}`}
              style={{
                background: done ? habit.color : "rgba(30,37,71,0.6)",
                color: done ? habit.color : undefined,
                ...(isToday ? { boxShadow: `0 0 0 1px ${habit.color}` } : {}),
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
}

export default function HabitTracker() {
  const { habits, addHabit } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newEmoji, setNewEmoji] = useState(EMOJIS[0]);
  const [newColor, setNewColor] = useState(COLORS[0]);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addHabit({
      id: Math.random().toString(36).slice(2),
      title: newTitle.trim(), emoji: newEmoji, color: newColor,
      frequency: "daily", targetDays: [0,1,2,3,4,5,6],
      streak: 0, longestStreak: 0, completedDates: [],
      createdAt: new Date().toISOString(),
    });
    setNewTitle("");
    setShowAdd(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame size={18} className="text-warm-glow" />
          <h2 className="font-display font-semibold text-text-primary">Habits & Goals</h2>
        </div>
        <Button variant="primary" size="sm" glow onClick={() => setShowAdd(true)} className="gap-1.5">
          <Plus size={14} /> New habit
        </Button>
      </div>

      <div className="space-y-3">
        {habits.map(h => <HabitRow key={h.id} habit={h} />)}
        {habits.length === 0 && (
          <p className="text-center text-text-muted text-sm py-10">No habits yet. Start building one!</p>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="New habit" size="sm">
        <div className="space-y-4">
          <input
            autoFocus value={newTitle} onChange={e => setNewTitle(e.target.value)}
            placeholder="e.g. Morning meditation" className="fm-input"
          />
          <div>
            <p className="text-xs text-text-muted mb-2">Emoji</p>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map(e => (
                <button key={e} onClick={() => setNewEmoji(e)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${newEmoji === e ? "bg-primary/20 border border-primary/50" : "bg-surface border border-border/40"}`}
                >{e}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-text-muted mb-2">Color</p>
            <div className="flex gap-2">
              {COLORS.map(c => (
                <button key={c} onClick={() => setNewColor(c)}
                  className={`w-7 h-7 rounded-full transition-transform ${newColor === c ? "scale-110 ring-2 ring-white ring-offset-1 ring-offset-void" : ""}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <Button variant="primary" glow className="w-full" onClick={handleAdd}>Create habit</Button>
        </div>
      </Modal>
    </div>
  );
}
