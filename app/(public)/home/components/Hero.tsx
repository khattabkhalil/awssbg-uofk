import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-h,4rem))] items-center overflow-hidden bg-linear-to-br from-orange-50/60 via-white to-purple-50/70">
      <HeroPattern />
      <div className="relative z-10 mx-auto grid w-full max-w-page items-center gap-12 px-6 py-10 md:grid-cols-2 lg:py-12">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-wider text-brand">
            AWS Student Builder Group · University of Khartoum
          </p>
          <h1 className="text-6xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Build. Learn.
            <br />
            <span className="text-brand">Innovate.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8">
            AWSSBG is a student-led technology community at the University of
            Khartoum where students learn AWS, build practical projects, and
            connect through workshops, events, and collaboration.
          </p>
          <Link
            href="/events"
            className="mt-9 inline-block rounded-lg bg-aws px-6 py-3.5 font-semibold text-ink transition hover:brightness-95"
          >
            Explore Events
          </Link>
          <p className="mt-5 flex items-center gap-2 text-sm text-slate-500">
            <span className="h-1.5 w-1.5 bg-brand/60" /> Open to all students
          </p>
        </div>

        <div className="bg-dots mx-auto w-full max-w-lg p-6">
          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}

function HeroDiagram() {
  const services = [
    {
      x: -16, cx: 38, label: "S3",
      icon: "/icons/aws/s3.svg",
    },
    {
      x: 106, cx: 160, label: "EC2",
      icon: "/icons/aws/ec2.svg",
    },
    {
      x: 228, cx: 282, label: "λ",
      icon: "/icons/aws/lambda.svg",
    },
  ];

  const connectors = [
    { d: "M160 98V135", delay: "0ms" },
    { d: "M38 135H282", delay: "140ms" },

    { d: "M38 135V160", delay: "300ms" },
    { d: "M160 135V160", delay: "360ms" },
    { d: "M282 135V160", delay: "420ms" },

    { d: "M38 215V250H282V215", delay: "580ms" },
    { d: "M160 215V290", delay: "760ms" },
  ];
  return (
    <svg
      viewBox="0 0 400 380"
      className="w-full overflow-visible"
      role="img"
      aria-label="Cloud architecture diagram"
    >
      <g>
        <path
          d="M95 98h140c24 0 43-18 43-40 0-20-15-37-35-39C236 4 218-6 196-6c-20 0-37 10-46 26-5-2-11-3-17-3-22 0-40 16-43 37C71 57 57 71 57 88c0 6 1 10 38 10z"
          fill="#161d26"
        />
        <rect x="128" y="32" width="16" height="16" rx="3" fill="#ff9900" />
        <rect x="108" y="62" width="44" height="16" rx="3" fill="#9b4fe0" />
        <rect x="172" y="32" width="52" height="16" rx="3" fill="#7a3bb5" />
        <rect x="234" y="64" width="16" height="16" rx="3" fill="#ff9900" />
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {connectors.map((c) => (
          <g key={c.d}>
            <path d={c.d} stroke="#ede9fe" strokeWidth="4" />
            <path
              d={c.d}
              pathLength={1}
              stroke="#c084fc"
              strokeWidth="4"
              className="connector-path"
              style={{ animationDelay: c.delay }}
            />
            <path
              d={c.d}
              pathLength={1}
              stroke="#ff9900"
              strokeWidth="3"
              className="connector-pulse"
              style={{ animationDelay: `calc(${c.delay} + 900ms)` }}
            />
          </g>
        ))}
      </g>

      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="20"
        fontWeight="700"
        textAnchor="middle"
        fill="#161d26"
      >
        {services.map((s) => (
          <g key={s.label}>
            <rect
              x={s.x}
              y="160"
              width="108"
              height="55"
              fill="#ED7100"
              stroke="#fff"
              strokeWidth="2"
            />
            <image
              href={s.icon}
              x={s.cx - 18}
              y={172}
              width="36"
              height="36"
            />
          </g>
        ))}
        <g role="group" aria-label="University of Khartoum hub">
          <rect
            x="65"
            y="290"
            width="190"
            height="62"
            rx="6"
            fill="#161d26"
            stroke="#c084fc"
            strokeWidth="1.5"
          />
          <rect x="65" y="290" width="190" height="5" rx="2" fill="#ff9900" />
          <text x="160" y="322" fill="#fff" fontSize="20">
            UofK
          </text>
          <text
            x="160"
            y="341"
            fill="#d8b4fe"
            fontSize="10"
            fontWeight="500"
            letterSpacing="0.08em"
          >
            BUILDER HUB
          </text>
        </g>
      </g>
    </svg>
  );
}

const TILES = [
  { color: "text-purple-400/35", transform: "rotate-12" },
  { color: "text-orange-400/35", transform: "-rotate-45" },
  { color: "text-purple-500/25", transform: "rotate-90" },
  { color: "text-orange-500/25", transform: "rotate-180" },
  { color: "text-purple-300/40", transform: "-rotate-12" },
  { color: "text-orange-300/40", transform: "rotate-45" },
];

function ShieldOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="57.62 178.97 72.84 85.07"
      fill="#7b828c"
      stroke="none"
      className={className}
    >
      <path d="m 130.4559,179.0337 -0.0911,52.69041 -5.0756,0.0446 0.004,-47.68386 -62.453897,0.0182 -0.06774,47.42447 -5.143908,-0.14182 -0.0067,-52.41563 z" />
      <path d="m 130.36395,231.7215 c -1.21411,14.69956 -21.64541,29.72961 -36.294826,32.31325 -16.872335,-3.16796 -36.23297,-19.48387 -36.441529,-32.65073 l 5.143967,0.1435 c 1.929825,11.63909 17.169935,22.78478 31.30892,26.94012 14.482538,-4.89087 25.551728,-12.07987 31.210368,-26.7002 z" />
      <path d="m 117.83942,203.19624 -10.61719,-0.01 0.002,26.54716 10.72386,0.003 -0.007,-5.37651 -5.30123,-0.002 -0.01,-5.16982 5.30123,-0.01 0.002,-5.42025 -5.30371,0.0149 v -5.17478 l 5.35082,-0.0149 -0.007,-5.38553 z" />
      <path d="m 80.777782,192.57686 -0.01074,10.61719 26.547168,-1.5e-4 0.004,-10.72387 -5.37651,0.007 -0.002,5.30123 -5.169821,0.01 -0.0096,-5.30124 -5.42025,-0.002 0.01454,5.30371 -5.17478,-3.2e-4 -0.01452,-5.35083 -5.38553,0.007 z" />
      <path d="m 107.35728,240.21009 0.0287,-10.61716 -26.547133,-0.0447 -0.02212,10.72385 5.376515,0.002 0.01096,-5.30122 5.169836,-0.001 6.43e-4,5.30125 5.420239,0.0112 -0.0056,-5.30373 5.17478,0.009 0.005,5.35084 5.38554,0.002 z" />
      <path d="m 70.276678,229.71938 10.617195,5e-4 -0.02564,-26.54716 -10.723869,0.006 0.01216,5.37651 5.301229,-0.003 0.01496,5.16981 -5.301229,0.0147 0.0032,5.42025 5.303695,-0.0194 0.0046,5.17478 -5.350814,0.0197 0.01217,5.38552 z" />
    </svg>
  );
}

export function HeroPattern() {
  const count = 140;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full min-h-full w-full grid grid-flow-row grid-cols-[repeat(auto-fill,minmax(96px,1fr))] auto-rows-[96px] gap-6 overflow-hidden p-4 opacity-10 md:grid-cols-[repeat(auto-fill,minmax(120px,1fr))] md:auto-rows-[120px]"
    >
      {Array.from({ length: count }).map((_, i) => {
        const tile = TILES[(i * 7 + Math.floor(i / 3)) % TILES.length];

        return (
          <div
            key={i}
            className={`flex h-full w-full items-center justify-center p-2 ${tile.transform}`}
          >
            <ShieldOutline className="h-full w-full object-contain" />
          </div>
        );
      })}
    </div>
  );
}