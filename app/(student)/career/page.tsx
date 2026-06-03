"use client";

import { motion } from "framer-motion";
import { Compass, TrendingUp, Users, Briefcase, ArrowRight, Star, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { careerRoles } from "@/lib/data/careers";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { radarData } from "@/lib/data/student";

export default function CareerPage() {
  const [selectedRole, setSelectedRole] = useState(careerRoles[0]);

  const getMatchColor = (match: number) => {
    if (match >= 75) return "text-green-600 bg-green-50 border-green-200";
    if (match >= 55) return "text-orange-600 bg-orange-50 border-orange-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const getMatchLabel = (match: number) => {
    if (match >= 75) return "Strong Match";
    if (match >= 55) return "Good Match";
    return "Partial Match";
  };

  return (
    <div>
      <AppHeader
        title="Career Discovery"
        subtitle="AI-recommended roles based on your skills and readiness profile"
      />

      <div className="p-6 space-y-6">
        {/* Summary bar */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Roles Matched", value: "5", icon: Briefcase, color: "orange" },
            { label: "Best Match", value: "78%", icon: Star, color: "green" },
            { label: "Avg Package", value: "18 LPA", icon: TrendingUp, color: "blue" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="card p-4 flex items-center gap-3"
              >
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center",
                  stat.color === "orange" ? "bg-orange-50" : stat.color === "green" ? "bg-green-50" : "bg-blue-50"
                )}>
                  <Icon className={cn("w-4 h-4",
                    stat.color === "orange" ? "text-orange-600" : stat.color === "green" ? "text-green-600" : "text-blue-600"
                  )} />
                </div>
                <div>
                  <p className="text-xl font-bold font-mono-num text-neutral-900">{stat.value}</p>
                  <p className="text-xs text-neutral-500">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          {/* Role list */}
          <div className="lg:col-span-2 space-y-3">
            <p className="section-label px-1">Recommended Roles</p>
            {careerRoles.map((role, i) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "card-hover p-4 cursor-pointer transition-all",
                  selectedRole.id === role.id && "border-orange-300 bg-orange-50/30"
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-neutral-900 text-sm leading-snug flex-1">{role.title}</h3>
                  <span className={cn("text-xs font-bold font-mono-num px-2 py-0.5 rounded-full border ml-2 shrink-0", getMatchColor(role.match))}>
                    {role.match}%
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${role.match}%` }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.7 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: role.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>{getMatchLabel(role.match)}</span>
                    <span className="font-medium text-neutral-600">{role.avgPackage}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Role detail */}
          {selectedRole && (
            <motion.div
              key={selectedRole.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3 space-y-4"
            >
              <div className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900">{selectedRole.title}</h2>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-neutral-500">{selectedRole.avgPackage}</span>
                      <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full",
                        selectedRole.growth === "Very High" ? "bg-green-100 text-green-700" :
                        selectedRole.growth === "High" ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700"
                      )}>
                        {selectedRole.growth} Growth
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold font-mono-num" style={{ color: selectedRole.color }}>
                      {selectedRole.match}%
                    </div>
                    <p className="text-xs text-neutral-400">Skill Match</p>
                  </div>
                </div>

                {/* Skill match progress */}
                <div className="h-3 bg-neutral-100 rounded-full overflow-hidden mb-6">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedRole.match}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: selectedRole.color }}
                  />
                </div>

                {/* Hiring companies */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-neutral-500 mb-2">HIRING COMPANIES</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRole.companies.map((company) => (
                      <span key={company} className="text-xs bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-lg font-medium">
                        {company}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-green-600 mb-2 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Skills You Have
                    </p>
                    <div className="space-y-1.5">
                      {selectedRole.yourSkills.map((skill) => (
                        <div key={skill} className="flex items-center gap-2 text-xs text-neutral-700">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-500 mb-2 flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> Skills to Build
                    </p>
                    <div className="space-y-1.5">
                      {selectedRole.missingSkills.map((skill) => (
                        <div key={skill} className="flex items-center gap-2 text-xs text-neutral-700">
                          <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Radar chart */}
              <div className="card p-5">
                <p className="text-sm font-semibold text-neutral-800 mb-3">Your Skill Profile</p>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#F3F4F6" />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
                      <Radar
                        name="Score"
                        dataKey="score"
                        stroke="#F97316"
                        fill="#F97316"
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-orange-900">Want to improve your match for this role?</p>
                  <p className="text-xs text-orange-700 mt-0.5">View personalized gap analysis and action plan</p>
                </div>
                <a href="/gaps" className="text-xs font-medium text-orange-700 flex items-center gap-1 whitespace-nowrap ml-4">
                  View Gaps <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
