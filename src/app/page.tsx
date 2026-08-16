"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  Eye,
  Brain,
  Code2,
  Layers,
  Lightbulb,
  Zap,
  ArrowRight,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { HeroAnimation } from "@/components/landing/HeroAnimation";

const FEATURES = [
  {
    icon: Eye,
    title: "See the Algorithm Think",
    description:
      "Watch algorithms come alive. Every variable change, pointer movement, and data structure operation is animated step by step.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Brain,
    title: "Explain Like I'm Five",
    description:
      "Every problem has a beginner-friendly mode with analogies, simple language, and visual metaphors. No jargon barrier.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Code2,
    title: "Multi-Language Code",
    description:
      "Solutions in Python, JavaScript, Java, C++, Go, Rust, and more. Switch languages without losing your place.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: Layers,
    title: "Progressive Hints",
    description:
      "Never stuck. Get progressive hints that guide you to the solution without spoiling it immediately.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: Lightbulb,
    title: "Pattern Recognition",
    description:
      "Learn to recognize algorithm patterns — Two Pointers, Sliding Window, DFS, DP — so you can solve new problems.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
  },
  {
    icon: Zap,
    title: "Step-by-Step Debugger",
    description:
      "Control playback speed, step forward/backward, inspect variables, and watch code execution line by line.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
];

const STATS = [
  { value: "20+", label: "Visual Problems" },
  { value: "13+", label: "Languages" },
  { value: "5", label: "Difficulty Levels" },
  { value: "∞", label: "Understanding" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      {/* Background effects */}
      <div className="bg-glow" />
      <div className="bg-grid fixed inset-0 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent-2 text-sm font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Algorithm Learning
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                Stop Memorizing Code.{" "}
                <span className="gradient-text">
                  Start Understanding Algorithms.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-muted leading-relaxed mb-8 max-w-xl">
                Learn coding interview problems through interactive visual
                explanations, step-by-step execution, and guided learning. See
                every algorithm come alive.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="/problems"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5"
                >
                  <Play className="w-4.5 h-4.5" />
                  Start Learning
                </Link>
                <Link
                  href="/problems"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-2 text-foreground font-semibold hover:bg-border transition-colors border border-border"
                >
                  Explore Problems
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold gradient-text-blue">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Hero Animation */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center gap-2 mb-4 text-sm text-muted">
                  <GraduationCap className="w-4 h-4 text-accent-2" />
                  <span className="font-medium">Live Demo — Two Sum</span>
                  <span className="ml-auto px-2 py-0.5 rounded text-xs bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                    Easy
                  </span>
                </div>
                <HeroAnimation />
              </div>

              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-accent/5 rounded-3xl blur-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Learning That{" "}
              <span className="gradient-text">Actually Works</span>
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Every feature is designed to help you understand, not just
              memorize. The visual approach makes even complex algorithms
              intuitive.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card p-6 hover:border-accent/30 transition-all group"
                >
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${feature.bg} mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to{" "}
              <span className="gradient-text">See Algorithms Think?</span>
            </h2>
            <p className="text-muted text-lg mb-8">
              Start with our curated collection of visual problems. From Two Sum
              to Dynamic Programming — every algorithm explained visually.
            </p>
            <Link
              href="/problems"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-white font-semibold text-lg hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5"
            >
              <Play className="w-5 h-5" />
              Start Learning Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-accent-2" />
            <span>AlgoViz — See the Algorithm Think</span>
          </div>
          <div>Built with ♥ for aspiring engineers</div>
        </div>
      </footer>
    </div>
  );
}
