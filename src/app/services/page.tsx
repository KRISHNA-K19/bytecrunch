export const metadata = { title: 'Services — ByteCrunch' }

export default function Services(){
  const services = [
    {title: 'Platform Engineering', desc: 'Design and run modern data platforms (lakehouse, streaming, batch).'},
    {title: 'Data Pipelines & ETL', desc: 'Reliable ingestion, transformations, and data contracts.'},
    {title: 'Realtime & Stream Processing', desc: 'Kafka, Flink, Spark streaming, event-driven architectures.'},
    {title: 'Analytics & ML', desc: 'BI, feature stores, and model deployment pipelines.'}
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-3xl font-extrabold">Services</h1>
        <p className="mt-2 text-slate-600">Comprehensive services for data-driven businesses.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(s=> (
            <div key={s.title} className="rounded-lg border p-6 bg-white shadow-sm">
              <div className="text-lg font-semibold">{s.title}</div>
              <div className="mt-2 text-slate-600">{s.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
