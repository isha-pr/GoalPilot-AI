"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  delta?: number;
  deltaLabel?: string;
  icon?: React.ReactNode;
  color?: "orange" | "green" | "red" | "blue" | "purple";
  mono?: boolean;
  size?: "default" | "large";
  index?: number;
}

const colorMap = {
  orange: {
    bg: "bg-orange-50",
    icon: "text-orange-600",
    border: "border-orange-100",
    badge: "text-orange-700",
  },
  green: {
    bg: "bg-green-50",
    icon: "text-green-600",
    border: "border-green-100",
    badge: "text-green-700",
  },
  red: {
    bg: "bg-red-50",
    icon: "text-red-600",
    border: "border-red-100",
    badge: "text-red-700",
  },
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-600",
    border: "border-blue-100",
    badge: "text-blue-700",
  },
  purple: {
    bg: "bg-purple-50",
    icon: "text-purple-600",
    border: "border-purple-100",
    badge: "text-purple-700",
  },
};

export default function KPICard({
  title,
  value,
  unit,
  delta,
  deltaLabel = "vs last week",
  icon,
  color = "orange",
  mono = false,
  size = "default",
  index = 0,
}: KPICardProps) {
  const colors = colorMap[color];
  const isPositive = delta !== undefined && delta > 0;
  const isNegative = delta !== undefined && delta < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card-hover p-5 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", colors.bg)}>
          <div className={colors.icon}>{icon}</div>
        </div>
        {delta !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            isPositive && "bg-green-50 text-green-700",
            isNegative && "bg-red-50 text-red-700",
            !isPositive && !isNegative && "bg-neutral-100 text-neutral-500"
          )}>
            {isPositive && <TrendingUp className="w-3 h-3" />}
            {isNegative && <TrendingDown className="w-3 h-3" />}
            {!isPositive && !isNegative && <Minus className="w-3 h-3" />}
            <span>{isPositive ? "+" : ""}{delta}</span>
          </div>
        )}
      </div>
      <div>
        <div className={cn(
          "font-bold text-neutral-900 leading-none mb-1",
          size === "large" ? "text-4xl" : "text-2xl",
          mono && "font-mono-num"
        )}>
          {value}
          {unit && <span className="text-base font-medium text-neutral-400 ml-1">{unit}</span>}
        </div>
        <p className="text-sm text-neutral-500">{title}</p>
        {deltaLabel && delta !== undefined && (
          <p className="text-xs text-neutral-400 mt-1">{deltaLabel}</p>
        )}
      </div>
    </motion.div>
  );
}
