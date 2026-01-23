import { Reveal } from "@/lib/motion";
import Card from "@/components/ui/Card";

export default function Features(){
  const features = [
    {
      title: 'Data Platform Engineering', 
      desc: 'Design and operate robust, scalable data platforms.',
      icon: '🏗️',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Streaming & Real-time', 
      desc: 'Build real-time pipelines with low-latency processing.',
      icon: '⚡',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Analytics & BI', 
      desc: 'Deliver dashboards, ETL, and reporting for decision makers.',
      icon: '📊',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'ML Infrastructure', 
      desc: 'From feature stores to model deployment and monitoring.',
      icon: '🤖',
      color: 'from-indigo-500 to-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-2 mb-6 hover:bg-blue-500/30 transition-all duration-300">
            <span className="text-lg">✨</span>
            <span className="text-sm font-medium text-blue-200">Our Expertise</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            What we do
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl">
            Comprehensive services across the entire data lifecycle. From architecture to deployment, we handle it all.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i)=> (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="group relative h-full">
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${f.color} rounded-2xl opacity-0 group-hover:opacity-30 blur transition duration-500 -z-10`}></div>
                
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 transform">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <span className="text-2xl">{f.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-white text-lg mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-300">
                    {f.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {f.desc}
                  </p>

                  {/* Accent line */}
                  <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${f.color} rounded-full transition-all duration-300`}></div>

                  {/* Link indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm text-blue-300 font-medium flex items-center gap-1">
                      Learn more <span>→</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur transition duration-500"></div>
          <div className="relative bg-gradient-to-r from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Need a custom solution?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Our team can work with you to design and implement data solutions tailored to your specific business needs.
            </p>
            <button className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center gap-2">
              <span>Get in Touch</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
