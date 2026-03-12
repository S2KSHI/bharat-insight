"use client";
import { useAppStore, departments } from "@/store/appStore";
import { DataRow } from "@/lib/dataGenerator";
import { motion } from "framer-motion";
import { Brain, X, Sparkles, RefreshCw, Loader2 } from "lucide-react";
import { useState } from "react";

export default function AIPanel({ data }: { data: DataRow[] }) {
  const {
    setAiOpen, currentDept, searchQuery, stateFilter, yearFilter,
    aiResponse, aiThinking, setAiThinking, setAiResponse, appendAiResponse, clearAiResponse
  } = useAppStore();
  const dept = departments[currentDept];
  const [customPrompt, setCustomPrompt] = useState("");

  const activeFilters = {
    department: dept.label,
    search: searchQuery || "none",
    state: stateFilter || "all states",
    year: yearFilter || "all years",
    rowCount: data.length,
  };

  const getInsights = async (prompt?: string) => {
    clearAiResponse();
    setAiThinking(true);

    const sample = data.slice(0, 100);
    const systemPrompt = prompt || `Analyze this Indian government ${dept.label} dataset and provide 3 key insights with trends, anomalies, and recommendations. Be concise and data-driven.`;

    const fullPrompt = `
${systemPrompt}

Active Context:
- Department: ${activeFilters.department}
- Search filter: "${activeFilters.search}"
- State filter: ${activeFilters.state}
- Year filter: ${activeFilters.year}
- Total filtered rows: ${activeFilters.rowCount}

Sample data (first 100 rows):
${JSON.stringify(sample, null, 2)}

Provide insights in a clear, structured format with bullet points.
    `.trim();

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: fullPrompt }),
      });

      setAiThinking(false);

      if (!response.ok) throw new Error("API error");
      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        appendAiResponse(chunk);
      }
    } catch (err) {
      setAiThinking(false);
      setAiResponse("⚠️ AI service unavailable. Please add your Gemini API key to .env.local\n\nGEMINI_API_KEY=your_key_here\n\nGet your key at: aistudio.google.com");
    }
  };

  const quickPrompts = [
    "What are the top trends?",
    "Find anomalies in data",
    "Compare states performance",
    "Recommend policy actions",
  ];

  return (
    <motion.div
      className="fixed right-0 top-16 bottom-0 w-[380px] border-l border-white/[0.06] bg-[#0a0a12] flex flex-col z-20"
      initial={{ x: 380, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 380, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#3b82f6]/15 flex items-center justify-center">
            <Brain size={14} className="text-[#3b82f6]" />
          </div>
          <div>
            <h3 className="text-sm font-bold" style={{ fontFamily: "Syne, sans-serif" }}>Gemini AI Insights</h3>
            <p className="text-xs text-white/30">Context-aware analysis</p>
          </div>
        </div>
        <button
          onClick={() => setAiOpen(false)}
          className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-white/70 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Context badges */}
      <div className="px-5 py-3 border-b border-white/[0.04]">
        <p className="text-xs text-white/30 mb-2">Active context:</p>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(activeFilters).map(([k, v]) => (
            <span key={k} className="px-2 py-0.5 rounded-full bg-white/[0.04] text-xs text-white/40 border border-white/[0.06]">
              {k}: <span className="text-white/60">{String(v)}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Response area */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {!aiResponse && !aiThinking ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Sparkles size={32} className="text-[#3b82f6]/40 mb-4" />
            <p className="text-white/30 text-sm">Click below to get AI insights</p>
            <p className="text-white/20 text-xs mt-1">Based on your current filters</p>
          </div>
        ) : (
          <div>
            {aiThinking && (
              <motion.div
                className="flex items-center gap-3 p-3 rounded-xl bg-[#3b82f6]/5 border border-[#3b82f6]/20 mb-4"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Loader2 size={14} className="text-[#3b82f6] animate-spin" />
                <span className="text-xs text-[#3b82f6]">Analyzing {data.length.toLocaleString()} rows with active filters...</span>
              </motion.div>
            )}
            {aiResponse && (
              <div className="text-sm text-white/70 leading-relaxed whitespace-pre-wrap font-mono text-xs bg-white/[0.02] rounded-xl p-4 border border-white/[0.05]">
                {aiResponse}
                {aiThinking === false && aiResponse && (
                  <motion.span
                    className="text-[#3b82f6]"
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >█</motion.span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick prompts */}
      <div className="px-5 py-3 border-t border-white/[0.04]">
        <p className="text-xs text-white/25 mb-2">Quick prompts:</p>
        <div className="grid grid-cols-2 gap-1.5">
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => getInsights(p)}
              className="px-2 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-xs text-white/40 hover:text-white/70 border border-white/[0.06] transition-colors text-left"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Custom input */}
      <div className="px-5 py-4 border-t border-white/[0.06]">
        <div className="flex gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && customPrompt) { getInsights(customPrompt); setCustomPrompt(""); } }}
            placeholder="Ask anything about the data..."
            className="flex-1 px-3 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#3b82f6]/40 transition-colors"
          />
          <button
            onClick={() => { getInsights(customPrompt || undefined); setCustomPrompt(""); }}
            className="px-3 py-2 rounded-xl bg-[#3b82f6] hover:bg-[#60a5fa] text-white text-xs font-medium transition-colors flex items-center gap-1"
          >
            {aiThinking ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
