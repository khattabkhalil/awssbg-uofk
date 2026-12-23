# Summary
For the articles (which is something new and was not inlcuded in the backend plan) schema, i thing this will be it:
```Typescript
export const articles = sqliteTable("articles", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    category: text("name"), // e.g Tech, podcase, session
    date: text("date").notNull(),
    shortSummary: text("short_summary"),
    details: text("details"), // This is the full description fo rthe article, which should include images inside the content(markdown)
    qrCode: text("qr_code"),
    link: text("link"),
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
    coverImageKey: text("cover_image_key"),
    coverImageUrl: text("cover_image_url"),
    coverImageName: text("cover_image_name"),
    coverImageMimeType: text("cover_image_mime_type"),
}, (table) => [
    index("date_index").on(table.date),
]);
```


so, we'll have simple design, with two routes:
`articles`
`articles/[id]` or `articles/[slug]`

