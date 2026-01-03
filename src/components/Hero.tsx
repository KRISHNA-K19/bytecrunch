import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 to-white/60 py-24">
      {/* decorative circles */}
      <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-gradient-to-br from-sky-300 to-sky-100 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tl from-indigo-200 to-sky-100 opacity-25 blur-2xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">ByteCrunch — Data Engineering, Simplified</h1>
              <p className="mt-6 text-lg text-slate-600">We build scalable data platforms, analytics pipelines, and AI-ready infrastructure to turn raw data into business outcomes. Trusted by enterprises for resilient, production-grade data systems.</p>

              <div className="mt-8 flex gap-4">
                <Link href="/services"><Button>Explore Services</Button></Link>
                <Link href="/contact"><Button variant="ghost">Get in touch</Button></Link>
              </div>

              <div className="mt-8 text-sm text-slate-500">
                <strong>CEO:</strong> Krishnamoorthy K &nbsp;•&nbsp; <strong>Co-founder:</strong> Arvind M &nbsp;•&nbsp; <strong>Investor:</strong> Ranjith Kumar M
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div>
              <div className="rounded-2xl bg-white shadow-lg p-6">
                <h3 className="text-lg font-semibold">Our Approach</h3>
                <p className="mt-3 text-slate-600">We combine domain expertise, modern data engineering, and observability to deliver reliable pipelines and fast time-to-insight.</p>

                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  <li>Streamlined data ingestion & ETL</li>
                  <li>Automated monitoring and alerting</li>
                  <li>ML-ready feature stores and model ops</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
