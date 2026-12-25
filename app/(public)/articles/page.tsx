import { featuredArticle, restArticles } from "./data";
import FeaturedArticle from "@/app/(public)/articles/components/FeaturedArticle";
import ArticleCard from "./components/Article";
import Hero from "./components/Hero";

export default async function Articles() {
  return (
    <div>

      <Hero />

      <section
        id="articles-list"
        className="relative py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2
                id="upcoming-heading"
                className="mt-3 text-[clamp(28px,3.6vw,42px)] font-extrabold leading-tight tracking-tight text-slate-900"
              >  Articles
              </h2>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#AD5CFF]">
                Read and explore our articles
              </p>
            </div>

            <div className="mt-10" style={{ width: '100%' }}>
              <FeaturedArticle article={featuredArticle} />
            </div>


            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {restArticles.map((article) => (
                <ArticleCard key={article.id} art={article} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
