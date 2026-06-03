"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, AlertTriangle, BarChart3, Sparkles, ArrowRight } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import KPICard from "@/components/shared/KPICard";
import {
  adminStats, readinessDistribution, departmentData, trendData, atRiskAlerts
} from "@/lib/data/admin";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from "recharts";
import Link from "next/link";

// Consistent department colors — matches analytics page
const DEPT_COLORS: Record<string, string> = {
  CSE:  "#F97316",
  AIML: "#16A34A",
  IT:   "#3B82F6",
  ECE:  "#8B5CF6",
};

export default function AdminDashboardPage() {
  return (
    <div>
      <AppHeader
        title="Admin Dashboard"
        subtitle="Platform-wide placement readiness overview"
        actions={
          <Link href="/admin/students" className="btn-primary text-sm flex items-center gap-2">
            <Users className="w-3.5 h-3.5" />
            View Students
          </Link>
        }
      />

      <div className="p-6 space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Students"
            value={adminStats.totalStudents.toLocaleString()}
            delta={adminStats.weeklyChange.totalStudents}
            deltaLabel="new this week"
            icon={<Users className="w-5 h-5" />}
            color="blue"
            mono
            index={0}
          />
          <KPICard
            title="Placement Ready"
            value={adminStats.placementReady}
            delta={adminStats.weeklyChange.placementReady}
            deltaLabel="vs last week"
            icon={<TrendingUp className="w-5 h-5" />}
            color="green"
            mono
            index={1}
          />
          <KPICard
            title="At Risk Students"
            value={adminStats.atRisk}
            delta={adminStats.weeklyChange.atRisk}
            deltaLabel="vs last week"
            icon={<AlertTriangle className="w-5 h-5" />}
            color="red"
            mono
            index={2}
          />
          <KPICard
            title="Average Readiness"
            value={adminStats.averageReadiness}
            unit="/100"
            delta={adminStats.weeklyChange.averageReadiness}
            deltaLabel="vs last week"
            icon={<BarChart3 className="w-5 h-5" />}
            color="orange"
            mono
            index={3}
          />
        </div>

        {/* At Risk Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="border border-red-200 bg-red-50/50 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <p className="text-sm font-semibold text-red-800">Students Requiring Immediate Attention</p>
            </div>
            <Link href="/admin/students" className="text-xs font-medium text-red-600 flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {atRiskAlerts.map((alert, i) => (
              <div key={i} className={cn(
                "bg-white border rounded-xl p-3",
                alert.urgency === "Critical" ? "border-red-300" : "border-orange-300"
              )}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-neutral-900">{alert.student}</span>
                  <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full",
                    alert.urgency === "Critical" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                  )}>
                    {alert.urgency}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mb-1">{alert.dept} Department</p>
                <p className="text-xs text-red-600">{alert.issue}</p>
                <button className="mt-2 text-xs font-medium text-orange-600 hover:text-orange-700">
                  Send Intervention →
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Readiness Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-neutral-800">Readiness Distribution</p>
                <p className="text-xs text-neutral-400">Students by readiness score range</p>
              </div>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={readinessDistribution} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="count" fill="#F97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Department Trend */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-neutral-800">Department Readiness Trend</p>
                <p className="text-xs text-neutral-400">6-month average readiness by department</p>
              </div>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[30, 80]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Line type="monotone" dataKey="cse"  name="CSE"  stroke={DEPT_COLORS.CSE}  strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="aiml" name="AIML" stroke={DEPT_COLORS.AIML} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="it"   name="IT"   stroke={DEPT_COLORS.IT}   strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="ece"  name="ECE"  stroke={DEPT_COLORS.ECE}  strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Department Performance */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="card"
        >
          <div className="px-5 py-4 border-b border-neutral-100">
            <p className="text-sm font-semibold text-neutral-800">Department Performance</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50">
                <tr>
                  {["Department", "Students", "Avg Readiness", "Placement Ready", "At Risk", "Assessment Completion", "Placement Probability"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {departmentData.map((dept, i) => (
                  <motion.tr
                    key={dept.dept}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="hover:bg-neutral-50 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-semibold text-neutral-900">{dept.dept}</td>
                    <td className="px-5 py-3.5 font-mono-num text-neutral-600">{dept.students}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${dept.avgReadiness}%`, backgroundColor: DEPT_COLORS[dept.dept] ?? "#F97316" }}
                          />
                        </div>
                        <span className="font-mono-num font-medium text-neutral-800">{dept.avgReadiness}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono-num text-green-600 font-medium">{dept.placementReady}</td>
                    <td className="px-5 py-3.5 font-mono-num text-red-500 font-medium">{dept.atRisk}</td>
                    <td className="px-5 py-3.5">
                      <span className={cn("font-mono-num font-medium",
                        dept.assessmentCompletion >= 80 ? "text-green-600" :
                        dept.assessmentCompletion >= 70 ? "text-orange-500" : "text-red-500"
                      )}>{dept.assessmentCompletion}%</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={cn("font-mono-num font-medium",
                        dept.placementProbability >= 75 ? "text-green-600" :
                        dept.placementProbability >= 60 ? "text-orange-500" : "text-red-500"
                      )}>{dept.placementProbability}%</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
