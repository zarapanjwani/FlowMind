"use client";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const STATS = [
  { value: 10000, suffix: "+", label: "Active users",       color: "#8b5cf6" },
  { value: 94,    suffix: "%", label: "Tasks completed on time", color: "#06b6d4" },
  { value: 7,     suffix: "x", label: "Productivity boost", color: "#10b981" },
  { value: 4.9,   suffix: "★", label: "Average rating",    color: "#f59e0b", decimals: 1 },
];

const TESTIMONIALS = [
  { name: "Priya S.", role: "CS Student, IIT Delhi", text: "I used to miss 30% of my assignments. FlowMind's AI reminders and prioritization have been a game changer.", avatar: "👩‍💻" },
  { name: "Arjun M.", role: "Startup Founder",        text: "Managing 50+ tasks was chaos. Now FlowMind handles prioritization and I just execute. Incredible.", avatar: "🧑‍💼" },
  { name: "Sarah L.", role: "Marketing Manager",       text: "The habit tracker + deadline radar combo is unreal. I haven't missed a bill or meeting in 2 months.", avatar: "👩‍🎨" },
];

export default function StatsCounter() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [tRef, tInView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <>
      {/* Stats */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div ref={ref} className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display font-extrabold text-4xl md:text-5xl mb-2 tabular-nums"
                  style={{ color: s.color, textShadow: `0 0 30px ${s.color}60` }}
                >
                  {inView && (
                    <CountUp end={s.value} duration={2} decimals={s.decimals ?? 0} delay={i * 0.1} />
                  )}
                  {s.suffix}
                </div>
                <p className="text-sm text-text-muted">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={tRef}
            initial={{ opacity: 0, y: 20 }}
            animate={tInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-14"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-3">
              Loved by <span className="text-gradient">thousands</span>
            </h2>
            <p className="text-text-muted">Real stories from students and professionals.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 32 }}
                animate={tInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="tilt-3d glass rounded-2xl p-6 border border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover"
              >
                <div className="text-3xl mb-4">{t.avatar}</div>
                {/* Avatar image slot — replace emoji with:
                  <Image src={`/avatar-${i+1}.jpg`} width={40} height={40} className="rounded-full mb-4" alt={t.name} />
                */}
                <p className="text-sm text-text-secondary leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
