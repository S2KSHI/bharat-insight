"use client";
import { useAppStore, departments, Department } from "@/store/appStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, LayoutDashboard, Home, Brain, Shield, Eye, X } from "lucide-react";

export default function CommandPalette() {
  const { cmdOpen, setCmdOpen, setDept, setRole, setAiOpen } = useAppStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const commands = [
    { icon: Home, label: "Go to Landing Page", action: () => { router.push("/"); setCmdOpen(false); }, group: "Navigation" },
    { icon: LayoutDashboard, label: "Go to Dashboard", action: () => { router.push("/dashboard"); setCmdOpen(false); }, group: "Navigation" },
    { icon: "🌾", label: "Switch to Agriculture", action: () => { setDept("agriculture" as Department); setCmdOpen(false); }, group: "Department" },
    { icon: "🏥", label: "Switch to Health", action: () => { setDept("health" as Department); setCmdOpen(false); }, group: "Department" },
    { icon: "📚", label: "Switch to Education", action: () => { setDept("education" as Department); setCmdOpen(false); }, group: "Department" },
    { icon: Shield, label: "Switch to Admin Role", action: () => { setRole("admin"); setCmdOpen(false); }, group: "Access" },
    { icon: Eye, label: "Switch to Viewer Role", action: () => { setRole("viewer"); setCmdOpen(false); }, group: "Access" },
    { icon: Brain, label: "Open AI Insights Panel", action: () => { setAiOpen(true); setCmdOpen(false); }, group: "AI" },
  ];

  const filtered = query
    ? commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))
    : commands;

  const groups = Array.from(new Set(filtered.map((c) => c.group)));

  if (!cmdOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50">
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCmdOpen(false)}
        />

        {/* Palette */}
        <motion.div
          className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl bg-[#111118] rounded-2xl border border-white/[0.1] shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.15 }}
        >
          {/* Search input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.07]">
            <Search size={16} className="text-white/30 flex-shrink-0" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands..."
              className="flex-1 bg-transparent text-white placeholder-white/25 focus:outline-none text-sm"
              onKeyDown={(e) => {
                if (e.key === "Escape") setCmdOpen(false);
                if (e.key === "Enter" && filtered[0]) filtered[0].action();
              }}
            />
            <button onClick={() => setCmdOpen(false)} className="text-white/25 hover:text-white/50 transition-colors">
              <X size={14} />
            </button>
          </div>

          {/* Commands */}
          <div className="max-h-80 overflow-y-auto py-2">
            {groups.map((group) => (
              <div key={group}>
                <p className="px-5 py-1.5 text-xs text-white/25 uppercase tracking-wider font-medium">{group}</p>
                {filtered.filter((c) => c.group === group).map((cmd, i) => (
                  <button
                    key={i}
                    onClick={cmd.action}
                    className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-white/[0.05] transition-colors text-left group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center flex-shrink-0 group-hover:bg-white/[0.08] transition-colors">
                      {typeof cmd.icon === "string" ? (
                        <span className="text-sm">{cmd.icon}</span>
                      ) : (
                        <cmd.icon size={14} className="text-white/50" />
                      )}
                    </div>
                    <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors">{cmd.label}</span>
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="px-5 py-8 text-center text-white/25 text-sm">No commands found</div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-white/[0.06] flex items-center gap-4 text-xs text-white/20">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
