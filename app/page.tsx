"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Target,
  GitBranch,
  BarChart3,
  MessageSquare,
  FolderGit2,
  Shield,
  Users,
  Award,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef } from "react";

// Demo values — clearly labelled; replace with real metrics at launch
const stats = [
  { value: "2,400+", label: "Students Assessed (Demo)", note: true },
  { value: "48+", label: "Colleges in Pilot", note: true },
  { value: "3.2×", label: "Projected Placement Lift", note: true },
  { value: "94%", label: "Beta Satisfaction Score", note: true },
];

const features = [
  {
    icon: Shield,
    title: "Verified Skill Assessment",
    description: "AI-proctored assessments across 6 domains that accurately measure what you actually know — not what you think you know.",
    color: "orange",
  },
  {
    icon: BarChart3,
    title: "Readiness Scoring",
    description: "A single, unified readiness score that factors DSA, communication, projects, and domain expertise into one actionable metric.",
    color: "blue",
  },
  {
    icon: TrendingUp,
    title: "Skill Gap Analysis",
    description: "AI identifies exactly which skills are blocking your placement and ranks them by impact — so you fix the right things first.",
    color: "green",
  },
  {
    icon: GitBranch,
    title: "Adaptive Roadmaps",
    description: "Personalized week-by-week plans that adjust in real-time based on your progress, interview outcomes, and target companies.",
    color: "purple",
  },
  {
    icon: FolderGit2,
    title: "Project Evaluation",
    description: "Submit your GitHub projects for AI evaluation across technical quality, originality, and relevance to your target roles.",
    color: "pink",
  },
  {
    icon: MessageSquare,
    title: "Interview Intelligence",
    description: "Log interview outcomes and let AI update your roadmap, identify failure patterns, and prepare you for the next round.",
    color: "orange",
  },
];

const steps = [
  { step: "01", title: "Take Verified Assessments", description: "Complete AI-verified assessments across all placement-critical domains to get your baseline readiness score." },
  { step: "02", title: "Get Your Gap Report", description: "Receive a detailed breakdown of your strengths, weaknesses, and exactly what's blocking you from placement." },
  { step: "03", title: "Follow Your Roadmap", description: "Execute your personalized, adaptive roadmap that updates based on your progress and interview feedback." },
];



const problems = [
  "Students don't know their actual readiness — they rely on gut feeling",
  "Placement preparation is unguided, generic, and inefficient",
  "Skill gaps are only discovered during interview failures",
  "No feedback loop between practice and actual interview outcomes",
];

// Floating AI insight card component
function FloatingInsightCard({
  message,
  type,
  className,
}: {
  message: string;
  type: "success" | "warning" | "info";
  className?: string;
}) {
  const colors = {
    success: "bg-green-50 border-green-200 text-green-700",
    warning: "bg-orange-50 border-orange-200 text-orange-700",
    info: "bg-blue-50 border-blue-200 text-blue-700",
  };

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "absolute px-3 py-2 rounded-xl border shadow-lg text-xs font-medium flex items-center gap-2 backdrop-blur-sm bg-white/90",
        className
      )}
    >
      <Sparkles className="w-3 h-3 text-orange-500 shrink-0" />
      <span className="text-neutral-700">{message}</span>
    </motion.div>
  );
}

// Mini dashboard preview
function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative"
    >
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden">
        {/* Header bar */}
        <div className="bg-neutral-50 border-b border-neutral-200 px-4 py-3 flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <div className="flex-1 mx-4 h-5 bg-neutral-200 rounded-full flex items-center px-3">
            <span className="text-xs text-neutral-400">goalpilot.ai/dashboard</span>
          </div>
        </div>

        {/* Dashboard content preview */}
        <div className="p-4 space-y-3">
          {/* KPI row */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Readiness", value: "68", unit: "/100", color: "orange" },
              { label: "Placement Prob.", value: "76", unit: "%", color: "green" },
              { label: "Timeline Risk", value: "Med", unit: "", color: "yellow" },
              { label: "This Week", value: "+4", unit: "pts", color: "blue" },
            ].map((kpi) => (
              <div key={kpi.label} className="bg-neutral-50 rounded-xl p-2.5 border border-neutral-100">
                <div className="text-xs text-neutral-400 mb-1">{kpi.label}</div>
                <div className="text-base font-bold text-neutral-900 font-mono-num">
                  {kpi.value}
                  <span className="text-xs font-normal text-neutral-400 ml-0.5">{kpi.unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart placeholder + gauge */}
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 bg-neutral-50 rounded-xl p-3 border border-neutral-100 h-24">
              <div className="text-xs text-neutral-400 mb-2">Weekly Progress</div>
              <div className="flex items-end gap-1 h-12">
                {[40, 52, 48, 65, 58, 72, 68].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                    className={cn(
                      "flex-1 rounded-sm",
                      i === 6 ? "bg-orange-400" : "bg-neutral-200"
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="bg-orange-50 rounded-xl p-3 border border-orange-100 flex flex-col items-center justify-center">
              <div className="text-2xl font-bold font-mono-num text-orange-600">68</div>
              <div className="text-xs text-orange-500">Readiness</div>
              <div className="text-xs text-neutral-400 mt-1">Nearly Ready</div>
            </div>
          </div>

          {/* AI Coach card */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-3 border border-orange-100 flex items-start gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-orange-800">AI Coach Insight</div>
              <div className="text-xs text-orange-700 mt-0.5">Completing System Design will increase readiness by 7 points.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <FloatingInsightCard
        message="Readiness ↑ 4pts this week"
        type="success"
        className="-left-12 top-16"
      />
      <FloatingInsightCard
        message="3 weeks behind target"
        type="warning"
        className="-right-8 top-28"
      />
      <FloatingInsightCard
        message="System Design → Priority 1"
        type="info"
        className="-left-6 bottom-12"
      />
    </motion.div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-neutral-900">GoalPilot</span>
            <span className="font-bold text-orange-500">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Features", "How It Works", "For Universities", "Pricing"].map((item) => (
              <a key={item} href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors">
              Sign In
            </Link>
            <Link href="/login" className="btn-primary text-sm">
              Get Started <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/60 via-orange-50/30 to-white pointer-events-none" />
        {/* Decorative blobs for color */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-0 w-72 h-72 bg-orange-300/10 rounded-full blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-3 py-1 text-xs font-medium text-orange-700 mb-6"
              >
                <Sparkles className="w-3 h-3" />
                AI-Powered Placement Readiness Platform
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl lg:text-6xl font-black text-neutral-950 leading-[1.1] mb-6"
              >
                <span className="block">Know Where You Stand.</span>{" "}
                <span className="gradient-text block">Know What's Missing.</span>{" "}
                <span className="block">Know What To Do Next.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-neutral-800 mb-8 leading-relaxed max-w-xl font-semibold"
              >
                GoalPilot verifies your skills, identifies career blockers, and generates
                personalized roadmaps to help you become placement-ready — with AI precision.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 mb-10"
              >
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white rounded-lg transition-all duration-150"
                  style={{ backgroundColor: "#F97316", boxShadow: "0 4px 14px 0 rgba(249,115,22,0.4)" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#EA580C")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#F97316")}
                >
                  Check My Readiness
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/login" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-neutral-800 bg-white border-2 border-neutral-300 rounded-lg hover:border-orange-400 hover:text-orange-600 transition-all">
                  See How It Works
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-6 text-sm text-neutral-700 font-medium"
              >
                {["No credit card required", "University accounts only", "AI-verified results"].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="relative px-8">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-neutral-100 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-neutral-900 font-mono-num mb-1">{stat.value}</div>
                <div className="text-sm text-neutral-700 font-medium">{stat.label}</div>
                {stat.note && (
                  <div className="text-xs text-neutral-500 font-medium mt-0.5">Demo metric</div>
                )}
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-neutral-400 mt-4">* Metrics reflect pilot program data. Updated at public launch.</p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-label mb-3"
              >
                The Problem
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold text-neutral-900 mb-6"
              >
                Students are walking into placement season completely{" "}
                <span className="text-red-500">unprepared.</span>
              </motion.h2>
              <div className="space-y-3">
                {problems.map((problem, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-100"
                  >
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-red-800 font-medium">{problem}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-label mb-3"
              >
                The GoalPilot Solution
              </motion.div>
              <p className="text-neutral-600 text-lg mb-6">GoalPilot turns placement preparation from a guessing game into a data-driven, AI-guided system.</p>
              {[
                { label: "Know exactly where you stand", desc: "Verified scores across all domains" },
                { label: "Know exactly what's missing", desc: "AI-ranked skill gaps by placement impact" },
                { label: "Know exactly what to do", desc: "Personalized adaptive roadmap" },
                { label: "Track outcomes and improve", desc: "Interview feedback loop with AI analysis" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100"
                >
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-green-900">{item.label}</p>
                    <p className="text-xs text-green-700">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="section-label mb-3"
            >
              Platform Features
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-neutral-900 mb-4"
            >
              Everything you need to get placed.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-neutral-600 max-w-xl mx-auto font-medium"
            >
              Not a collection of random tools. One integrated system built for engineering placement success.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="card-hover p-6 group"
                >
                  <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                    <Icon className="w-5 h-5 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-label mb-3">How It Works</div>
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">From Assessment to Placement. In 3 Steps.</h2>
            <p className="text-neutral-700 text-base max-w-lg mx-auto font-medium">No guesswork. No generic advice. Just a verified, AI-powered loop that closes the gap between where you are and where you need to be.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative mb-16">
            {/* Connector line */}
            <div className="hidden md:block absolute top-14 left-1/3 right-1/3 h-px bg-orange-200" />

            {[
              {
                step: "01",
                title: "Take Verified Assessments",
                description: "Complete AI-verified assessments across all placement-critical domains to get your baseline readiness score.",
                visual: (
                  <div className="mt-4 bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-left">
                    <div className="text-xs text-neutral-400 mb-2 font-medium">Domains covered</div>
                    <div className="flex flex-wrap gap-1.5">
                      {["DSA", "Programming", "Web Dev", "Databases", "Aptitude", "Communication"].map(d => (
                        <span key={d} className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">{d}</span>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      AI-proctored · Adaptive difficulty
                    </div>
                  </div>
                ),
              },
              {
                step: "02",
                title: "Get Your Gap Report",
                description: "Receive a detailed breakdown of your strengths, weaknesses, and exactly what's blocking you from placement.",
                visual: (
                  <div className="mt-4 bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-left space-y-2">
                    <div className="text-xs text-neutral-400 font-medium mb-1">Sample gap output</div>
                    {[
                      { skill: "System Design", level: 42, priority: "Critical" },
                      { skill: "Communication", level: 55, priority: "High" },
                    ].map(g => (
                      <div key={g.skill}>
                        <div className="flex justify-between text-xs mb-0.5">
                          <span className="text-neutral-700 font-medium">{g.skill}</span>
                          <span className={g.priority === "Critical" ? "text-red-500 font-semibold" : "text-orange-500 font-semibold"}>{g.priority}</span>
                        </div>
                        <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${g.level}%`, backgroundColor: g.priority === "Critical" ? "#EF4444" : "#F97316" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                step: "03",
                title: "Follow Your Roadmap",
                description: "Execute your personalized, adaptive roadmap that updates based on your progress and interview feedback.",
                visual: (
                  <div className="mt-4 bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-left space-y-1.5">
                    <div className="text-xs text-neutral-400 font-medium mb-1">This week's tasks</div>
                    {[
                      { task: "System Design Module 1", done: false },
                      { task: "15 LeetCode Mediums", done: false },
                      { task: "Mock Interview Booked", done: true },
                    ].map(t => (
                      <div key={t.task} className="flex items-center gap-2 text-xs">
                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          t.done ? "bg-green-500 border-green-500" : "border-neutral-300"
                        }`}>
                          {t.done && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                        <span className={t.done ? "text-neutral-400 line-through" : "text-neutral-700"}>{t.task}</span>
                      </div>
                    ))}
                  </div>
                ),
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="w-10 h-10 rounded-full bg-orange-500 text-white font-bold text-sm flex items-center justify-center mx-auto mb-5 font-mono-num" style={{ boxShadow: "0 4px 14px 0 rgba(249,115,22,0.3)" }}>
                  {step.step}
                </div>
                <h3 className="font-semibold text-neutral-900 mb-3 text-lg">{step.title}</h3>
                <p className="text-neutral-700 text-sm leading-relaxed font-medium">{step.description}</p>
                {step.visual}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gap Report Preview Section */}
      <section className="py-20 bg-white border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-3">Gap Report</div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-4 leading-tight">
                See Your Gap Report{" "}
                <span className="text-orange-500">Before</span>{" "}
                Your Interview Does.
              </h2>
              <p className="text-neutral-700 text-lg mb-6 leading-relaxed">
                Most students only discover their skill gaps <strong className="text-neutral-700">during</strong> an interview rejection. GoalPilot surfaces them weeks earlier — so you can fix what matters most before it's too late.
              </p>
              <div className="space-y-3">
                {[
                  { icon: "🎯", label: "Readiness Score", desc: "One verified number that reflects your true placement readiness" },
                  { icon: "🚧", label: "Top Blockers", desc: "The exact skills holding you back, ranked by interview impact" },
                  { icon: "⏱️", label: "Timeline Risk", desc: "Whether you're on track for placement season or falling behind" },
                  { icon: "⚡", label: "Recommended Next Action", desc: "One high-impact task to focus on this week" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-lg mt-0.5 shrink-0">{item.icon}</span>
                    <div>
                      <span className="text-sm font-semibold text-neutral-900">{item.label}</span>
                      <span className="text-sm text-neutral-500"> — {item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: mini Gap Report card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Browser chrome */}
              <div className="bg-white rounded-2xl border border-neutral-200" style={{ boxShadow: "0 8px 32px 0 rgba(0,0,0,0.08)" }}>
                <div className="bg-neutral-50 border-b border-neutral-200 px-4 py-3 rounded-t-2xl flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <div className="flex-1 mx-4 h-5 bg-neutral-200 rounded-full flex items-center px-3">
                    <span className="text-xs text-neutral-400">goalpilot.ai/gaps</span>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-neutral-400 font-medium uppercase tracking-wide">Gap Report</p>
                      <p className="font-bold text-neutral-900 text-lg">Arjun Sharma · CSE Year 3</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold font-mono-num text-orange-500">68</div>
                      <div className="text-xs text-neutral-400">/ 100 readiness</div>
                    </div>
                  </div>

                  {/* Readiness bar */}
                  <div>
                    <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "68%" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-orange-500"
                      />
                    </div>
                    <div className="flex justify-between text-xs text-neutral-400 mt-1">
                      <span>0</span><span className="text-orange-600 font-medium">Nearly Ready</span><span>100</span>
                    </div>
                  </div>

                  {/* Top Blockers */}
                  <div>
                    <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Top Blockers</p>
                    <div className="space-y-2">
                      {[
                        { skill: "System Design", score: 42, priority: "Critical", impact: "+7 pts", color: "#EF4444" },
                        { skill: "Communication", score: 55, priority: "High", impact: "+5 pts", color: "#F97316" },
                        { skill: "Database Design", score: 58, priority: "High", impact: "+4 pts", color: "#F97316" },
                      ].map((gap, i) => (
                        <div key={gap.skill} className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium text-neutral-800">{gap.skill}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono-num text-green-600 font-semibold">{gap.impact}</span>
                                <span
                                  className="px-1.5 py-0 rounded-full text-xs font-semibold"
                                  style={{ color: gap.color, backgroundColor: gap.color + "18" }}
                                >
                                  {gap.priority}
                                </span>
                              </div>
                            </div>
                            <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${gap.score}%` }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 + i * 0.12, duration: 0.7 }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: gap.color }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Timeline Risk + Next Action */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-3">
                      <p className="text-xs text-orange-500 font-semibold mb-1">Timeline Risk</p>
                      <p className="text-base font-bold text-orange-700">Medium</p>
                      <p className="text-xs text-orange-600 mt-0.5">3 weeks behind target</p>
                    </div>
                    <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3">
                      <p className="text-xs text-neutral-500 font-semibold mb-1">Next Action</p>
                      <p className="text-xs font-bold text-neutral-800 leading-snug">Start System Design Module 1</p>
                      <p className="text-xs text-green-600 mt-0.5 font-medium">↑ +7 readiness pts</p>
                    </div>
                  </div>

                  {/* AI note */}
                  <div className="flex items-start gap-2 bg-orange-50 border border-orange-100 rounded-xl p-3">
                    <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center shrink-0">
                      <Sparkles className="w-2.5 h-2.5 text-white" />
                    </div>
                    <p className="text-xs text-orange-800">
                      <strong>AI Insight:</strong> Closing your top 3 gaps unlocks 14 more companies including Google and Atlassian.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-12 text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-xs font-medium mb-6">
                <Sparkles className="w-3 h-3" />
                Powered by AI
              </div>
              <h2 className="text-4xl font-bold mb-4">Ready to find out where you stand?</h2>
              <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
                Take your first assessment in 15 minutes. Get your readiness score, gap report, and personalized roadmap instantly.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
              >
                Check My Readiness
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-orange-200 text-sm mt-4">Login provided by your institution</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-100 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center">
                <Zap className="w-3 h-3 text-white" />
              </div>
              <span className="font-bold text-neutral-900 text-sm">GoalPilot AI</span>
            </div>
            <p className="text-sm text-neutral-400">
              © 2026 GoalPilot AI. AI-powered placement readiness for engineering students.
            </p>
            <div className="flex items-center gap-6 text-sm text-neutral-500">
              <a href="#" className="hover:text-neutral-800 transition-colors">Privacy</a>
              <a href="#" className="hover:text-neutral-800 transition-colors">Terms</a>
              <a href="#" className="hover:text-neutral-800 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
