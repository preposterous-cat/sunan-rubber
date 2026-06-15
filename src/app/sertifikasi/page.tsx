import type { Metadata } from "next"
import { getCertifications } from "@/sanity/service"
import SertifikasiClient from "./SertifikasiClient"
import Breadcrumbs from "@/components/Breadcrumbs"

export const metadata: Metadata = {
  title: "Sertifikasi & Penghargaan",
  description:
    "PT Sunan Rubber telah meraih berbagai sertifikasi mutu internasional termasuk ISO 9001:2024 dan standar SIR untuk produk crumb rubber berkualitas.",
  openGraph: {
    title: "Sertifikasi & Penghargaan — PT Sunan Rubber",
    description:
      "PT Sunan Rubber telah meraih berbagai sertifikasi mutu internasional termasuk ISO 9001:2024 dan standar SIR untuk produk crumb rubber berkualitas.",
  },
}

export default async function SertifikasiPage() {
  const certifications = await getCertifications()
  const categories = [...new Set(certifications.map((c) => c.category))]

  return (
    <>
      <Breadcrumbs segments={[{ name: "sertifikasi" }]} />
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
              Kredibilitas
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              Sertifikasi &amp;<br />
              <span className="text-gold">Penghargaan</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              Komitmen kami terhadap kualitas dan standar internasional dibuktikan melalui berbagai sertifikasi dan penghargaan.
            </p>
          </div>
        </div>
      </section>

      <SertifikasiClient items={certifications} categories={categories} />

      <section className="py-16 bg-green-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-off-white mb-4">
            Butuh Informasi Lebih Lanjut?
          </h2>
          <p className="text-off-white/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Hubungi tim kami untuk mendapatkan detail sertifikasi dan dokumen pendukung.
          </p>
          <a
            href="/kontak"
            className="inline-flex items-center gap-2 bg-gold text-graphite px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-gold-dark transition-all duration-300"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </>
  )
}
