"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, ArrowRight, Sparkles, Shield, Users } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push("/dashboard");
  };

  const handleDemoLogin = async (role: "student" | "admin") => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-orange-500 to-orange-600 relative flex-col justify-between p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.15),transparent)]" />
        <div className="relative">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">GoalPilot AI</span>
          </Link>
        </div>

        <div className="relative space-y-6">
          <div>
            <h2 className="text-4xl font-bold text-white mb-3">
              Your placement journey starts here.
            </h2>
            <p className="text-orange-100 text-lg">
              Know where you stand. Know what's missing. Know what to do next.
            </p>
          </div>

          {/* Product-focused metrics */}
          <div className="space-y-3">
            {[
              { label: "Average readiness improvement in 8 weeks", value: "+24 pts" },
              { label: "Projected placement lift for platform users", value: "3.2× higher" },
              { label: "Domains assessed per student", value: "6 verified" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full" />
                <div>
                  <p className="text-white text-sm font-semibold">{stat.value}</p>
                  <p className="text-orange-200 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <p className="text-orange-200 text-xs">
            Pilot program open to engineering colleges across India
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo + back to home */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-neutral-900">GoalPilot AI</span>
            </div>
            <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-700 flex items-center gap-1 transition-colors">
              ← Home
            </Link>
          </div>

          {/* Back to home — desktop (above form card) */}
          <div className="hidden lg:flex mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-800 transition-colors group"
            >
              <span className="text-base leading-none group-hover:-translate-x-0.5 transition-transform">←</span>
              Back to Home
            </Link>
          </div>

          {!forgotPassword ? (
            <>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-neutral-900 mb-1">Welcome back</h1>
                <p className="text-neutral-500 text-sm">Sign in to your GoalPilot account</p>
              </div>

              {/* Demo login buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => handleDemoLogin("student")}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 p-3 border-2 border-orange-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-all group"
                >
                  <Users className="w-4 h-4 text-orange-500" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-neutral-800">Student Demo</p>
                    <p className="text-xs text-neutral-400">Try student view</p>
                  </div>
                </button>
                <button
                  onClick={() => handleDemoLogin("admin")}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 p-3 border-2 border-purple-200 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all"
                >
                  <Shield className="w-4 h-4 text-purple-500" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-neutral-800">Admin Demo</p>
                    <p className="text-xs text-neutral-400">Try admin view</p>
                  </div>
                </button>
              </div>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-neutral-400">or sign in with credentials</span>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 block">
                    Institutional Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@college.edu.in"
                    className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-neutral-600 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotPassword(true)}
                    className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-base"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Sign In <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </form>

              <p className="text-center text-xs text-neutral-400 mt-4">
                <span className="inline-flex items-center gap-1 bg-orange-50 border border-orange-100 text-orange-700 rounded-lg px-3 py-1.5 font-medium">
                  💡 New student? Use <button onClick={() => handleDemoLogin("student")} className="underline font-semibold cursor-pointer">Student Demo</button> to explore the platform.
                </span>
              </p>

              <p className="text-center text-xs text-neutral-400 mt-3">
                Accounts are created by your institution's placement coordinator.{" "}
                <a href="#" className="text-orange-600 hover:underline">Contact Support</a>
              </p>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <button
                  onClick={() => setForgotPassword(false)}
                  className="text-sm text-neutral-500 hover:text-neutral-700 mb-4 flex items-center gap-1"
                >
                  ← Back to login
                </button>
                <h2 className="text-2xl font-bold text-neutral-900 mb-1">Reset Password</h2>
                <p className="text-neutral-500 text-sm">Enter your institutional email and we'll send a reset link.</p>
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Institutional Email</label>
                <input
                  type="email"
                  placeholder="arjun@bits.edu"
                  className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all"
                />
              </div>
              <button className="w-full btn-primary py-3">Send Reset Link</button>
              <p className="text-xs text-neutral-400 text-center">
                If you don't receive an email, contact your placement coordinator.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
