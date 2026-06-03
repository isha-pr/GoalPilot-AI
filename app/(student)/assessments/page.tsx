"use client";

import { motion } from "framer-motion";
import { ClipboardList, CheckCircle, Clock, Lock, ArrowRight, Play } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { domains, assessmentModules } from "@/lib/data/assessments";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { radarData } from "@/lib/data/student";

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
  Completed: { bg: "bg-green-100", text: "text-green-700", label: "Completed" },
  "In Progress": { bg: "bg-orange-100", text: "text-orange-700", label: "In Progress" },
  Pending: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Pending" },
  Available: { bg: "bg-blue-100", text: "text-blue-700", label: "Available" },
  Locked: { bg: "bg-neutral-100", text: "text-neutral-500", label: "Locked" },
};

// Fix 3: Score-based colour: Red < 60, Amber 60-74, Green 75+
function scoreColor(score: number): string {
  if (score >= 75) return "#16A34A"; // green
  if (score >= 60) return "#D97706"; // amber
  return "#DC2626"; // red
}

export default function AssessmentsPage() {
  return (
    <div>
      <AppHeader title="Assessments" subtitle="Track your progress across all placement domains" />

      <div className="p-6 space-y-6">
        {/* Domain Overview Grid */}
        <div>
          <p className="section-label mb-3">Domain Readiness</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((domain, i) => (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card-hover p-5 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-neutral-900 text-sm">{domain.name}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {domain.attempted}/{domain.totalQuestions} questions
                    </p>
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      statusConfig[domain.status]?.bg,
                      statusConfig[domain.status]?.text
                    )}
                  >
                    {domain.status}
                  </span>
                </div>

                <div className="flex items-end gap-3 mb-4">
                  <div className="text-4xl font-bold font-mono-num" style={{ color: scoreColor(domain.score) }}>
                    {domain.score}
                  </div>
                  <span className="text-neutral-400 text-sm mb-1">/100</span>
                </div>

                <div className="h-2 bg-neutral-100 rounded-full overflow-hidden mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${domain.score}%` }}
                    transition={{ delay: 0.4 + i * 0.07, duration: 0.7 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: scoreColor(domain.score) }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-neutral-400">
                    <Clock className="w-3 h-3" />
                    <span>{domain.lastAttempted}</span>
                  </div>
                  {domain.pending > 0 && (
                    <Link
                      href={`/assessments/${domain.id}`}
                      className="text-xs font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      {domain.pending} pending <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Assessment Modules */}
          <div className="lg:col-span-2">
            <p className="section-label mb-3">Assessment Modules</p>
            <div className="card divide-y divide-neutral-100">
              {assessmentModules.map((module, i) => {
                const status = statusConfig[module.status];
                return (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    className="flex items-center gap-4 px-4 py-3.5 hover:bg-neutral-50 transition-colors group"
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                      module.status === "Completed" ? "bg-green-50" :
                      module.status === "Available" ? "bg-orange-50" :
                      module.status === "Locked" ? "bg-neutral-100" : "bg-blue-50"
                    )}>
                      {module.status === "Completed" ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : module.status === "Locked" ? (
                        <Lock className="w-4 h-4 text-neutral-400" />
                      ) : (
                        <Play className="w-4 h-4 text-orange-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-800">{module.name}</p>
                      <p className="text-xs text-neutral-400">
                        {module.questions} questions · {module.duration} min
                      </p>
                    </div>
                    {module.score !== null ? (
                      <div className="text-right shrink-0">
                        <div className="text-base font-bold font-mono-num text-neutral-900">{module.score}%</div>
                        <div className="text-xs text-green-600">Completed</div>
                      </div>
                    ) : (
                      <div className="shrink-0">
                        <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", status?.bg, status?.text)}>
                          {module.status}
                        </span>
                      </div>
                    )}
                    {module.status === "Available" && (
                      <Link
                        href={`/assessments/${module.id}`}
                        className="btn-primary text-xs py-1.5 px-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Start
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Domain Radar */}
          <div className="space-y-4">
            <p className="section-label">Domain Radar</p>
            <div className="card p-5">
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#F3F4F6" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
                    <Radar name="Score" dataKey="score" stroke="#F97316" fill="#F97316" fillOpacity={0.12} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 space-y-2">
                {radarData.map((d) => (
                  <div key={d.subject} className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">{d.subject}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 bg-neutral-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-400 rounded-full"
                          style={{ width: `${d.score}%` }}
                        />
                      </div>
                      <span className="font-mono-num font-medium text-neutral-700 w-6 text-right">{d.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs">AI</span>
                </div>
                <span className="text-xs font-semibold text-orange-800">AI Insight</span>
              </div>
              <p className="text-xs text-orange-700 leading-relaxed">
                Your Communication score (55) is your biggest blocker for product companies. Prioritizing it could unlock 8 additional companies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
