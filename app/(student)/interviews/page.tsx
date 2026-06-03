"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MessageSquare, Plus, Building, CheckCircle, XCircle, MinusCircle, TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { interviewHistory } from "@/lib/data/careers";
import { cn } from "@/lib/utils";

const resultConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  "Cleared": { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
  "Not Cleared": { icon: XCircle, color: "text-red-500", bg: "bg-red-50" },
  "Offer Received": { icon: CheckCircle, color: "text-blue-600", bg: "bg-blue-50" },
};

export default function InterviewsPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    company: "",
    role: "",
    type: "Product",
    round: "",
    result: "Cleared",
    failureArea: "",
    notes: "",
  });

  return (
    <div>
      <AppHeader
        title="Interview Feedback"
        subtitle="Log your interview outcomes to improve your AI roadmap"
        actions={
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary text-sm flex items-center gap-2"
          >
            <Plus className="w-3.5 h-3.5" />
            Log Interview
          </button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Interviews", value: interviewHistory.length, color: "orange" },
            { label: "Cleared", value: interviewHistory.filter((i) => i.result !== "Not Cleared").length, color: "green" },
            { label: "Not Cleared", value: interviewHistory.filter((i) => i.result === "Not Cleared").length, color: "red" },
            { label: "Readiness Change", value: "+4 pts", color: "blue" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card p-4"
            >
              <div className={cn("text-2xl font-bold font-mono-num mb-1",
                s.color === "green" ? "text-green-600" :
                s.color === "red" ? "text-red-600" :
                s.color === "blue" ? "text-blue-600" :
                "text-orange-600"
              )}>{s.value}</div>
              <div className="text-xs text-neutral-500">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Log form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6"
          >
            <h3 className="font-semibold text-neutral-800 mb-4">Log New Interview</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { key: "company", label: "Company", placeholder: "e.g. Google" },
                { key: "role", label: "Role Applied For", placeholder: "e.g. Software Engineer" },
                { key: "round", label: "Round", placeholder: "e.g. Technical Round 1" },
                { key: "failureArea", label: "Failure Area (if not cleared)", placeholder: "e.g. System Design" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 block">{field.label}</label>
                  <input
                    value={(form as any)[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Company Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                >
                  {["Service", "Product", "Startup"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Result</label>
                <select
                  value={form.result}
                  onChange={(e) => setForm({ ...form, result: e.target.value })}
                  className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                >
                  {["Cleared", "Not Cleared", "Offer Received", "Pending"].map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Notes</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Any observations or feedback from the interviewer..."
                className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 resize-none"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button className="btn-primary text-sm px-6">Save Interview</button>
              <button onClick={() => setShowForm(false)} className="btn-secondary text-sm px-6">Cancel</button>
            </div>
          </motion.div>
        )}

        {/* AI Analysis */}
        <div className="ai-card">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-orange-800 mb-1">AI Interview Intelligence</p>
              <p className="text-sm text-orange-700">
                Your Atlassian rejection shows System Design as the primary blocker. This pattern aligns with your
                gap report. Roadmap has been updated to prioritize System Design in the next 2 weeks.
              </p>
            </div>
          </div>
        </div>

        {/* Interview History */}
        <div>
          <p className="section-label mb-3">Interview History</p>
          <div className="space-y-3">
            {interviewHistory.map((interview, i) => {
              const config = resultConfig[interview.result] || resultConfig["Not Cleared"];
              const ResultIcon = config.icon;
              return (
                <motion.div
                  key={interview.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="card p-5 hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", config.bg)}>
                      <ResultIcon className={cn("w-5 h-5", config.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-semibold text-neutral-900">{interview.company}</h3>
                        <span className="badge-gray">{interview.type}</span>
                        <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", config.bg, config.color)}>
                          {interview.result}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-500">{interview.role} · {interview.round}</p>
                      {interview.failureArea && (
                        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-600">
                          <XCircle className="w-3 h-3" />
                          <span>Failed at: {interview.failureArea}</span>
                        </div>
                      )}
                      {interview.notes && (
                        <p className="text-xs text-neutral-400 mt-1.5 italic">"{interview.notes}"</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-neutral-400">{interview.date}</p>
                      {interview.readinessChange !== 0 && (
                        <div className={cn("flex items-center gap-1 text-sm font-semibold mt-1 justify-end",
                          interview.readinessChange > 0 ? "text-green-600" : "text-red-500"
                        )}>
                          {interview.readinessChange > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                          <span className="font-mono-num">
                            {interview.readinessChange > 0 ? "+" : ""}{interview.readinessChange} pts
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
