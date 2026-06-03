"use client";

import { motion } from "framer-motion";
import { User, Award, Star, BookOpen, BarChart3, CheckCircle, Lock } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { studentProfile, achievements, certificates, weeklyProgressData, radarData } from "@/lib/data/student";
import ReadinessGauge from "@/components/charts/ReadinessGauge";
import { cn } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ProfilePage() {
  const skills = [
    { name: "Python", level: 80 }, { name: "JavaScript", level: 75 },
    { name: "SQL", level: 65 }, { name: "React", level: 70 },
    { name: "DSA", level: 72 }, { name: "System Design", level: 42 },
    { name: "Communication", level: 55 }, { name: "Node.js", level: 45 },
  ];

  return (
    <div>
      <AppHeader title="My Profile" subtitle="Your complete placement readiness profile" />

      <div className="p-6 space-y-6">
        {/* Profile Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-orange-100 flex items-center justify-center text-3xl font-bold text-orange-600 shrink-0">
              AS
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-neutral-900">{studentProfile.name}</h2>
              <p className="text-neutral-500">{studentProfile.department} · {studentProfile.college}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="badge-gray">Year {studentProfile.year}</span>
                <span className="badge-gray">CGPA: {studentProfile.cgpa}</span>
                <span className="badge-orange">Target: {studentProfile.targetRole}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {studentProfile.targetCompanies.map((c) => (
                  <span key={c} className="text-xs bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-lg">{c}</span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <ReadinessGauge score={68} size="sm" />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Skills */}
          <div className="lg:col-span-2 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-5"
            >
              <p className="text-sm font-semibold text-neutral-800 mb-4">Skills</p>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-neutral-700 font-medium">{skill.name}</span>
                      <span className={cn("font-mono-num font-bold",
                        skill.level >= 70 ? "text-green-600" : skill.level >= 50 ? "text-orange-500" : "text-red-500"
                      )}>{skill.level}</span>
                    </div>
                    <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: skill.level >= 70 ? "#16A34A" : skill.level >= 50 ? "#F97316" : "#EF4444"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Readiness Trend */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="card p-5"
            >
              <p className="text-sm font-semibold text-neutral-800 mb-4">Readiness History</p>
              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyProgressData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis domain={[45, 75]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="score" stroke="#F97316" strokeWidth={2.5} dot={{ fill: "#F97316", r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Certificates */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-5"
            >
              <p className="text-sm font-semibold text-neutral-800 mb-4">Certificates</p>
              <div className="space-y-3">
                {certificates.map((cert, i) => (
                  <div key={cert.id} className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 rounded-xl">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-800">{cert.title}</p>
                      <p className="text-xs text-neutral-400">{cert.issuer} · {cert.date}</p>
                    </div>
                    <div className="text-sm font-bold font-mono-num text-orange-600">{cert.score}%</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Achievements */}
          <div>
            <p className="section-label mb-3">Achievements</p>
            <div className="space-y-3">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={cn("card p-4 transition-all",
                    ach.earned ? "border-orange-200 bg-gradient-to-r from-orange-50/50 to-white" : "opacity-60"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      ach.earned ? "bg-orange-100" : "bg-neutral-100"
                    )}>
                      {ach.earned ? (
                        <Star className="w-5 h-5 text-orange-600 fill-orange-400" />
                      ) : (
                        <Lock className="w-5 h-5 text-neutral-400" />
                      )}
                    </div>
                    <div>
                      <p className={cn("text-sm font-semibold", ach.earned ? "text-neutral-900" : "text-neutral-400")}>
                        {ach.title}
                      </p>
                      <p className="text-xs text-neutral-400 mt-0.5">{ach.description}</p>
                      {ach.earned && ach.date && (
                        <p className="text-xs text-orange-500 mt-1">Earned {ach.date}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
