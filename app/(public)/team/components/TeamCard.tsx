import type { PortraitVariant, TeamMember } from "./types";
import { SocialIcon } from "./icons";

const PORTRAIT_GRADIENTS: Record<PortraitVariant, string> = {
  navy:   "linear-gradient(155deg, #161D26 0%, #243244 100%)",
  purple: "linear-gradient(155deg, #241238 0%, #4A2A78 100%)",
  dusk:   "linear-gradient(155deg, #2A1533 0%, #3D1F5C 100%)",
  steel:  "linear-gradient(155deg, #1C2735 0%, #33475E 100%)",
  slate:  "linear-gradient(155deg, #1B2530 0%, #2E4155 100%)",
  plum:   "linear-gradient(155deg, #261435 0%, #4C2A7A 100%)",
  forest: "linear-gradient(155deg, #15281E 0%, #1F4530 100%)",
};

const SOCIAL_LABEL: Record<string, string> = {
  linkedin: "LinkedIn profile",
  github: "GitHub profile",
  email: "email",
  twitter: "X profile",
  instagram: "Instagram profile",
};

export default function TeamCard({ member }: { member: TeamMember }) {
  const isLead = member.variant === "lead";
  const gradient = PORTRAIT_GRADIENTS[member.portraitVariant];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-purple-50 transition duration-200 hover:-translate-y-1 hover:border-purple-500 hover:shadow-[0_14px_34px_rgba(22,29,38,0.09)]">
      {/* Portrait */}
      <div
        role="img"
        aria-label={`Portrait of ${member.name}, ${member.role}`}
        className={`relative grid place-items-center overflow-hidden ${
          isLead ? "aspect-[5/4] sm:aspect-[4/3]" : "aspect-[4/5]"
        }`}
        style={{ background: gradient }}
      >
        {/* Grid mask overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 40%, #000 30%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 50% 40%, #000 30%, transparent 90%)",
          }}
        />

        {/* Role badge (optional) */}
        {member.badgeLabel && (
          <span
            className={`absolute left-3.5 top-3.5 z-[4] inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/95 px-2.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider backdrop-blur ${
              member.badgeIsLead ? "text-amber-700" : "text-ink"
            }`}
          >
            <i
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                member.badgeIsLead ? "bg-aws" : "bg-purple-500"
              }`}
            />
            {member.badgeLabel}
          </span>
        )}

        {/* Initials + accent line */}
        <span className="relative z-[2] px-4 text-center font-sans text-[clamp(48px,6vw,64px)] font-extrabold leading-none tracking-tight text-white">
          {member.initials}
          <span
            aria-hidden="true"
            className="mx-auto mt-3.5 block h-[3px] w-6 rounded-sm bg-aws"
          />
        </span>

        {/* Pixel decoration */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 z-[3] flex gap-[3px]"
        >
          <i className="h-[5px] w-[5px] rounded-sm bg-purple-500 opacity-40" />
          <i className="h-[5px] w-[5px] rounded-sm bg-purple-500 opacity-70" />
          <i className="h-[5px] w-[5px] rounded-sm bg-aws" />
        </span>
      </div>

      {/* Body */}
      <div className={`flex flex-1 flex-col ${isLead ? "p-6 sm:p-7" : "p-6"}`}>
        <h3
          className={`font-extrabold leading-tight tracking-tight text-ink ${
            isLead ? "text-[clamp(22px,2.4vw,26px)]" : "text-xl"
          }`}
        >
          {member.name}
        </h3>
        <p
          className={`mt-1 font-mono font-medium tracking-wide text-purple-500 ${
            isLead ? "text-[14.5px]" : "text-sm"
          }`}
        >
          {member.role}
        </p>
        <p className="mt-0.5 text-[12.5px] tracking-wide text-slate-500">
          {member.department}
        </p>
        <p
          className={`mt-4 flex-1 leading-relaxed text-slate-600 ${
            isLead ? "text-[15px] leading-[1.6]" : "text-[14.5px]"
          }`}
        >
          {member.bio}
        </p>

        {member.skills && member.skills.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {member.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}

        <ul
          aria-label={`${member.name}'s links`}
          className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-4 transition-colors group-hover:border-purple-500/35"
        >
          {member.socials.map((social) => (
            <li key={social.type}>
              <a
                href={social.href}
                aria-label={`Open ${member.name}'s ${SOCIAL_LABEL[social.type] ?? social.type}`}
                className="grid h-10 w-10 place-items-center rounded-[9px] border border-slate-200 text-slate-500 transition hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-500/5 hover:text-purple-500"
              >
                <SocialIcon type={social.type} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
