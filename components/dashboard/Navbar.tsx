"use client";
import { useAppStore, departments, Department } from "@/store/appStore";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, Search, Brain, ChevronDown, Shield, Eye } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const { currentDept, setDept, role, setRole, setCmdOpen, setAiOpen, aiOpen } = useAppStore();
  const [deptOpen, setDeptOpen] = useState(false);
  const dept = departments[currentDept];

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 h-16 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#050508]/90 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#FF9933] to-[#FF6B35] flex items-center justify-center">
            <BarChart3 size={14} className="text-white" />
          </div>
          <span className="font-bold text-sm hidden md:block" style={{ fontFamily: "Syne, sans-serif" }}>
            Bharat<span className="text-[#FF9933]">Insight</span>
          </span>
        </Link>

        {/* Dept switcher */}
        <div className="relative">
          <button
            onClick={() => setDeptOpen(!deptOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] transition-colors text-sm"
          >
            <span>{dept.icon}</span>
            <span className="hidden sm:block text-white/70">{dept.label}</span>
            <ChevronDown size={13} className="text-white/40" />
          </button>

          <AnimatePresence>
            {deptOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-white/[0.08] bg-[#111118] shadow-2xl overflow-hidden z-50"
              >
                {(Object.entries(departments) as [Department, typeof departments[Department]][]).map(([key, d]) => (
                  <button
                    key={key}
                    onClick={() => { setDept(key); setDeptOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/[0.05] transition-colors ${currentDept === key ? "bg-white/[0.07]" : ""}`}
                  >
                    <span className="text-lg">{d.icon}</span>
                    <div className="text-left">
                      <div className="font-medium text-white/80">{d.label}</div>
                      <div className="text-xs text-white/30">{d.description}</div>
                    </div>
                    {currentDept === key && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Cmd+K button */}
        <button
          onClick={() => setCmdOpen(true)}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] transition-colors text-sm text-white/40"
        >
          <Search size={13} />
          <span>Search</span>
          <kbd className="ml-1 text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
        </button>

        {/* Role switcher */}
        <button
          onClick={() => setRole(role === "admin" ? "viewer" : "admin")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            role === "admin"
              ? "bg-[#FF9933]/10 text-[#FF9933] border border-[#FF9933]/20"
              : "bg-white/[0.04] text-white/40 border border-white/[0.08]"
          }`}
        >
          {role === "admin" ? <Shield size={12} /> : <Eye size={12} />}
          {role === "admin" ? "Admin" : "Viewer"}
        </button>

        <ThemeToggle />

        {/* AI toggle */}
        <motion.button
          onClick={() => setAiOpen(!aiOpen)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            aiOpen
              ? "bg-[#3b82f6] text-white"
              : "bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 hover:bg-[#3b82f6]/20"
          }`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Brain size={14} />
          <span className="hidden sm:block">AI Insights</span>
        </motion.button>
      </div>
    </nav>
  );
}
