import Link from "next/link"
import AppImage from "./AppImage"
import { getCompanyInfo } from "@/sanity/service"

export default async function AboutPreview() {
  const { aboutShort } = await getCompanyInfo()
  return (
    <section id="tentang" className="relative py-24 lg:py-32 bg-off-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-deep/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <AppImage
                src="https://picsum.photos/seed/rubber-about-team/800/600"
                alt="PT Sunan Rubber Factory"
                width={800}
                height={600}
                className="w-full h-80 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-deep/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold text-graphite rounded-2xl p-6 shadow-xl hidden lg:block">
              <span className="font-heading text-4xl font-bold block">35.000</span>
              <span className="text-sm font-medium">Ton/Tahun</span>
            </div>
          </div>

          <div>
            <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Tentang Kami
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-6 leading-tight">
              Warisan Kualitas<br />
              <span className="text-green-deep">Sejak 1949</span>
            </h2>
            <p className="text-graphite/70 leading-relaxed mb-6">
              {aboutShort}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-cream rounded-xl p-4">
                <span className="font-heading text-2xl font-bold text-green-deep block">1949</span>
                <span className="text-xs text-graphite-light">Tahun Berdiri</span>
              </div>
              <div className="bg-cream rounded-xl p-4">
                <span className="font-heading text-2xl font-bold text-green-deep block">35K</span>
                <span className="text-xs text-graphite-light">Ton/Tahun</span>
              </div>
              <div className="bg-cream rounded-xl p-4">
                <span className="font-heading text-2xl font-bold text-green-deep block">403</span>
                <span className="text-xs text-graphite-light">Tenaga Ahli</span>
              </div>
              <div className="bg-cream rounded-xl p-4">
                <span className="font-heading text-2xl font-bold text-green-deep block">SIR 20</span>
                <span className="text-xs text-graphite-light">Produk Unggulan</span>
              </div>
            </div>
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 bg-green-deep text-off-white px-6 py-3 rounded-full text-sm font-medium hover:bg-green-moss transition-all duration-300 hover:-translate-y-0.5"
            >
              Pelajari Selengkapnya
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
