import { defineType, defineField } from "sanity"

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Pabrik & Fasilitas", value: "Pabrik" },
          { title: "Proses Produksi", value: "Produksi" },
          { title: "Tim & Budaya Kerja", value: "Tim" },
          { title: "CSR", value: "CSR" },
          { title: "Acara & Seminar", value: "Acara" },
        ],
      },
    }),
    defineField({ name: "order", title: "Order", type: "number" }),
  ],
  orderings: [
    { title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
})
