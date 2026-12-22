// TODO : Make stats dynamic
const stats = [
  { value: "500+", label: "Students reached" },
  { value: "20+", label: "Events hosted" },
  { value: "15+", label: "Projects built" },
  { value: "10+", label: "Workshops delivered" },
];

export default function Stats() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-page px-6">
        <p className="mb-14 text-center text-xs font-bold uppercase tracking-wider text-brand">
          AWSSBG by the numbers
        </p>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-slate-200 bg-white px-6 py-8 text-center"
            >
              <div className="mb-3 flex justify-center gap-1">
                <i className="h-1.5 w-1.5 bg-purple-200" />
                <i className="h-1.5 w-1.5 bg-purple-300" />
                <i className="h-1.5 w-1.5 bg-aws" />
              </div>
              <p className="text-5xl font-extrabold tracking-tight">
                {s.value}
              </p>
              <p className="mt-2 text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
