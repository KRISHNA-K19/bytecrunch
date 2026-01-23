export const metadata = {
  title: 'About — ByteCrunch',
}

export default function About(){
  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-20">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-2 mb-6 hover:bg-blue-500/30 transition-all duration-300">
            <span className="text-lg">ℹ️</span>
            <span className="text-sm font-medium text-blue-200">Our Story</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-4">About ByteCrunch</h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">ByteCrunch is a data-first engineering company focused on building production-grade data platforms and analytics solutions for enterprises. Our mission is to enable organizations to unlock value from data with reliable pipelines, observability, and ML-ready infrastructure.</p>
        </div>

        {/* Our Story */}
        <div className="relative group mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
          <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 rounded-2xl p-8 transition-all duration-300">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              Our Story
            </h2>
            <p className="text-slate-300 leading-relaxed">Founded by data and systems engineers, ByteCrunch blends hands-on engineering experience with pragmatic product thinking. We collaborate with cross-functional teams to deliver measurable outcomes.</p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-2xl">✨</span>
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🔒', title: 'Reliability at scale', desc: 'Building systems that you can trust with your critical data' },
              { icon: '📊', title: 'Observability & Excellence', desc: 'Operational excellence through complete visibility' },
              { icon: '🛡️', title: 'Privacy & Security First', desc: 'Data privacy and security are foundational, not afterthoughts' }
            ].map((value, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
                <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-purple-400/50 rounded-xl p-6 transition-all duration-300 hover:scale-105 transform">
                  <div className="text-3xl mb-3">{value.icon}</div>
                  <h3 className="font-bold text-white text-lg mb-2">{value.title}</h3>
                  <p className="text-slate-400 text-sm">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
