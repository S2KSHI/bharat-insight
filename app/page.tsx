"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  BarChart3, Database, Zap, Shield, Globe, Brain,
  ArrowRight, TrendingUp, Users, Activity, ChevronDown
} from "lucide-react";

function TypewriterText({ texts }: { texts: string[] }) {
  const [current, setCurrent] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const text = texts[current];
    let timeout: NodeJS.Timeout;
    if (!deleting && displayed.length < text.length) {
      timeout = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === text.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setCurrent((c) => (c + 1) % texts.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, current, texts]);
  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] to-[#FF6B35]">
      {displayed}<span className="animate-pulse">|</span>
    </span>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function MiniChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];
  return (
    <div className="flex items-end gap-1 h-16">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-sm bg-gradient-to-t from-[#FF9933] to-[#FF6B35] opacity-80"
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function BentoCard({ children, className = "", accent = "#FF9933" }: {
  children: React.ReactNode; className?: string; accent?: string;
}) {
  return (
    <motion.div
      className={`bento-card relative rounded-2xl border border-white/[0.07] bg-[#0d0d14] p-6 overflow-hidden h-full ${className}`}
      whileHover={{ scale: 1.01, borderColor: `${accent}33` }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${accent}08 0%, transparent 70%)` }}
      />
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, -60]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  const features = [
    { icon: Database, title: "100K+ Rows", desc: "Virtualized rendering of massive Indian gov datasets instantly", color: "#FF9933" },
    { icon: Brain, title: "Gemini AI", desc: "Streaming token-by-token insights powered by Google AI", color: "#3b82f6" },
    { icon: Shield, title: "Multi-Tenant", desc: "Role-based access: Admin & Viewer with dynamic dept switching", color: "#22c55e" },
    { icon: Zap, title: "Real-time", desc: "Instant filter updates with zero page refresh", color: "#a855f7" },
    { icon: Globe, title: "All India", desc: "Data from 28 states across agriculture, health & education", color: "#FF6B35" },
    { icon: BarChart3, title: "Analytics", desc: "Multi-column filtering, fuzzy search, keyboard navigation", color: "#06b6d4" },
  ];

  const stats = [
    { label: "Data Rows", value: 100000, suffix: "+" },
    { label: "Indian States", value: 28, suffix: "" },
    { label: "Departments", value: 3, suffix: "" },
    { label: "Years Covered", value: 14, suffix: "" },
  ];

  const deptPills = [
    { icon: "🏥", label: "Health", color: "#3b82f6" },
    { icon: "🌾", label: "Agriculture", color: "#22c55e" },
    { icon: "📚", label: "Education", color: "#FF9933" },
  ];

  return (
    <div className="min-h-screen bg-[#050508] grid-bg noise relative">
      {/* Ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF9933]/5 blur-[120px] pointer-events-none" />
      <div className="fixed top-1/2 left-0 w-[400px] h-[400px] bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />
      <div className="fixed top-1/3 right-0 w-[400px] h-[400px] bg-[#22c55e]/5 blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-4 border-b border-white/[0.05] backdrop-blur-xl bg-[#050508]/80"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9933] to-[#FF6B35] flex items-center justify-center">
            <BarChart3 size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
            Bharat<span className="text-[#FF9933]">Insight</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#stats" className="hover:text-white transition-colors">Data</a>
          <a href="#stack" className="hover:text-white transition-colors">Stack</a>
        </div>
        <Link href="/dashboard">
          <motion.button
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#FF9933] text-black text-sm font-semibold hover:bg-[#FFB366] transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Launch App <ArrowRight size={14} />
          </motion.button>
        </Link>
      </motion.nav>

      {/* Hero */}
      <motion.section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 text-center"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF9933]/20 bg-[#FF9933]/5 text-[#FF9933] text-xs font-medium mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9933] animate-pulse" />
          AI-Powered Indian Public Data Platform
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-6 max-w-4xl"
          style={{ fontFamily: "Syne, sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Decode India&apos;s Data with{" "}
          <TypewriterText texts={["AI Insights", "Real-time Analysis", "Gemini Power", "Smart Filters"]} />
        </motion.h1>

        <motion.p
          className="text-white/50 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Multi-tenant analytics platform with 100,000+ rows of Indian government data,
          streaming Gemini AI insights, and role-based access control.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/dashboard">
            <motion.button
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF9933] to-[#FF6B35] text-black font-bold text-base hover:shadow-lg hover:shadow-[#FF9933]/20 transition-all"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Dashboard <ArrowRight size={18} />
            </motion.button>
          </Link>
          <motion.a
            href="#features"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-white/70 font-medium text-base hover:border-white/20 hover:text-white transition-all"
            whileHover={{ scale: 1.02 }}
          >
            Learn More <ChevronDown size={16} />
          </motion.a>
        </motion.div>

        {/* Hero Preview Card */}
        <motion.div
          className="w-full max-w-3xl rounded-2xl border border-white/[0.08] bg-[#0d0d14] p-6 overflow-hidden"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Activity size={14} className="text-[#FF9933]" />
              <span>Live Agriculture Data Preview</span>
            </div>
            <span className="text-xs text-[#22c55e] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              50,000 rows loaded
            </span>
          </div>
          <MiniChart />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {["Punjab • Wheat • 2023", "Maharashtra • Sugarcane • 2022", "UP • Rice • 2021"].map((item, i) => (
              <div key={i} className="bg-white/[0.03] rounded-lg p-3 text-xs text-white/40">{item}</div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Stats */}
      <section id="stats" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="text-center p-6 rounded-2xl border border-white/[0.06] bg-[#0d0d14]">
                  <div className="text-4xl font-black text-[#FF9933] mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-white/40 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-[#FF9933] text-sm font-medium mb-3 tracking-wider uppercase">Platform Features</p>
              <h2 className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>
                Everything you need
              </h2>
            </div>
          </Reveal>

          {/* ROW 1: Big AI card (2 cols) + 2 stacked small cards (1 col) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

            {/* Big AI card */}
            <Reveal delay={0.1}>
              <BentoCard className="md:col-span-2 min-h-[300px]" accent="#FF9933">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF9933]/10 flex items-center justify-center">
                    <Brain size={20} className="text-[#FF9933]" />
                  </div>
                  <span className="text-sm text-white/40">AI Insights</span>
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "Syne, sans-serif" }}>
                  Gemini-Powered Analysis
                </h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  Real-time streaming AI insights that analyze your active filters and data context.
                  Watch thoughts appear token by token.
                </p>
                <div className="bg-black/30 rounded-xl p-4 font-mono text-xs">
                  <span className="text-[#FF9933]">AI </span>
                  <span className="text-white/50">Analyzing Punjab wheat data 2020-2023...</span>
                  <br />
                  <span className="text-white/30">▸ Production increased by 23% YoY</span>
                  <br />
                  <span className="text-white/30">▸ Peak yield in Amritsar district</span>
                  <motion.span
                    className="text-[#FF9933]"
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >█</motion.span>
                </div>
              </BentoCard>
            </Reveal>

            {/* 2 stacked small cards on the right */}
            <div className="flex flex-col gap-4">
              {features.slice(0, 2).map((f, i) => (
                <Reveal key={i} delay={0.15 + i * 0.05}>
                  <BentoCard accent={f.color} className="min-h-[140px]">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${f.color}15` }}>
                        <f.icon size={18} style={{ color: f.color }} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 text-sm">{f.title}</h4>
                        <p className="text-white/35 text-xs leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </BentoCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ROW 2: 3 equal feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {features.slice(2, 5).map((f, i) => (
              <Reveal key={i} delay={0.2 + i * 0.05}>
                <BentoCard accent={f.color} className="min-h-[140px]">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${f.color}15` }}>
                      <f.icon size={18} style={{ color: f.color }} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1 text-sm">{f.title}</h4>
                      <p className="text-white/35 text-xs leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </BentoCard>
              </Reveal>
            ))}
          </div>

          {/* ROW 3: Full width Multi-Department card */}
          <Reveal delay={0.35}>
            <BentoCard className="w-full" accent="#22c55e">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#22c55e]/10 flex items-center justify-center flex-shrink-0">
                    <Users size={20} className="text-[#22c55e]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
                      Multi-Department Switching
                    </h4>
                    <p className="text-white/40 text-sm">
                      Instantly switch between Health, Agriculture & Education ministries
                    </p>
                  </div>
                </div>
                {/* All 3 pills always fully visible */}
                <div className="flex flex-row gap-3 flex-shrink-0">
                  {deptPills.map((d, i) => (
                    <motion.span
                      key={i}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm border font-medium whitespace-nowrap"
                      style={{
                        background: d.color + "15",
                        borderColor: d.color + "40",
                        color: d.color,
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span>{d.icon}</span>
                      <span>{d.label}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            </BentoCard>
          </Reveal>

        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-[#FF9933] text-sm font-medium mb-3 tracking-wider uppercase">Tech Stack</p>
              <h2 className="text-4xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>Built with the best</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion",
                "Zustand", "TanStack Query", "TanStack Virtual", "Fuse.js",
                "Gemini AI", "Supabase", "cmdk", "Vercel"
              ].map((tech, i) => (
                <motion.span
                  key={i}
                  className="px-4 py-2 rounded-xl border border-white/[0.08] bg-[#0d0d14] text-white/50 text-sm hover:text-white hover:border-[#FF9933]/30 transition-all cursor-default"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <div className="rounded-3xl border border-[#FF9933]/20 bg-gradient-to-br from-[#FF9933]/5 to-transparent p-12">
              <TrendingUp size={40} className="text-[#FF9933] mx-auto mb-6" />
              <h2 className="text-4xl font-black mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
                Ready to explore India&apos;s data?
              </h2>
              <p className="text-white/40 mb-8">
                Press <kbd className="px-2 py-1 rounded bg-white/10 text-xs font-mono">Ctrl+K</kbd> anytime to navigate quickly
              </p>
              <Link href="/dashboard">
                <motion.button
                  className="px-10 py-4 rounded-2xl bg-gradient-to-r from-[#FF9933] to-[#FF6B35] text-black font-bold text-lg"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Launch Dashboard →
                </motion.button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-6 text-center text-white/25 text-sm">
        <p>BharatInsight · Built with Next.js & Gemini AI · Data from data.gov.in</p>
      </footer>
    </div>
  );
}
