import { featuredArticle } from "./data";
import FeaturedArticle from "@/app/(public)/articles/components/FeaturedArticle";

export default async function Articles() {
  return (
    <div>
      <section
        id="articles-list"
        className="relative py-16"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-slate-900">
                Articles
              </h2>
              <p className="mt-4 text-slate-600">
                Read and explore our articles
              </p>
            </div>

            <div className="mt-10">
              <FeaturedArticle article={featuredArticle}/>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
