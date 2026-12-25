import Link from "next/link";
import HeroPattern from "@/components/layout/heroPattern";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-h,4rem))] items-center overflow-hidden bg-linear-to-br from-orange-50/60 via-white to-purple-50/70">
      <HeroPattern opacity={"0.07"}/>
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