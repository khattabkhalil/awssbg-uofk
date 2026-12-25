export default function TeamHero() {
  return (
    <section
      aria-labelledby="team-hero-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Radial background, later, we may chnage these with images */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(173,92,255,0.10),transparent_38%),radial-gradient(circle_at_12%_88%,rgba(255,153,0,0.05),transparent_34%)]"
      />
      {/* Dotted grid overlay */}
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
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-purple-500">
            The people behind AWSSBG
          </p>
          <h1
            id="team-hero-heading"
            className="mt-4 text-[clamp(38px,6.5vw,64px)] font-extrabold leading-[1.06] tracking-tight text-ink"
          >
            Meet the <span className="text-purple-500">Builders</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-lg">
            The students, developers, organizers, and community leaders working
            together to build a stronger technology community at the University
            of Khartoum.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-slate-500">
            {["Student-led", "University of Khartoum", "Open to collaboration"].map(
              (item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <i
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-sm bg-purple-500/65"
                  />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Network visual */}
        <div
          aria-hidden="true"
          className="relative order-first mx-auto w-full max-w-[520px] lg:order-none"
        >
          <svg
            viewBox="0 0 480 440"
            role="presentation"
            focusable="false"
            className="w-full"
          >
            <defs>
              <pattern
                id="team-dotgrid"
                width="22"
                height="22"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="1.5" r="1.5" fill="#E2E8F0" />
              </pattern>
            </defs>

            <rect width="480" height="440" fill="url(#team-dotgrid)" opacity="0.85" />

            {/* TODO: From here on, we'll add animations*/}
            {/* Connections */}
            <g
              stroke="#AD5CFF"
              strokeWidth="3"
              opacity="0.55"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M240 130 L120 160" />
              <path d="M240 130 L360 160" />
              <path d="M120 160 L100 260" />
              <path d="M120 160 L240 240" />
              <path d="M360 160 L380 260" />
              <path d="M360 160 L240 240" />
              <path d="M100 260 L240 340" />
              <path d="M380 260 L240 340" />
              <path d="M240 240 L240 340" />
            </g>

            {/* Top center (Leadership) */}
            <g>
              <rect x="220" y="110" width="40" height="40" fill="#161D26" />
              <rect x="220" y="110" width="40" height="5" fill="#FF9900" />
              <circle
                className="animate-team-node"
                cx="240"
                cy="130"
                r="44"
                fill="none"
                stroke="#AD5CFF"
                strokeWidth="1.5"
                opacity="0.35"
              />
            </g>

            {/* Top left (Technical) */}
            <g>
              <rect x="100" y="140" width="40" height="40" fill="#161D26" />
              <rect x="100" y="140" width="40" height="5" fill="#AD5CFF" />
              <circle
                className="animate-team-node-b"
                cx="120"
                cy="160"
                r="36"
                fill="none"
                stroke="#AD5CFF"
                strokeWidth="1.5"
                opacity="0.3"
              />
            </g>

            {/* Top right (Community) */}
            <g>
              <rect x="340" y="140" width="40" height="40" fill="#161D26" />
              <rect x="340" y="140" width="40" height="5" fill="#AD5CFF" />
              <circle
                className="animate-team-node-c"
                cx="360"
                cy="160"
                r="36"
                fill="none"
                stroke="#AD5CFF"
                strokeWidth="1.5"
                opacity="0.3"
              />
            </g>

            {/* Mid left (Events) */}
            <g>
              <rect x="80" y="240" width="40" height="40" fill="#161D26" />
              <rect x="80" y="240" width="40" height="5" fill="#AD5CFF" />
            </g>

            {/* Mid right (Content) */}
            <g>
              <rect x="360" y="240" width="40" height="40" fill="#161D26" />
              <rect x="360" y="240" width="40" height="5" fill="#AD5CFF" />
            </g>

            {/* Center (Collaboration hub) */}
            <g>
              <rect x="220" y="220" width="40" height="40" fill="#AD5CFF" />
              <rect x="220" y="220" width="40" height="5" fill="#FF9900" />
              <circle
                className="animate-team-node-d"
                cx="240"
                cy="240"
                r="50"
                fill="none"
                stroke="#AD5CFF"
                strokeWidth="1.5"
                opacity="0.35"
              />
            </g>

            {/* Base */}
            <g>
              <rect x="180" y="340" width="120" height="52" fill="#161D26" />
              <rect x="180" y="340" width="120" height="5" fill="#FF9900" />
              <text
                x="240"
                y="373"
                textAnchor="middle"
                fontFamily="'JetBrains Mono', monospace"
                fontSize="17"
                fontWeight="600"
                fill="#FFFFFF"
              >
                AWSSBG
              </text>
            </g>

            {/* Floating pixels */}
            <rect
              className="animate-team-float-1"
              x="60"
              y="80"
              width="12"
              height="12"
              fill="#AD5CFF"
              opacity="0.3"
            />
            <rect
              className="animate-team-float-2"
              x="410"
              y="70"
              width="10"
              height="10"
              fill="#FF9900"
              opacity="0.6"
            />
            <rect
              className="animate-team-float-3"
              x="48"
              y="330"
              width="8"
              height="8"
              fill="#AD5CFF"
              opacity="0.25"
            />
            <rect
              className="animate-team-float-4"
              x="420"
              y="320"
              width="12"
              height="12"
              fill="#161D26"
              opacity="0.08"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
