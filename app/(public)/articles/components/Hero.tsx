"use client";

import HeroPattern from "@/components/layout/heroPattern";
import { ArrowRightIcon } from "./icons";

function scrollToList() {
  const el = document.getElementById("articles-list");
  if (!el) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
}

export default function Hero() {
  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const q = String(data.get("q") ?? "").trim();
    if (q) {
      const url = new URL(window.location.href);
      url.searchParams.set("q", q);
      url.hash = "articles-list";
      window.history.replaceState(null, "", url);
    }
    scrollToList();
  }

  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-h,4rem))] items-center overflow-hidden bg-linear-to-br from-orange-50/60 via-white to-purple-50/70">
        <HeroPattern opacity={"0.07"} />
      {/* Decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(173,92,255,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,153,0,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-20 md:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Left — editorial content */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD5CFF]">
            AWSSBG Knowledge Hub
          </p>

          <h1 className="mt-4 text-[clamp(36px,5vw,56px)] font-extrabold leading-[1.08] tracking-tight text-ink">
            Ideas Worth Sharing.
            <br />
            <span className="text-[#AD5CFF]">Knowledge Worth Building.</span>
          </h1>

          <p className="mt-6 max-w-[560px] text-[17px] leading-8 text-slate-600">
            Explore technical insights, practical tutorials, and community
            experiences from AWSSBG. Discover ideas and perspectives across
            cloud computing, AWS technologies, and software engineering.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToList}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-aws px-6 py-3 text-[15px] font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
            >
              Explore Articles
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="mt-8 max-w-[560px]"
          >
            <label htmlFor="articles-search" className="sr-only">
              Search articles
            </label>
            
          </form>
        </div>

        {/* Right — illustration */}
        <div className="relative">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      aria-hidden="true"
      className="mx-auto h-auto w-full max-w-[360px] sm:max-w-[440px]"
    >
      <defs>
        <radialGradient id="ah-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#AD5CFF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#AD5CFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glow — gentle breathing */}
      <circle
        cx="240"
        cy="210"
        r="190"
        fill="url(#ah-glow)"
        className="animate-article-glow"
      />

      {/* Connecting lines — dashed flow */}
      <g
        stroke="#AD5CFF"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        opacity="0.45"
        fill="none"
      >
        <path d="M90 120 Q 150 150 190 200" className="animate-article-dash" />
        <path
          d="M400 110 Q 360 160 340 190"
          className="animate-article-dash"
          style={{ animationDelay: "600ms" }}
        />
        <path
          d="M420 320 Q 360 320 320 300"
          className="animate-article-dash"
          style={{ animationDelay: "1200ms" }}
        />
      </g>

      {/* Back card — floats most, slight delay */}
      <g className="animate-article-float" style={{ animationDelay: "0ms" }}>
        <g transform="rotate(-5 240 220)">
          <rect x="150" y="100" width="180" height="230" rx="14" fill="#161D26" opacity="0.92" />
          <rect x="150" y="100" width="180" height="10" rx="5" fill="#AD5CFF" />
        </g>
      </g>

      {/* Middle card — medium float, offset delay */}
      <g className="animate-article-float-soft" style={{ animationDelay: "400ms" }}>
        <g transform="rotate(4 240 220)">
          <rect
            x="165"
            y="130"
            width="180"
            height="230"
            rx="14"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <rect x="165" y="130" width="180" height="26" rx="14" fill="#AD5CFF" />
          <rect x="185" y="180" width="110" height="8" rx="4" fill="#161D26" />
          <rect x="185" y="200" width="130" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="185" y="212" width="100" height="5" rx="2.5" fill="#94A3B8" />
          <circle cx="330" cy="178" r="5" fill="#FF9900" />
        </g>
      </g>

      {/* Front card — subtle float, latest delay */}
      <g className="animate-article-float-soft" style={{ animationDelay: "800ms" }}>
        <g transform="rotate(-2 240 220)">
          <rect
            x="140"
            y="150"
            width="200"
            height="230"
            rx="16"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <rect x="140" y="150" width="200" height="26" rx="16" fill="#161D26" />
          <rect x="156" y="162" width="36" height="4" rx="2" fill="#AD5CFF" />

          <rect x="156" y="196" width="130" height="10" rx="5" fill="#161D26" />
          <rect x="156" y="214" width="168" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="156" y="226" width="152" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="156" y="238" width="120" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="156" y="256" width="168" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="156" y="268" width="140" height="5" rx="2.5" fill="#E2E8F0" />

          {/* Code snippet block */}
          <rect
            x="156"
            y="290"
            width="168"
            height="34"
            rx="6"
            fill="#F8FAFC"
            stroke="#E5E7EB"
          />
          <rect x="166" y="300" width="52" height="4" rx="2" fill="#AD5CFF" />
          <rect x="166" y="310" width="88" height="4" rx="2" fill="#94A3B8" />
          <rect x="166" y="318" width="64" height="4" rx="2" fill="#94A3B8" opacity="0.7" />

          <rect x="156" y="342" width="168" height="20" rx="10" fill="#AD5CFF" opacity="0.12" />
        </g>
      </g>

      {/* Floating nodes — pulsing, staggered */}
      <g className="animate-article-node">
        <circle cx="88" cy="118" r="15" fill="#AD5CFF" opacity="0.18" />
        <circle cx="88" cy="118" r="9" fill="#AD5CFF" />
      </g>
      <circle
        cx="402"
        cy="108"
        r="7"
        fill="#AD5CFF"
        opacity="0.75"
        className="animate-article-node"
        style={{ animationDelay: "700ms" }}
      />
      <g className="animate-article-node" style={{ animationDelay: "1400ms" }}>
        <circle cx="420" cy="322" r="17" fill="#FF9900" opacity="0.15" />
        <circle cx="420" cy="322" r="10" fill="#FF9900" />
      </g>
      <circle
        cx="70"
        cy="340"
        r="6"
        fill="#161D26"
        opacity="0.8"
        className="animate-article-node"
        style={{ animationDelay: "2100ms" }}
      />
    </svg>
  );
}