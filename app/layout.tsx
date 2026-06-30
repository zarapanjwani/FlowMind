import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "FlowMind — AI Productivity Companion",
  description: "Proactively plan, prioritize, and complete tasks before deadlines. AI-powered for students, professionals & entrepreneurs.",
  keywords: ["productivity", "AI", "tasks", "deadlines", "habits", "calendar", "students"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* Favicon placeholder — drop your favicon.ico in /public */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="noise">
        {/* Scan line */}
        <div className="scan-line" aria-hidden="true" />

        {/* Global ambient orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div
            className="orb orb-primary animate-orb-drift"
            style={{ width: 700, height: 700, top: "-20%", left: "-15%", opacity: 0.06, animationDuration: "18s" }}
          />
          <div
            className="orb orb-accent"
            style={{ width: 500, height: 500, bottom: "5%", right: "-10%", opacity: 0.05, animation: "orbDrift 22s ease-in-out 4s infinite" }}
          />
          <div
            className="orb orb-warm"
            style={{ width: 350, height: 350, top: "40%", left: "45%", opacity: 0.04, animation: "orbDrift 26s ease-in-out 8s infinite" }}
          />
        </div>

        <div className="relative z-10">{children}</div>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#10142a",
              border: "1px solid rgba(109,40,217,0.3)",
              color: "#eef2ff",
              fontFamily: "'Inter', sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
