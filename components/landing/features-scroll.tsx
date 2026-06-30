"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Calendar, Target, Zap, Bell, BarChart3, Mic, Shield } from "lucide-react";

const FEATURES = [
  {
    icon: <Brain size={24} />,
    color: "#8b5cf6",
    title: "AI Task Prioritization",
    desc: "Our AI analyzes deadlines, effort, and dependencies to rank your tasks. No more guessing what to do next.",
    image: "/feature-1.jpg",   // ← DROP YOUR IMAGE
    tag: "Powered by Groq Llama",
  },
  {
    icon: <Calendar size={24} />,
    color: "#06b6d4",
    title: "Smart Scheduling",
    desc: "AI blocks time on your calendar based on your working hours, energy patterns, and task complexity.",
    image: "/feature-2.jpg",   // ← DROP YOUR IMAGE
    tag: "Gemini 1.5 Flash",
  },
  {
    icon: <Target size={24} />,
    color: "#10b981",
    title: "Habit & Goal Tracking",
    desc: "Build streaks, track daily habits, and visualize progress. Accountability without the guilt.",
    image: "/feature-3.jpg",   // ← DROP YOUR IMAGE
    tag: "GitHub-style grid",
  },
  {
    icon: <Bell size={24} />,
    color: "#f59e0b",
    title: "Proactive Reminders",
    desc: "Context-aware reminders that adapt to your behavior. Not just 'due in 1 hour' — actual action prompts.",
    tag: "Context-aware",
  },
  {
    icon: <Mic size={24} />,
    color: "#ec4899",
    title: "Voice Assistant",
    desc: "Add tasks, check deadlines, and get productivity tips just by speaking. Hands-free productivity.",
    tag: "Web Speech API",
  },
  {
    icon: <BarChart3 size={24} />,
    color: "#6366f1",
    title: "Productivity Analytics",
    desc: "Weekly focus scores, completion rates, and behavioral insights. Understand how you actually work.",
    tag: "Personal insights",
  },
];

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="tilt-3d group relative glass rounded-2xl p-6 border border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover flex flex-col gap-4"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}15, transparent 60%)` }}
      />

      {/* Image slot */}
      <div className="relative rounded-xl overflow-hidden bg-surface/50 aspect-video flex items-center justify-center">
        {/* Uncomment when image ready:
        <Image src={feature.image} alt={feature.title} fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div style={{ color: feature.color, transform: "scale(3)" }}>{feature.icon}</div>
        </div>
        <div className="absolute inset-0" style={{
          background: `linear-gradient(135deg, ${feature.color}20, transparent 60%)`
        }} />
        {/* Icon overlay */}
        <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: `${feature.color}20`, border: `1px solid ${feature.color}40`, color: feature.color }}
        >
          {feature.icon}
        </div>
      </div>

      <div>
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display font-semibold text-text-primary">{feature.title}</h3>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
      </div>

      <div className="mt-auto">
        <span className="text-xs px-2 py-1 rounded-full bg-surface border border-border/60 text-text-muted font-mono">
          {feature.tag}
        </span>
      </div>
    </motion.div>
  );
}

export default function FeaturesScroll() {
  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="text-xs font-mono text-primary-glow border border-primary/30 px-3 py-1 rounded-full bg-primary/10">
              Everything you need
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mb-4"
          >
            Built for how you <span className="text-gradient">actually work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-text-secondary text-lg max-w-2xl mx-auto"
          >
            Not just another to-do app. FlowMind actively works to keep you on track — before deadlines slip through the cracks.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => <FeatureCard key={f.title} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
