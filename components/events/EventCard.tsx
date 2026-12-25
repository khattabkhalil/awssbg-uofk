import Link from "next/link";
import type { CoverIcon, CoverVariant, EventItem } from "./types";
import EventStatusBadge from "./EventStatusBadge";
import { ClockIcon, PinIcon } from "../../app/(public)/articles/components/icons";

const COVER_GRADIENTS: Record<CoverVariant, string> = {
  navy: "linear-gradient(140deg,#161D26 0%,#243244 100%)",
  purple: "linear-gradient(140deg,#241238 0%,#4A2A78 100%)",
  steel: "linear-gradient(140deg,#1C2735 0%,#33475E 100%)",
  dusk: "linear-gradient(140deg,#2A1533 0%,#3D1F5C 100%)",
  slate: "linear-gradient(140deg,#1B2530 0%,#2E4155 100%)",
  plum: "linear-gradient(140deg,#261435 0%,#4C2A7A 100%)",
  forest: "linear-gradient(140deg,#15281E 0%,#1F4530 100%)",
};


// This is studpid, but let it go ;)
function CoverArt({ icon }: { icon?: CoverIcon }) {
  const cls =
    "w-2/5 max-w-[100px] text-white/90 transition-transform duration-300 group-hover:scale-105";

  switch (icon) {
    case "serverless":
      return (
        <svg
          viewBox="0 0 64 40"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={cls}
        >
          <rect x="8" y="14" width="10" height="12" />
          <rect x="24" y="14" width="10" height="12" />
          <rect x="40" y="14" width="10" height="12" />
          <rect x="18" y="19" width="6" height="2" fill="#FFFFFF" />
          <rect x="34" y="19" width="6" height="2" fill="#FFFFFF" />
          <rect x="24" y="26" width="10" height="4" fill="#FF9900" />
        </svg>
      );
    case "book":
      return (
        <svg
          viewBox="0 0 64 40"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={cls}
        >
          <rect x="10" y="10" width="44" height="22" />
          <rect x="14" y="14" width="16" height="3" fill="#AD5CFF" />
          <rect x="14" y="20" width="30" height="3" fill="#FFFFFF" opacity="0.55" />
          <rect x="14" y="26" width="22" height="2" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );
    case "containers":
      return (
        <svg
          viewBox="0 0 64 40"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={cls}
        >
          <rect x="12" y="22" width="8" height="8" />
          <rect x="22" y="22" width="8" height="8" />
          <rect x="32" y="22" width="8" height="8" />
          <rect x="22" y="12" width="8" height="8" fill="#AD5CFF" />
          <rect x="42" y="22" width="8" height="8" fill="#FF9900" />
        </svg>
      );
    default:
      return null;
  }
}

export default function EventCard({ event }: { event: EventItem }) {
  const gradient = COVER_GRADIENTS[event.coverVariant ?? "navy"];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-[#AD5CFF] hover:shadow-[0_14px_34px_rgba(22,29,38,0.09)]">
      <div
        className="relative aspect-video overflow-hidden"
        style={{ background: gradient }}
        role="img"
        aria-label={`Cover for ${event.title}`}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(173,92,255,0.26),transparent_45%)]" />
        <div className="relative z-10 flex h-full items-center justify-center">
          <CoverArt icon={event.coverIcon} />
        </div>

        <div className="absolute left-3 top-3 z-20 grid h-14 w-14 place-items-center rounded-xl border border-white/60 bg-white/95 font-mono leading-none text-[#161D26] backdrop-blur">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#AD5CFF]">
            {event.dateBadge.month}
          </span>
          <span className="mt-0.5 text-[22px] font-extrabold tracking-tight">
            {event.dateBadge.day}
          </span>
        </div>

        <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#161D26]/70 px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          <i className="h-1.5 w-1.5 rounded-full bg-[#AD5CFF]" aria-hidden="true" />
          {event.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[19px] font-extrabold leading-snug tracking-tight text-slate-900">
          {event.title}
        </h3>
        <p className="mt-3 line-clamp-2 flex-1 text-[14.5px] leading-relaxed text-slate-600">
          {event.description}
        </p>

        <ul className="mt-4 grid gap-2 font-mono text-[12.5px] text-slate-500">
          <li className="flex items-center gap-2">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{event.meta.time}</span>
          </li>
          <li className="flex items-center gap-2">
            <PinIcon className="h-3.5 w-3.5" />
            <span>{event.meta.location}</span>
          </li>
        </ul>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 transition group-hover:border-[#AD5CFF]/35">
          <EventStatusBadge status={event.status} variant="inline" />
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition group-hover:text-[#AD5CFF]"
          >
            View Event
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span> { /* TODO: convert this arrow to an icon(svg)*/}
          </Link>
        </div>
      </div>
    </article>
  );
}
