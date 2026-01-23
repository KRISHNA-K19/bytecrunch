import Hero from "../components/Hero";
import Features from "../components/Features";
import Team from "../components/Team";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Team />

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="relative">
            {/* Main CTA Card */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-3xl opacity-0 hover:opacity-30 blur transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-white/10 via-slate-800/30 to-slate-900/50 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 rounded-3xl p-12 md:p-16 transition-all duration-300 hover:shadow-2xl">
              <div className="text-center space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-2 hover:bg-blue-500/30 transition-all duration-300">
                  <span className="text-lg">🚀</span>
                  <span className="text-sm font-medium text-blue-200">Ready to Transform Your Data</span>
                </div>

                {/* Heading */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
                  Ready to get started?
                </h2>

                {/* Description */}
                <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  Talk to our engineers and leadership about your data strategy. We'll help you build scalable, reliable data solutions that drive business value.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Link href="/contact">
                    <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 w-full sm:w-auto">
                      <span>Schedule a Call</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </Link>
                  <Link href="/sign-up">
                    <button className="group px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto">
                      <span>Create Account</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </Link>
                </div>

                {/* Trust badges */}
                <div className="pt-4 border-t border-white/10 mt-8">
                  <p className="text-sm text-slate-400 mb-4">Trusted by leading companies</p>
                  <div className="flex flex-wrap justify-center gap-6 text-slate-400">
                    {["Fast Deploy", "99.9% SLA", "24/7 Support", "Enterprise Grade"].map((badge, i) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium group hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                        <span>✓</span>
                        <span>{badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
