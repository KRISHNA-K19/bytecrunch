import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-32 min-h-[90vh] flex items-center">
      {/* Animated decorative circles */}
      <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/20 opacity-60 blur-3xl animate-pulse"></div>
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tl from-indigo-500/30 to-blue-500/20 opacity-50 blur-2xl animate-pulse animation-delay-2000"></div>
      <div className="pointer-events-none absolute right-1/3 top-1/2 h-80 w-80 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/10 opacity-40 blur-3xl animate-pulse animation-delay-4000"></div>

      <div className="mx-auto max-w-7xl px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-2 w-fit hover:bg-blue-500/30 transition-all duration-300">
                <span className="text-lg">⚡</span>
                <span className="text-sm font-medium text-blue-200">Data Engineering Platform</span>
              </div>

              {/* Main Heading */}
              <div>
                <h1 className="text-6xl sm:text-7xl font-black leading-tight bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                  ByteCrunch
                </h1>
                <p className="text-2xl font-bold text-slate-300 mt-4">Data Engineering, Simplified</p>
              </div>

              {/* Description */}
              <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
                We build scalable data platforms, analytics pipelines, and AI-ready infrastructure to turn raw data into business outcomes. <span className="text-blue-300 font-semibold">Trusted by enterprises</span> for resilient, production-grade data systems.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/sign-up">
                  <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl flex items-center gap-2 w-full sm:w-auto justify-center">
                    <span>Get Started</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </Link>
                <Link href="/services">
                  <button className="group px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 active:scale-95 w-full sm:w-auto flex items-center justify-center gap-2">
                    <span>Explore Services</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </Link>
              </div>

              {/* Team Info */}
              <div className="pt-4 space-y-2 text-sm text-slate-400 border-t border-slate-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-lg">👨‍💼</span>
                  <span><strong className="text-slate-300">CEO:</strong> Krishnamoorthy K</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🤝</span>
                  <span><strong className="text-slate-300">Co-founder:</strong> Arvind M</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">💰</span>
                  <span><strong className="text-slate-300">Investor:</strong> Ranjith Kumar M</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="space-y-6">
              {/* Main approach card */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500"></div>
                <div className="relative rounded-2xl bg-gradient-to-br from-white/10 to-slate-800/50 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 p-8 transition-all duration-300 hover:shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">🎯</span>
                    <h3 className="text-xl font-bold text-white">Our Approach</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    We combine domain expertise, modern data engineering, and observability to deliver reliable pipelines and fast time-to-insight.
                  </p>

                  <div className="space-y-3">
                    {[
                      { icon: "⚙️", text: "Streamlined data ingestion & ETL" },
                      { icon: "📊", text: "Automated monitoring and alerting" },
                      { icon: "🤖", text: "ML-ready feature stores and model ops" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-300">
                        <span className="text-xl mt-1">{item.icon}</span>
                        <span className="text-slate-300">{item.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-lg">✨</span>
                      <span className="text-slate-400">Enterprise-grade reliability</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: "100+", label: "Projects" },
                  { number: "99.9%", label: "Uptime" },
                ].map((stat, i) => (
                  <div key={i} className="group bg-gradient-to-br from-white/5 to-slate-800/30 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 rounded-xl p-4 text-center transition-all duration-300 hover:shadow-lg">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-xs text-slate-400 mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
