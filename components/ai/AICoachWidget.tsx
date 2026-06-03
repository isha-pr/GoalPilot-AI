"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, TrendingUp, Clock, Target, Flag, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { aiCoachInsights } from "@/lib/data/student";
import { useState, useEffect } from "react";

const iconMap: Record<string, React.ReactNode> = {
  "trending-up": <TrendingUp className="w-4 h-4" />,
  "clock": <Clock className="w-4 h-4" />,
  "target": <Target className="w-4 h-4" />,
  "sparkles": <Sparkles className="w-4 h-4" />,
  "flag": <Flag className="w-4 h-4" />,
};

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  green: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  orange: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  red: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  blue: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  purple: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
};

export default function AICoachWidget() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % aiCoachInsights.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = aiCoachInsights[currentIndex];
  const colors = colorMap[current.color];

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900">AI Career Coach</p>
            <p className="text-xs text-neutral-400">Powered by GoalPilot AI</p>
          </div>
        </div>
        <div className="flex gap-1">
          {aiCoachInsights.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === currentIndex ? "w-5 bg-orange-500" : "w-1.5 bg-neutral-200"
              )}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className={cn("flex items-start gap-3 p-3 rounded-xl border", colors.bg, colors.border)}
        >
          <div className={cn("mt-0.5 shrink-0", colors.text)}>
            {iconMap[current.icon]}
          </div>
          <div className="flex-1">
            <p className={cn("text-sm font-medium leading-relaxed", colors.text)}>
              {current.message}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 space-y-2">
        {aiCoachInsights.filter((_, i) => i !== currentIndex).slice(0, 2).map((insight) => {
          const c = colorMap[insight.color];
          return (
            <button
              key={insight.id}
              onClick={() => setCurrentIndex(aiCoachInsights.indexOf(insight))}
              className="w-full flex items-center gap-2 text-left p-2 rounded-lg hover:bg-neutral-50 transition-colors group"
            >
              <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center shrink-0", c.bg)}>
                <div className={cn("scale-75", c.text)}>{iconMap[insight.icon]}</div>
              </div>
              <p className="text-xs text-neutral-600 flex-1 line-clamp-1">{insight.message}</p>
              <ChevronRight className="w-3 h-3 text-neutral-300 group-hover:text-neutral-500 transition-colors" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
