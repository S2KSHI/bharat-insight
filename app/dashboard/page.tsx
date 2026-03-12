"use client";
import { useEffect, useState, useMemo } from "react";
import { useAppStore, departments } from "@/store/appStore";
import Navbar from "@/components/dashboard/Navbar";
import Sidebar from "@/components/dashboard/Sidebar";
import DataGrid from "@/components/dashboard/DataGrid";
import AIPanel from "@/components/dashboard/AIPanel";
import CommandPalette from "@/components/ui/CommandPalette";
import ToastContainer from "@/components/ui/Toast";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import { getDataByDept, DataRow } from "@/lib/dataGenerator";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const { currentDept, aiOpen, setCmdOpen } = useAppStore();
  const [loading, setLoading] = useState(true);

  const data = useMemo<DataRow[]>(() => {
    return getDataByDept(currentDept);
  }, [currentDept]);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timeout);
  }, [currentDept]);

  // Cmd+K listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setCmdOpen]);

  const dept = departments[currentDept];

  return (
    <div
      className="min-h-screen bg-[#050508] flex flex-col"
      style={{ "--dept-color": dept.color } as React.CSSProperties}
    >
      <Navbar />
      <div className="flex flex-1 overflow-hidden pt-16">
        <Sidebar />
        <main className={`flex-1 overflow-hidden transition-all duration-300 ${aiOpen ? "mr-[380px]" : ""}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDept}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <DataGrid data={data} loading={loading} />
            </motion.div>
          </AnimatePresence>
        </main>
        <AnimatePresence>
          {aiOpen && <AIPanel data={data} />}
        </AnimatePresence>
      </div>

      {/* Global UI Components */}
      <CommandPalette />
      <ToastContainer />
      <KeyboardShortcuts />
    </div>
  );
}
