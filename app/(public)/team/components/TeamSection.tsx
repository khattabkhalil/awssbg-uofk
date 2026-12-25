import type { TeamMember } from "./types";
import TeamCard from "@/app/(public)/team/components/TeamCard";

export default function TeamSection(
    { idx, sectionId, ariaLabel, title, heading, description, members }:
        { idx: any, sectionId: string, ariaLabel: string, title: string, heading: string, description: string, members: TeamMember[] }) {
    return (
        <section
            id={sectionId}
            aria-labelledby={ariaLabel}
            className={(idx % 2 == 0) ? "relative py-16 sm:py-20 lg:py-24" : "relative bg-slate-50 py-16 sm:py-20 lg:py-24"}
        >
            <div className="mx-auto max-w-6xl px-6">
                <div className="max-w-xl">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-purple-500">
                        {title}
                    </p>
                    <h2
                        id={ariaLabel}
                        className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-ink"
                    >
                        {heading}
                    </h2>
                    <p className="mt-4 text-slate-600">
                        {description}
                    </p>
                </div>

                <div className={idx == 0 ? "mt-10 grid gap-6 sm:grid-cols-2" : "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"}>
                    {members.map((member) => (
                        <TeamCard key={member.id} member={member} />
                    ))}
                </div>
            </div>
        </section>
    );
}