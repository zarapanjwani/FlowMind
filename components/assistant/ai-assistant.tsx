"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Send, Sparkles, X, MessageSquare } from "lucide-react";
import { useStore } from "@/lib/store";
import type { ChatMessage, Task } from "@/lib/types";
import VoiceInput from "./voice-input";
import { toast } from "sonner";

const SUGGESTIONS = [
  "What should I focus on today?",
  "Add a task: submit report by Friday",
  "How am I doing this week?",
  "Remind me about my deadlines",
];

export default function AIAssistant({ floating = true }: { floating?: boolean }) {
  const { chatMessages, addChatMessage, tasks, addTask } = useStore();
  const [open, setOpen] = useState(!floating);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chatMessages, loading]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).slice(2),
      role: "user", content: text, timestamp: new Date().toISOString(),
    };
    addChatMessage(userMsg);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatMessages, tasks, userInput: text }),
      });
      const data = await res.json();
      const content = data.data?.content ?? "I'm here to help!";
      const action = data.data?.action;

      const aiMsg: ChatMessage = {
        id: Math.random().toString(36).slice(2),
        role: "assistant", content, timestamp: new Date().toISOString(), action,
      };
      addChatMessage(aiMsg);

      // Execute action
      if (action?.type === "create-task") {
        const payload = action.payload as Partial<Task>;
        addTask({
          id: Math.random().toString(36).slice(2),
          title: (payload.title as string) ?? "New task",
          category: (payload.category as Task["category"]) ?? "personal",
          priority: (payload.priority as Task["priority"]) ?? "medium",
          status: "pending",
          deadline: (payload.deadline as string) ?? new Date().toISOString().slice(0, 10),
          estimatedMinutes: 30, tags: [], subtasks: [], aiScore: 60,
          createdAt: new Date().toISOString(),
        });
        toast.success("Task created from chat!");
      }
    } catch {
      addChatMessage({
        id: Math.random().toString(36).slice(2),
        role: "assistant",
        content: "I'm having trouble connecting right now. Try again in a moment.",
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  }, [chatMessages, tasks, loading, addChatMessage, addTask]);

  const ChatPanel = (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={floating
        ? "fixed bottom-24 right-6 w-[380px] h-[520px] glass rounded-2xl shadow-card border border-primary/20 flex flex-col z-50 overflow-hidden"
        : "glass rounded-2xl border border-border/40 flex flex-col overflow-hidden h-[600px]"
      }
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/40">
        <div className="flex items-center gap-2.5">
          <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
            className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Brain size={16} className="text-primary-glow" />
          </motion.div>
          <div>
            <p className="text-sm font-semibold text-text-primary">FlowMind AI</p>
            <p className="text-xs text-success-light flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success-light animate-pulse" /> Online
            </p>
          </div>
        </div>
        {floating && (
          <button onClick={() => setOpen(false)} className="text-text-muted hover:text-text-primary transition-colors p-1">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-3">
        {chatMessages.length === 0 && (
          <div className="text-center py-8">
            <Sparkles size={28} className="mx-auto mb-3 text-primary-glow opacity-50" />
            <p className="text-sm text-text-muted mb-4">Ask me anything about your tasks, deadlines, or productivity.</p>
            <div className="space-y-2">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => sendMessage(s)}
                  className="block w-full text-left text-xs px-3 py-2 rounded-lg bg-surface/60 border border-border/40 text-text-secondary hover:border-primary/40 hover:text-text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {chatMessages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
                msg.role === "user"
                  ? "bg-primary/25 text-text-primary rounded-br-sm"
                  : "bg-surface/80 text-text-secondary rounded-bl-sm border border-border/30"
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-surface/80 border border-border/30 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
              {[0,0.15,0.3].map(d => (
                <motion.div key={d} className="w-1.5 h-1.5 rounded-full bg-primary-light"
                  animate={{ scale: [1,1.4,1], opacity: [0.4,1,0.4] }} transition={{ duration: 0.9, delay: d, repeat: Infinity }} />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border/40 flex items-center gap-2">
        <VoiceInput onResult={(text) => sendMessage(text)} disabled={loading} />
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage(input)}
          placeholder="Type or speak..."
          className="fm-input flex-1 text-sm py-2"
          disabled={loading}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || loading}
          className="w-9 h-9 rounded-xl bg-primary hover:bg-primary-light disabled:opacity-40 flex items-center justify-center text-white transition-colors flex-shrink-0"
        >
          <Send size={14} />
        </button>
      </div>
    </motion.div>
  );

  if (!floating) return ChatPanel;

  return (
    <>
      <AnimatePresence>{open && ChatPanel}</AnimatePresence>
      {!open && (
        <motion.button
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-primary glow-primary flex items-center justify-center z-50 shadow-button"
        >
          <motion.div animate={{ rotate: [0,10,-10,0] }} transition={{ duration: 3, repeat: Infinity }}>
            <MessageSquare size={22} className="text-white" />
          </motion.div>
        </motion.button>
      )}
    </>
  );
}
