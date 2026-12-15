import type { ArticlesItem } from '@/app/(public)/articles/components/types';

export const featuredArticle: ArticlesItem = {
    id: "1234",
    title: "Featured article",
    slug: "featured_article",
    body: "This is the body of the featured article and so on,\nthis should be alot of talking, however, since lorem dont woek for mw here.\nI am saying radom things and so on, now, i will see you later",
    coverImageLink: "https://google.com",
    date: { month: "Oct", day: "12" },
    description: "This is a simple meta data to summarize the bocy",
    category: 'category',
    meta: {date: "19 OCT", audience: "Tech, Public, Students"},
};