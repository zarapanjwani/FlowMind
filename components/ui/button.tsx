"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

type NativeButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
>;

interface ButtonProps extends NativeButtonProps {
  variant?: "primary" | "accent" | "warm" | "success" | "ghost" | "danger" | "outline";
  size?: "xs" | "sm" | "md" | "lg";
  glow?: boolean;
  loading?: boolean;
}

export function Button({ className, variant = "primary", size = "md", glow, loading, children, disabled, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed select-none relative overflow-hidden";

  const variants = {
    primary: "bg-primary hover:bg-primary-light text-white",
    accent:  "bg-accent hover:bg-accent-light text-white",
    warm:    "bg-warm hover:bg-warm-light text-white",
    success: "bg-success hover:bg-success-light text-white",
    danger:  "bg-danger hover:bg-danger-light text-white",
    ghost:   "bg-transparent hover:bg-surface text-text-secondary hover:text-text-primary border border-border hover:border-primary-light",
    outline: "bg-transparent border border-primary/40 hover:border-primary-light text-primary-glow hover:bg-primary/10",
  };

  const sizes = {
    xs: "px-2.5 py-1 text-xs",
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const glowMap = {
    primary: "shadow-button",
    accent:  "shadow-accent-glow",
    warm:    "shadow-warm-glow",
    success: "shadow-success-glow",
    danger:  "shadow-[0_4px_24px_rgba(220,38,38,0.4)]",
    ghost:   "",
    outline: "",
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.96 }}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      className={clsx(base, variants[variant], sizes[size], glow && glowMap[variant], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </motion.button>
  );
}
