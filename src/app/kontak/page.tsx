import type { Metadata } from "next"
import { getCompanyInfo } from "@/sanity/service"
import AppImage from "@/components/AppImage"
import ContactForm from "@/components/ContactForm"
import Breadcrumbs from "@/components/Breadcrumbs"

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi PT Sunan Rubber untuk informasi produk, kerja sama, atau pertanyaan. Kantor pusat di Jakarta dan pabrik di Palembang.",
  openGraph: {
    title: "Hubungi PT Sunan Rubber",
    description:
      "Hubungi PT Sunan Rubber untuk informasi produk, kerja sama, atau pertanyaan. Kantor pusat di Jakarta dan pabrik di Palembang.",
  },
}

export default async function KontakPage() {
  const info = await getCompanyInfo()

  return (
    <>
      <Breadcrumbs segments={[{ name: "kontak" }]} />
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
              Hubungi Kami
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              Kantor Pusat &amp;<br />
              <span className="text-gold">Lokasi Pabrik</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              Kami siap menjawab pertanyaan Anda. Silakan hubungi tim kami melalui informasi kontak di bawah atau kirim pesan langsung.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-10">
              <div className="bg-white rounded-2xl border border-cream p-8">
                <div className="w-12 h-12 rounded-xl bg-green-deep/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-bold text-graphite mb-2">{info.headOffice.title}</h3>
                <p className="text-graphite/70 text-sm leading-relaxed mb-4">
                  {info.headOffice.address}<br />
                  {info.headOffice.city}, {info.headOffice.country}
                </p>
                <div className="h-48 rounded-xl overflow-hidden bg-cream">
                  <AppImage
                    src="https://placehold.co/600x400/2D5A3E/C4A35A?text=Kantor+Pusat+Jakarta&font=inter"
                    alt="Kantor Pusat Jakarta"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-cream p-8">
                <div className="w-12 h-12 rounded-xl bg-green-deep/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-bold text-graphite mb-2">Kontak Langsung</h3>
                <div className="space-y-3">
                  <a href={`tel:${info.phone}`} className="flex items-center gap-3 text-graphite/70 hover:text-green-deep text-sm transition-colors">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
{info.phone}
                  </a>
                  <a href={`mailto:${info.email}`} className="flex items-center gap-3 text-graphite/70 hover:text-green-deep text-sm transition-colors">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
{info.email}
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-cream p-8">
                <div className="w-12 h-12 rounded-xl bg-green-deep/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-bold text-graphite mb-2">{info.factory.title}</h3>
                <p className="text-graphite/70 text-sm leading-relaxed mb-4">
                  {info.factory.address}<br />
                  {info.factory.city}, {info.factory.province}<br />
                  {info.factory.country}
                </p>
                <div className="h-48 rounded-xl overflow-hidden bg-cream">
                  <AppImage
                    src="https://placehold.co/600x400/1B3A2D/C4A35A?text=Pabrik+Palembang&font=inter"
                    alt="Lokasi Pabrik Palembang"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-cream p-8 lg:p-10">
              <h2 className="font-heading text-2xl font-bold text-graphite mb-6">Kirim Pesan</h2>
              <ContactForm companyEmail={info.email} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
