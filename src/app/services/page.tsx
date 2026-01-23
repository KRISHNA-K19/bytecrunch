export const metadata = { title: 'Services — ByteCrunch' }

export default function Services(){
  const services = [
    {icon: '🏗️', title: 'Platform Engineering', desc: 'Design and run modern data platforms (lakehouse, streaming, batch).', color: 'from-blue-500 to-blue-600'},
    {icon: '🔄', title: 'Data Pipelines & ETL', desc: 'Reliable ingestion, transformations, and data contracts.', color: 'from-purple-500 to-purple-600'},
    {icon: '⚡', title: 'Realtime & Stream Processing', desc: 'Kafka, Flink, Spark streaming, event-driven architectures.', color: 'from-cyan-500 to-blue-600'},
    {icon: '🤖', title: 'Analytics & ML', desc: 'BI, feature stores, and model deployment pipelines.', color: 'from-indigo-500 to-purple-600'}
  ];

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen overflow-hidden py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/50 rounded-full px-4 py-2 mb-6 hover:bg-purple-500/30 transition-all duration-300">
            <span className="text-lg">⚙️</span>
            <span className="text-sm font-medium text-purple-200">Our Services</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-4">Services</h1>
          <p className="text-lg text-slate-300">Comprehensive services for data-driven businesses across the entire data lifecycle.</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {services.map((s, i)=> (
            <div key={s.title} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10`}></div>
              <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/30 rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105 transform h-full">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${s.color} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-slate-300 leading-relaxed">{s.desc}</p>
                <div className={`mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r ${s.color} rounded-full transition-all duration-300`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur transition duration-500"></div>
          <div className="relative bg-gradient-to-r from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-10 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Need a Custom Solution?</h3>
            <p className="text-slate-300 mb-6">Our team can design and implement solutions tailored to your specific needs.</p>
            <button className="group px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center gap-2">
              <span>Get in Touch</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
