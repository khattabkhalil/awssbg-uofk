import Link from "next/link"; // TODO: change the links to some thing better

export default function TeamJoinCta() {
  return (
    <section
      aria-labelledby="team-join-heading"
      className="bg-grid relative overflow-hidden bg-ink"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[700px] rounded-full bg-purple-700/25 blur-3xl" />
      <div className="relative mx-auto max-w-page px-6 py-24 text-center">
        <div className="mb-8 flex justify-center gap-2" aria-hidden="true">
          <i className="h-2 w-2 rounded-sm bg-purple-900" />
          <i className="h-2 w-2 rounded-sm bg-purple-600" />
          <i className="h-2 w-2 rounded-sm bg-aws" />
          <i className="h-2 w-2 rounded-sm bg-purple-700" />
          <i className="h-2 w-2 rounded-sm bg-purple-900" />
        </div>
        <h2
          id="team-join-heading"
          className="text-[clamp(30px,4.4vw,46px)] font-extrabold leading-tight tracking-tight text-white"
        >
          Want to build with us?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Meet people. Learn technology. Create impact. AWSSBG is always
          looking for students ready to contribute and grow the community.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/join"
            className="inline-flex items-center justify-center rounded-lg bg-aws px-7 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95"
          >
            Join the Community
          </Link>
          <Link
            href="/contribute"
            className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
          >
            Become a Contributor
          </Link>
        </div>
      </div>
    </section>
  );
}
