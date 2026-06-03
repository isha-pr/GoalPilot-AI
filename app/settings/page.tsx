"use client";

import { motion } from "framer-motion";
import { Settings, Bell, User, Lock, Shield, Palette, Save, CheckCircle } from "lucide-react";
import AppHeader from "@/components/shared/AppHeader";
import { cn } from "@/lib/utils";
import { useState } from "react";

const tabs = [
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Lock },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-50">
      {/* Settings sidebar */}
      <div className="w-56 bg-white border-r border-neutral-200 p-4 shrink-0">
        <p className="section-label mb-3 px-2">Settings</p>
        <nav className="space-y-0.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left",
                  activeTab === tab.id
                    ? "bg-orange-50 text-orange-700"
                    : "text-neutral-600 hover:bg-neutral-100"
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AppHeader title="Settings" subtitle="Manage your account preferences" />

        <div className="p-6 max-w-2xl">
          {activeTab === "account" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <div className="card p-6 space-y-4">
                <h3 className="font-semibold text-neutral-800">Personal Information</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center text-2xl font-bold text-orange-600">
                    AS
                  </div>
                  <button className="btn-secondary text-sm">Change Photo</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "First Name", value: "Arjun", type: "text" },
                    { label: "Last Name", value: "Sharma", type: "text" },
                    { label: "Email", value: "arjun.sharma@bits.edu", type: "email" },
                    { label: "Department", value: "CSE", type: "text" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-sm font-medium text-neutral-700 mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <h3 className="font-semibold text-neutral-800">Career Preferences</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Target Role</label>
                    <input
                      defaultValue="Software Engineer (Product)"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Target Companies</label>
                    <input
                      defaultValue="Google, Microsoft, Atlassian"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "notifications" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 space-y-4"
            >
              <h3 className="font-semibold text-neutral-800">Notification Preferences</h3>
              {[
                { label: "AI Coach Insights", desc: "Daily AI-generated career insights", enabled: true },
                { label: "Assessment Reminders", desc: "Reminders for pending assessments", enabled: true },
                { label: "Roadmap Updates", desc: "When your roadmap is adjusted by AI", enabled: true },
                { label: "Interview Outcomes", desc: "When your readiness changes from interviews", enabled: false },
                { label: "Weekly Summary", desc: "Weekly progress email digest", enabled: true },
                { label: "Admin Interventions", desc: "When admin sends guidance", enabled: true },
              ].map((notif, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-neutral-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-neutral-800">{notif.label}</p>
                    <p className="text-xs text-neutral-400">{notif.desc}</p>
                  </div>
                  <div
                    className={cn("w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0",
                      notif.enabled ? "bg-orange-500" : "bg-neutral-200"
                    )}
                  >
                    <div
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
                      style={{ transform: notif.enabled ? "translateX(22px)" : "translateX(2px)" }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "appearance" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 space-y-4"
            >
              <h3 className="font-semibold text-neutral-800">Appearance</h3>
              <div>
                <p className="text-sm font-medium text-neutral-700 mb-3">Theme</p>
                <div className="grid grid-cols-3 gap-3">
                  {["Light (Current)", "Dark", "System"].map((theme) => (
                    <div
                      key={theme}
                      className={cn("p-3 rounded-xl border-2 cursor-pointer text-center text-sm font-medium transition-all",
                        theme === "Light (Current)"
                          ? "border-orange-400 bg-orange-50 text-orange-700"
                          : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                      )}
                    >
                      {theme}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-700 mb-1">Dashboard Density</p>
                <select className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200">
                  <option>Comfortable (Default)</option>
                  <option>Compact</option>
                </select>
              </div>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="card p-6 space-y-4">
                <h3 className="font-semibold text-neutral-800">Change Password</h3>
                {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                  <div key={label}>
                    <label className="text-sm font-medium text-neutral-700 mb-1.5 block">{label}</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                    />
                  </div>
                ))}
              </div>
              <div className="card p-6">
                <h3 className="font-semibold text-neutral-800 mb-3">Active Sessions</h3>
                <div className="space-y-3">
                  {[
                    { device: "Chrome on Windows", location: "Pune, Maharashtra", current: true },
                    { device: "Safari on iPhone", location: "Pune, Maharashtra", current: false },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-neutral-50">
                      <div>
                        <p className="text-sm font-medium text-neutral-800">{session.device}</p>
                        <p className="text-xs text-neutral-400">{session.location}</p>
                      </div>
                      {session.current ? (
                        <span className="badge-green">Current</span>
                      ) : (
                        <button className="text-xs text-red-500 hover:text-red-700 font-medium">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div className="mt-5">
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              {saved ? (
                <><CheckCircle className="w-4 h-4" />Saved!</>
              ) : (
                <><Save className="w-4 h-4" />Save Changes</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
