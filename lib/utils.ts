import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatScore(score: number): string {
  return score.toString().padStart(2, "0");
}

export function getReadinessLabel(score: number): string {
  if (score >= 80) return "Placement Ready";
  if (score >= 60) return "Nearly Ready";
  if (score >= 40) return "Developing";
  return "Needs Work";
}

export function getReadinessColor(score: number): string {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-orange-500";
  if (score >= 40) return "text-yellow-500";
  return "text-red-500";
}

export function getRiskColor(risk: string): string {
  switch (risk.toLowerCase()) {
    case "high": return "text-red-600 bg-red-50 border-red-200";
    case "medium": return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "low": return "text-green-600 bg-green-50 border-green-200";
    default: return "text-neutral-600 bg-neutral-50 border-neutral-200";
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority.toLowerCase()) {
    case "critical": return "text-red-600 bg-red-50";
    case "high": return "text-orange-600 bg-orange-50";
    case "medium": return "text-yellow-600 bg-yellow-50";
    case "low": return "text-green-600 bg-green-50";
    default: return "text-neutral-600 bg-neutral-50";
  }
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatRelativeTime(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diff = now.getTime() - then.getTime();
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
}
