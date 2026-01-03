import { Reveal } from "@/lib/motion";

export default function Features(){
  const features = [
    {title: 'Data Platform Engineering', desc: 'Design and operate robust, scalable data platforms.'},
    {title: 'Streaming & Real-time', desc: 'Build real-time pipelines with low-latency processing.'},
    {title: 'Analytics & BI', desc: 'Deliver dashboards, ETL, and reporting for decision makers.'},
    {title: 'ML Infrastructure', desc: 'From feature stores to model deployment and monitoring.'}
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-semibold">What we do</h2>
        <p className="mt-2 text-slate-600">Comprehensive services across the data lifecycle.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i)=> (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="">
                <div className="rounded-lg border p-5 bg-white shadow-sm">
                  <div className="font-semibold">{f.title}</div>
                  <div className="mt-2 text-sm text-slate-600">{f.desc}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
