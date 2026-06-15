"use client"

import { useState } from "react"
import type { Certification } from "@/sanity/types"
import AppImage from "@/components/AppImage"

export default function SertifikasiClient({
  items,
  categories,
}: {
  items: Certification[]
  categories: string[]
}) {
  const [lightbox, setLightbox] = useState<Certification | null>(null)

  return (
    <>
      {categories.map((cat) => {
        const group = items.filter((c) => c.category === cat)
        return (
          <section key={cat} className="py-20 lg:py-28 bg-off-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="text-center mb-16">
                <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
                  {cat}
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite mb-4">
                  {cat === "Sertifikasi Mutu"
                    ? "Sertifikasi Mutu Internasional"
                    : cat === "Penghargaan"
                    ? "Penghargaan & Prestasi"
                    : cat}
                </h2>
                <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
                  {cat === "Sertifikasi Mutu"
                    ? "Standar kualitas yang diakui secara global untuk produk crumb rubber kami."
                    : cat === "Penghargaan"
                    ? "Pengakuan dari pemerintah dan industri atas kinerja dan kontribusi perusahaan."
                    : ""}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {group.map((cert) => (
                  <article
                    key={cert.title}
                    className="group bg-white rounded-2xl border border-cream overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-green-deep/10 hover:-translate-y-1"
                  >
                    <button
                      onClick={() => setLightbox(cert)}
                      className="relative w-full aspect-[4/3] bg-cream overflow-hidden cursor-pointer text-left"
                    >
                      <AppImage
                        src={cert.logo}
                        alt={cert.title}
                        fill
                        className="object-contain p-4 transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-green-deep/0 group-hover:bg-green-deep/10 transition-all duration-500 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-off-white/90 text-graphite text-xs font-heading font-semibold px-4 py-2 rounded-full">
                          Klik untuk Perbesar
                        </span>
                      </div>
                    </button>
                    <div className="p-6">
                      <div className="inline-block bg-green-deep/10 text-green-deep text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                        {cert.year}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-graphite mb-1">{cert.title}</h3>
                      <p className="text-xs text-graphite-light mb-3">{cert.issuer}</p>
                      <p className="text-graphite/70 text-sm leading-relaxed">{cert.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Tutup"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="max-w-2xl w-full max-h-[90vh] rounded-2xl overflow-hidden bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-cream p-6 flex items-center justify-center">
              <AppImage
                src={lightbox.logo}
                alt={lightbox.title}
                className="w-full h-auto max-h-[65vh] object-contain rounded-xl"
              />
            </div>
            <div className="p-6">
              <div className="inline-block bg-green-deep/10 text-green-deep text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-2">
                {lightbox.year}
              </div>
              <h3 className="font-heading text-xl font-bold text-graphite mb-1">{lightbox.title}</h3>
              <p className="text-sm text-graphite-light mb-2">{lightbox.issuer}</p>
              <p className="text-graphite/70 text-sm leading-relaxed">{lightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
