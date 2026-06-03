"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Search, Filter, Eye, Send, ChevronUp, ChevronDown } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { studentMonitoringData } from "@/lib/data/admin";
import { cn, getRiskColor } from "@/lib/utils";

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<string>("readiness");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [filterRisk, setFilterRisk] = useState("All");

  const filtered = studentMonitoringData
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase())
    )
    .filter((s) => filterRisk === "All" || s.risk === filterRisk)
    .sort((a, b) => {
      const aVal = (a as any)[sortField];
      const bVal = (b as any)[sortField];
      if (typeof aVal === "number") {
        return sortDir === "asc" ? aVal - bVal : bVal - aVal;
      }
      return sortDir === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });

  const toggleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 text-neutral-300" />;
    return sortDir === "asc"
      ? <ChevronUp className="w-3 h-3 text-orange-500" />
      : <ChevronDown className="w-3 h-3 text-orange-500" />;
  };

  const statusConfig: Record<string, string> = {
    "Active": "bg-blue-100 text-blue-700",
    "At Risk": "bg-red-100 text-red-700",
    "Ready": "bg-green-100 text-green-700",
  };

  return (
    <div>
      <AppHeader
        title="Student Monitoring"
        subtitle={`${filtered.length} students · ${studentMonitoringData.filter((s) => s.risk === "High").length} high risk`}
      />

      <div className="p-6 space-y-4">
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
            />
          </div>
          <div className="flex gap-2">
            {["All", "High", "Medium", "Low"].map((risk) => (
              <button
                key={risk}
                onClick={() => setFilterRisk(risk)}
                className={cn("text-xs font-medium px-3 py-1.5 rounded-lg border transition-all",
                  filterRisk === risk
                    ? "bg-orange-500 text-white border-orange-500"
                    : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                )}
              >
                {risk} Risk
              </button>
            ))}
          </div>
          <div className="ml-auto text-xs text-neutral-400">
            {filtered.length} of {studentMonitoringData.length} students
          </div>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 border-b border-neutral-100">
                <tr>
                  {[
                    { label: "Student", field: "name" },
                    { label: "Dept", field: "dept" },
                    { label: "Readiness", field: "readiness" },
                    { label: "Timeline Risk", field: "risk" },
                    { label: "Top Blocker", field: "blocker" },
                    { label: "Last Active", field: "lastActive" },
                    { label: "Status", field: "status" },
                    { label: "Actions", field: null },
                  ].map((col) => (
                    <th
                      key={col.label}
                      className={cn("text-left px-4 py-3 text-xs font-semibold text-neutral-400 uppercase tracking-wide", col.field && "cursor-pointer hover:text-neutral-600")}
                      onClick={() => col.field && toggleSort(col.field)}
                    >
                      <div className="flex items-center gap-1">
                        {col.label}
                        {col.field && <SortIcon field={col.field} />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((student, i) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-orange-50/20 transition-colors group"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-xs font-bold text-orange-700 shrink-0">
                          {student.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="font-medium text-neutral-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-neutral-500">{student.dept}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-14 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${student.readiness}%`,
                              backgroundColor: student.readiness >= 70 ? "#16A34A" : student.readiness >= 50 ? "#F97316" : "#EF4444"
                            }}
                          />
                        </div>
                        <span className="font-mono-num font-bold text-neutral-800 text-xs">{student.readiness}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", getRiskColor(student.risk))}>
                        {student.risk}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-neutral-600">{student.blocker}</td>
                    <td className="px-4 py-3 text-xs text-neutral-400">{student.lastActive}</td>
                    <td className="px-4 py-3">
                      <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", statusConfig[student.status])}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                        <button className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700 font-medium px-2 py-1 rounded-lg hover:bg-orange-50 transition-colors">
                          <Send className="w-3.5 h-3.5" />
                          Send Alert
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
