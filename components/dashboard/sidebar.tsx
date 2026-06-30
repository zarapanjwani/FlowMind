"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, LayoutDashboard, CheckSquare, Calendar, Flame, BarChart3, MessageSquare, ChevronLeft, ChevronRight, Settings, LogOut } from "lucide-react";
import { clsx } from "clsx";
import { useStore } from "@/lib/store";
import type { ViewType } from "@/lib/types";
import { Tooltip } from "@/components/ui/badge";

const NAV_ITEMS: { icon: React.ReactNode; label: string; view: ViewType; color: string }[] = [
  { icon: <LayoutDashboard size={18} />, label: "Dashboard",  view: "dashboard",  color: "#8b5cf6" },
  { icon: <CheckSquare size={18} />,     label: "Tasks",      view: "tasks",      color: "#06b6d4" },
  { icon: <Calendar size={18} />,        label: "Calendar",   view: "calendar",   color: "#10b981" },
  { icon: <Flame size={18} />,           label: "Habits",     view: "habits",     color: "#f59e0b" },
  { icon: <BarChart3 size={18} />,       label: "Analytics",  view: "analytics",  color: "#ec4899" },
  { icon: <MessageSquare size={18} />,   label: "AI Assistant",view: "assistant", color: "#6366f1" },
];

export default function Sidebar() {
  const { activeView, setActiveView, sidebarOpen, setSidebarOpen, user } = useStore();

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 220 : 64 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col h-screen glass border-r border-border/50 z-30 flex-shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border/30 min-h-[68px]">
        {/* Logo slot — replace div with <Image src="/logo.png" width={28} height={28} alt="FlowMind" className="rounded-lg flex-shrink-0" /> */}
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 glow-primary">
          <Sparkles size={14} className="text-white" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="font-display font-bold text-gradient whitespace-nowrap text-sm"
            >
              FlowMind
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.view;
          const btn = (
            <motion.button
              key={item.view}
              onClick={() => setActiveView(item.view)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              className={clsx(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                isActive
                  ? "bg-primary/20 border border-primary/30 text-primary-glow"
                  : "text-text-muted hover:text-text-primary hover:bg-surface/80"
              )}
            >
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-full bg-primary-light"
                />
              )}

              <span
                className="flex-shrink-0 transition-colors duration-200"
                style={{ color: isActive ? item.color : undefined }}
              >
                {item.icon}
              </span>

              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.18 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Dot for active when collapsed */}
              {!sidebarOpen && isActive && (
                <motion.div
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  layoutId="activeDot"
                />
              )}
            </motion.button>
          );

          return sidebarOpen ? btn : (
            <Tooltip key={item.view} content={item.label}>{btn}</Tooltip>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-border/30 px-2 py-3 space-y-1">
        {/* User avatar */}
        <div className={clsx("flex items-center gap-3 px-3 py-2 rounded-xl", sidebarOpen && "mb-2")}>
          {/* Avatar slot — replace with <Image src="/avatar-placeholder.png" width={28} height={28} className="rounded-full flex-shrink-0" alt="avatar" /> */}
          <div className="w-7 h-7 rounded-full bg-primary/30 border border-primary/40 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary-glow">
            {user?.name?.[0] ?? "U"}
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-medium text-text-primary truncate">{user?.name ?? "Guest"}</p>
                <p className="text-xs text-text-muted capitalize truncate">{user?.role ?? "student"}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface transition-all"
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs"
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
