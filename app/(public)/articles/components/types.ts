export interface ArticlesItem {
    id: string;
    slug: string;
    title: string;
    description: string; 
    body: string;
    coverImageLink: string;
    date: {month: string; day: string};
    category: string;
    meta: {date: string; audience: string;};
}