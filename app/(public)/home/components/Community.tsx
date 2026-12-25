import Image from "next/image";

const points = [
  "Learn practical cloud skills",
  "Build real projects",
  "Collaborate with other students",
  "Participate in technical events",
  "Share knowledge with the community",
];

export default function Community() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-page items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Community
          </p>
          <h2 className="mt-3 flex items-center gap-3 text-4xl font-extrabold tracking-tight">
            <Image
              src="/logo_2.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-auto shrink-0"
            />
            <span>More Than a Community</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Learn alongside students who are exploring the same technologies,
            solving problems together, and building things that matter.
          </p>
          <ol className="mt-10 max-w-xl divide-y divide-slate-200 text-lg">
            {points.map((p, i) => (
              <li key={p} className="flex items-center gap-5 py-4">
                <span className="font-mono text-sm font-bold text-aws">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </div>

        {/* TODO: add the actual images, and adjust the layout */}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Image
              className="mr-3"
              src="/Virtual background - Purple_.png"
              alt="Community 1"
              width={500}
              height={300}
            />
            <Image
              className="mt-5"
              src="/Virtual background - Amber_.png"
              alt="Community 2"
              width={500}
              height={300}
            />
          </div>
          <div>
            <Image
              className="mb-5"
              src="/Virtual background - Amber_.png"
              alt="Community 3"
              width={500}
              height={300}
            />
            <Image
              src="/Virtual background - Purple_.png"
              alt="Community 4"
              width={500}
              height={300}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
