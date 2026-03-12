"use client";
// LESSON: Theme switching works by adding/removing a class
// on the <html> element. CSS then uses that class to
// switch between dark and light color variables.

import { useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";

export default function ThemeToggle() {
  const { settings, toggleSetting } = useAppStore();
  const isDark = settings.darkMode;

  // STEP 1: Watch for darkMode changes
  // When darkMode = true  → add "dark" class to <html>
  // When darkMode = false → remove "dark" class
  useEffect(() => {
    const root = document.documentElement; // = <html> element
    if (isDark) {
      root.classList.remove("light");
      root.style.setProperty("--bg-primary", "#050508");
      root.style.setProperty("--bg-secondary", "#0d0d14");
      root.style.setProperty("--bg-card", "#111118");
      root.style.setProperty("--text-primary", "#f0f0f8");
      root.style.setProperty("--text-secondary", "#8888aa");
      root.style.setProperty("--border-color", "rgba(255,255,255,0.07)");
      document.body.style.background = "#050508";
      document.body.style.color = "#f0f0f8";
    } else {
      // LIGHT MODE colors
      root.classList.add("light");
      root.style.setProperty("--bg-primary", "#f8f8fc");
      root.style.setProperty("--bg-secondary", "#ffffff");
      root.style.setProperty("--bg-card", "#ffffff");
      root.style.setProperty("--text-primary", "#0a0a14");
      root.style.setProperty("--text-secondary", "#555570");
      root.style.setProperty("--border-color", "rgba(0,0,0,0.08)");
      document.body.style.background = "#f8f8fc";
      document.body.style.color = "#0a0a14";
    }
  }, [isDark]); // Runs every time isDark changes

  return (
    <motion.button
      onClick={() => toggleSetting("darkMode")}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
        isDark
          ? "bg-white/[0.04] text-white/50 border-white/[0.08] hover:bg-white/[0.08]"
          : "bg-black/[0.04] text-black/50 border-black/[0.08] hover:bg-black/[0.08]"
      }`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {/* Animated icon switch */}
      <motion.div
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </motion.div>
      <span className="hidden sm:block">
        {isDark ? "Dark" : "Light"}
      </span>
    </motion.button>
  );
}
