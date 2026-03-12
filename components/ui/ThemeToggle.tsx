"use client";
import { useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";

export default function ThemeToggle() {
  const { settings, toggleSetting } = useAppStore();
  const isDark = settings.darkMode;

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isDark) {
      // DARK MODE
      root.classList.remove("light-mode");
      body.classList.remove("light-mode");
      body.style.backgroundColor = "#050508";
      body.style.color = "#f0f0f8";
    } else {
      // LIGHT MODE — add class to BOTH html and body
      root.classList.add("light-mode");
      body.classList.add("light-mode");
      body.style.backgroundColor = "#f0f2f5";
      body.style.color = "#0a0a14";
    }
  }, [isDark]);

  return (
    <motion.button
      onClick={() => toggleSetting("darkMode")}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
        isDark
          ? "bg-white/[0.04] text-white/50 border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
          : "bg-black/[0.06] text-black/60 border-black/[0.12] hover:bg-black/[0.10] hover:text-black"
      }`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <motion.div
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </motion.div>
      <span className="hidden sm:block">{isDark ? "Dark" : "Light"}</span>
    </motion.button>
  );
}
