import type { Metadata } from "next"
import Link from "next/link"
import { getNewsArticles } from "@/sanity/service"
import Breadcrumbs from "@/components/Breadcrumbs"
import AppImage from "@/components/AppImage"

export const metadata: Metadata = {
  title: "Berita & Aktivitas",
  description:
    "Ikuti perkembangan terbaru dari PT Sunan Rubber — mulai dari pencapaian perusahaan, kegiatan CSR, hingga inovasi industri karet nasional.",
  openGraph: {
    title: "Berita & Aktivitas — PT Sunan Rubber",
    description:
      "Ikuti perkembangan terbaru dari PT Sunan Rubber — mulai dari pencapaian perusahaan, kegiatan CSR, hingga inovasi industri karet nasional.",
  },
}

export default async function NewsPage() {
  const items = await getNewsArticles()
  const categories = [...new Set(items.map((item) => item.category))]

  return (
    <>
      <Breadcrumbs segments={[{ name: "news" }]} />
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
              Berita &amp; Aktivitas
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              News &amp;<br />
              <span className="text-gold">Activities</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              Ikuti perkembangan terbaru dari PT Sunan Rubber — mulai dari pencapaian perusahaan, kegiatan CSR,
              hingga inovasi industri karet nasional.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-12 pb-6 border-b border-cream">
            <span className="text-xs font-heading font-semibold text-graphite-light tracking-wider uppercase mr-2">
              Kategori:
            </span>
            {categories.map((cat) => (
              <span
                key={cat}
                className="text-xs px-4 py-1.5 rounded-full bg-cream text-graphite-light font-medium hover:bg-green-deep hover:text-off-white transition-all duration-300 cursor-pointer"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {items.map((item, index) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className={`group bg-white rounded-2xl overflow-hidden border border-cream transition-all duration-500 hover:shadow-xl hover:shadow-green-deep/10 hover:-translate-y-1 ${
                  index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className={`relative overflow-hidden bg-green-deep ${index === 0 ? "h-64 lg:h-72" : "h-48"}`}>
                  <AppImage
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-deep/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute top-4 left-4 bg-gold text-graphite text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-[11px] text-graphite-lighter">{item.date}</span>
                  <h3 className={`font-heading font-bold text-graphite mt-1 mb-2 ${index === 0 ? "text-xl" : "text-base"} leading-snug`}>
                    {item.title}
                  </h3>
                  <p className={`text-graphite/70 leading-relaxed ${index === 0 ? "text-sm" : "text-xs"} line-clamp-2`}>
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
