"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { departmentData, trendData, readinessDistribution } from "@/lib/data/admin";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from "recharts";

// Fix 3: Named department color map — consistent across all charts
const DEPT_COLORS: Record<string, string> = {
  CSE:  "#F97316", // orange
  AIML: "#16A34A", // green
  IT:   "#3B82F6", // blue
  ECE:  "#8B5CF6", // purple
};
const metrics = ["avgReadiness", "placementReady", "assessmentCompletion", "placementProbability"] as const;
const metricLabels: Record<string, string> = {
  avgReadiness: "Avg Readiness",
  placementReady: "Placement Ready",
  assessmentCompletion: "Assessment Completion %",
  placementProbability: "Placement Probability %",
};

const radarDepts = departmentData.map((d) => ({
  dept: d.dept,
  Readiness: d.avgReadiness,
  "Placement %": d.placementProbability,
  "Completion %": d.assessmentCompletion,
}));

// Fixed offsets per dept to avoid Math.random() SSR/client hydration mismatch
const heatmapData = [
  { dept: "CSE",  DSA: 65, Programming: 75, WebDev: 58, Databases: 60, Aptitude: 71, Communication: 53 },
  { dept: "AIML", DSA: 69, Programming: 80, WebDev: 62, Databases: 64, Aptitude: 76, Communication: 56 },
  { dept: "IT",   DSA: 56, Programming: 65, WebDev: 50, Databases: 52, Aptitude: 62, Communication: 46 },
  { dept: "ECE",  DSA: 51, Programming: 60, WebDev: 46, Databases: 48, Aptitude: 57, Communication: 42 },
];

function getHeatmapColor(value: number): string {
  if (value >= 75) return "#16A34A";
  if (value >= 60) return "#F97316";
  if (value >= 45) return "#D97706";
  return "#DC2626";
}

export default function AnalyticsPage() {
  const barData = departmentData.map((d) => ({
    dept: d.dept,
    "Avg Readiness": d.avgReadiness,
    "Placement Prob.": d.placementProbability,
    "Assessment %": d.assessmentCompletion,
  }));

  return (
    <div>
      <AppHeader title="Placement Analytics" subtitle="Department-level placement readiness analytics" />

      <div className="p-6 space-y-6">
        {/* Department comparison bar */}
        <div className="grid grid-cols-4 gap-4">
          {departmentData.map((dept, i) => (
            <motion.div
              key={dept.dept}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card p-4 border-t-4"
              style={{ borderTopColor: DEPT_COLORS[dept.dept] ?? "#9CA3AF" }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-neutral-900">{dept.dept}</span>
                <span className="text-xs text-neutral-400">{dept.students} students</span>
              </div>
              <div className="text-3xl font-bold font-mono-num mb-1" style={{ color: DEPT_COLORS[dept.dept] ?? "#9CA3AF" }}>
                {dept.avgReadiness}
              </div>
              <div className="text-xs text-neutral-400 mb-2">Avg Readiness</div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Placement Ready</span>
                  <span className="font-mono-num text-green-600 font-medium">{dept.placementReady}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">At Risk</span>
                  <span className="font-mono-num text-red-500 font-medium">{dept.atRisk}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Multi-metric bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-4">Department Comparison</p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="dept" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="Avg Readiness" fill="#F97316" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Placement Prob." fill="#16A34A" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Assessment %" fill="#3B82F6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Trend chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="card p-5"
          >
            <p className="text-sm font-semibold text-neutral-800 mb-4">6-Month Readiness Trend</p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[30, 80]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  {["cse", "aiml", "it", "ece"].map((key) => {
                    const deptName = key.toUpperCase();
                    return (
                      <Line
                        key={key}
                        type="monotone"
                        dataKey={key}
                        name={deptName}
                        stroke={DEPT_COLORS[deptName] ?? "#9CA3AF"}
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4 }}
                      />
                    );
                  })}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Domain Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card p-5"
        >
          <p className="text-sm font-semibold text-neutral-800 mb-4">Domain Performance Heatmap</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left text-xs font-semibold text-neutral-400 pb-3 pr-4">Department</th>
                  {["DSA", "Programming", "WebDev", "Databases", "Aptitude", "Communication"].map((d) => (
                    <th key={d} className="text-center text-xs font-semibold text-neutral-400 pb-3 px-3">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="space-y-2">
                {heatmapData.map((row, i) => (
                  <tr key={row.dept}>
                    <td className="font-semibold text-neutral-800 pr-4 py-2">{row.dept}</td>
                    {["DSA", "Programming", "WebDev", "Databases", "Aptitude", "Communication"].map((domain) => {
                      const val = (row as any)[domain];
                      return (
                        <td key={domain} className="px-3 py-2 text-center">
                          <div
                            className="w-12 h-10 rounded-lg mx-auto flex items-center justify-center text-white text-xs font-bold font-mono-num"
                            style={{ backgroundColor: getHeatmapColor(val) }}
                          >
                            {val}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-neutral-500">
            <span>Legend:</span>
            {[
              { color: "#16A34A", label: "75+ Excellent" },
              { color: "#F97316", label: "60-74 Good" },
              { color: "#D97706", label: "45-59 Developing" },
              { color: "#DC2626", label: "<45 Critical" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Readiness distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="card p-5"
        >
          <p className="text-sm font-semibold text-neutral-800 mb-4">Platform-wide Readiness Distribution</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={readinessDistribution} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" name="Students" radius={[4, 4, 0, 0]}>
                  {readinessDistribution.map((entry, index) => (
                    <rect
                      key={index}
                      fill={index < 2 ? "#EF4444" : index === 2 ? "#F97316" : index === 3 ? "#F59E0B" : "#16A34A"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
