import type { Metadata } from "next"
import { getJobs, getCompanyInfo } from "@/sanity/service"
import AppImage from "@/components/AppImage"
import Breadcrumbs from "@/components/Breadcrumbs"

export const metadata: Metadata = {
  title: "Karir",
  description:
    "Bergabung dengan tim PT Sunan Rubber. Lihat lowongan kerja terbaru dan jadilah bagian dari industri crumb rubber nasional.",
  openGraph: {
    title: "Karir di PT Sunan Rubber",
    description:
      "Bergabung dengan tim PT Sunan Rubber. Lihat lowongan kerja terbaru dan jadilah bagian dari industri crumb rubber nasional.",
  },
}

function mailtoLink(email: string, jobTitle: string, isSpontan = false): string {
  const subject = isSpontan
    ? "Lamaran Spontan - PT Sunan Rubber"
    : `Lamaran - ${jobTitle}`
  const body = isSpontan
    ? "Yth. Tim HRD PT Sunan Rubber,\n\nSaya berminat untuk bergabung dengan PT Sunan Rubber. Berikut saya lampirkan CV dan dokumen pendukung lainnya.\n\nTerima kasih."
    : `Yth. Tim HRD PT Sunan Rubber,\n\nSaya berminat untuk melamar posisi ${jobTitle} di PT Sunan Rubber. Berikut saya lampirkan CV dan dokumen pendukung lainnya.\n\nTerima kasih.`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default async function KarirPage() {
  const [info, jobListings] = await Promise.all([
    getCompanyInfo(),
    getJobs(),
  ])

  const jobsJsonLd = jobListings.map((job) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    employmentType: job.type,
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "ID" } },
    hiringOrganization: { "@type": "Organization", name: "PT Sunan Rubber", sameAs: "https://www.sunanrubber.com" },
  }))

  return (
    <>
      {jobsJsonLd.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
      ))}
      <Breadcrumbs segments={[{ name: "karir" }]} />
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
              Bergabung Bersama Kami
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              Karir di<br />
              <span className="text-gold">PT Sunan Rubber</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              Jadilah bagian dari tim yang berdedikasi menghadirkan kualitas terbaik dalam industri crumb rubber nasional.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <div>
              <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
                Budaya Perusahaan
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-graphite mb-6 leading-tight">
                Mengapa Bekerja<br />
                <span className="text-green-deep">di PT Sunan Rubber?</span>
              </h2>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-deep/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-graphite mb-1">Lingkungan Kerja Profesional</h3>
                    <p className="text-graphite/70 text-sm leading-relaxed">Bekerja dalam tim yang solid dengan standar profesional tinggi dan budaya saling mendukung.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-deep/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-graphite mb-1">Pengembangan Karir</h3>
                    <p className="text-graphite/70 text-sm leading-relaxed">Program pelatihan berkelanjutan dan jenjang karir yang jelas bagi setiap karyawan.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-deep/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-graphite mb-1">Jaminan & Kesejahteraan</h3>
                    <p className="text-graphite/70 text-sm leading-relaxed">Kompensasi kompetitif, BPJS, asuransi kesehatan, dan tunjangan hari raya.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <AppImage
                src="https://picsum.photos/seed/rubber-team-career/800/600"
                alt="Team at PT Sunan Rubber"
                width={800}
                height={600}
                className="w-full h-80 lg:h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Lowongan Tersedia
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              Posisi Terbuka
            </h2>
            <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              Temukan peran yang sesuai dengan keahlian Anda dan bergabunglah dengan tim kami.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-5">
            {jobListings.map((job) => (
              <article
                key={job.id}
                className="bg-white rounded-2xl border border-cream p-6 lg:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-green-deep/10 hover:-translate-y-0.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-graphite mb-1">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-graphite-light">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <span className="inline-block bg-green-deep/10 text-green-deep text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full flex-shrink-0">
                    {job.type}
                  </span>
                </div>

                <p className="text-graphite/70 text-sm leading-relaxed mb-4">{job.description}</p>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-graphite-light tracking-wider uppercase mb-2">Persyaratan:</p>
                  <ul className="space-y-1">
                    {job.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2 text-xs text-graphite/70">
                        <span className="w-1 h-1 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={mailtoLink(info.email, job.title)}
                  className="inline-flex items-center gap-2 bg-green-deep text-off-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-green-moss transition-all duration-300"
                >
                  Lamar Sekarang
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-off-white mb-4">
            Tidak Menemukan Posisi yang Tepat?
          </h2>
          <p className="text-off-white/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Kami selalu terbuka untuk talenta terbaik. Kirimkan lamaran spontan Anda ke tim HRD kami.
          </p>
          <a
            href={mailtoLink(info.email, "", true)}
            className="inline-flex items-center gap-2 bg-gold text-graphite px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-gold-dark transition-all duration-300"
          >
            Kirim Lamaran Spontan
          </a>
        </div>
      </section>
    </>
  )
}
