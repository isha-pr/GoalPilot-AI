"use client";

import { motion } from "framer-motion";
import { 
  BarChart3, Target, Clock, TrendingUp, CheckCircle, Circle, 
  ArrowRight, Flame, Activity, ClipboardList, Flag, Sparkles, AlertTriangle
} from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import KPICard from "@/components/shared/KPICard";
import AICoachWidget from "@/components/ai/AICoachWidget";
import ReadinessGauge from "@/components/charts/ReadinessGauge";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";
import { weeklyProgressData, activityFeed, upcomingTasks, readinessData } from "@/lib/data/student";
import { cn, formatRelativeTime, getPriorityColor } from "@/lib/utils";
import Link from "next/link";

const roadmapProgress = [
  { phase: "Foundation", progress: 100, color: "#16A34A" },
  { phase: "Skill Building", progress: 60, color: "#F97316" },
  { phase: "Interview Prep", progress: 0, color: "#D1D5DB" },
  { phase: "Placement", progress: 0, color: "#D1D5DB" },
];

const recommendedActions = [
  { title: "Complete System Design Module 1", impact: "+7 pts", urgency: "Critical", domain: "System Design" },
  { title: "Communication Assessment Round 2", impact: "+5 pts", urgency: "High", domain: "Communication" },
  { title: "Solve 15 LeetCode Medium problems", impact: "+3 pts", urgency: "High", domain: "DSA" },
  { title: "Submit Database Design project", impact: "+2 pts", urgency: "Medium", domain: "Projects" },
];

const activityIconMap: Record<string, React.ReactNode> = {
  assessment: <ClipboardList className="w-3.5 h-3.5 text-blue-600" />,
  project: <Flag className="w-3.5 h-3.5 text-green-600" />,
  interview: <Target className="w-3.5 h-3.5 text-purple-600" />,
  ai: <Sparkles className="w-3.5 h-3.5 text-orange-600" />,
  certificate: <CheckCircle className="w-3.5 h-3.5 text-green-600" />,
};

const activityBgMap: Record<string, string> = {
  assessment: "bg-blue-50",
  project: "bg-green-50",
  interview: "bg-purple-50",
  ai: "bg-orange-50",
  certificate: "bg-green-50",
};

export default function DashboardPage() {
  return (
    <div>
      <AppHeader
        title="Dashboard"
        subtitle="9 weeks to placement · Timeline Risk: Medium"
        actions={
          <Link href="/assessments" className="btn-primary text-sm py-1.5 px-3 flex items-center gap-1.5">
            <ClipboardList className="w-3.5 h-3.5" />
            Take Assessment
          </Link>
        }
      />

      <div className="p-6 space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Readiness Score"
            value={68}
            unit="/100"
            delta={4}
            deltaLabel="vs last week"
            icon={<BarChart3 className="w-5 h-5" />}
            color="orange"
            mono
            index={0}
          />
          <KPICard
            title="Placement Probability"
            value="76"
            unit="%"
            delta={3}
            deltaLabel="vs last month"
            icon={<Target className="w-5 h-5" />}
            color="green"
            mono
            index={1}
          />
          <KPICard
            title="Timeline Risk"
            value="Medium"
            delta={-1}
            deltaLabel="improved"
            icon={<Clock className="w-5 h-5" />}
            color="orange"
            index={2}
          />
          <KPICard
            title="Weekly Progress"
            value="+4"
            unit="pts"
            delta={2}
            deltaLabel="vs last week"
            icon={<TrendingUp className="w-5 h-5" />}
            color="blue"
            mono
            index={3}
          />
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left: Gauge + Progress Chart */}
          <div className="lg:col-span-2 space-y-5">
            {/* Readiness + Weekly Chart */}
            <div className="grid md:grid-cols-5 gap-5">
              {/* Readiness Gauge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card p-5 md:col-span-2 flex flex-col items-center justify-center"
              >
                <p className="text-sm font-semibold text-neutral-700 mb-3">Overall Readiness</p>
                <ReadinessGauge score={68} size="md" />
                <div className="mt-4 w-full space-y-2">
                  {Object.entries(readinessData.placementProbability).map(([type, prob]) => (
                    <div key={type} className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500 capitalize">{type} Companies</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${prob}%` }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="h-full bg-orange-400 rounded-full"
                          />
                        </div>
                        <span className="font-mono-num font-medium text-neutral-700 w-8 text-right">{prob}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Weekly Progress Chart */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="card p-5 md:col-span-3"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">Weekly Progress</p>
                    <p className="text-xs text-neutral-400">Readiness score over 8 weeks</p>
                  </div>
                  <span className="badge-orange">+16 pts total</span>
                </div>
                <div className="h-[140px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyProgressData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F97316" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                      <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                      <YAxis domain={[45, 75]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                        labelStyle={{ fontWeight: 600 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#F97316"
                        strokeWidth={2.5}
                        fill="url(#scoreGrad)"
                        dot={false}
                        activeDot={{ r: 4, fill: "#F97316" }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Recommended Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-neutral-800">Recommended Actions</p>
                  <p className="text-xs text-neutral-400">Ranked by readiness impact</p>
                </div>
                <Link href="/gaps" className="text-xs text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-2">
                {recommendedActions.map((action, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.07 }}
                    className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-orange-200 hover:bg-orange-50/30 transition-all cursor-pointer group"
                  >
                    <div className={cn(
                      "w-2 h-2 rounded-full shrink-0",
                      action.urgency === "Critical" ? "bg-red-500" :
                      action.urgency === "High" ? "bg-orange-500" : "bg-yellow-500"
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-800 truncate">{action.title}</p>
                      <p className="text-xs text-neutral-400">{action.domain}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono-num font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        {action.impact}
                      </span>
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", getPriorityColor(action.urgency))}>
                        {action.urgency}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-orange-400 transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Roadmap Progress */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-neutral-800">Roadmap Progress</p>
                  <p className="text-xs text-neutral-400">Currently in Phase 2: Skill Building</p>
                </div>
                <Link href="/roadmap" className="text-xs text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1">
                  View Roadmap <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {roadmapProgress.map((phase, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-neutral-700">{phase.phase}</span>
                      <span className="font-mono-num text-neutral-500">{phase.progress}%</span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${phase.progress}%` }}
                        transition={{ delay: 0.7 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: phase.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* AI Coach Widget */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AICoachWidget />
            </motion.div>

            {/* Upcoming Tasks */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-neutral-800">Upcoming Tasks</p>
                <Link href="/roadmap" className="text-xs text-orange-600 hover:text-orange-700">
                  See all
                </Link>
              </div>
              <div className="space-y-2">
                {upcomingTasks.slice(0, 4).map((task, i) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <Circle className="w-3.5 h-3.5 text-neutral-300 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-neutral-800 leading-snug">{task.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-2.5 h-2.5 text-neutral-400" />
                        <span className="text-xs text-neutral-400">{task.due}</span>
                        <span className={cn("text-xs px-1.5 py-0 rounded-full font-medium", getPriorityColor(task.priority))}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-neutral-800">Recent Activity</p>
                <Activity className="w-4 h-4 text-neutral-400" />
              </div>
              <div className="space-y-3">
                {activityFeed.slice(0, 5).map((item, i) => (
                  <div key={item.id} className="flex items-start gap-2.5">
                    <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5", activityBgMap[item.type])}>
                      {activityIconMap[item.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-neutral-700 font-medium leading-snug">{item.action}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-neutral-400">{item.time}</span>
                        {item.score && (
                          <span className="text-xs font-mono-num font-semibold text-green-600">{item.score}%</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
