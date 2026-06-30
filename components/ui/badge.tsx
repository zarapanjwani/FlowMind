"use client";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { X } from "lucide-react";

// ── Badge ──────────────────────────────────────────────────
interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "warm" | "success" | "danger" | "ghost";
  pulse?: boolean;
  className?: string;
}
export function Badge({ children, variant = "primary", pulse, className }: BadgeProps) {
  const v = {
    primary: "bg-primary/20 text-primary-glow border-primary/30",
    accent:  "bg-accent/20 text-accent-glow border-accent/30",
    warm:    "bg-warm/20 text-warm-glow border-warm/30",
    success: "bg-success/20 text-success-glow border-success/30",
    danger:  "bg-danger/20 text-danger-light border-danger/30",
    ghost:   "bg-surface text-text-secondary border-border",
  };
  return (
    <span className={clsx("inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full border", v[variant], className)}>
      {pulse && (
        <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}

// ── Tooltip ────────────────────────────────────────────────
export function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  return (
    <div className="relative group inline-flex">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 text-xs text-text-primary glass rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 shadow-card">
        {content}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-border" />
      </div>
    </div>
  );
}

// ── Modal ──────────────────────────────────────────────────
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}
export function Modal({ open, onClose, title, children, size = "md" }: ModalProps) {
  const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-void/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={clsx("relative w-full glass rounded-2xl shadow-card overflow-hidden", widths[size])}
          >
            {title && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
                <h3 className="font-semibold text-text-primary font-display">{title}</h3>
                <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors p-1 rounded-lg hover:bg-surface">
                  <X size={18} />
                </button>
              </div>
            )}
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Progress Ring ──────────────────────────────────────────
interface ProgressRingProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}
export function ProgressRing({ value, size = 80, strokeWidth = 6, color = "#8b5cf6", label, sublabel }: ProgressRingProps) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90 progress-ring">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(30,37,71,0.8)" strokeWidth={strokeWidth} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      {(label || sublabel) && (
        <div className="text-center z-10">
          {label && <p className="font-bold text-text-primary font-display" style={{ fontSize: size * 0.2 }}>{label}</p>}
          {sublabel && <p className="text-text-muted" style={{ fontSize: size * 0.13 }}>{sublabel}</p>}
        </div>
      )}
    </div>
  );
}
