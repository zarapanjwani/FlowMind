"use client";
import { motion } from "framer-motion";
import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              {/* Logo slot — replace with <Image src="/logo.png" ... /> */}
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="font-display font-bold text-gradient">FlowMind</span>
            </div>
            <p className="text-sm text-text-muted max-w-xs leading-relaxed">
              AI productivity companion for students, professionals, and entrepreneurs. Never miss a deadline again.
            </p>
            <div className="flex gap-3 mt-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-muted hover:text-text-primary transition-colors hover:border-primary/40">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          {/* Links */}
          {[
            { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
            { title: "Company", links: ["About", "Blog", "Privacy", "Terms"] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(l => (
                  <li key={l}><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors hover-underline">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border/30 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted">© 2025 FlowMind. Built for hackathons, made for life.</p>
          <p className="text-xs text-text-muted font-mono">Free forever · No credit card · Open source</p>
        </div>
      </div>
    </footer>
  );
}
