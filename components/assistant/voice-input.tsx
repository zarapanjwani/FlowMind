"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff } from "lucide-react";
import { toast } from "sonner";

interface VoiceInputProps {
  onResult: (text: string) => void;
  disabled?: boolean;
}

// Minimal Web Speech API types (not in default TS lib)
interface SpeechRecognitionResult { transcript: string; }
interface SpeechRecognitionEvent extends Event {
  results: { [key: number]: { [key: number]: SpeechRecognitionResult } };
}
interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEvent) => void) | null;
  onerror: ((e: Event) => void) | null;
  onend: (() => void) | null;
}

export default function VoiceInput({ onResult, disabled }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance; webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const transcript = e.results[0][0].transcript;
      onResult(transcript);
    };
    recognition.onerror = () => {
      toast.error("Voice recognition error — try again");
      setListening(false);
    };
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
  }, [onResult]);

  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
      toast.info("Listening...", { duration: 1500 });
    }
  }, [listening]);

  if (!supported) {
    return (
      <button disabled className="w-9 h-9 rounded-xl glass flex items-center justify-center text-text-faint cursor-not-allowed" title="Voice input not supported in this browser">
        <MicOff size={15} />
      </button>
    );
  }

  return (
    <motion.button
      onClick={toggleListening}
      disabled={disabled}
      whileTap={{ scale: 0.92 }}
      className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
        listening
          ? "bg-danger/20 border border-danger/50 text-danger-light"
          : "glass border border-border/50 text-text-muted hover:text-primary-glow hover:border-primary/40"
      }`}
    >
      <AnimatePresence>
        {listening && (
          <motion.span
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="absolute inset-0 rounded-xl border border-danger/50"
          />
        )}
      </AnimatePresence>
      <Mic size={15} />
    </motion.button>
  );
}
