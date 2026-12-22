import Link from "next/link";

export default function JoinCta() {
  return (
    <section className="bg-grid relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[700px] rounded-full bg-purple-700/25 blur-3xl" />
      <div className="relative mx-auto max-w-page px-6 py-28 text-center">
        <div className="mb-8 flex justify-center gap-2">
          <i className="h-2 w-2 bg-purple-900" />
          <i className="h-2 w-2 bg-purple-600" />
          <i className="h-2 w-2 bg-aws" />
          <i className="h-2 w-2 bg-purple-700" />
          <i className="h-2 w-2 bg-purple-900" />
        </div>
        <h2 className="text-5xl font-extrabold tracking-tight text-white">
          Ready to Build With Us?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Join a community of students learning, building, and exploring cloud
          technology together.
        </p>
        <Link
          href="#"
          className="mt-10 inline-block rounded-lg bg-aws px-7 py-3.5 font-semibold text-ink transition hover:brightness-95"
        >
          Join the Community
        </Link>
      </div>
    </section>
  );
}
