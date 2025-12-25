import { motion } from "framer-motion";
import { UserPlus, ClipboardList, Sparkles, Route, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Sign Up",
    desc: "Create your account in seconds and get started instantly.",
    icon: <UserPlus className="h-5 w-5" />,
  },
  {
    title: "Fill Profile",
    desc: "Add your skills, goals, and experience — AI needs context.",
    icon: <ClipboardList className="h-5 w-5" />,
  },
  {
    title: "AI Analysis",
    desc: "We analyze your profile + resume and identify gaps & strengths.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Career Roadmap",
    desc: "Get a clear roadmap with steps, resources and milestones.",
    icon: <Route className="h-5 w-5" />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative bg-[#05060a] text-white py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          How It Works
        </h2>
        <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
          A simple flow that turns your current profile into a clear action plan — without confusion.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-left hover:bg-white/10 hover:border-blue-500/35 transition"
            >
              {/* glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10" />
              </div>

              <div className="relative flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl grid place-items-center bg-gradient-to-br from-blue-600/25 to-indigo-600/25 border border-white/10">
                  <span className="text-blue-300">{step.icon}</span>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-400">Step</p>
                  <p className="text-2xl font-black text-blue-300 leading-none">
                    {i + 1}
                  </p>
                </div>
              </div>

              <h3 className="relative mt-5 text-lg font-bold">{step.title}</h3>
              <p className="relative mt-2 text-sm text-gray-300 leading-relaxed">
                {step.desc}
              </p>

              <div className="relative mt-5 flex items-center gap-2 text-xs text-gray-400">
                <CheckCircle2 className="h-4 w-4 text-blue-300" />
                Takes under 2 minutes
              </div>

              {/* connector line */}
              {i !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-white/15" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl">
          <p className="text-gray-200 font-semibold">
            Tip: For best results, upload your latest resume after signup.
          </p>
          <p className="mt-2 text-sm text-gray-400">
            The AI uses your projects + skills + keywords to generate better recommendations.
          </p>
        </div>
      </div>
    </section>
  );
}
