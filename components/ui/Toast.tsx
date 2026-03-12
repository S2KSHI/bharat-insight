"use client";
// LESSON: Toast = temporary notification
// We store toasts in an array in Zustand store
// Each toast has: id, message, type, and auto-removes after 3s

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

// Toast data structure
export interface Toast {
  id: string;           // Unique ID so we can remove specific toast
  message: string;      // Text to show
  type: "success" | "error" | "info"; // Controls color
}

// Global toast state — stored outside component so any file can use it
// This is a simple alternative to adding it to Zustand
type ToastListener = (toasts: Toast[]) => void;
let toasts: Toast[] = [];
let listeners: ToastListener[] = [];

// Notify all components when toasts change
function notify() {
  listeners.forEach((l) => l([...toasts]));
}

// Add a new toast — call this from anywhere!
// Usage: addToast("Exported!", "success")
export function addToast(message: string, type: Toast["type"] = "info") {
  const id = String(Date.now()); // Unique ID using timestamp
  toasts = [...toasts, { id, message, type }];
  notify();

  // Auto-remove after 3 seconds
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  }, 3000);
}

// Icon and color for each toast type
const config = {
  success: { icon: CheckCircle, color: "#22c55e", bg: "bg-green-500/10 border-green-500/20" },
  error:   { icon: XCircle,     color: "#ef4444", bg: "bg-red-500/10 border-red-500/20" },
  info:    { icon: Info,        color: "#3b82f6", bg: "bg-blue-500/10 border-blue-500/20" },
};

// The Toast Container — place this once in your layout
export default function ToastContainer() {
  const [currentToasts, setCurrentToasts] = useState<Toast[]>([]);

  // Subscribe to toast changes
  useEffect(() => {
    const listener: ToastListener = (t) => setCurrentToasts(t);
    listeners.push(listener);
    // Cleanup when component unmounts
    return () => { listeners = listeners.filter((l) => l !== listener); };
  }, []);

  return (
    // Fixed position — bottom right corner
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {currentToasts.map((toast) => {
          const { icon: Icon, color, bg } = config[toast.type];
          return (
            // Animate in from right, fade out
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bg} backdrop-blur-xl min-w-[250px] shadow-xl`}
            >
              <Icon size={16} style={{ color }} className="flex-shrink-0" />
              <span className="text-white/80 text-sm flex-1">{toast.message}</span>
              <button
                onClick={() => {
                  toasts = toasts.filter((t) => t.id !== toast.id);
                  notify();
                }}
                className="text-white/30 hover:text-white/60 transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
