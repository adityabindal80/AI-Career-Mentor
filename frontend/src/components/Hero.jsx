import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, Route, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#05060a] text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[560px] w-[560px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-44 right-[-140px] h-[560px] w-[560px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.08)_1px,transparent_0)] [background-size:26px_26px] opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
              <Sparkles className="h-4 w-4 text-blue-400" />
              Career clarity, faster — powered by AI
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Your Personal{" "}
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                AI Career Mentor
              </span>
            </h1>

            <p className="mt-5 text-gray-300 text-base sm:text-lg max-w-xl">
              Personalized career guidance, skill roadmaps, resume analysis and
              internship recommendations powered by Artificial Intelligence.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_18px_40px_rgba(59,130,246,.22)] transition"
              >
                Get Started Free
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-gray-100 border border-white/15 bg-white/5 hover:bg-white/10 transition"
              >
                Explore Features
              </a>
            </div>

            {/* Trust bullets */}
            <div className="mt-10 grid sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-blue-400" />
                  Private by design
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Your profile insights stay secure.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Route className="h-4 w-4 text-blue-400" />
                  Actionable roadmap
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Clear steps, not vague advice.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Zap className="h-4 w-4 text-blue-400" />
                  Fast results
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  Get insights in minutes.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right (Preview card) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 blur-xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">AI Mentor Insight</p>
                  <h3 className="text-xl font-bold mt-1">
                    Example Career Path Suggestions 
                  </h3>
                </div>
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 grid place-items-center shadow-[0_10px_30px_rgba(99,102,241,.25)]">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-black/35 transition">
                  <p className="text-sm font-semibold text-white">
                    Recommended Role
                  </p>
                  <p className="text-sm text-gray-300 mt-1">
                    Full-Stack Developer (MERN) → AI-Enabled Apps
                  </p>
                  <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-blue-500 to-indigo-500" />
                  </div>
                  <p className="mt-2 text-xs text-gray-400">Match score: 78%</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-black/35 transition">
                  <p className="text-sm font-semibold text-white">Next Steps</p>
                  <ul className="mt-2 text-sm text-gray-300 space-y-2 list-disc pl-5">
                    <li>Polish resume with ATS-friendly keywords</li>
                    <li>Build 1 strong deployed project + GitHub</li>
                    <li>Prepare 50 DSA questions + mock interviews</li>
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-black/35 transition">
                    <p className="text-xs text-gray-400">Time to roadmap</p>
                    <p className="text-lg font-bold mt-1">5 mins</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-black/35 transition">
                    <p className="text-xs text-gray-400">Personalization</p>
                    <p className="text-lg font-bold mt-1">High</p>
                  </div>
                </div>
              </div>
            </div>

            {/* floating badge */}
            <div className="absolute -bottom-5 left-6 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl px-4 py-3 text-sm text-gray-200 shadow-xl hidden sm:block">
              ✨ Better decisions with clearer steps
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
