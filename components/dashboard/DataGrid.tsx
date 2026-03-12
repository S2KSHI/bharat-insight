"use client";
import { useRef, useMemo, useState, useCallback } from "react";
import { downloadCSV } from "@/lib/exportCSV";
import { addToast } from "@/components/ui/Toast";
import { useVirtualizer } from "@tanstack/react-virtual";
import Fuse from "fuse.js";
import { useAppStore, departments } from "@/store/appStore";
import { DataRow, indianStatesArr } from "@/lib/dataGenerator";
import { Search, Filter, Trash2, Edit3, Download, ChevronUp, ChevronDown } from "lucide-react";


function SkeletonRow() {
  return (
    <div className="flex gap-4 px-6 py-3 border-b border-white/[0.04]">
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`skeleton h-4 rounded ${i === 0 ? "w-12" : i === 1 ? "w-32" : "w-24"} flex-shrink-0`} />
      ))}
    </div>
  );
}

export default function DataGrid({ data, loading }: { data: DataRow[]; loading: boolean }) {
  const { currentDept, role, searchQuery, setSearchQuery, stateFilter, setStateFilter, yearFilter, setYearFilter, settings } = useAppStore();
  const dept = departments[currentDept];
  const parentRef = useRef<HTMLDivElement>(null);
  const [sortField, setSortField] = useState<string>("id");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const fuse = useMemo(() => new Fuse(data, {
    keys: ["state", "district", "crop", "disease", "school", "category", "year"],
    threshold: 0.3,
  }), [data]);

  const filtered = useMemo(() => {
    let result = searchQuery ? fuse.search(searchQuery).map((r) => r.item) : [...data];
    if (stateFilter) result = result.filter((r) => r.state === stateFilter);
    if (yearFilter) result = result.filter((r) => r.year === yearFilter);
    result.sort((a, b) => {
      const av = String((a as unknown as Record<string, unknown>)[sortField] ?? "");
      const bv = String((b as unknown as Record<string, unknown>)[sortField] ?? "");
      const cmp = av.localeCompare(bv, undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [data, searchQuery, stateFilter, yearFilter, sortField, sortDir, fuse]);

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 15,
  });

  const toggleSort = useCallback((field: string) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  }, [sortField]);

  const columns = useMemo(() => {
    if (currentDept === "health") return [
      { key: "id", label: "#", width: "w-14" },
      { key: "state", label: "State", width: "w-40" },
      { key: "district", label: "District", width: "w-36" },
      { key: "year", label: "Year", width: "w-20" },
      { key: "disease", label: "Disease", width: "w-36" },
      { key: "cases", label: "Cases", width: "w-24" },
      { key: "mortality", label: "Mortality", width: "w-24" },
    ];
    if (currentDept === "education") return [
      { key: "id", label: "#", width: "w-14" },
      { key: "state", label: "State", width: "w-40" },
      { key: "district", label: "District", width: "w-36" },
      { key: "year", label: "Year", width: "w-20" },
      { key: "school", label: "School", width: "w-36" },
      { key: "students", label: "Students", width: "w-24" },
      { key: "literacy", label: "Literacy %", width: "w-24" },
    ];
    return [
      { key: "id", label: "#", width: "w-14" },
      { key: "state", label: "State", width: "w-40" },
      { key: "district", label: "District", width: "w-36" },
      { key: "year", label: "Year", width: "w-20" },
      { key: "crop", label: "Crop", width: "w-32" },
      { key: "production", label: "Production (T)", width: "w-32" },
      { key: "area", label: "Area (Ha)", width: "w-28" },
    ];
  }, [currentDept]);

  const years = useMemo(() => Array.from(new Set(data.map((d) => d.year))).sort(), [data]);

  // Helper to safely get row value
  const getVal = (row: DataRow, key: string) => (row as unknown as Record<string, unknown>)[key];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/[0.06]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif" }}>
              <span>{dept.icon}</span>
              <span>{dept.label}</span>
              <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-mono border"
                style={{ color: dept.color, borderColor: `${dept.color}30`, background: `${dept.color}10` }}>
                {loading ? "..." : filtered.length.toLocaleString()} rows
              </span>
            </h1>
            <p className="text-white/30 text-sm mt-0.5">{dept.description} · Indian Government Data</p>
          </div>
          {role === "admin" && (
  <button
    onClick={() => {
      downloadCSV(filtered, columns.map(c => c.key), `bharat-insight-${currentDept}.csv`);
      addToast(`Exported ${filtered.length.toLocaleString()} rows! ✓`, "success");
    }}
    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.07] hover:text-green-400 text-white/50 text-xs transition-colors"
  >
    <Download size={12} /> Export CSV
  </button>
)}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Fuzzy search across all fields..."
              className="w-full pl-8 pr-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-white/20 transition-colors"
            />
          </div>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="px-3 py-2 bg-[#1a1a24] border border-white/[0.08] rounded-xl text-sm text-white/60 focus:outline-none appearance-none cursor-pointer [&>option]:bg-[#1a1a24] [&>option]:text-white hover:border-white/20 hover:text-white transition-colors"
          >
            <option value="">All States</option>
            {indianStatesArr.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="px-3 py-2 bg-[#1a1a24] border border-white/[0.08] rounded-xl text-sm text-white/60 focus:outline-none appearance-none cursor-pointer [&>option]:bg-[#1a1a24] [&>option]:text-white hover:border-white/20 hover:text-white transition-colors"
          >
            <option value="">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          {(searchQuery || stateFilter || yearFilter) && (
            <button
              onClick={() => { setSearchQuery(""); setStateFilter(""); setYearFilter(""); }}
              className="px-3 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 text-xs hover:bg-red-500/20 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Sticky header */}
        <div className="flex items-center px-6 py-2 bg-[#0d0d14] border-b border-white/[0.06] sticky top-0 z-10 text-xs text-white/30 font-medium uppercase tracking-wider">
          {columns.map((col) => (
            <button
              key={col.key}
              onClick={() => toggleSort(col.key)}
              className={`${col.width} flex items-center gap-1 hover:text-white/60 transition-colors flex-shrink-0 text-left`}
            >
              {col.label}
              {sortField === col.key && (
                sortDir === "asc" ? <ChevronUp size={11} /> : <ChevronDown size={11} />
              )}
            </button>
          ))}
          {role === "admin" && <div className="w-20 ml-auto text-right">Actions</div>}
        </div>

        {/* Virtual rows */}
        {loading ? (
          <div className="flex-1 overflow-hidden">
            {[...Array(20)].map((_, i) => <SkeletonRow key={i} />)}
          </div>
        ) : (
          <div ref={parentRef} className="flex-1 overflow-auto">
            <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
              {virtualizer.getVirtualItems().map((vRow) => {
                const row = filtered[vRow.index];
                if (!row) return null;
                return (
                  <div
                    key={vRow.key}
                    data-index={vRow.index}
                    ref={virtualizer.measureElement}
                    style={{ position: "absolute", top: vRow.start, left: 0, right: 0 }}
                    className={`flex items-center px-6 transition-colors group text-sm hover:bg-white/[0.02] ${
                      settings.compactRows ? "py-1.5" : "py-3"
                    } ${
                      settings.showGridLines ? "border-b border-white/[0.03]" : ""
                    }`}
                  >
                    {columns.map((col) => (
                      <div key={col.key} className={`${col.width} flex-shrink-0 truncate`}>
                        {/* ✅ Clean, no duplicate, no red lines */}
                        {col.key === "id" ? (
                          <span className="text-white/20 font-mono text-xs">
                            {row.id}
                          </span>
                        ) : col.key === "state" ? (
                          <span className="font-medium text-white/80">
                            {String(getVal(row, col.key) ?? "-")}
                          </span>
                        ) : col.key === "production" || col.key === "cases" || col.key === "students" ? (
                          <span className="font-mono text-xs" style={{ color: dept.color }}>
                            {Number(getVal(row, col.key) ?? 0).toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-white/50">
                            {String(getVal(row, col.key) ?? "-")}
                          </span>
                        )}
                      </div>
                    ))}
                    {role === "admin" && (
                      <div className="ml-auto flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 rounded hover:bg-white/[0.06] text-white/30 hover:text-white/70 transition-colors">
                          <Edit3 size={12} />
                        </button>
                        <button className="p-1.5 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center h-64 text-white/20">
                <Filter size={32} className="mb-3" />
                <p>No results found</p>
                <p className="text-xs mt-1">Try adjusting your filters</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
