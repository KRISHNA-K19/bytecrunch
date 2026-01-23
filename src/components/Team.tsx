import Avatar from "./Avatar";
import { Reveal } from "@/lib/motion";

export default function Team(){
  const members = [
    {name: 'Krishnamoorthy K', title: 'CEO & Founder', emoji: '👨‍💼'},
    {name: 'Arvind M', title: 'Co-founder', emoji: '🤝'},
    {name: 'Ranjith Kumar M', title: 'Investor', emoji: '💰'},
    {name: 'Surya', title: 'Lead Engineer', emoji: '⚙️'}
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/50 rounded-full px-4 py-2 mb-6 hover:bg-purple-500/30 transition-all duration-300">
            <span className="text-lg">👥</span>
            <span className="text-sm font-medium text-purple-200">Our Team</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Leadership
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl">
            Experienced team focused on building and scaling data products with expertise across the stack.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <div className="group relative h-full">
                {/* Gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
                
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-purple-400/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 transform flex flex-col items-center text-center">
                  {/* Emoji Avatar */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 border border-purple-400/50 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {m.emoji}
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-white text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-blue-300 group-hover:bg-clip-text transition-all duration-300">
                    {m.name}
                  </h3>

                  {/* Title */}
                  <p className="text-slate-400 text-sm mt-2 font-medium">
                    {m.title}
                  </p>

                  {/* Accent line */}
                  <div className="mt-4 h-1 w-0 group-hover:w-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-300 mx-auto"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-16 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur transition duration-500"></div>
          <div className="relative bg-gradient-to-r from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-10">
            <h3 className="text-2xl font-bold text-white mb-3">Join Our Team</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              We're looking for talented engineers and data specialists to help us build the future of data engineering.
            </p>
            <button className="group px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center gap-2">
              <span>View Opportunities</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
