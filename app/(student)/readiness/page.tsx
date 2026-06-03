"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, ArrowUp, ArrowDown, Sparkles } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import ReadinessGauge from "@/components/charts/ReadinessGauge";
import { readinessData, weeklyProgressData, radarData } from "@/lib/data/student";
import { cn } from "@/lib/utils";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell
} from "recharts";

const domainColors: Record<string, string> = {
  dsa: "#F97316",
  programming: "#16A34A",
  webDev: "#3B82F6",
  databases: "#8B5CF6",
  aptitude: "#0EA5E9",
  communication: "#EC4899",
  systemDesign: "#EF4444",
  projects: "#F59E0B",
};

export default function ReadinessPage() {
  const domainLabels: Record<string, string> = {
    dsa: "DSA",
    programming: "Programming",
    webDev: "Web Dev",
    databases: "Databases",
    aptitude: "Aptitude",
    communication: "Communication",
    systemDesign: "System Design",
    projects: "Projects",
  };

  const breakdownData = Object.entries(readinessData.breakdown).map(([key, val]) => ({
    name: domainLabels[key] ?? key,
    score: val,
  }));


  return (
    <div>
      <AppHeader title="Readiness Report" subtitle="Your comprehensive placement readiness analysis" />

      <div className="p-6 space-y-6">
        {/* Hero score section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8 bg-gradient-to-br from-white to-orange-50/30"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="flex flex-col items-center">
              <p className="text-sm font-semibold text-neutral-600 mb-4">Overall Readiness</p>
              <ReadinessGauge score={readinessData.overall} size="lg" />
              <div className="mt-4 flex items-center gap-2 text-sm">
                <ArrowUp className="w-4 h-4 text-green-500" />
                <span className="text-green-600 font-medium">+4 points</span>
                <span className="text-neutral-400">this week</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-neutral-800">Placement Probability</h3>
              {Object.entries(readinessData.placementProbability).map(([type, prob]) => (
                <div key={type}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-neutral-600 capitalize">{type} Companies</span>
                    <span className="font-bold font-mono-num text-neutral-900">{prob}%</span>
                  </div>
                  <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${prob}%` }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: prob >= 80 ? "#16A34A" : prob >= 65 ? "#F97316" : "#EF4444"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-semibold text-orange-800">Timeline Risk</span>
                </div>
                <div className="text-2xl font-bold text-orange-700 mb-1">{readinessData.timelineRisk}</div>
                <p className="text-xs text-orange-600">3 weeks behind target for product companies</p>
              </div>
              <div className="ai-card">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span className="text-xs font-semibold text-orange-800">AI Analysis</span>
                </div>
                <p className="text-xs text-orange-700">At current pace, you'll be product-ready by Week 14. Accelerate System Design to cut 2 weeks.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-4">Skill Radar</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#F3F4F6" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
                  <Radar name="Score" dataKey="score" stroke="#F97316" fill="#F97316" fillOpacity={0.12} strokeWidth={2} dot={{ r: 3, fill: "#F97316" }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Domain Breakdown Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-4">Domain Breakdown</p>
            <div className="space-y-2.5">
              {breakdownData.map((item, i) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-neutral-600">{item.name}</span>
                    <span className={cn(
                      "font-mono-num font-bold",
                      item.score >= 70 ? "text-green-600" : item.score >= 50 ? "text-orange-500" : "text-red-500"
                    )}>{item.score}</span>
                  </div>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ delay: 0.4 + i * 0.05, duration: 0.6 }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: item.score >= 70 ? "#16A34A" : item.score >= 50 ? "#F97316" : "#EF4444"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Strengths
            </p>
            <div className="grid grid-cols-2 gap-2">
              {readinessData.strengths.map((s, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 bg-green-50 border border-green-100 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  <span className="text-xs font-medium text-green-800">{s}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Weaknesses */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              Areas to Improve
            </p>
            <div className="grid grid-cols-2 gap-2">
              {readinessData.weaknesses.map((w, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 bg-red-50 border border-red-100 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  <span className="text-xs font-medium text-red-800">{w}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-neutral-800">Readiness Trend</p>
              <p className="text-xs text-neutral-400">8-week progress history</p>
            </div>
            <span className="badge-green">+16 pts growth</span>
          </div>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyProgressData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis domain={[45, 75]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="score" stroke="#F97316" strokeWidth={2.5} dot={{ fill: "#F97316", r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
