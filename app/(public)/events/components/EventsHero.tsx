import HeroPattern from "@/components/layout/heroPattern";

export default function EventsHero() {
  return (
    <section
      aria-labelledby="events-hero-heading"
      className="relative flex min-h-[calc(100svh-var(--header-h,4rem))] items-center overflow-hidden bg-linear-to-br from-orange-50/60 via-white to-purple-50/70"
    >
      <HeroPattern opacity={"0.07"} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(173,92,255,0.10),transparent_38%),radial-gradient(circle_at_12%_88%,rgba(255,153,0,0.05),transparent_34%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(22,29,38,0.05)_1px,transparent_1px)] [background-size:26px_26px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 78%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#AD5CFF]">
            AWSSBG Community Events
          </p>
          <h1
            id="events-hero-heading"
            className="mt-4 text-[clamp(38px,6.5vw,64px)] font-extrabold leading-[1.06] tracking-tight text-slate-900"
          >
            Learn. Build. <span className="text-[#AD5CFF]">Cloud.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover workshops, technical sessions, community meetups,
            hackathons, and other opportunities to learn and build with the
            AWSSBG community at the University of Khartoum.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#upcoming"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF9900] px-5 py-3 text-sm font-semibold text-[#161D26] transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Explore Upcoming Events
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative order-first mx-auto w-full max-w-[520px] lg:order-none"
        >
          <svg
            viewBox="0 0 520 440"
            role="presentation"
            focusable="false"
            className="w-full"
          >
            <defs>
              <pattern
                id="events-dotgrid"
                width="22"
                height="22"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="1.5" r="1.5" fill="#E2E8F0" />
              </pattern>
            </defs>

            <rect width="520" height="440" fill="url(#events-dotgrid)" opacity="0.85" />

            <g>
              <rect x="200" y="50" width="120" height="46" fill="#161D26" />
              <rect x="200" y="50" width="120" height="5" fill="#FF9900" />
              <text
                x="260"
                y="80"
                textAnchor="middle"
                fontFamily="'JetBrains Mono', monospace"
                fontSize="13"
                fontWeight="600"
                fill="#FFFFFF"
                letterSpacing="2"
              >
                WORKSHOP
              </text>
            </g>

            <g
              stroke="#AD5CFF"
              strokeWidth="3"
              opacity="0.5"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M260 96 L260 132" />
              <path d="M120 132 H400" />
              <path d="M120 132 V180" />
              <path d="M260 132 V180" />
              <path d="M400 132 V180" />
            </g>

            <g>
              <rect x="72" y="180" width="96" height="60" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
              <rect x="72" y="180" width="96" height="4" fill="#AD5CFF" />
              <text x="120" y="216" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="600" fill="#161D26">
                CLOUD
              </text>

              <rect x="212" y="180" width="96" height="60" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
              <rect x="212" y="180" width="96" height="4" fill="#AD5CFF" />
              <text x="260" y="216" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="600" fill="#161D26">
                BUILD
              </text>

              <rect x="352" y="180" width="96" height="60" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
              <rect x="352" y="180" width="96" height="4" fill="#AD5CFF" />
              <text x="400" y="216" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="600" fill="#161D26">
                CONNECT
              </text>
            </g>

            <g
              fill="none"
              stroke="#AD5CFF"
              strokeWidth="3.5"
              opacity="0.45"
              strokeLinejoin="miter"
            >
              <path d="M120 240 V272 H260 V300" />
              <path d="M260 240 V300" />
              <path d="M400 240 V272 H260 V300" />
            </g>

            <g>
              <rect x="180" y="300" width="160" height="56" fill="#161D26" />
              <rect x="180" y="300" width="160" height="5" fill="#FF9900" />
              <text
                x="260"
                y="336"
                textAnchor="middle"
                fontFamily="'JetBrains Mono', monospace"
                fontSize="18"
                fontWeight="600"
                fill="#FFFFFF"
                letterSpacing="1.5"
              >
                AWSSBG
              </text>
            </g>

            <circle
              className="animate-ring-pulse"
              cx="260"
              cy="73"
              r="42"
              fill="none"
              stroke="#AD5CFF"
              strokeWidth="1.5"
            />
            <circle
              className="animate-ring-pulse"
              cx="260"
              cy="210"
              r="50"
              fill="none"
              stroke="#AD5CFF"
              strokeWidth="1.5"
              style={{ animationDelay: "1.2s" }}
            />

            <rect className="animate-floaty" x="60" y="100" width="12" height="12" fill="#AD5CFF" opacity="0.3" />
            <rect className="animate-floaty-alt" x="450" y="70" width="10" height="10" fill="#FF9900" opacity="0.6" />
            <rect className="animate-floaty" x="48" y="290" width="8" height="8" fill="#AD5CFF" opacity="0.25" style={{ animationDelay: "0.6s" }} />
            <rect className="animate-floaty-alt" x="440" y="300" width="12" height="12" fill="#161D26" opacity="0.08" style={{ animationDelay: "1.1s" }} />
          </svg>
        </div>
      </div>
    </section>
  );
}
