import Hero from "../components/Hero";
import Features from "../components/Features";
import Team from "../components/Team";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Team />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-semibold">Ready to get started?</h2>
          <p className="mt-2 text-slate-600">Talk to our engineers and leadership about your data strategy.</p>
        </div>
      </section>
    </>
  );
}
