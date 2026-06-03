"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Compass,
  ClipboardList,
  BarChart3,
  GitBranch,
  FolderGit2,
  MessageSquare,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  LogOut,
  Shield,
  Users,
  TrendingUp,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const studentNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/career", label: "Career Discovery", icon: Compass },
  { href: "/assessments", label: "Assessments", icon: ClipboardList },
  { href: "/readiness", label: "Readiness Report", icon: BarChart3 },
  { href: "/gaps", label: "Skill Gaps", icon: TrendingUp },
  { href: "/roadmap", label: "Roadmap", icon: GitBranch },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/interviews", label: "Interviews", icon: MessageSquare },
  { href: "/profile", label: "Profile", icon: User },
];

const adminNavItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

const bottomNavItems = [
  { href: "/settings", label: "Settings", icon: Settings },
];

interface AppSidebarProps {
  role?: "student" | "admin";
}

export default function AppSidebar({ role = "student" }: AppSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const navItems = role === "admin" ? adminNavItems : studentNavItems;

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="relative flex flex-col h-screen bg-white border-r border-neutral-200 shrink-0 z-30"
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 p-4 border-b border-neutral-100", collapsed && "justify-center px-3")}>
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
            >
              <span className="font-bold text-neutral-900 text-sm">GoalPilot</span>
              <span className="font-bold text-orange-500 text-sm"> AI</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div className="px-4 py-2">
          <span className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            role === "admin" ? "bg-purple-50 text-purple-700" : "bg-orange-50 text-orange-700"
          )}>
            {role === "admin" ? "Admin Portal" : "Student Portal"}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {!collapsed && (
          <p className="section-label px-2 py-2">
            {role === "admin" ? "Admin" : "Navigation"}
          </p>
        )}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/dashboard" && item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                isActive ? "sidebar-link-active" : "sidebar-link",
                collapsed && "justify-center px-2"
              )}>
                <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-orange-600" : "text-neutral-500")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="text-sm"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-neutral-100 p-3 space-y-0.5">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn("sidebar-link", collapsed && "justify-center px-2")}>
                <Icon className="w-4 h-4 shrink-0 text-neutral-500" />
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </div>
            </Link>
          );
        })}
        <Link href="/login">
          <div className={cn("sidebar-link text-red-500 hover:bg-red-50", collapsed && "justify-center px-2")}>
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="text-sm">Sign Out</span>}
          </div>
        </Link>

        {/* User info */}
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 mt-2 rounded-lg bg-neutral-50">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 text-sm font-semibold shrink-0">
              {role === "admin" ? "A" : "AS"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-neutral-800 truncate">
                {role === "admin" ? "Admin User" : "Arjun Sharma"}
              </p>
              <p className="text-xs text-neutral-400 truncate">
                {role === "admin" ? "Placement Coordinator" : "CSE · Year 3"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-neutral-200 rounded-full flex items-center justify-center shadow-sm hover:bg-neutral-50 transition-colors z-10"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-neutral-500" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-neutral-500" />
        )}
      </button>
    </motion.aside>
  );
}
