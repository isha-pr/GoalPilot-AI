"use client";

import { motion } from "framer-motion";
import { GitBranch, CheckCircle, Clock, Circle, AlertTriangle, Sparkles, ChevronRight, Lock } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { roadmapPhases, aiRoadmapUpdates, weeklyGoals } from "@/lib/data/roadmap";
import { cn } from "@/lib/utils";
import { useState } from "react";

const milestoneStatusConfig = {
  done: { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50 border-green-200", line: "bg-green-400" },
  "in-progress": { icon: Clock, color: "text-orange-600", bg: "bg-orange-50 border-orange-200", line: "bg-orange-400" },
  upcoming: { icon: Circle, color: "text-neutral-400", bg: "bg-neutral-50 border-neutral-200", line: "bg-neutral-200" },
};

export default function RoadmapPage() {
  const [view, setView] = useState<"timeline" | "weekly">("timeline");
  const currentPhase = roadmapPhases.find((p) => p.status === "In Progress") || roadmapPhases[1];

  return (
    <div>
      <AppHeader
        title="Adaptive Roadmap"
        subtitle="Your personalized, AI-adjusted placement preparation plan"
        actions={
          <div className="flex border border-neutral-200 rounded-lg overflow-hidden text-sm">
            {(["timeline", "weekly"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn(
                  "px-3 py-1.5 font-medium capitalize transition-colors",
                  view === v ? "bg-orange-500 text-white" : "text-neutral-500 hover:bg-neutral-50"
                )}
              >
                {v}
              </button>
            ))}
          </div>
        }
      />

      <div className="p-6 space-y-6">
        {/* AI Update Banner */}
        <div className="ai-card">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-orange-800 mb-1">AI Roadmap Update</p>
              <p className="text-sm text-orange-700">{aiRoadmapUpdates[0].message}</p>
              <p className="text-xs text-orange-400 mt-1">{aiRoadmapUpdates[0].timestamp}</p>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="grid grid-cols-4 gap-3">
          {roadmapPhases.map((phase, i) => (
            <div key={i} className={cn("card p-4 text-center border-t-4",
              phase.status === "Completed" ? "border-t-green-400" :
              phase.status === "In Progress" ? "border-t-orange-400" :
              "border-t-neutral-200"
            )}>
              <p className="text-xs font-medium text-neutral-500 mb-1">{phase.phase}</p>
              <div className="text-2xl font-bold font-mono-num text-neutral-900 mb-1">{phase.progress}%</div>
              <p className="text-xs text-neutral-400">{phase.duration}</p>
              <div className={cn("mt-2 text-xs font-medium px-2 py-0.5 rounded-full inline-block",
                phase.status === "Completed" ? "bg-green-100 text-green-700" :
                phase.status === "In Progress" ? "bg-orange-100 text-orange-700" :
                "bg-neutral-100 text-neutral-400"
              )}>
                {phase.status}
              </div>
            </div>
          ))}
        </div>

        {view === "timeline" ? (
          <div className="grid lg:grid-cols-3 gap-5">
            {/* Timeline */}
            <div className="lg:col-span-2 space-y-6">
              {roadmapPhases.map((phase, pi) => (
                <motion.div
                  key={pi}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: pi * 0.1 }}
                  className="card p-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-neutral-900">{phase.phase}</h3>
                      <p className="text-xs text-neutral-400">{phase.duration}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 bg-neutral-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-orange-400"
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono-num text-neutral-500">{phase.progress}%</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {phase.milestones.map((milestone, mi) => {
                      const isLocked = phase.status === "Upcoming" && milestone.status === "upcoming";
                      const config = milestoneStatusConfig[milestone.status as keyof typeof milestoneStatusConfig];
                      const Icon = isLocked ? Lock : config.icon;
                      return (
                        <div key={mi} className="flex items-start gap-3">
                          <div className="relative flex flex-col items-center">
                            <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center shrink-0", isLocked ? "bg-neutral-100 border-neutral-200" : config.bg)}>
                              <Icon className={cn("w-3.5 h-3.5", isLocked ? "text-neutral-400" : config.color)} />
                            </div>
                            {mi < phase.milestones.length - 1 && (
                              <div className={cn("w-0.5 h-4 mt-1", config.line)} />
                            )}
                          </div>
                          <div className="flex-1 pb-1">
                            <p className={cn("text-sm font-medium", milestone.status === "upcoming" ? "text-neutral-400" : "text-neutral-800")}>
                              {milestone.title}
                            </p>
                            <p className="text-xs text-neutral-400">Week {milestone.week}</p>
                          </div>
                          {isLocked ? (
                            <span className="text-xs bg-neutral-100 text-neutral-400 px-2 py-0.5 rounded-full font-medium shrink-0 flex items-center gap-1">
                              <Lock className="w-2.5 h-2.5" />
                              Unlocks after Week {milestone.week - 1}
                            </span>
                          ) : milestone.status === "in-progress" ? (
                            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium shrink-0">
                              Active
                            </span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right panel */}
            <div className="space-y-4">
              {/* Weekly Goals */}
              <div className="card p-5">
                <p className="text-sm font-semibold text-neutral-800 mb-3">This Week's Goals</p>
                <div className="space-y-2">
                  {weeklyGoals[0].goals.map((goal, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg border border-neutral-100 hover:bg-neutral-50 cursor-pointer">
                      <Circle className="w-4 h-4 text-neutral-300 mt-0.5 shrink-0" />
                      <span className="text-xs text-neutral-700">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent AI Updates */}
              <div className="card p-5">
                <p className="text-sm font-semibold text-neutral-800 mb-3">AI Adjustments</p>
                <div className="space-y-3">
                  {aiRoadmapUpdates.map((update, i) => (
                    <div key={i} className="border-l-2 border-orange-200 pl-3">
                      <p className="text-xs text-neutral-700 leading-relaxed">{update.message}</p>
                      <p className="text-xs text-neutral-400 mt-1">{update.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {weeklyGoals.map((wg, i) => (
              <div key={i} className="card p-5">
                <h3 className="font-semibold text-neutral-800 mb-3">{wg.week}</h3>
                <div className="space-y-2">
                  {wg.goals.map((goal, j) => (
                    <div key={j} className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-orange-200 hover:bg-orange-50/20 transition-all cursor-pointer">
                      <Circle className="w-4 h-4 text-neutral-300" />
                      <span className="text-sm text-neutral-700">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
