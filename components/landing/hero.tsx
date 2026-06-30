"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Brain, Zap, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WORDS = ["Deadlines", "Assignments", "Meetings", "Habits", "Goals"];
const FLOATING_CARDS = [
  { icon: <CheckCircle2 size={14} className="text-success-light" />, text: "ML Assignment submitted ✓", sub: "2h before deadline", color: "glass-success", x: -240, y: -60 },
  { icon: <Clock size={14} className="text-warm-glow" />,            text: "Credit card bill due today", sub: "Tap to pay now", color: "glass-warm", x: 220, y: -80 },
  { icon: <TrendingUp size={14} className="text-primary-glow" />,    text: "Focus score: 87/100 🔥",   sub: "7-day streak!", color: "glass", x: 200, y: 120 },
  { icon: <Zap size={14} className="text-accent-glow" />,            text: "AI prioritized 5 tasks",   sub: "Start with interview prep", color: "glass-accent", x: -220, y: 120 },
];

export default function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });

  // Parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  // Typewriter
  useEffect(() => {
    const word = WORDS[wordIdx];
    const speed = isDeleting ? 60 : 100;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTyped(word.slice(0, typed.length + 1));
        if (typed.length + 1 === word.length) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        setTyped(word.slice(0, typed.length - 1));
        if (typed.length === 0) {
          setIsDeleting(false);
          setWordIdx(i => (i + 1) % WORDS.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [typed, isDeleting, wordIdx]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero background image slot */}
      {/* DROP YOUR HERO IMAGE: replace div below with:
        <Image src="/hero-bg.jpg" alt="hero" fill className="object-cover opacity-10" />
      */}
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 bg-dots opacity-30 animate-[gridMove_20s_linear_infinite]" />

      {/* Floating orbs - layer 1 (slowest parallax) */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-primary animate-float-slow" style={{ width: 600, height: 600, top: "10%", left: "5%", opacity: 0.12 }} />
        <div className="orb orb-accent animate-float-med"  style={{ width: 400, height: 400, top: "20%", right: "5%", opacity: 0.08 }} />
      </motion.div>

      {/* Floating orbs - layer 2 */}
      <motion.div style={{ y: y2 }} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-warm animate-float-fast" style={{ width: 250, height: 250, bottom: "20%", left: "20%", opacity: 0.06 }} />
      </motion.div>

      {/* Main content */}
      <motion.div style={{ y: y3, opacity, scale }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <Badge variant="primary" pulse className="px-4 py-1.5 text-xs">
            <Brain size={11} />
            AI-Powered Productivity Companion — 100% Free
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display font-extrabold leading-[1.04] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          Never Miss Your{" "}
          <span className="relative">
            <span className="text-gradient">{typed}</span>
            <span className="animate-blink border-r-2 border-primary-glow ml-0.5 text-primary-glow">&nbsp;</span>
          </span>
          <br />
          <span className="text-text-primary">Again.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          FlowMind is the AI companion that proactively helps students, professionals, and entrepreneurs plan, prioritize, and complete tasks — before deadlines hit.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.45, type: "spring", stiffness: 200 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Button variant="primary" size="lg" glow onClick={onGetStarted} className="gap-2 text-base px-8 font-semibold">
            Start for free
            <ArrowRight size={18} />
          </Button>
          <Button variant="ghost" size="lg" className="gap-2 text-base">
            Watch demo
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-6 text-xs text-text-muted"
        >
          {["10,000+ students", "No credit card needed", "Free forever plan", "AI-powered scheduling"].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle2 size={12} className="text-success-light" />
              {t}
            </span>
          ))}
        </motion.div>

        {/* Dashboard mockup / Hero image slot */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-20 mx-auto max-w-4xl"
        >
          {/* Glow behind mockup */}
          <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-3xl" />

          {/* Dashboard preview — DROP YOUR SCREENSHOT here:
            <Image src="/feature-1.jpg" alt="Dashboard" width={1200} height={700} className="rounded-2xl border border-border/50 shadow-card" />
          */}
          <div className="relative glass rounded-2xl border border-border/40 shadow-card overflow-hidden" style={{ height: 420 }}>
            {/* Mini dashboard mockup */}
            <div className="absolute inset-0 bg-deep/80" />
            <div className="relative p-6 grid grid-cols-3 gap-4 h-full">
              {/* Left sidebar mockup */}
              <div className="col-span-1 space-y-2">
                {["Dashboard","Tasks","Calendar","Habits","Analytics"].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.08 }}
                    className={`px-3 py-2 rounded-lg text-xs font-medium ${i === 0 ? "bg-primary/20 text-primary-glow border border-primary/30" : "text-text-muted"}`}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
              {/* Main content mockup */}
              <div className="col-span-2 space-y-3">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
                  className="text-sm font-semibold text-text-primary font-display">Good morning! 3 tasks need attention today</motion.div>
                {[
                  { title: "ML Assignment", cat: "assignment", priority: "critical", time: "Due tomorrow" },
                  { title: "Credit Card Bill", cat: "bill", priority: "high", time: "Due today" },
                  { title: "Google Interview Prep", cat: "interview", priority: "high", time: "Due in 3 days" },
                ].map((task, i) => (
                  <motion.div
                    key={task.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    className="glass rounded-xl px-4 py-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs text-text-primary font-medium">{task.title}</p>
                      <p className="text-xs text-text-muted">{task.time}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border cat-${task.cat}`}>{task.cat}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating UI cards */}
          {FLOATING_CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, x: card.x * 0.5, y: card.y * 0.5 }}
              animate={{ opacity: 1, scale: 1, x: card.x, y: card.y }}
              transition={{ delay: 1.2 + i * 0.15, duration: 0.7, type: "spring", stiffness: 120 }}
              className={`absolute ${card.color} rounded-2xl px-4 py-2.5 shadow-card hidden lg:block`}
              style={{ top: "50%", left: "50%", transform: `translate(calc(-50% + ${card.x}px), calc(-50% + ${card.y}px))` }}
            >
              <div className="flex items-center gap-2">
                {card.icon}
                <div>
                  <p className="text-xs text-text-primary font-medium whitespace-nowrap">{card.text}</p>
                  <p className="text-xs text-text-muted">{card.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-muted">Scroll to explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-border/50 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
