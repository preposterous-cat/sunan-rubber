import type { Metadata } from "next"
import { getGallery } from "@/sanity/service"
import GaleriClient from "./GaleriClient"
import Breadcrumbs from "@/components/Breadcrumbs"

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Jelajahi galeri foto PT Sunan Rubber — pabrik, proses produksi, tim, dan kegiatan perusahaan.",
  openGraph: {
    title: "Galeri — PT Sunan Rubber",
    description:
      "Jelajahi galeri foto PT Sunan Rubber — pabrik, proses produksi, tim, dan kegiatan perusahaan.",
  },
}

export default async function GaleriPage() {
  const items = await getGallery()
  const categories = [...new Set(items.map((g) => g.category))]

  return (
    <>
      <Breadcrumbs segments={[{ name: "galeri" }]} />
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-green-deep">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-gold text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Dokumentasi
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              Galeri<br />
              <span className="text-gold">Foto &amp; Aktivitas</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              Dokumentasi pabrik, proses produksi, tim, dan berbagai kegiatan PT Sunan Rubber.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <GaleriClient items={items} categories={categories} />
        </div>
      </section>
    </>
  )
}
