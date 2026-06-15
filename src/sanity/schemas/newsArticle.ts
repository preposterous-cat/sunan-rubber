import { defineType, defineField } from "sanity"

export const newsArticle = defineType({
  name: "newsArticle",
  title: "News Article",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 80 },
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Penghargaan", value: "Penghargaan" },
          { title: "Ekspor", value: "Ekspor" },
          { title: "CSR", value: "CSR" },
          { title: "Kolaborasi", value: "Kolaborasi" },
          { title: "Bisnis", value: "Bisnis" },
          { title: "Event", value: "Event" },
        ],
      },
    }),
  ],
  orderings: [
    { title: "Date", name: "date", by: [{ field: "date", direction: "desc" }] },
  ],
})
