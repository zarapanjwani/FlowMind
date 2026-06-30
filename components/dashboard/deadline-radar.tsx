"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar } from "lucide-react";
import { useStore } from "@/lib/store";
import { differenceInHours, format } from "date-fns";
import type { Task } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  assignment: "#8b5cf6", meeting: "#06b6d4", bill: "#f59e0b",
  interview: "#10b981", work: "#a78bfa", health: "#ec4899",
  exam: "#dc2626", personal: "#6366f1", other: "#6b7280",
};

const SIZE = 260;
const CENTER = SIZE / 2;
const MAX_RADIUS = SIZE / 2 - 24;

export default function DeadlineRadar() {
  const { tasks } = useStore();
  const [hovered, setHovered] = useState<Task | null>(null);

  const pending = useMemo(() =>
    tasks.filter(t => t.status !== "done").slice(0, 10),
    [tasks]
  );

  // Map deadline proximity to radius — closer deadline = closer to center
  const positioned = useMemo(() => {
    const now = new Date();
    return pending.map((t, i) => {
      const hoursLeft = Math.max(differenceInHours(new Date(t.deadline), now), 0);
      const normalized = Math.min(hoursLeft / (24 * 7), 1); // cap at 7 days
      const radius = 30 + normalized * (MAX_RADIUS - 30);
      const angle = (i / pending.length) * 2 * Math.PI - Math.PI / 2;
      return {
        task: t,
        x: CENTER + radius * Math.cos(angle),
        y: CENTER + radius * Math.sin(angle),
        hoursLeft,
        urgent: hoursLeft < 24,
      };
    });
  }, [pending]);

  return (
    <div className="glass rounded-2xl p-5 border border-border/40">
      <div className="flex items-center gap-2 mb-4">
        <Radar size={16} className="text-primary-glow" />
        <h3 className="font-display font-semibold text-text-primary text-sm">Deadline Radar</h3>
      </div>

      <div className="relative mx-auto" style={{ width: SIZE, height: SIZE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0">
          {/* Concentric rings */}
          {[1, 2, 3].map(ring => (
            <circle
              key={ring}
              cx={CENTER} cy={CENTER} r={(MAX_RADIUS / 3) * ring}
              fill="none" stroke="rgba(109,40,217,0.12)" strokeWidth="1"
            />
          ))}
          {/* Center pulse */}
          <circle cx={CENTER} cy={CENTER} r="4" fill="#8b5cf6" />
          <circle cx={CENTER} cy={CENTER} r="4" fill="none" stroke="#8b5cf6" strokeWidth="1" className="radar-ring" />

          {/* Lines to each task */}
          {positioned.map((p, i) => (
            <line
              key={i}
              x1={CENTER} y1={CENTER} x2={p.x} y2={p.y}
              stroke={p.urgent ? "rgba(220,38,38,0.3)" : "rgba(109,40,217,0.15)"}
              strokeWidth="1" strokeDasharray="3 3"
            />
          ))}

          {/* Task dots */}
          {positioned.map((p, i) => {
            const color = CATEGORY_COLORS[p.task.category] ?? "#8b5cf6";
            return (
              <motion.g
                key={p.task.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 200 }}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHovered(p.task)}
                onMouseLeave={() => setHovered(null)}
              >
                {p.urgent && (
                  <circle cx={p.x} cy={p.y} r="10" fill="none" stroke={color} strokeWidth="1" className="radar-ring" opacity="0.6" />
                )}
                <circle
                  cx={p.x} cy={p.y} r={hovered?.id === p.task.id ? 8 : 6}
                  fill={`${color}40`} stroke={color} strokeWidth="2"
                  style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: "r 0.2s" }}
                />
              </motion.g>
            );
          })}
        </svg>

        {/* Tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 glass rounded-xl p-3 mx-2"
            >
              <p className="text-xs font-semibold text-text-primary truncate">{hovered.title}</p>
              <p className="text-xs text-text-muted mt-0.5">
                Due {format(new Date(hovered.deadline), "MMM d")} · {hovered.category}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-text-muted text-center mt-3">
        Closer to center = closer deadline
      </p>
    </div>
  );
}
