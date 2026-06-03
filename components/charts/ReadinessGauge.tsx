"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ReadinessGaugeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export default function ReadinessGauge({ score, size = "md", showLabel = true }: ReadinessGaugeProps) {
  const radius = size === "lg" ? 80 : size === "md" ? 60 : 45;
  const strokeWidth = size === "lg" ? 10 : size === "md" ? 8 : 6;
  const circumference = Math.PI * radius; // semicircle
  const svgSize = (radius + strokeWidth) * 2;
  const progress = (score / 100) * circumference;

  const getColor = () => {
    if (score >= 80) return "#16A34A";
    if (score >= 60) return "#F97316";
    if (score >= 40) return "#D97706";
    return "#DC2626";
  };

  const getLabel = () => {
    if (score >= 80) return "Placement Ready";
    if (score >= 60) return "Nearly Ready";
    if (score >= 40) return "Developing";
    return "Needs Work";
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: svgSize, height: svgSize / 2 + strokeWidth }}>
        <svg
          width={svgSize}
          height={svgSize / 2 + strokeWidth}
          viewBox={`0 0 ${svgSize} ${svgSize / 2 + strokeWidth}`}
          className="overflow-visible"
        >
          {/* Background track */}
          <path
            d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${svgSize - strokeWidth} ${radius + strokeWidth}`}
            fill="none"
            stroke="#F3F4F6"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Progress arc */}
          <motion.path
            d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${svgSize - strokeWidth} ${radius + strokeWidth}`}
            fill="none"
            stroke={getColor()}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - progress }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className={cn(
              "font-bold font-mono-num leading-none",
              size === "lg" ? "text-5xl" : size === "md" ? "text-3xl" : "text-2xl"
            )}
            style={{ color: getColor() }}
          >
            {score}
          </motion.div>
          <span className="text-xs text-neutral-400 mt-0.5">/ 100</span>
        </div>
      </div>

      {showLabel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-2 text-center"
        >
          <span
            className={cn("text-sm font-semibold px-3 py-1 rounded-full")}
            style={{
              color: getColor(),
              backgroundColor: `${getColor()}15`,
            }}
          >
            {getLabel()}
          </span>
        </motion.div>
      )}
    </div>
  );
}
