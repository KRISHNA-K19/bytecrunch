import Avatar from "./Avatar";

export default function Team(){
  const members = [
    {name: 'Krishnamoorthy K', title: 'CEO & Founder'},
    {name: 'Arvind M', title: 'Co-founder'},
    {name: 'Ranjith Kumar M', title: 'Investor'},
    {name: 'Surya', title: 'Lead Engineer'}
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-semibold">Leadership</h2>
        <p className="mt-2 text-slate-600">Experienced team focused on building and scaling data products.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {members.map(m => (
            <div key={m.name} className="rounded-lg bg-white p-6 shadow-sm flex items-center gap-4">
              <Avatar name={m.name} size="md" />

              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="mt-1 text-sm text-slate-500">{m.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
