import TeamHero from "@/app/(public)/team/components/TeamHero";
import TeamCard from "@/app/(public)/team/components/TeamCard";
import TeamJoinCta from "@/app/(public)/team/components/TeamJoinCta";
import { leadership, technicalTeam, communityTeam } from "./data";

// TODO: convert the team section into its own widget, this is will be better(now i am just testing the UI)

export default function TeamPage() {
  return (
    <div>
      <TeamHero />

      {/* Leadership */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="relative py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-purple-500">
              Leadership
            </p>
            <h2
              id="leadership-heading"
              className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-ink"
            >
              Guiding the community
            </h2>
            <p className="mt-4 text-slate-600">
              Shaping AWSSBG&apos;s direction and creating opportunities for
              students to learn, build, and grow.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {leadership.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical team */}
      <section
        id="technical"
        aria-labelledby="technical-heading"
        className="relative bg-slate-50 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-purple-500">
              Technical team
            </p>
            <h2
              id="technical-heading"
              className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-ink"
            >
              The builders
            </h2>
            <p className="mt-4 text-slate-600">
              The students behind AWSSBG&apos;s technical initiatives,
              platforms, workshops, and learning experiences.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {technicalTeam.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Community & operations */}
      <section
        id="community-team"
        aria-labelledby="community-team-heading"
        className="relative py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-purple-500">
              Community &amp; operations
            </p>
            <h2
              id="community-team-heading"
              className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-ink"
            >
              Connecting &amp; organizing
            </h2>
            <p className="mt-4 text-slate-600">
              The people who run events, manage partnerships, and keep
              AWSSBG&apos;s community active and welcoming.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {communityTeam.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
