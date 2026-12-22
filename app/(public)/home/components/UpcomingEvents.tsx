import Link from "next/link";
import Image from "next/image";

// TODO: Fetch events from backend
const event = {
  title: "AWS Fundamentals Workshop",
  description:
    "Learn the foundations of AWS cloud services through a practical, beginner-friendly session led by AWSSBG members.",
  date: "September 28, 2026",
  time: "4:00 PM",
  location: "University of Khartoum",
  price: "Free",
  audience: "Open to all students",
  registerUrl: "#",
};

const iconProps = {
  className: "h-5 w-5 text-brand",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  viewBox: "0 0 24 24",
} as const;

export default function UpcomingEvents() {
  return (
    <section id="events" className="bg-surface py-24">
      <div className="mx-auto max-w-page px-6">
        <p className="text-base font-bold uppercase tracking-[0.2em] text-slate-600">
          What&apos;s happening
        </p>
        <h2 className="mt-3 flex items-center gap-3 text-5xl font-extrabold tracking-tight">
          <Image
            src="/logo_1.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-auto shrink-0"
          />
          <span>Upcoming events</span>
        </h2>

        <article className="mt-14 grid overflow-hidden rounded-3xl border border-purple-100 bg-purple-200 shadow-xl shadow-slate-200/70 md:grid-cols-2">
          <div className="bg-grid relative min-h-[300px] bg-linear-to-br from-ink via-[#231c3a] to-[#3a2160]">
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-aws" /> Upcoming Event
            </span>
            {/* <svg
              viewBox="0 0 160 92"
              className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2"
              aria-hidden
            >
              <rect x="85" y="0" width="60" height="40" fill="#e9e9ee" />
              <rect x="32" y="20" width="60" height="40" fill="#e9e9ee" />
              <rect x="0" y="45" width="160" height="47" fill="#e9e9ee" />
              <rect x="85" y="20" width="12" height="28" fill="#fff" />
              <rect x="105" y="52" width="26" height="26" fill="#ff9900" />
            </svg> */}
            <Image
              src="/Events Announcement.png"
              alt="Community 1"
              width={500}
              height={300}
            />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-600">
              Featured
            </p>
            <h3 className="mt-3 text-4xl font-extrabold tracking-tight">
              {event.title}
            </h3>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {event.description}
            </p>

            <ul className="mt-7 space-y-3 text-slate-600">
              <li className="flex items-center gap-3">
                <svg {...iconProps}>
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                <span>
                  <b className="text-ink">{event.date}</b> · {event.time}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg {...iconProps}>
                  <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>{event.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg {...iconProps}>
                  <path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4z" />
                </svg>
                <span>
                  <b className="text-ink">{event.price}</b> · {event.audience}
                </span>
              </li>
            </ul>

            <Link
              href={event.registerUrl}
              className="mt-9 inline-block self-start rounded-lg bg-aws px-6 py-3.5 font-semibold text-ink transition hover:brightness-95"
            >
              Register Now
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
