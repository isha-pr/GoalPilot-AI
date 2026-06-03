"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FolderGit2, ExternalLink, Globe, Send, CheckCircle, Star, Code, Lightbulb, Award, MessageSquare } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { projects } from "@/lib/data/careers";
import { cn } from "@/lib/utils";

const breakdownColors = ["#F97316", "#3B82F6", "#16A34A", "#8B5CF6"];
const breakdownLabels = ["Technical Quality", "Originality", "Relevance", "Execution"];

export default function ProjectsPage() {
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const evaluatedProject = projects[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div>
      <AppHeader title="Project Evaluation" subtitle="Submit your projects for AI-powered technical evaluation" />

      <div className="p-6 space-y-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Submission Form */}
          <div>
            <p className="section-label mb-3">Submit New Project</p>
            <div className="card p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">Project Submitted!</h3>
                  <p className="text-sm text-neutral-500 mb-4">AI evaluation typically completes in 24-48 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setGithubUrl(""); setLiveUrl(""); setDescription(""); }}
                    className="btn-secondary text-sm"
                  >
                    Submit Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> GitHub URL
                    </label>
                    <input
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/username/project"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block flex items-center gap-2">
                      <Globe className="w-4 h-4" /> Live URL (optional)
                    </label>
                    <input
                      value={liveUrl}
                      onChange={(e) => setLiveUrl(e.target.value)}
                      placeholder="https://your-project.vercel.app"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">
                      Project Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what your project does, the technologies used, and what problems it solves..."
                      rows={4}
                      className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit for Evaluation
                      </>
                    )}
                  </button>
                  <p className="text-xs text-center text-neutral-400">
                    Evaluation takes 2–3 minutes. You'll be notified when complete.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Evaluated Project */}
          <div>
            <p className="section-label mb-3">Last Evaluation</p>
            <div className="card p-6 space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-neutral-900">{evaluatedProject.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {evaluatedProject.techStack.map((tech) => (
                      <span key={tech} className="badge-gray">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="text-center ml-4">
                  <div className="text-4xl font-bold font-mono-num text-orange-500">{evaluatedProject.score}</div>
                  <div className="text-xs text-neutral-400">/ 100</div>
                </div>
              </div>

              <div className="flex gap-3 text-xs">
                <a href={evaluatedProject.githubUrl} className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900">
                  <ExternalLink className="w-3.5 h-3.5" /> GitHub
                </a>
                <a href={evaluatedProject.liveUrl} className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900">
                  <Globe className="w-3.5 h-3.5" /> Live Demo
                </a>
              </div>

              {/* Score breakdown */}
              <div className="space-y-2.5">
                {Object.entries(evaluatedProject.breakdown).map(([key, val], i) => {
                  const label = breakdownLabels[i] || key;
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-neutral-600">{label}</span>
                        <span className="font-mono-num font-bold text-neutral-800">{val}/100</span>
                      </div>
                      <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${val}%` }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: breakdownColors[i] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Defense questions */}
              <div>
                <p className="text-xs font-semibold text-neutral-600 mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-orange-500" />
                  AI-Generated Defense Questions
                </p>
                <div className="space-y-2">
                  {evaluatedProject.defenseQuestions.map((q, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 bg-neutral-50 rounded-lg border border-neutral-100">
                      <span className="font-mono-num text-xs text-orange-500 font-bold mt-0.5 shrink-0">Q{i + 1}</span>
                      <p className="text-xs text-neutral-700">{q}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
