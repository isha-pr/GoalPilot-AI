"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowRight, CheckCircle, User, BookOpen, Target, Code, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Basic Info", icon: User },
  { id: 2, title: "Department", icon: BookOpen },
  { id: 3, title: "Career Goals", icon: Target },
  { id: 4, title: "Skills", icon: Code },
  { id: 5, title: "Ready!", icon: Sparkles },
];

const departments = ["Computer Science Engineering", "Information Technology", "AIML / Data Science", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering"];
const roles = ["Software Engineer", "Data Engineer", "Full Stack Developer", "DevOps / SRE", "Frontend Engineer", "Mobile Developer"];
const skillOptions = ["Python", "JavaScript", "Java", "C++", "React", "Node.js", "SQL", "DSA", "System Design", "Machine Learning", "Docker", "Git"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    rollNumber: "",
    year: "3",
    dept: "",
    cgpa: "",
    targetRole: "",
    targetCompanies: "",
    skills: [] as string[],
  });

  const next = () => {
    if (step < 5) setStep(step + 1);
    else router.push("/dashboard");
  };

  const toggleSkill = (skill: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-neutral-900">GoalPilot AI</span>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const isActive = s.id === step;
            const isDone = s.id < step;
            return (
              <div key={s.id} className="flex items-center gap-2">
                <div className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                  isActive ? "bg-orange-500 text-white" :
                  isDone ? "bg-green-100 text-green-700" :
                  "bg-neutral-100 text-neutral-400"
                )}>
                  {isDone ? <CheckCircle className="w-3 h-3" /> : <Icon className="w-3 h-3" />}
                  {isActive && <span>{s.title}</span>}
                </div>
                {i < steps.length - 1 && (
                  <div className={cn("w-8 h-0.5", isDone ? "bg-green-300" : "bg-neutral-200")} />
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-neutral-200 rounded-full mb-8">
          <motion.div
            animate={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            className="h-full bg-orange-500 rounded-full"
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-card"
          >
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Tell us about yourself</h2>
                  <p className="text-neutral-500 text-sm">We'll personalize your experience based on your profile.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: "firstName", label: "First Name", placeholder: "Arjun" },
                    { key: "lastName", label: "Last Name", placeholder: "Sharma" },
                    { key: "rollNumber", label: "Roll Number", placeholder: "2021CS001" },
                    { key: "year", label: "Current Year", placeholder: "3" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-sm font-medium text-neutral-700 mb-1.5 block">{field.label}</label>
                      <input
                        value={(data as any)[field.key]}
                        onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Your Department</h2>
                  <p className="text-neutral-500 text-sm">Select your engineering discipline.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setData({ ...data, dept })}
                      className={cn(
                        "p-3 rounded-xl border-2 text-sm font-medium text-left transition-all",
                        data.dept === dept
                          ? "border-orange-400 bg-orange-50 text-orange-800"
                          : "border-neutral-200 text-neutral-700 hover:border-neutral-300"
                      )}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 block">CGPA</label>
                  <input
                    value={data.cgpa}
                    onChange={(e) => setData({ ...data, cgpa: e.target.value })}
                    placeholder="8.4"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Career Goals</h2>
                  <p className="text-neutral-500 text-sm">What role are you targeting after graduation?</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-3 block">Target Role</label>
                  <div className="grid grid-cols-2 gap-3">
                    {roles.map((role) => (
                      <button
                        key={role}
                        onClick={() => setData({ ...data, targetRole: role })}
                        className={cn(
                          "p-3 rounded-xl border-2 text-sm font-medium text-left transition-all",
                          data.targetRole === role
                            ? "border-orange-400 bg-orange-50 text-orange-800"
                            : "border-neutral-200 text-neutral-700 hover:border-neutral-300"
                        )}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Dream Companies (optional)</label>
                  <input
                    value={data.targetCompanies}
                    onChange={(e) => setData({ ...data, targetCompanies: e.target.value })}
                    placeholder="Google, Microsoft, Atlassian..."
                    className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-1">Your Current Skills</h2>
                  <p className="text-neutral-500 text-sm">Select all that apply. Be honest — we'll verify with assessments.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all",
                        data.skills.includes(skill)
                          ? "border-orange-400 bg-orange-50 text-orange-700"
                          : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                      )}
                    >
                      {data.skills.includes(skill) && <CheckCircle className="w-3 h-3 inline mr-1" />}
                      {skill}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-neutral-400">{data.skills.length} skill{data.skills.length !== 1 ? "s" : ""} selected</p>
              </div>
            )}

            {step === 5 && (
              <div className="text-center space-y-5 py-6">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="w-10 h-10 text-orange-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-2">You're all set!</h2>
                  <p className="text-neutral-500">
                    GoalPilot AI will now create your personalized readiness profile and roadmap.
                    Your first assessment is ready to take.
                  </p>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-left space-y-2">
                  {[
                    "Baseline assessment across 6 domains",
                    "AI-generated readiness score",
                    "Personalized placement roadmap",
                    "Skill gap analysis and action plan",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-orange-800">
                      <CheckCircle className="w-4 h-4 text-orange-500 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="btn-secondary text-sm disabled:opacity-40"
          >
            ← Back
          </button>
          <button onClick={next} className="btn-primary text-sm flex items-center gap-2">
            {step === 5 ? "Go to Dashboard" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
