export const metadata = {
  title: 'About — ByteCrunch',
}

export default function About(){
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h1 className="text-3xl font-extrabold">About ByteCrunch</h1>
        <p className="mt-4 text-slate-600">ByteCrunch is a data-first engineering company focused on building production-grade data platforms and analytics solutions for enterprises. Our mission is to enable organizations to unlock value from data with reliable pipelines, observability, and ML-ready infrastructure.</p>

        <h2 className="mt-8 text-2xl font-semibold">Our Story</h2>
        <p className="mt-2 text-slate-600">Founded by data and systems engineers, ByteCrunch blends hands-on engineering experience with pragmatic product thinking. We collaborate with cross-functional teams to deliver measurable outcomes.</p>

        <h2 className="mt-8 text-2xl font-semibold">Values</h2>
        <ul className="mt-2 list-disc ml-5 text-slate-600">
          <li>Reliability at scale</li>
          <li>Observability and operational excellence</li>
          <li>Data privacy and security first</li>
        </ul>
      </div>
    </section>
  )
}
