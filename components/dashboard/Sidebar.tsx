"use client";
import { useAppStore, departments } from "@/store/appStore";
import { LayoutDashboard, Database, Activity, Settings, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Database, label: "Data Grid", id: "datagrid" },
  { icon: TrendingUp, label: "Analytics", id: "analytics" },
  { icon: Activity, label: "Reports", id: "reports" },
  { icon: Settings, label: "Settings", id: "settings" },
];

type DeptType = { label: string; icon: string; color: string; accent: string; description: string };

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`w-10 h-5 rounded-full relative transition-colors duration-200 flex-shrink-0 ${enabled ? "bg-[#FF9933]" : "bg-white/10"}`}
    >
      <motion.div
        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow"
        animate={{ left: enabled ? "22px" : "2px" }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

function PanelContent({ id, dept }: { id: string; dept: DeptType }) {
  const { settings, toggleSetting } = useAppStore();

  if (id === "datagrid") return (
    <div className="space-y-3">
      <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif" }}>Data Grid Info</h3>
      <div className="space-y-2 text-sm text-white/50">
        {[
          { label: "Total Rows", value: "5,000" },
          { label: "Columns", value: "7" },
          { label: "Department", value: dept.label },
          { label: "Source", value: "data.gov.in" },
          { label: "Virtualized", value: "✓ Yes", green: true },
          { label: "Fuzzy Search", value: "✓ Enabled", green: true },
          { label: "Keyboard Nav", value: "✓ Active", green: true },
        ].map((item, i) => (
          <div key={i} className="flex justify-between p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <span>{item.label}</span>
            <span className={item.green ? "text-green-400" : "text-white font-mono"}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );

  if (id === "analytics") return (
    <div className="space-y-3">
      <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif" }}>Analytics Overview</h3>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Avg Production", value: "24,531 T", color: "#FF9933" },
          { label: "Top State", value: "Maharashtra", color: "#3b82f6" },
          { label: "Peak Year", value: "2022", color: "#22c55e" },
          { label: "Total Crops", value: "20 Types", color: "#a855f7" },
        ].map((s, i) => (
          <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            <div className="text-xs text-white/30 mb-1">{s.label}</div>
            <div className="font-bold text-sm" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <p className="text-xs text-white/30 mb-2">Production Trend (2010–2023)</p>
        <div className="flex items-end gap-1 h-20 bg-white/[0.02] rounded-xl p-3">
          {[40,55,45,70,60,85,75,90,65,88,72,95,80,88].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm"
              style={{ background: dept.color }}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-white/20 mt-1 px-1">
          <span>2010</span><span>2017</span><span>2023</span>
        </div>
      </div>
      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
        <p className="text-xs text-white/30 mb-2">Top Producing States</p>
        {[
          { state: "Maharashtra", pct: 85 },
          { state: "Punjab", pct: 72 },
          { state: "UP", pct: 65 },
          { state: "Gujarat", pct: 58 },
        ].map((s, i) => (
          <div key={i} className="mb-2">
            <div className="flex justify-between text-xs text-white/50 mb-1">
              <span>{s.state}</span><span>{s.pct}%</span>
            </div>
            <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: dept.color }}
                initial={{ width: 0 }}
                animate={{ width: `${s.pct}%` }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (id === "reports") return (
    <div className="space-y-3">
      <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif" }}>Reports</h3>
      <div className="space-y-2">
        {[
          { title: "Annual Crop Summary 2023", date: "Jan 2024", type: "PDF", badge: "New" },
          { title: "State-wise Production Q4", date: "Dec 2023", type: "CSV", badge: "" },
          { title: "Yield Comparison Report", date: "Nov 2023", type: "PDF", badge: "" },
          { title: "District Analysis 2022", date: "Feb 2023", type: "XLSX", badge: "" },
          { title: "5-Year Growth Trends", date: "Mar 2023", type: "PDF", badge: "" },
        ].map((r, i) => (
          <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors group text-left">
            <div>
              <div className="text-sm text-white/70 group-hover:text-white transition-colors flex items-center gap-2">
                {r.title}
                {r.badge && <span className="px-1.5 py-0.5 rounded text-xs bg-[#FF9933]/20 text-[#FF9933]">{r.badge}</span>}
              </div>
              <div className="text-xs text-white/25 mt-0.5">{r.date}</div>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-white/[0.06] text-white/40 flex-shrink-0 ml-2">{r.type}</span>
          </button>
        ))}
      </div>
    </div>
  );

  if (id === "settings") return (
    <div className="space-y-4">
      <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif" }}>Settings</h3>

      {/* Active indicator */}
      <div className="p-2 rounded-lg bg-[#FF9933]/10 border border-[#FF9933]/20 text-xs text-[#FF9933] text-center">
        ✓ Changes apply instantly
      </div>

      <div className="space-y-1 text-sm">
        <p className="text-white/30 text-xs uppercase tracking-wider mb-2">Display</p>
        {([
          { key: "darkMode", label: "Dark Mode", desc: "Toggle dark/light theme" },
          { key: "compactRows", label: "Compact Rows", desc: "Smaller row height in grid" },
          { key: "animations", label: "Animations", desc: "Enable UI animations" },
          { key: "showGridLines", label: "Show Grid Lines", desc: "Row divider lines" },
        ] as { key: keyof typeof settings; label: string; desc: string }[]).map((s) => (
          <div key={s.key} className="flex items-center justify-between py-2.5 border-b border-white/[0.04]">
            <div>
              <div className="text-white/70 text-sm">{s.label}</div>
              <div className="text-white/25 text-xs">{s.desc}</div>
            </div>
            <Toggle enabled={settings[s.key]} onToggle={() => toggleSetting(s.key)} />
          </div>
        ))}

        <p className="text-white/30 text-xs uppercase tracking-wider mb-2 mt-4 pt-2">Data</p>
        {([
          { key: "autoRefresh", label: "Auto Refresh", desc: "Refresh data every 30s" },
          { key: "cacheData", label: "Cache Data", desc: "Store data in memory" },
          { key: "showAiPanel", label: "Show AI Panel", desc: "Open Gemini AI sidebar" },
        ] as { key: keyof typeof settings; label: string; desc: string }[]).map((s) => (
          <div key={s.key} className="flex items-center justify-between py-2.5 border-b border-white/[0.04]">
            <div>
              <div className="text-white/70 text-sm">{s.label}</div>
              <div className="text-white/25 text-xs">{s.desc}</div>
            </div>
            <Toggle enabled={settings[s.key]} onToggle={() => toggleSetting(s.key)} />
          </div>
        ))}

        <div className="pt-3">
          <p className="text-white/30 text-xs uppercase tracking-wider mb-2">About</p>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1.5 text-xs">
            {[
              { label: "Version", value: "1.0.0" },
              { label: "Framework", value: "Next.js 14" },
              { label: "AI Model", value: "Gemini Pro" },
              { label: "Data Source", value: "data.gov.in" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-white/30">{item.label}</span>
                <span className="text-white/60">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return null;
}

export default function Sidebar() {
  const { currentDept, settings } = useAppStore();
  const dept = departments[currentDept];
  const [activePanel, setActivePanel] = useState<string>("dashboard");

  const handleClick = (id: string) => {
    if (id === "dashboard") { setActivePanel("dashboard"); return; }
    setActivePanel(activePanel === id ? "dashboard" : id);
  };

  return (
    <>
      <aside className="hidden lg:flex w-16 flex-col items-center py-4 border-r border-white/[0.06] bg-[#050508] gap-2 pt-20 z-10 flex-shrink-0">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all group relative ${
              activePanel === item.id ? "text-white" : "text-white/25 hover:text-white/60 hover:bg-white/[0.05]"
            }`}
            style={activePanel === item.id ? { background: `${dept.color}20`, color: dept.color } : {}}
            whileHover={settings.animations ? { scale: 1.1 } : {}}
            whileTap={settings.animations ? { scale: 0.9 } : {}}
          >
            <item.icon size={18} />
            <div className="absolute left-full ml-3 px-2 py-1 rounded-lg bg-[#1a1a24] text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 border border-white/[0.08]">
              {item.label}
            </div>
          </motion.button>
        ))}
      </aside>

      {/* Slide-out panel */}
      <AnimatePresence>
        {activePanel !== "dashboard" && (
          <motion.div
            key={activePanel}
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="hidden lg:block w-72 border-r border-white/[0.06] bg-[#080810] pt-20 overflow-y-auto z-10 flex-shrink-0"
          >
            <div className="p-5">
              <PanelContent id={activePanel} dept={dept} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
