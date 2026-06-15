"use client"

import { useState } from "react"
import type { GalleryItem } from "@/sanity/types"
import AppImage from "@/components/AppImage"

export default function GaleriClient({
  items,
  categories,
}: {
  items: GalleryItem[]
  categories: string[]
}) {
  const [activeCat, setActiveCat] = useState("Semua")
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  const filtered = activeCat === "Semua" ? items : items.filter((g) => g.category === activeCat)

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-12 pb-6 border-b border-cream">
        <span className="text-xs font-heading font-semibold text-graphite-light tracking-wider uppercase mr-2">
          Kategori:
        </span>
        <button
          onClick={() => setActiveCat("Semua")}
          className={`text-xs px-4 py-1.5 rounded-full font-medium transition-all duration-300 cursor-pointer ${
            activeCat === "Semua"
              ? "bg-green-deep text-off-white"
              : "bg-cream text-graphite-light hover:bg-green-deep/10"
          }`}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`text-xs px-4 py-1.5 rounded-full font-medium transition-all duration-300 cursor-pointer ${
              activeCat === cat
                ? "bg-green-deep text-off-white"
                : "bg-cream text-graphite-light hover:bg-green-deep/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {filtered.map((item) => (
          <button
            key={item.title}
            onClick={() => setLightbox(item)}
            className="group relative rounded-2xl overflow-hidden bg-green-deep aspect-[4/3] text-left cursor-pointer"
          >
            <AppImage
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-deep/80 via-green-deep/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="inline-block bg-gold text-graphite text-[10px] font-heading font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full mb-2">
                {item.category}
              </span>
              <h3 className="font-heading text-sm font-bold text-off-white">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            aria-label="Tutup"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <AppImage
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full h-auto max-h-[75vh] object-contain"
            />
            <div className="bg-white p-5">
              <span className="inline-block bg-green-deep text-off-white text-[10px] font-heading font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full mb-2">
                {lightbox.category}
              </span>
              <h3 className="font-heading text-base font-bold text-graphite">{lightbox.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
