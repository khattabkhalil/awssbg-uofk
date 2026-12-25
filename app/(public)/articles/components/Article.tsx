import Link from "next/link";
import type { CoverVariant } from "@/components/events/types";
import { ClockIcon, PinIcon, Arrow } from "./icons";
import { ArticlesItem } from "./types";
import ArticleStatusBadge from "./ArticleStatusBadge";

const COVER_GRADIENTS: Record<CoverVariant, string> = {
  navy: "linear-gradient(140deg,#161D26 0%,#243244 100%)",
  purple: "linear-gradient(140deg,#241238 0%,#4A2A78 100%)",
  steel: "linear-gradient(140deg,#1C2735 0%,#33475E 100%)",
  dusk: "linear-gradient(140deg,#2A1533 0%,#3D1F5C 100%)",
  slate: "linear-gradient(140deg,#1B2530 0%,#2E4155 100%)",
  plum: "linear-gradient(140deg,#261435 0%,#4C2A7A 100%)",
  forest: "linear-gradient(140deg,#15281E 0%,#1F4530 100%)",
};



export default function ArticleCard({ art }: { art: ArticlesItem }) {
  const articlee = art;
  const gradient = COVER_GRADIENTS["navy"];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-[#AD5CFF] hover:shadow-[0_14px_34px_rgba(22,29,38,0.09)]">
      <div
        className="relative aspect-video overflow-hidden"
        style={{ background: gradient }}
        role="img"
        aria-label={`Cover for test`}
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
          {/* <CoverArt icon={articlee.coverIcon} /> */}
        </div>

        <div className="absolute left-3 top-3 z-20 grid h-14 w-14 place-items-center rounded-xl border border-white/60 bg-white/95 font-mono leading-none text-[#161D26] backdrop-blur">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#AD5CFF]">
            {articlee.date.month}
          </span>
          <span className="mt-0.5 text-[22px] font-extrabold tracking-tight">
            {articlee.date.day}
          </span>
        </div>

        <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#161D26]/70 px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          <i className="h-1.5 w-1.5 rounded-full bg-[#AD5CFF]" aria-hidden="true" />
          {articlee.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[19px] font-extrabold leading-snug tracking-tight text-slate-900">
          {articlee.title}
        </h3>
        <p className="mt-3 line-clamp-2 flex-1 text-[14.5px] leading-relaxed text-slate-600">
          {articlee.description}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 transition group-hover:border-[#AD5CFF]/35">
          <ArticleStatusBadge status={articlee.status} variant="inline" />
          <Link
            href={`/articlees/${articlee.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition group-hover:text-[#AD5CFF]"
          >
            View Event
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
               style={{ scale: '0.5'}}
            >
              <Arrow></Arrow>
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
