import { defineType, defineField } from "sanity"

export const certification = defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "issuer", title: "Issuer", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text" }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({ name: "year", title: "Year", type: "number" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Sertifikasi Mutu", value: "Sertifikasi Mutu" },
          { title: "Penghargaan", value: "Penghargaan" },
          { title: "Anggota", value: "Anggota" },
        ],
      },
    }),
    defineField({ name: "order", title: "Order", type: "number" }),
  ],
  orderings: [
    { title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
})
