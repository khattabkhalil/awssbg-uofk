import Link from "next/link";
import type { EventItem } from "./types";
import EventStatusBadge from "./EventStatusBadge";
import { CalendarIcon, ClockIcon, PinIcon, ShieldIcon } from "../../app/(public)/articles/components/icons";

export default function FeaturedEvent({ event }: { event: EventItem }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#AD5CFF] hover:shadow-[0_18px_44px_rgba(22,29,38,0.09)] md:grid-cols-[1.05fr_1fr]">
      <div className="relative grid min-h-[300px] place-items-center overflow-hidden bg-[linear-gradient(150deg,#161D26_0%,#2A1B44_60%,#3D2160_100%)] p-8">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#AD5CFF]/90 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          <i className="h-1.5 w-1.5 rounded-full bg-[#FF9900]" aria-hidden="true" />
          Featured Event
        </span>

        <svg
          viewBox="0 0 64 40"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="relative z-10 w-[min(58%,220px)] text-white/90"
        >
          <rect x="6" y="6" width="52" height="28" />
          <rect x="6" y="6" width="52" height="5" fill="#FF9900" />
          <rect x="14" y="16" width="10" height="3" fill="#AD5CFF" />
          <rect x="14" y="23" width="28" height="3" fill="#FFFFFF" opacity="0.55" />
          <rect x="14" y="29" width="18" height="2" fill="#FFFFFF" opacity="0.35" />
        </svg>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <EventStatusBadge status={event.status} />

        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#AD5CFF]">
          {event.category}
        </p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-4 max-w-[52ch] text-slate-600">{event.description}</p>

        <ul className="mt-6 grid gap-3">
          <li className="flex items-start gap-3 text-[15px] text-slate-600">
            <CalendarIcon className="mt-0.5" />
            <span>
              <strong className="font-semibold text-slate-900">
                {event.meta.date}
              </strong>
              {event.meta.weekday ? ` · ${event.meta.weekday}` : ""}
            </span>
          </li>
          <li className="flex items-start gap-3 text-[15px] text-slate-600">
            <ClockIcon className="mt-0.5" />
            <span>{event.meta.time}</span>
          </li>
          <li className="flex items-start gap-3 text-[15px] text-slate-600">
            <PinIcon className="mt-0.5" />
            <span>{event.meta.location}</span>
          </li>
          {event.meta.audience && (
            <li className="flex items-start gap-3 text-[15px] text-slate-600">
              <ShieldIcon className="mt-0.5" />
              <span>{event.meta.audience}</span>
            </li>
          )}
        </ul>

        <Link
          href={`/events/${event.slug}`}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF9900] px-5 py-3 text-sm font-semibold text-[#161D26] transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto sm:self-start"
        >
          Register Now
        </Link>

        <p className="mt-3 flex items-center gap-1.5 text-[13px] text-slate-500">
          <i className="h-1.5 w-1.5 rounded-full bg-[#FF9900]" aria-hidden="true" />
          Free · Seats are limited
        </p>
      </div>
    </article>
  );
}
