import EventsHero from "@/app/(public)/events/components/EventsHero";
import FeaturedEvent from "@/app/(public)/events/components/FeaturedEvent";
import EventCard from "@/app/(public)/events/components/EventCard";
import { featuredEvent, upcomingEvents } from "./data"; // so we can easily wire with the routes(backend)

export default function EventsPage() {
  return (
    <div>
      <EventsHero />

      <section
        id="upcoming"
        aria-labelledby="upcoming-heading"
        className="relative py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#AD5CFF]">
                What&apos;s next
              </p>
              <h2
                id="upcoming-heading"
                className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-slate-900"
              >
                Upcoming Events
              </h2>
              <p className="mt-4 text-slate-600">
                Join the AWSSBG community at our next workshops, sessions, and
                activities.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <FeaturedEvent event={featuredEvent} />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
