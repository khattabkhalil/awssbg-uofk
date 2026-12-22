import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-orange-50/60 via-white to-purple-50/70">
      <div className="mx-auto grid max-w-page items-center gap-12 px-6 py-20 md:min-h-[617px] md:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-wider text-brand">
            AWS Student Builder Group · University of Khartoum
          </p>
          <h1 className="text-6xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Build. Learn.
            <br />
            <span className="text-brand">Cloud.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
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
  return (
    <svg
      viewBox="0 0 400 380"
      className="w-full overflow-visible"
      role="img"
      aria-label="Cloud architecture diagram"
    >
      <rect x="80" y="20" width="85" height="30" fill="#161d26" />
      <rect x="170" y="0" width="95" height="60" fill="#161d26" />
      <rect x="48" y="50" width="225" height="48" fill="#161d26" />
      <rect x="70" y="62" width="48" height="20" fill="#9b4fe0" />
      <rect x="190" y="30" width="55" height="20" fill="#7a3bb5" />
      <rect x="250" y="66" width="18" height="18" fill="#ff9900" />

      <g stroke="#d3b4f5" strokeWidth="4" fill="none">
        <path d="M160 98V135" />
        <path d="M38 135H282" />
        <path d="M38 135V160M160 135V160M282 135V160" />
        <path d="M38 215V250H282V215" />
        <path d="M160 215V290" />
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
        <rect x="75" y="290" width="170" height="58" fill="#161d26" />
        <rect x="75" y="290" width="170" height="5" fill="#ff9900" />
        <text x="160" y="327" fill="#fff">
          UofK
        </text>
      </g>
    </svg>
  );
}
