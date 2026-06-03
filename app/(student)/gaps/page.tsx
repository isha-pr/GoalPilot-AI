"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, AlertTriangle, CheckCircle, ArrowRight, Zap, ChevronDown, ChevronUp } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { skillGaps } from "@/lib/data/careers";
import { cn, getPriorityColor } from "@/lib/utils";
import { useState } from "react";

export default function GapsPage() {
  const [expanded, setExpanded] = useState<number | null>(1);

  const priorityOrder = ["Critical", "High", "Medium", "Low"];
  const sorted = [...skillGaps].sort(
    (a, b) => priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority)
  );

  const totalImpact = skillGaps.reduce((sum, g) => sum + parseInt(g.impact), 0);

  return (
    <div>
      <AppHeader title="Skill Gap Analysis" subtitle="AI-detected gaps ranked by placement impact" />

      <div className="p-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Critical Gaps", value: skillGaps.filter((g) => g.priority === "Critical").length, color: "red" },
            { label: "High Priority Gaps", value: skillGaps.filter((g) => g.priority === "High").length, color: "orange" },
            { label: "Total Impact", value: `+${totalImpact} pts`, color: "green" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={cn("card p-4 border-l-4",
                stat.color === "red" ? "border-l-red-400" :
                stat.color === "orange" ? "border-l-orange-400" :
                "border-l-green-400"
              )}
            >
              <div className={cn("text-2xl font-bold font-mono-num mb-1",
                stat.color === "red" ? "text-red-600" :
                stat.color === "orange" ? "text-orange-600" :
                "text-green-600"
              )}>{stat.value}</div>
              <div className="text-sm text-neutral-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* AI Insight */}
        <div className="ai-card flex items-start gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-orange-800 mb-1">AI Gap Intelligence</p>
            <p className="text-sm text-orange-700">
              Closing your top 3 gaps (System Design, Communication, Databases) would increase your readiness by{" "}
              <strong>+16 points</strong> and unlock 14 additional companies — including Google and Atlassian.
            </p>
          </div>
        </div>

        {/* Gap List */}
        <div className="space-y-3">
          <p className="section-label">Identified Gaps</p>
          {sorted.map((gap, i) => (
            <motion.div
              key={gap.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card overflow-hidden"
            >
              <div
                className="p-4 cursor-pointer hover:bg-neutral-50 transition-colors"
                onClick={() => setExpanded(expanded === gap.id ? null : gap.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full shrink-0",
                    gap.priority === "Critical" ? "bg-red-500" :
                    gap.priority === "High" ? "bg-orange-500" :
                    gap.priority === "Medium" ? "bg-yellow-500" : "bg-green-500"
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-neutral-900 text-sm">{gap.skill}</h3>
                      <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", getPriorityColor(gap.priority))}>
                        {gap.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-neutral-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{gap.estimatedTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span className="text-green-600 font-medium">{gap.impact}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-red-400" />
                        <span>{gap.risk} Risk</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="w-32 shrink-0">
                    <div className="flex justify-between text-xs text-neutral-400 mb-1">
                      <span>{gap.currentLevel}%</span>
                      <span>Target: {gap.targetLevel}%</span>
                    </div>
                    <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-400 rounded-full"
                        style={{ width: `${gap.currentLevel}%` }}
                      />
                    </div>
                  </div>

                  {expanded === gap.id ? (
                    <ChevronUp className="w-4 h-4 text-neutral-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0" />
                  )}
                </div>
              </div>

              {expanded === gap.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-neutral-100 p-4 bg-neutral-50/50"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-neutral-600 mb-2">Suggested Actions</p>
                      <div className="space-y-1.5">
                        {gap.actions.map((action, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs text-neutral-700">
                            <CheckCircle className="w-3 h-3 text-orange-500 mt-0.5 shrink-0" />
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-neutral-600 mb-2">Resources</p>
                      <div className="space-y-1.5">
                        {gap.resources.map((resource, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs text-blue-600 hover:underline cursor-pointer">
                            <ArrowRight className="w-3 h-3 mt-0.5 shrink-0" />
                            <span>{resource}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
