"use client";
import { useRouter } from "next/navigation";
import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import FeaturesScroll from "@/components/landing/features-scroll";
import StatsCounter from "@/components/landing/stats-counter";
import Footer from "@/components/landing/footer";
import { useStore } from "@/lib/store";

export default function LandingPage() {
  const router = useRouter();
  const setUser = useStore(s => s.setUser);

  const handleGetStarted = () => {
    setUser({
      name: "Alex",
      role: "student",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      workingHours: { start: "09:00", end: "18:00" },
      createdAt: new Date().toISOString(),
    });
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen">
      <Navbar onGetStarted={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <FeaturesScroll />
      <StatsCounter />
      <Footer />
    </main>
  );
}
