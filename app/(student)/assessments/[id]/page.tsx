"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Clock, ChevronRight, ChevronLeft, Flag, CheckCircle, AlertCircle } from "lucide-react";
import { sampleQuestions } from "@/lib/data/assessments";
import { cn } from "@/lib/utils";

export default function AssessmentInterfacePage() {
  const params = useParams();
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(sampleQuestions.length).fill(null));
  const [flagged, setFlagged] = useState<boolean[]>(Array(sampleQuestions.length).fill(false));
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 min
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setTimeLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const question = sampleQuestions[currentQ];
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = ((currentQ + 1) / sampleQuestions.length) * 100;

  const handleAnswer = (idx: number) => {
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < sampleQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(answers[currentQ + 1]);
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setSelected(answers[currentQ - 1]);
    }
  };

  const handleSubmit = () => setSubmitted(true);

  const isTimeLow = timeLeft < 300;

  if (submitted) {
    const score = answers.filter((a, i) => a === sampleQuestions[i].correct).length;
    const pct = Math.round((score / sampleQuestions.length) * 100);
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-neutral-200 p-10 max-w-md w-full text-center shadow-card"
        >
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Assessment Complete!</h2>
          <p className="text-neutral-500 text-sm mb-6">DSA — Module 3: Trees & Graphs</p>
          <div className="text-6xl font-bold font-mono-num text-orange-500 mb-2">{pct}%</div>
          <p className="text-neutral-500 text-sm mb-8">{score} of {sampleQuestions.length} correct</p>
          <div className="space-y-3">
            <button
              onClick={() => router.push("/readiness")}
              className="w-full btn-primary py-3"
            >
              View Readiness Report
            </button>
            <button
              onClick={() => router.push("/assessments")}
              className="w-full btn-secondary py-3"
            >
              Back to Assessments
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Top bar */}
      <div className="bg-white border-b border-neutral-200 px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-neutral-400">DSA Assessment</p>
            <p className="text-sm font-semibold text-neutral-800">Trees & Graphs</p>
          </div>

          {/* Progress */}
          <div className="flex-1 mx-8">
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
              <span>Question {currentQ + 1} of {sampleQuestions.length}</span>
              <span>{answeredCount} answered</span>
            </div>
            <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-orange-500 rounded-full"
              />
            </div>
          </div>

          {/* Timer */}
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono-num font-bold text-sm",
            isTimeLow ? "bg-red-50 text-red-600" : "bg-neutral-100 text-neutral-700"
          )}>
            <Clock className={cn("w-4 h-4", isTimeLow && "animate-pulse")} />
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 grid lg:grid-cols-4 gap-6">
        {/* Question panel */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-xl border border-neutral-200 p-6 shadow-card"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={cn(
                  "text-xs font-medium px-2.5 py-1 rounded-full",
                  question.difficulty === "Easy" ? "bg-green-100 text-green-700" :
                  question.difficulty === "Medium" ? "bg-yellow-100 text-yellow-700" :
                  "bg-red-100 text-red-700"
                )}>
                  {question.difficulty} · {question.points} pts
                </span>
                <button
                  onClick={() => {
                    const f = [...flagged];
                    f[currentQ] = !f[currentQ];
                    setFlagged(f);
                  }}
                  className={cn("flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors",
                    flagged[currentQ] ? "bg-orange-100 text-orange-700" : "text-neutral-400 hover:bg-neutral-100"
                  )}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flagged[currentQ] ? "Flagged" : "Flag"}
                </button>
              </div>

              <p className="text-base font-medium text-neutral-900 mb-6 leading-relaxed">
                {question.question}
              </p>

              <div className="space-y-3">
                {question.options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleAnswer(i)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 text-sm font-medium transition-all",
                      selected === i
                        ? "border-orange-400 bg-orange-50 text-orange-900"
                        : "border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700"
                    )}
                  >
                    <span className={cn(
                      "inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mr-3",
                      selected === i ? "bg-orange-500 text-white" : "bg-neutral-100 text-neutral-500"
                    )}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {option}
                  </motion.button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6 pt-5 border-t border-neutral-100">
                <button
                  onClick={handlePrev}
                  disabled={currentQ === 0}
                  className="btn-secondary text-sm flex items-center gap-2 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                {currentQ === sampleQuestions.length - 1 ? (
                  <button onClick={handleSubmit} className="btn-primary text-sm px-6 flex items-center gap-2">
                    Submit Assessment
                    <CheckCircle className="w-4 h-4" />
                  </button>
                ) : (
                  <button onClick={handleNext} className="btn-primary text-sm flex items-center gap-2">
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Question grid */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-neutral-200 p-4 shadow-card">
            <p className="text-xs font-semibold text-neutral-500 mb-3">QUESTION OVERVIEW</p>
            <div className="grid grid-cols-5 gap-1.5">
              {sampleQuestions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentQ(i);
                    setSelected(answers[i]);
                  }}
                  className={cn(
                    "w-full aspect-square rounded-lg text-xs font-semibold transition-all",
                    i === currentQ ? "bg-orange-500 text-white" :
                    flagged[i] ? "bg-orange-100 text-orange-700 border border-orange-300" :
                    answers[i] !== null ? "bg-green-100 text-green-700" :
                    "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {[
                { color: "bg-green-100 border border-green-300", label: "Answered" },
                { color: "bg-orange-100 border border-orange-300", label: "Flagged" },
                { color: "bg-neutral-100", label: "Not Answered" },
                { color: "bg-orange-500", label: "Current" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-neutral-500">
                  <div className={cn("w-4 h-4 rounded", item.color)} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-4 shadow-card">
            <p className="text-xs font-semibold text-neutral-500 mb-2">PROGRESS</p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500">Answered</span>
                <span className="font-mono-num font-semibold text-neutral-800">{answeredCount}/{sampleQuestions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Flagged</span>
                <span className="font-mono-num font-semibold text-orange-600">{flagged.filter(Boolean).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Time Left</span>
                <span className={cn("font-mono-num font-semibold", isTimeLow ? "text-red-600" : "text-neutral-800")}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full btn-primary py-2.5 text-sm"
          >
            Submit Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
