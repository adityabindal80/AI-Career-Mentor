import { Brain, FileText, Map, Bot, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Brain className="h-5 w-5" />,
    title: "Career Recommendations",
    desc: "AI suggests best career paths based on your profile.",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Resume Analyzer",
    desc: "Improve your resume with AI-powered insights.",
  },
  {
    icon: <Map className="h-5 w-5" />,
    title: "Skill Roadmap",
    desc: "Step-by-step roadmap for your dream role.",
  },
  {
    icon: <Bot className="h-5 w-5" />,
    title: "AI Career Chatbot",
    desc: "Ask career questions and get instant guidance.",
  },
];

export default function Featurs() {
  return (
    <section
      id="features"
      className="relative bg-[#070812] text-white py-20 overflow-hidden"
    >
      {/* subtle background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute bottom-0 right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
            <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,.5)]" />
            Built for students, freshers & switchers
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Powerful Features
          </h2>
          <p className="mt-3 text-gray-300">
            Everything you need to go from “confused” to “confident” — with clear
            steps and measurable improvements.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-blue-500/40 hover:bg-white/10 transition"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10" />
              </div>

              <div className="relative flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl grid place-items-center bg-gradient-to-br from-blue-600/25 to-indigo-600/25 border border-white/10 group-hover:from-blue-600/35 group-hover:to-indigo-600/35 transition">
                  <span className="text-blue-300">{f.icon}</span>
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
              </div>

              <p className="relative mt-4 text-sm text-gray-300 leading-relaxed">
                {f.desc}
              </p>

              <div className="relative mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <div className="relative mt-4 flex items-center justify-between">
                <p className="text-xs text-gray-400">
                  Smart suggestions + clear steps
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-blue-300 opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
