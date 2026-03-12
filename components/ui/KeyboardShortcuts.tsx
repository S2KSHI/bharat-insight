"use client";
// LESSON: Keyboard shortcuts use addEventListener("keydown")
// The browser fires a "keydown" event every time a key is pressed
// We check WHICH key was pressed and run actions

import { useEffect, useState } from "react";
import { useAppStore } from "@/store/appStore";
import { useRouter } from "next/navigation";
import { addToast } from "./Toast";
import { motion, AnimatePresence } from "framer-motion";
import { Keyboard } from "lucide-react";

// All shortcuts in one place — easy to add more!
const shortcuts = [
  { key: "1", description: "Switch to Agriculture 🌾" },
  { key: "2", description: "Switch to Health 🏥" },
  { key: "3", description: "Switch to Education 📚" },
  { key: "f", description: "Focus search bar" },
  { key: "Escape", description: "Clear all filters" },
  { key: "a", description: "Toggle Admin/Viewer role" },
  { key: "i", description: "Toggle AI Panel" },
  { key: "?", description: "Show this shortcuts guide" },
];

export default function KeyboardShortcuts() {
  const { setDept, setRole, role, setAiOpen, aiOpen,
          setSearchQuery, setStateFilter, setYearFilter, setCmdOpen } = useAppStore();
  const router = useRouter();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    // STEP 1: Create the handler function
    const handleKeyDown = (e: KeyboardEvent) => {
      // IMPORTANT: Don't trigger shortcuts when user is typing in input
      const target = e.target as HTMLElement;
      const isTyping = target.tagName === "INPUT" ||
                       target.tagName === "TEXTAREA" ||
                       target.isContentEditable;

      // Allow Escape even when typing
      if (isTyping && e.key !== "Escape") return;

      // Don't trigger if Ctrl/Cmd is held (those are browser shortcuts)
      if (e.ctrlKey || e.metaKey) return;

      // STEP 2: Check which key was pressed
      switch (e.key) {
        case "1":
          setDept("agriculture");
          addToast("Switched to Agriculture 🌾", "success");
          break;

        case "2":
          setDept("health");
          addToast("Switched to Health 🏥", "success");
          break;

        case "3":
          setDept("education");
          addToast("Switched to Education 📚", "success");
          break;

        case "f":
          // Focus the search input
          const searchInput = document.querySelector<HTMLInputElement>(
            'input[placeholder*="search"]'
          );
          if (searchInput) {
            searchInput.focus();
            addToast("Search focused — start typing!", "info");
          }
          break;

        case "Escape":
          // Clear all filters
          setSearchQuery("");
          setStateFilter("");
          setYearFilter("");
          setShowGuide(false);
          break;

        case "a":
          const newRole = role === "admin" ? "viewer" : "admin";
          setRole(newRole);
          addToast(`Switched to ${newRole} role`, "info");
          break;

        case "i":
          setAiOpen(!aiOpen);
          addToast(aiOpen ? "AI Panel closed" : "AI Panel opened 🤖", "info");
          break;

        case "?":
          setShowGuide((prev) => !prev);
          break;
      }
    };

    // STEP 3: Register the listener
    // "keydown" fires when key is pressed down
    window.addEventListener("keydown", handleKeyDown);

    // STEP 4: Cleanup — remove listener when component unmounts
    // This prevents memory leaks!
    return () => window.removeEventListener("keydown", handleKeyDown);

  }, [role, aiOpen, setDept, setRole, setAiOpen,
      setSearchQuery, setStateFilter, setYearFilter]);

  return (
    <>
      {/* Keyboard icon button in corner */}
      <button
        onClick={() => setShowGuide(!showGuide)}
        className="fixed bottom-6 left-6 z-40 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.08] transition-colors"
        title="Keyboard shortcuts (?)"
      >
        <Keyboard size={16} />
      </button>

      {/* Shortcuts guide popup */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 left-6 z-40 bg-[#111118] border border-white/[0.08] rounded-2xl p-4 shadow-2xl w-72"
          >
            <h4 className="text-sm font-bold mb-3 text-white/70" style={{ fontFamily: "Syne, sans-serif" }}>
              ⌨️ Keyboard Shortcuts
            </h4>
            <div className="space-y-2">
              {shortcuts.map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-white/40 text-xs">{s.description}</span>
                  <kbd className="px-2 py-0.5 rounded bg-white/[0.06] text-white/50 text-xs font-mono border border-white/[0.08]">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>
            <p className="text-white/20 text-xs mt-3 border-t border-white/[0.06] pt-2">
              Press ? to toggle this guide
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
